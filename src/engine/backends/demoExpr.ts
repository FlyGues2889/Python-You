// 演示引擎的表达式求值器：生产 CSP 禁止 eval / new Function（script-src 'self' blob:），
// 因此这里用手写词法 + 递归下降解析，只支持明确列出的 Python 子集。
// - 不支持求值 → DemoUnsupportedError（调用方按 unsupportedSyntax 诚实报告）
// - 语法支持但运行语义出错（除零、未定义名等） → DemoRuntimeError（调用方按执行错误报告）
// 任何情况下都不把表达式原文当成结果输出。

export type DemoScope = Record<string, unknown>;
export type DemoBuiltins = Record<string, unknown>;

export class DemoUnsupportedError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'DemoUnsupportedError';
  }
}

export class DemoRuntimeError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'DemoRuntimeError';
  }
}

// Python 的浮点：与 int 区分，保证 str(4 / 2) 得到 "2.0" 而不是 "2"
class PyFloat {
  constructor(readonly value: number) {}
}

const isFloat = (value: unknown): value is PyFloat => value instanceof PyFloat;
const isNumber = (value: unknown): value is number | PyFloat =>
  typeof value === 'number' || value instanceof PyFloat;
const numValue = (value: number | PyFloat): number =>
  typeof value === 'number' ? value : value.value;
const numericResult = (a: unknown, b: unknown, value: number): number | PyFloat =>
  isFloat(a) || isFloat(b) ? new PyFloat(value) : value;

const isPlainObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value) && !(value instanceof PyFloat);

const truthy = (value: unknown): boolean => {
  if (value === null || value === undefined) return false;
  if (typeof value === 'boolean') return value;
  if (isNumber(value)) return numValue(value) !== 0;
  if (typeof value === 'string') return value.length > 0;
  if (Array.isArray(value)) return value.length > 0;
  if (isPlainObject(value)) return Object.keys(value).length > 0;
  return true;
};

const formatFloat = (value: number): string => {
  if (!Number.isFinite(value)) return value > 0 ? 'inf' : value < 0 ? '-inf' : 'nan';
  const text = String(value);
  return Number.isInteger(value) ? `${text}.0` : text;
};

const pyQuote = (text: string): string =>
  `'${text
    .replace(/\\/g, '\\\\')
    .replace(/'/g, "\\'")
    .replace(/\n/g, '\\n')
    .replace(/\r/g, '\\r')
    .replace(/\t/g, '\\t')}'`;

export const pyRepr = (value: unknown): string => {
  if (typeof value === 'string') return pyQuote(value);
  return pyStr(value);
};

export const pyStr = (value: unknown): string => {
  if (value === null || value === undefined) return 'None';
  if (typeof value === 'boolean') return value ? 'True' : 'False';
  if (typeof value === 'number') return String(value);
  if (isFloat(value)) return formatFloat(value.value);
  if (typeof value === 'string') return value;
  if (Array.isArray(value)) return `[${value.map(pyRepr).join(', ')}]`;
  if (isPlainObject(value)) {
    const body = Object.entries(value)
      .map(([key, item]) => `${pyQuote(key)}: ${pyRepr(item)}`)
      .join(', ');
    return `{${body}}`;
  }
  return String(value);
};

/** 演示值 → 普通 JS 值（json.dumps 等宿主函数用） */
export const pyToNative = (value: unknown): unknown => {
  if (value instanceof PyFloat) return value.value;
  if (Array.isArray(value)) return value.map(pyToNative);
  if (isPlainObject(value)) {
    const out: Record<string, unknown> = {};
    for (const [key, item] of Object.entries(value)) out[key] = pyToNative(item);
    return out;
  }
  return value;
};

const pyEquals = (a: unknown, b: unknown): boolean => {  if (isNumber(a) && isNumber(b)) return numValue(a) === numValue(b);
  if (Array.isArray(a) && Array.isArray(b)) {
    return a.length === b.length && a.every((item, index) => pyEquals(item, b[index]));
  }
  if (isPlainObject(a) && isPlainObject(b)) {
    const keys = Object.keys(a);
    return (
      keys.length === Object.keys(b).length &&
      keys.every((key) => Object.prototype.hasOwnProperty.call(b, key) && pyEquals(a[key], b[key]))
    );
  }
  return a === b;
};

const needNumber = (value: unknown, what: string): number => {
  if (!isNumber(value)) throw new DemoRuntimeError(`${what} 需要数字，实际是 ${pyStr(value)}`);
  return numValue(value);
};

const needString = (value: unknown, what: string): string => {
  if (typeof value !== 'string') throw new DemoRuntimeError(`${what} 需要字符串，实际是 ${pyStr(value)}`);
  return value;
};

const needArray = (value: unknown, what: string): unknown[] => {
  if (!Array.isArray(value)) throw new DemoRuntimeError(`${what} 需要列表，实际是 ${pyStr(value)}`);
  return value;
};

const needInteger = (value: unknown, what: string): number => {
  const n = needNumber(value, what);
  if (!Number.isInteger(n)) throw new DemoRuntimeError(`${what} 需要整数，实际是 ${pyStr(value)}`);
  return n;
};

const add = (a: unknown, b: unknown): unknown => {
  if (isNumber(a) && isNumber(b)) return numericResult(a, b, numValue(a) + numValue(b));
  if (typeof a === 'string' && typeof b === 'string') return a + b;
  if (Array.isArray(a) && Array.isArray(b)) return [...a, ...b];
  throw new DemoRuntimeError(`不支持相加：${pyStr(a)} + ${pyStr(b)}`);
};

const multiply = (a: unknown, b: unknown): unknown => {
  if (isNumber(a) && isNumber(b)) return numericResult(a, b, numValue(a) * numValue(b));
  if (typeof a === 'string' && isNumber(b)) return a.repeat(Math.max(0, Math.trunc(numValue(b))));
  if (typeof b === 'string' && isNumber(a)) return b.repeat(Math.max(0, Math.trunc(numValue(a))));
  if (Array.isArray(a) && isNumber(b)) {
    const out: unknown[] = [];
    for (let i = 0; i < Math.max(0, Math.trunc(numValue(b))); i++) out.push(...a);
    return out;
  }
  if (Array.isArray(b) && isNumber(a)) return multiply(b, a);
  throw new DemoRuntimeError(`不支持相乘：${pyStr(a)} * ${pyStr(b)}`);
};

const divide = (a: unknown, b: unknown): number | PyFloat => {
  const right = needNumber(b, '除法');
  if (right === 0) throw new DemoRuntimeError('division by zero');
  return new PyFloat(needNumber(a, '除法') / right);
};

const floorDivide = (a: unknown, b: unknown): number | PyFloat => {
  const right = needNumber(b, '整除');
  if (right === 0) throw new DemoRuntimeError('integer division or modulo by zero');
  const value = Math.floor(needNumber(a, '整除') / right);
  return isFloat(a) || isFloat(b) ? new PyFloat(value) : value;
};

const modulo = (a: unknown, b: unknown): number | PyFloat => {
  const left = needNumber(a, '取模');
  const right = needNumber(b, '取模');
  if (right === 0) throw new DemoRuntimeError('integer division or modulo by zero');
  const value = left - Math.floor(left / right) * right;
  return isFloat(a) || isFloat(b) ? new PyFloat(value) : value;
};

const power = (a: unknown, b: unknown): number | PyFloat => {
  const left = needNumber(a, '幂运算');
  const right = needNumber(b, '幂运算');
  const value = Math.pow(left, right);
  if (isFloat(a) || isFloat(b) || right < 0) return new PyFloat(value);
  return value;
};

const negate = (value: unknown): number | PyFloat => {
  const n = needNumber(value, '一元负号');
  return isFloat(value) ? new PyFloat(-n) : -n;
};

const positive = (value: unknown): number | PyFloat => {
  const n = needNumber(value, '一元加号');
  return isFloat(value) ? new PyFloat(n) : n;
};

const compareOrder = (op: string, a: unknown, b: unknown): boolean => {
  if (isNumber(a) && isNumber(b)) {
    const left = numValue(a);
    const right = numValue(b);
    switch (op) {
      case '<': return left < right;
      case '<=': return left <= right;
      case '>': return left > right;
      case '>=': return left >= right;
    }
  }
  if (typeof a === 'string' && typeof b === 'string') {
    switch (op) {
      case '<': return a < b;
      case '<=': return a <= b;
      case '>': return a > b;
      case '>=': return a >= b;
    }
  }
  throw new DemoRuntimeError(`不支持比较：${pyStr(a)} ${op} ${pyStr(b)}`);
};

const contains = (container: unknown, item: unknown): boolean => {
  if (typeof container === 'string') {
    if (typeof item !== 'string') throw new DemoRuntimeError("'in <string>' requires string as left operand");
    return container.includes(item);
  }
  if (Array.isArray(container)) return container.some((entry) => pyEquals(entry, item));
  if (isPlainObject(container)) {
    if (typeof item !== 'string') throw new DemoUnsupportedError('字典的 in 只支持字符串键');
    return Object.prototype.hasOwnProperty.call(container, item);
  }
  throw new DemoRuntimeError(`不支持 in：${pyStr(container)}`);
};

const pyRound = (value: unknown, digitsArg?: unknown): number | PyFloat => {
  const n = needNumber(value, 'round');
  const digits = digitsArg === undefined ? 0 : needInteger(digitsArg, 'round');
  const factor = Math.pow(10, digits);
  const scaled = n * factor;
  const lower = Math.floor(scaled);
  const diff = scaled - lower;
  const rounded = Math.abs(diff - 0.5) < 1e-9 ? (lower % 2 === 0 ? lower : lower + 1) : Math.round(scaled);
  const result = rounded / factor;
  return digits > 0 ? new PyFloat(result) : result;
};

/* ============================ 词法 ============================ */

type Token =
  | { kind: 'number'; value: number | PyFloat }
  | { kind: 'string'; value: string }
  | { kind: 'fstring'; value: string }
  | { kind: 'name'; value: string }
  | { kind: 'op'; value: string }
  | { kind: 'eof' };

const NUMBER_RE = /^(?:\d[\d_]*(?:\.[\d_]*)?|\.\d[\d_]*)(?:[eE][+-]?\d+)?/;
const NAME_RE = /^[\p{L}_][\p{L}\p{N}_]*/u;
const TWO_CHAR_OPS = new Set(['**', '//', '==', '!=', '<=', '>=']);
const ONE_CHAR_OPS = new Set(Array.from('+-*/%<>()[]{},.:='));

const decodeEscape = (char: string): string => {
  switch (char) {
    case 'n': return '\n';
    case 't': return '\t';
    case 'r': return '\r';
    case '0': return '\0';
    case 'a': return '\x07';
    case 'b': return '\b';
    case 'f': return '\f';
    case 'v': return '\v';
    case '\\': return '\\';
    case "'": return "'";
    case '"': return '"';
    default: return '\\' + char;
  }
};

function tokenize(source: string): Token[] {
  const tokens: Token[] = [];
  let index = 0;

  while (index < source.length) {
    const char = source[index];
    if (/\s/.test(char)) {
      index++;
      continue;
    }

    // f-string：f"..." / f'...'（内容保留原样，插值由求值时解析）
    if ((char === 'f' || char === 'F') && (source[index + 1] === '"' || source[index + 1] === "'")) {
      const quote = source[index + 1];
      let cursor = index + 2;
      let raw = '';
      while (cursor < source.length) {
        if (source[cursor] === '\\') {
          raw += source[cursor] + (source[cursor + 1] ?? '');
          cursor += 2;
          continue;
        }
        if (source[cursor] === quote) break;
        raw += source[cursor++];
      }
      if (cursor >= source.length) throw new DemoUnsupportedError('f-string 没有闭合');
      tokens.push({ kind: 'fstring', value: raw });
      index = cursor + 1;
      continue;
    }

    if (char === '"' || char === "'") {
      const triple = source.startsWith(char.repeat(3), index);
      const quote = triple ? char.repeat(3) : char;
      let cursor = index + quote.length;
      let value = '';
      while (cursor < source.length) {
        if (triple && source.startsWith(quote, cursor)) break;
        if (!triple && source[cursor] === char) break;
        if (source[cursor] === '\\') {
          value += decodeEscape(source[cursor + 1] ?? '');
          cursor += 2;
          continue;
        }
        value += source[cursor++];
      }
      if (cursor >= source.length) throw new DemoUnsupportedError('字符串没有闭合');
      tokens.push({ kind: 'string', value });
      index = cursor + quote.length;
      continue;
    }

    if (/[0-9]/.test(char) || (char === '.' && /[0-9]/.test(source[index + 1] ?? ''))) {
      const match = NUMBER_RE.exec(source.slice(index));
      if (!match) throw new DemoUnsupportedError('无法识别的数字');
      const text = match[0];
      const clean = text.replace(/_/g, '');
      tokens.push({
        kind: 'number',
        value: /[.eE]/.test(clean) ? new PyFloat(Number(clean)) : Number(clean)
      });
      index += text.length;
      continue;
    }

    const nameMatch = NAME_RE.exec(source.slice(index));
    if (nameMatch) {
      tokens.push({ kind: 'name', value: nameMatch[0] });
      index += nameMatch[0].length;
      continue;
    }

    const two = source.slice(index, index + 2);
    if (TWO_CHAR_OPS.has(two)) {
      tokens.push({ kind: 'op', value: two });
      index += 2;
      continue;
    }
    if (ONE_CHAR_OPS.has(char)) {
      tokens.push({ kind: 'op', value: char });
      index++;
      continue;
    }
    throw new DemoUnsupportedError(`无法识别的字符 ${char}`);
  }

  tokens.push({ kind: 'eof' });
  return tokens;
}

/* ============================ 格式化 ============================ */

/** f-string 的 {value:spec}：只支持常见格式说明符，其余如实报不支持 */
function formatValue(value: unknown, spec: string): string {
  const text = spec.trim();
  if (!text) return pyStr(value);

  let rest = text;
  let fill = ' ';
  let align = '';
  if (rest.length >= 2 && '<>^'.includes(rest[1])) {
    fill = rest[0];
    align = rest[1];
    rest = rest.slice(2);
  } else if (rest && '<>^'.includes(rest[0])) {
    align = rest[0];
    rest = rest.slice(1);
  }

  const match = /^([+\- ])?(0)?(\d+)?(?:\.(\d+))?([dfeE%gG])?$/.exec(rest);
  if (!match) throw new DemoUnsupportedError(`不支持的格式说明符 :${spec}`);
  const [, sign, zero, widthText, precisionText, type] = match;
  const width = widthText ? parseInt(widthText, 10) : 0;

  let body: string;
  if (!type || type === 's') {
    body = pyStr(value);
  } else if (!isNumber(value)) {
    throw new DemoRuntimeError(`格式说明符 :${spec} 只支持数字`);
  } else {
    const number = numValue(value);
    if (type === 'd') body = String(Math.trunc(number));
    else if (type === 'f') body = number.toFixed(precisionText ? parseInt(precisionText, 10) : 6);
    else if (type === '%') body = (number * 100).toFixed(precisionText ? parseInt(precisionText, 10) : 6) + '%';
    else if (type === 'e' || type === 'E') {
      const digits = precisionText ? parseInt(precisionText, 10) : 6;
      body = number.toExponential(digits);
      if (type === 'E') body = body.toUpperCase();
    } else body = String(number);
  }

  if (sign === '+' && isNumber(value) && numValue(value) >= 0) body = '+' + body;
  if (body.length >= width) return body;
  const padding = width - body.length;
  if (align === '<') return body + fill.repeat(padding);
  if (align === '^') {
    const left = Math.floor(padding / 2);
    return fill.repeat(left) + body + fill.repeat(padding - left);
  }
  if (align === '>' || (!align && isNumber(value))) {
    if (zero && !align) {
      const mark = body.startsWith('-') || body.startsWith('+') ? body[0] : '';
      return mark + '0'.repeat(padding) + (mark ? body.slice(1) : body);
    }
    return fill.repeat(padding) + body;
  }
  return body + fill.repeat(padding);
}

/* ============================ 解析 ============================ */

// Python 语法关键字：出现在表达式里说明用了演示引擎不支持的结构（不是未定义的变量）
const UNSUPPORTED_KEYWORDS = new Set([
  'lambda', 'for', 'if', 'elif', 'else', 'while', 'def', 'class', 'import', 'from',
  'return', 'yield', 'with', 'as', 'try', 'except', 'finally', 'raise', 'assert',
  'del', 'global', 'nonlocal', 'async', 'await', 'break', 'continue', 'pass'
]);

class Parser {
  private pos = 0;

  constructor(
    private readonly tokens: Token[],
    private readonly scope: DemoScope,
    private readonly builtins: DemoBuiltins
  ) {}

  parse(): unknown {
    const value = this.parseOr();
    const token = this.peek();
    if (token.kind !== 'eof') {
      throw new DemoUnsupportedError(token.kind === 'op' || token.kind === 'name' ? `不支持的运算符/语法 ${token.value}` : '表达式后还有多余内容');
    }
    return value;
  }

  /** 表达式片段（f-string 插值）复用同一套解析 */
  parseFragment(source: string): unknown {
    return new Parser(tokenize(source), this.scope, this.builtins).parse();
  }

  private peek(): Token {
    return this.tokens[this.pos];
  }

  private eatOp(op: string): boolean {
    const token = this.peek();
    if (token.kind === 'op' && token.value === op) {
      this.pos++;
      return true;
    }
    return false;
  }

  private expectOp(op: string): void {
    if (!this.eatOp(op)) throw new DemoUnsupportedError(`缺少 ${op}`);
  }

  private eatName(name: string): boolean {
    const token = this.peek();
    if (token.kind === 'name' && token.value === name) {
      this.pos++;
      return true;
    }
    return false;
  }

  private parseOr(): unknown {
    let left = this.parseAnd();
    while (this.eatName('or')) {
      const right = this.parseAnd();
      left = truthy(left) ? left : right;
    }
    return left;
  }

  private parseAnd(): unknown {
    let left = this.parseNot();
    while (this.eatName('and')) {
      const right = this.parseNot();
      left = truthy(left) ? right : left;
    }
    return left;
  }

  private parseNot(): unknown {
    if (this.eatName('not')) return !truthy(this.parseNot());
    return this.parseComparison();
  }

  private parseComparison(): unknown {
    const operands: unknown[] = [this.parseAdditive()];
    const ops: string[] = [];
    for (;;) {
      const token = this.peek();
      if (token.kind === 'op' && ['==', '!=', '<', '<=', '>', '>='].includes(token.value)) {
        this.pos++;
        ops.push(token.value);
        operands.push(this.parseAdditive());
        continue;
      }
      if (token.kind === 'name' && token.value === 'in') {
        this.pos++;
        ops.push('in');
        operands.push(this.parseAdditive());
        continue;
      }
      if (token.kind === 'name' && token.value === 'is') {
        this.pos++;
        ops.push(this.eatName('not') ? 'is not' : 'is');
        operands.push(this.parseAdditive());
        continue;
      }
      if (
        token.kind === 'name' &&
        token.value === 'not' &&
        this.tokens[this.pos + 1]?.kind === 'name' &&
        (this.tokens[this.pos + 1] as { value: string }).value === 'in'
      ) {
        this.pos += 2;
        ops.push('not in');
        operands.push(this.parseAdditive());
        continue;
      }
      break;
    }

    if (ops.length === 0) return operands[0];
    // Python 的链式比较：a < b < c 等价于 a < b and b < c
    for (let index = 0; index < ops.length; index++) {
      const left = operands[index];
      const right = operands[index + 1];
      let result: boolean;
      switch (ops[index]) {
        case '==': result = pyEquals(left, right); break;
        case '!=': result = !pyEquals(left, right); break;
        case '<':
        case '<=':
        case '>':
        case '>=': result = compareOrder(ops[index], left, right); break;
        case 'in': result = contains(right, left); break;
        case 'not in': result = !contains(right, left); break;
        case 'is':
        case 'is not': {
          const same = isNumber(left) && isNumber(right) ? numValue(left) === numValue(right) : left === right;
          result = ops[index] === 'is' ? same : !same;
          break;
        }
        default: result = false;
      }
      if (!result) return false;
    }
    return true;
  }

  private parseAdditive(): unknown {
    let left = this.parseMultiplicative();
    for (;;) {
      if (this.eatOp('+')) left = add(left, this.parseMultiplicative());
      else if (this.eatOp('-')) {
        const right = this.parseMultiplicative();
        left = add(left, negate(right));
      } else return left;
    }
  }

  private parseMultiplicative(): unknown {
    let left = this.parseUnary();
    for (;;) {
      if (this.eatOp('*')) left = multiply(left, this.parseUnary());
      else if (this.eatOp('/')) left = divide(left, this.parseUnary());
      else if (this.eatOp('//')) left = floorDivide(left, this.parseUnary());
      else if (this.eatOp('%')) left = modulo(left, this.parseUnary());
      else return left;
    }
  }

  private parseUnary(): unknown {
    if (this.eatOp('-')) return negate(this.parseUnary());
    if (this.eatOp('+')) return positive(this.parseUnary());
    return this.parsePower();
  }

  private parsePower(): unknown {
    const base = this.parsePostfix();
    if (this.eatOp('**')) return power(base, this.parseUnary());
    return base;
  }

  private parsePostfix(): unknown {
    let value = this.parsePrimary();
    for (;;) {
      if (this.eatOp('.')) {
        const name = this.peek();
        if (name.kind !== 'name') throw new DemoUnsupportedError('属性名缺失');
        this.pos++;
        const attribute = this.getAttribute(value, name.value);
        if (this.eatOp('(')) value = this.callValue(attribute, this.parseArgs(')'));
        else value = attribute;
        continue;
      }
      if (this.eatOp('(')) {
        value = this.callValue(value, this.parseArgs(')'));
        continue;
      }
      if (this.eatOp('[')) {
        value = this.parseIndex(value);
        continue;
      }
      return value;
    }
  }

  private parsePrimary(): unknown {
    const token = this.peek();
    if (token.kind === 'number' || token.kind === 'string') {
      this.pos++;
      return token.value;
    }
    if (token.kind === 'fstring') {
      this.pos++;
      return this.evaluateFString(token.value);
    }
    if (token.kind === 'name') {
      this.pos++;
      if (token.value === 'True') return true;
      if (token.value === 'False') return false;
      if (token.value === 'None') return null;
      if (UNSUPPORTED_KEYWORDS.has(token.value)) {
        throw new DemoUnsupportedError(`暂不支持 ${token.value} 语法`);
      }
      if (Object.prototype.hasOwnProperty.call(this.scope, token.value)) return this.scope[token.value];
      if (Object.prototype.hasOwnProperty.call(this.builtins, token.value)) return this.builtins[token.value];
      throw new DemoRuntimeError(`name '${token.value}' is not defined`);
    }
    if (this.eatOp('(')) {
      this.rejectComprehension(')');
      const value = this.parseOr();
      if (this.eatOp(',')) throw new DemoUnsupportedError('不支持元组字面量');
      this.expectOp(')');
      return value;
    }
    if (this.eatOp('[')) {
      this.rejectComprehension(']');
      const items = this.parseArgs(']');
      return items;
    }
    if (this.eatOp('{')) {
      this.rejectComprehension('}');
      return this.parseDict();
    }
    if (token.kind === 'op') throw new DemoUnsupportedError(`不支持的语法 ${token.value}`);
    throw new DemoUnsupportedError('表达式不完整');
  }

  /**
   * 列表/字典/生成器推导式：演示引擎按表达式逐个求值，无法绑定循环变量，
   * 必须在求值前识别出来按「不支持」报告，而不是报「name is not defined」。
   */
  private rejectComprehension(close: string): void {
    let depth = 0;
    for (let index = this.pos; index < this.tokens.length; index++) {
      const token = this.tokens[index];
      if (token.kind === 'op') {
        if (token.value === '(' || token.value === '[' || token.value === '{') {
          depth++;
          continue;
        }
        if (token.value === ')' || token.value === ']' || token.value === '}') {
          if (depth === 0) {
            if (token.value === close) return;
            return;
          }
          depth--;
          continue;
        }
        continue;
      }
      if (token.kind === 'name' && depth === 0 && token.value === 'for') {
        throw new DemoUnsupportedError('推导式 / 生成器表达式暂不支持');
      }
    }
  }

  private parseArgs(close: string): unknown[] {
    this.rejectComprehension(close);
    const items: unknown[] = [];
    if (this.eatOp(close)) return items;
    for (;;) {
      const token = this.peek();
      if (token.kind === 'name' && this.tokens[this.pos + 1]?.kind === 'op' && (this.tokens[this.pos + 1] as { value: string }).value === '=') {
        throw new DemoUnsupportedError('不支持关键字参数');
      }
      items.push(this.parseOr());
      if (this.eatOp(',')) {
        if (this.eatOp(close)) return items;
        continue;
      }
      this.expectOp(close);
      return items;
    }
  }

  private parseDict(): unknown {
    const result: Record<string, unknown> = Object.create(null);
    if (this.eatOp('}')) return result;
    for (;;) {
      const key = this.parseOr();
      if (typeof key !== 'string') throw new DemoUnsupportedError('字典键只支持字符串');
      this.expectOp(':');
      result[key] = this.parseOr();
      if (this.eatOp(',')) {
        if (this.eatOp('}')) return result;
        continue;
      }
      this.expectOp('}');
      return result;
    }
  }

  private parseIndex(target: unknown): unknown {
    const first = this.peek();
    const atColon = first.kind === 'op' && first.value === ':';
    const start = atColon ? undefined : this.parseOr();
    if (this.eatOp(':')) {
      const next = this.peek();
      const atStop = next.kind === 'op' && (next.value === ']' || next.value === ':');
      const stop = atStop ? undefined : this.parseOr();
      let step: unknown;
      if (this.eatOp(':')) step = this.parseOr();
      this.expectOp(']');
      return this.applySlice(target, start, stop, step);
    }
    this.expectOp(']');
    return this.applyIndex(target, start);
  }

  private applyIndex(target: unknown, index: unknown): unknown {
    if (Array.isArray(target) || typeof target === 'string') {
      const raw = needInteger(index, '索引');
      const length = target.length;
      const offset = raw < 0 ? length + raw : raw;
      if (offset < 0 || offset >= length) throw new DemoRuntimeError('index out of range');
      return target[offset];
    }
    if (isPlainObject(target)) {
      if (typeof index !== 'string') throw new DemoUnsupportedError('字典只支持字符串键索引');
      if (!Object.prototype.hasOwnProperty.call(target, index)) throw new DemoRuntimeError(`KeyError: ${pyQuote(index)}`);
      return target[index];
    }
    throw new DemoRuntimeError(`不支持索引：${pyStr(target)}`);
  }

  private applySlice(target: unknown, start: unknown, stop: unknown, step: unknown): unknown {
    if (!Array.isArray(target) && typeof target !== 'string') {
      throw new DemoRuntimeError(`不支持切片：${pyStr(target)}`);
    }
    if (step !== undefined && needInteger(step, '切片步长') !== 1) {
      throw new DemoUnsupportedError('切片暂不支持非 1 的步长');
    }
    const length = target.length;
    const normalize = (value: unknown, fallback: number): number => {
      if (value === undefined) return fallback;
      const raw = needInteger(value, '切片下标');
      return raw < 0 ? Math.max(length + raw, 0) : Math.min(raw, length);
    };
    const from = normalize(start, 0);
    const to = normalize(stop, length);
    return typeof target === 'string' ? target.slice(from, to) : target.slice(from, to);
  }

  private callValue(callee: unknown, args: unknown[]): unknown {
    if (typeof callee !== 'function') throw new DemoRuntimeError(`${pyStr(callee)} object is not callable`);
    return (callee as (...inner: unknown[]) => unknown)(...args);
  }

  private getAttribute(target: unknown, name: string): unknown {
    if (typeof target === 'string') {
      const method = stringMethod(target, name);
      if (method) return method;
    } else if (Array.isArray(target)) {
      const method = listMethod(target, name);
      if (method) return method;
    } else if (isPlainObject(target)) {
      if (Object.prototype.hasOwnProperty.call(target, name)) return target[name];
      const method = dictMethod(target, name);
      if (method) return method;
    }
    throw new DemoUnsupportedError(`不支持访问属性 .${name}`);
  }

  private evaluateFString(raw: string): string {
    let out = '';
    let index = 0;
    while (index < raw.length) {
      const char = raw[index];
      if (char === '{') {
        if (raw[index + 1] === '{') {
          out += '{';
          index += 2;
          continue;
        }
        let depth = 1;
        let cursor = index + 1;
        let quote = '';
        for (; cursor < raw.length; cursor++) {
          const inner = raw[cursor];
          if (quote) {
            if (inner === '\\') {
              cursor++;
              continue;
            }
            if (inner === quote) quote = '';
            continue;
          }
          if (inner === '"' || inner === "'") {
            quote = inner;
            continue;
          }
          if (inner === '{') depth++;
          else if (inner === '}') {
            depth--;
            if (depth === 0) break;
          }
        }
        if (cursor >= raw.length) throw new DemoUnsupportedError('f-string 花括号没有闭合');

        const body = raw.slice(index + 1, cursor);
        const colon = this.topLevelColon(body);
        let expression = colon < 0 ? body : body.slice(0, colon);
        const spec = colon < 0 ? '' : body.slice(colon + 1);
        let convert = '';
        if (expression.endsWith('!r')) {
          convert = 'r';
          expression = expression.slice(0, -2);
        } else if (expression.endsWith('!s')) {
          convert = 's';
          expression = expression.slice(0, -2);
        }
        const value = this.parseFragment(expression);
        const converted = convert === 'r' ? pyRepr(value) : convert === 's' ? pyStr(value) : value;
        out += formatValue(converted, spec);
        index = cursor + 1;
        continue;
      }
      if (char === '}') {
        if (raw[index + 1] === '}') {
          out += '}';
          index += 2;
          continue;
        }
        throw new DemoUnsupportedError('f-string 出现单独的 }');
      }
      if (char === '\\') {
        out += decodeEscape(raw[index + 1] ?? '');
        index += 2;
        continue;
      }
      out += char;
      index++;
    }
    return out;
  }

  /** f-string 内 body 的顶层冒号（跳过括号、字符串与 :: 切片） */
  private topLevelColon(body: string): number {
    let depth = 0;
    let quote = '';
    for (let index = 0; index < body.length; index++) {
      const char = body[index];
      if (quote) {
        if (char === '\\') {
          index++;
          continue;
        }
        if (char === quote) quote = '';
        continue;
      }
      if (char === '"' || char === "'") {
        quote = char;
        continue;
      }
      if (char === '(' || char === '[' || char === '{') depth++;
      else if (char === ')' || char === ']' || char === '}') depth--;
      else if (char === ':' && depth === 0) return index;
    }
    return -1;
  }
}

/* ============================ 方法表 ============================ */

function stringMethod(text: string, name: string): ((...args: unknown[]) => unknown) | null {
  switch (name) {
    case 'upper': return () => text.toUpperCase();
    case 'lower': return () => text.toLowerCase();
    case 'strip': return () => text.trim();
    case 'lstrip': return () => text.replace(/^\s+/, '');
    case 'rstrip': return () => text.replace(/\s+$/, '');
    case 'capitalize': return () => (text ? text[0].toUpperCase() + text.slice(1).toLowerCase() : '');
    case 'title': return () => text.replace(/\p{L}[\p{L}\p{N}]*/gu, (word) => word[0].toUpperCase() + word.slice(1).toLowerCase());
    case 'split': return (...args: unknown[]) => {
      if (args.length === 0) {
        const trimmed = text.trim();
        return trimmed ? trimmed.split(/\s+/) : [];
      }
      const sep = needString(args[0], 'split');
      return sep === '' ? [text] : text.split(sep);
    };
    case 'replace': return (...args: unknown[]) => {
      const [from, to] = args;
      return text.split(needString(from, 'replace')).join(needString(to, 'replace'));
    };
    case 'startswith': return (...args: unknown[]) => text.startsWith(needString(args[0], 'startswith'));
    case 'endswith': return (...args: unknown[]) => text.endsWith(needString(args[0], 'endswith'));
    case 'find': return (...args: unknown[]) => {
      const sub = needString(args[0], 'find');
      const start = args[1] === undefined ? 0 : needInteger(args[1], 'find');
      return text.indexOf(sub, start);
    };
    case 'count': return (...args: unknown[]) => {
      const sub = needString(args[0], 'count');
      if (!sub) throw new DemoRuntimeError('count 的子串不能为空');
      return text.split(sub).length - 1;
    };
    case 'join': return (...args: unknown[]) => needArray(args[0], 'join').map((item) => needString(item, 'join')).join(text);
    default: return null;
  }
}

function listMethod(items: unknown[], name: string): ((...args: unknown[]) => unknown) | null {
  switch (name) {
    case 'append': return (...args: unknown[]) => {
      if (args.length !== 1) throw new DemoRuntimeError('append 需要 1 个参数');
      items.push(args[0]);
      return null;
    };
    case 'pop': return (...args: unknown[]) => {
      if (items.length === 0) throw new DemoRuntimeError('pop from empty list');
      const index = args[0] === undefined ? items.length - 1 : needInteger(args[0], 'pop');
      const offset = index < 0 ? items.length + index : index;
      if (offset < 0 || offset >= items.length) throw new DemoRuntimeError('pop index out of range');
      return items.splice(offset, 1)[0];
    };
    case 'reverse': return () => {
      items.reverse();
      return null;
    };
    case 'sort': return () => {
      items.sort((a, b) => {
        if (isNumber(a) && isNumber(b)) return numValue(a) - numValue(b);
        if (typeof a === 'string' && typeof b === 'string') return a < b ? -1 : a > b ? 1 : 0;
        throw new DemoRuntimeError('list.sort 只支持全数字或全字符串');
      });
      return null;
    };
    case 'count': return (...args: unknown[]) => items.filter((item) => pyEquals(item, args[0])).length;
    case 'index': return (...args: unknown[]) => {
      const found = items.findIndex((item) => pyEquals(item, args[0]));
      if (found < 0) throw new DemoRuntimeError(`${pyStr(args[0])} is not in list`);
      return found;
    };
    default: return null;
  }
}

function dictMethod(target: Record<string, unknown>, name: string): ((...args: unknown[]) => unknown) | null {
  switch (name) {
    case 'get': return (...args: unknown[]) => {
      const key = needString(args[0], 'get');
      if (Object.prototype.hasOwnProperty.call(target, key)) return target[key];
      return args.length > 1 ? args[1] : null;
    };
    case 'keys': return () => Object.keys(target);
    case 'values': return () => Object.values(target);
    case 'items': return () => Object.entries(target);
    default: return null;
  }
}

/* ============================ 内建函数 ============================ */

export interface DemoOutputSink {
  write(text: string): void;
}

export function createDemoBuiltins(output?: DemoOutputSink): DemoBuiltins {
  const builtins: DemoBuiltins = {
    print: (...args: unknown[]) => {
      output?.write(args.map(pyStr).join(' '));
      return null;
    },
    input: () => {
      throw new DemoUnsupportedError('input()（演示引擎不支持交互输入）');
    },
    help: () => {
      output?.write('演示模式不支持 help；请使用真实 Python 引擎。');
      return null;
    },
    len: (value: unknown) => {
      if (typeof value === 'string' || Array.isArray(value)) return value.length;
      if (isPlainObject(value)) return Object.keys(value).length;
      throw new DemoRuntimeError(`object of type ${typeof value} has no len()`);
    },
    abs: (value: unknown) => Math.abs(needNumber(value, 'abs')),
    sum: (...args: unknown[]) => {
      const items = needArray(args[0], 'sum');
      let total = args[1] === undefined ? 0 : needNumber(args[1], 'sum');
      for (const item of items) total += needNumber(item, 'sum');
      return total;
    },
    min: (...args: unknown[]) => pickExtreme(args, -1),
    max: (...args: unknown[]) => pickExtreme(args, 1),
    sorted: (...args: unknown[]) => {
      const source = typeof args[0] === 'string' ? Array.from(args[0]) : needArray(args[0], 'sorted');
      const copy = [...source];
      copy.sort((a, b) => {
        if (isNumber(a) && isNumber(b)) return numValue(a) - numValue(b);
        if (typeof a === 'string' && typeof b === 'string') return a < b ? -1 : a > b ? 1 : 0;
        throw new DemoRuntimeError('sorted 只支持全数字或全字符串');
      });
      return copy;
    },
    list: (value: unknown) => {
      if (typeof value === 'string') return Array.from(value);
      return [...needArray(value, 'list')];
    },
    dict: () => ({}),
    int: (value: unknown, base?: unknown) => {
      if (typeof value === 'boolean') return value ? 1 : 0;
      if (typeof value === 'string') {
        const parsed = base === undefined ? Number(value.trim()) : parseInt(value.trim(), needInteger(base, 'int'));
        if (!Number.isFinite(parsed)) throw new DemoRuntimeError(`invalid literal for int(): ${pyQuote(value)}`);
        return Math.trunc(parsed);
      }
      return Math.trunc(needNumber(value, 'int'));
    },
    float: (value: unknown) => {
      if (typeof value === 'boolean') return new PyFloat(value ? 1 : 0);
      if (typeof value === 'string') {
        const parsed = Number(value.trim());
        if (!Number.isFinite(parsed)) throw new DemoRuntimeError(`could not convert string to float: ${pyQuote(value)}`);
        return new PyFloat(parsed);
      }
      return new PyFloat(needNumber(value, 'float'));
    },
    str: (value: unknown) => pyStr(value),
    repr: (value: unknown) => pyRepr(value),
    bool: (value: unknown) => truthy(value),
    round: (value: unknown, digits?: unknown) => pyRound(value, digits),
    range: (...args: unknown[]) => {
      if (args.length === 0 || args.length > 3) throw new DemoRuntimeError('range 需要 1 到 3 个参数');
      const numbers = args.map((arg) => needInteger(arg, 'range'));
      const [start, stop, step] = numbers.length === 1 ? [0, numbers[0], 1] : [numbers[0], numbers[1], numbers[2] ?? 1];
      if (step === 0) throw new DemoRuntimeError('range() arg 3 must not be zero');
      const out: number[] = [];
      if (step > 0) for (let i = start; i < stop; i += step) out.push(i);
      else for (let i = start; i > stop; i += step) out.push(i);
      return out;
    }
  };
  return builtins;
}

function pickExtreme(args: unknown[], direction: 1 | -1): unknown {
  const items = args.length === 1 && Array.isArray(args[0]) ? args[0] : args;
  if (items.length === 0) throw new DemoRuntimeError(`${direction > 0 ? 'max' : 'min'}() arg is an empty sequence`);
  const order = (a: unknown, b: unknown): number => {
    if (isNumber(a) && isNumber(b)) return numValue(a) - numValue(b);
    if (typeof a === 'string' && typeof b === 'string') return a < b ? -1 : a > b ? 1 : 0;
    throw new DemoRuntimeError(`${direction > 0 ? 'max' : 'min'} 不支持混合类型比较`);
  };
  let best = items[0];
  for (const item of items.slice(1)) {
    const result = order(item, best);
    if (direction > 0 ? result > 0 : result < 0) best = item;
  }
  return best;
}

/* ============================ 对外入口 ============================ */

export class DemoEvaluator {
  constructor(
    private readonly scope: DemoScope,
    private readonly builtins: DemoBuiltins = createDemoBuiltins()
  ) {}

  /** 求值一条表达式；不支持的语法抛 DemoUnsupportedError，运行错误抛 DemoRuntimeError */
  evaluate(source: string): unknown {
    const trimmed = source.trim();
    if (!trimmed) throw new DemoUnsupportedError('空表达式');
    return new Parser(tokenize(trimmed), this.scope, this.builtins).parse();
  }
}
