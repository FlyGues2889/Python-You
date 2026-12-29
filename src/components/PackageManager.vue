<script setup lang="ts">
import AppDialog from './AppDialog.vue';
import { ref, computed, onMounted, watch } from 'vue';
import { pythonRunner } from '../utils/pythonRunner';
import { ConsoleOutput, FSItem } from '../types';
import { useI18n } from '../utils/i18n';
import PageHeader from './PageHeader.vue';
import EmptyState from './selfComponents/emptyState.vue';
import {
  detectImportedPackages,
  getStoredInstalledPackages,
  saveInstalledPackages,
  addStoredInstalledPackage,
  removeStoredInstalledPackage,
  getRecentPackages,
  recordPackageInstall,
  type RecentPackage,
  type PackageEngine
} from '../utils/packageUtils';
import { addBackendTask, updateBackendTask, finishBackendTask } from '../utils/backendTasks';
import { nativePython } from '../utils/nativePython';
import { nativeApi } from '../utils/native';

const props = defineProps<{
  workspaceFiles?: FSItem[];
}>();

const emit = defineEmits<{
  (e: 'add-console-output', output: ConsoleOutput): void;
  (e: 'show-toast', msg: string): void;
}>();

const { t, tf, locale } = useI18n();
const customPackageName = ref('');
const filterQuery = ref('');
const installingSet = ref<Set<string>>(new Set());

const normalizeName = (name: string) => name.trim().toLowerCase().replace(/[_\s.]+/g, '-');

// 安装记录按引擎隔离：本机 pip 与 WASM 是两套环境，不能共用一份「已安装」
const engineKind = ref<PackageEngine>('pyodide');
// 已安装 = 应用自身的安装记录（只有安装/卸载会改），不从代码 import 推断
const installedSet = ref<Set<string>>(new Set());
// 工作区代码引用到的包：仅作提示，不参与已安装判定
const referencedPackages = ref<Set<string>>(new Set());

const reloadInstalled = async () => {
  engineKind.value = await pythonRunner.packageStorageEngine();
  installedSet.value = new Set(getStoredInstalledPackages(engineKind.value).map(normalizeName));
};

const syncPackages = async () => {
  await reloadInstalled();
  referencedPackages.value = new Set(detectImportedPackages(props.workspaceFiles || []).map(normalizeName));
  recentList.value = getRecentPackages();
};

// 三个页签：最近安装（本应用装过的，按时间倒序）/ 推荐安装（预设包中未装的）/ 已安装
const activePkgTab = ref<'recent' | 'recommended' | 'installed'>('recent');
// 页签内容首次访问时构建、之后常驻（配合 v-show 切换）：
// 每切一次都重建整张列表（已安装列表最大）会明显卡顿
const visitedPkgTabs = ref<Set<string>>(new Set(['recent']));
watch(activePkgTab, (tab) => {
  visitedPkgTabs.value.add(tab);
});
const recentList = ref<RecentPackage[]>(getRecentPackages());

const recentPackages = computed(() => {
  const q = filterQuery.value.trim().toLowerCase();
  return recentList.value
    .filter((pkg) => !q || pkg.name.toLowerCase().includes(q))
    .map((pkg) => ({ name: pkg.name, time: new Date(pkg.at).toLocaleString() }));
});

onMounted(() => {
  void syncPackages();
  void loadCatalog();
});

watch(
  () => props.workspaceFiles,
  () => {
    referencedPackages.value = new Set(detectImportedPackages(props.workspaceFiles || []).map(normalizeName));
  },
  { deep: true }
);

interface LockPackageInfo {
  version?: string;
  depends?: string[];
  imports?: string[];
  file_name?: string;
}

type CatalogSource = 'builtin' | 'pypi' | 'unsupported';

interface CatalogEntry {
  name: string;
  version?: string;
  descZh: string;
  descEn: string;
  source: CatalogSource;
  category: string;
  depends: string[];
}

// Pyodide 自带几百个包，目录直接从 pyodide-lock.json 生成；这里只补常用包的中文说明与分类
const CURATED: Record<string, { zh: string; en: string; category: string }> = {
  numpy: { zh: '用于多维数组科学计算的基础库。', en: 'Fundamental package for scientific computing with multi-dimensional arrays.', category: '数据处理' },
  pandas: { zh: '用于高性能数据分析和操作的结构（数据框）。', en: 'High-performance data analysis and manipulation structures (DataFrames).', category: '数据处理' },
  polars: { zh: '基于 Rust 的高性能数据框库。', en: 'Fast DataFrame library backed by Rust.', category: '数据处理' },
  pyarrow: { zh: 'Apache Arrow 的 Python 绑定。', en: 'Python bindings for Apache Arrow.', category: '数据处理' },
  openpyxl: { zh: '读写 Excel .xlsx 文件。', en: 'Read and write Excel .xlsx files.', category: '数据处理' },
  matplotlib: { zh: '用于创建静态、动画和交互式可视化的综合库。', en: 'Comprehensive library for creating static, animated, and interactive visualizations.', category: '绘图' },
  seaborn: { zh: '基于 matplotlib 的统计绘图库。', en: 'Statistical data visualization built on matplotlib.', category: '绘图' },
  plotly: { zh: '交互式图表库，可导出 HTML。', en: 'Interactive graphing library.', category: '绘图' },
  bokeh: { zh: '浏览器端交互式可视化库。', en: 'Interactive visualization for modern browsers.', category: '绘图' },
  altair: { zh: '声明式统计可视化库。', en: 'Declarative statistical visualization.', category: '绘图' },
  pillow: { zh: '图像处理库（PIL 分支）。', en: 'Imaging library (Pillow fork of PIL).', category: '绘图' },
  imageio: { zh: '读写图像与视频数据。', en: 'Read and write image and video data.', category: '绘图' },
  scipy: { zh: '用于优化、积分、插值、线性代数和统计的算法库。', en: 'Algorithms for optimization, integration, interpolation, linear algebra, and statistics.', category: '科学计算' },
  sympy: { zh: '用于符号数学和计算机代数系统的 Python 库。', en: 'Python library for symbolic mathematics and computer algebra systems.', category: '科学计算' },
  'scikit-learn': { zh: '用于预测数据分析和机器学习的简单高效工具。', en: 'Simple and efficient tools for predictive data analysis and machine learning.', category: '科学计算' },
  statsmodels: { zh: '统计建模与计量经济学工具。', en: 'Statistical modeling and econometrics.', category: '科学计算' },
  networkx: { zh: '图与网络分析。', en: 'Graph and network analysis.', category: '科学计算' },
  'opencv-python': { zh: '计算机视觉库 OpenCV。', en: 'OpenCV computer vision bindings.', category: '科学计算' },
  geopandas: { zh: '地理空间数据框。', en: 'Geospatial DataFrame library.', category: '科学计算' },
  shapely: { zh: '平面几何运算。', en: 'Planar geometry operations.', category: '科学计算' },
  requests: { zh: '常用 HTTP 客户端。', en: 'Popular HTTP client.', category: '网络' },
  httpx: { zh: '支持同步/异步的 HTTP 客户端。', en: 'Sync and async HTTP client.', category: '网络' },
  aiohttp: { zh: '异步 HTTP 客户端与服务端。', en: 'Async HTTP client and server.', category: '网络' },
  fastapi: { zh: '高性能 Web API 框架。', en: 'High-performance API framework.', category: '网络' },
  pydantic: { zh: '数据校验与设置管理。', en: 'Data validation and settings management.', category: '网络' },
  flask: { zh: '轻量 Web 框架。', en: 'Lightweight web framework.', category: '网络' },
  'requests-mock': { zh: 'requests 的测试替身，可在离线环境模拟 HTTP 响应。', en: 'Mock transport for requests; simulate HTTP responses offline.', category: '网络' },
  'pyodide-http': { zh: '让 urllib3 / requests 在 Pyodide 里联网的兼容层。', en: 'HTTP compatibility layer for urllib3 and requests in Pyodide.', category: '网络' },
  beautifulsoup4: { zh: 'HTML / XML 解析。', en: 'HTML and XML parsing.', category: '文本' },
  lxml: { zh: '高性能 XML / HTML 处理。', en: 'High-performance XML and HTML processing.', category: '文本' },
  nltk: { zh: '自然语言处理工具包。', en: 'Natural language toolkit.', category: '文本' },
  rich: { zh: '终端富文本与表格。', en: 'Rich text and tables in the terminal.', category: '文本' },
  sqlalchemy: { zh: 'SQL 工具包与 ORM。', en: 'SQL toolkit and ORM.', category: '数据库' },
  pymongo: { zh: 'MongoDB 客户端。', en: 'MongoDB driver.', category: '数据库' },
  pytest: { zh: '测试框架。', en: 'Testing framework.', category: '工具' },
  ipython: { zh: '增强的交互式 Python。', en: 'Enhanced interactive Python.', category: '工具' },
  tqdm: { zh: '进度条。', en: 'Progress bars.', category: '工具' }
};

// 需要本机 Python 的包：C 扩展 / 原生库 / 系统 socket、子进程，WASM 里装不了
const UNSUPPORTED: Record<string, { zh: string; en: string }> = {
  torch: { zh: 'PyTorch 深度学习框架（需要原生库）。', en: 'PyTorch deep learning framework (requires native libraries).' },
  tensorflow: { zh: 'TensorFlow 深度学习框架（需要原生库）。', en: 'TensorFlow deep learning framework (requires native libraries).' },
  jax: { zh: 'JAX 数值计算框架（需要原生库）。', en: 'JAX numerical computing framework (requires native libraries).' },
  pygame: { zh: '游戏与多媒体库（依赖 SDL 与窗口系统）。', en: 'Games and multimedia (requires SDL and a window system).' },
  psycopg2: { zh: 'PostgreSQL 驱动（C 扩展 + 原生 socket）。', en: 'PostgreSQL driver (C extension and raw sockets).' },
  redis: { zh: 'Redis 客户端（需要原生 socket）。', en: 'Redis client (requires raw sockets).' },
  numba: { zh: 'JIT 编译器（依赖 LLVM）。', en: 'JIT compiler (requires LLVM).' },
  cython: { zh: 'C 扩展编译工具链。', en: 'C extension build toolchain.' },
  tkinter: { zh: 'Tk 图形界面（WASM 里没有窗口系统）。', en: 'Tk GUI (no window system in WASM).' },
  onnxruntime: { zh: 'ONNX 推理引擎（需要原生库）。', en: 'ONNX inference engine (requires native libraries).' },
  gdal: { zh: '地理空间数据处理（需要原生库）。', en: 'Geospatial data processing (requires native libraries).' },
  pymysql: { zh: 'MySQL 客户端（需要原生 socket）。', en: 'MySQL client (requires raw sockets).' }
};

// 「推荐安装」默认展示的常用包；搜索时自动扩展到 lock 里的全部条目
const RECOMMENDED = [
  'numpy', 'pandas', 'matplotlib', 'seaborn', 'scipy', 'scikit-learn', 'sympy', 'statsmodels',
  'networkx', 'polars', 'pyarrow', 'openpyxl', 'pillow', 'plotly', 'bokeh', 'altair', 'imageio',
  'opencv-python', 'geopandas', 'requests', 'httpx', 'aiohttp', 'beautifulsoup4', 'lxml', 'nltk',
  'sqlalchemy', 'pymongo', 'fastapi', 'pydantic', 'rich', 'tqdm', 'pytest', 'ipython',
  'requests-mock', 'flask'
];

const SEARCH_LIMIT = 120;

const lockPackages = ref<Record<string, LockPackageInfo>>({});
const catalogLoaded = ref(false);

const loadCatalog = async () => {
  try {
    const response = await fetch(`${import.meta.env.BASE_URL}pyodide/pyodide-lock.json`, { cache: 'no-cache' });
    if (response.ok) {
      const data = await response.json();
      if (data?.packages && typeof data.packages === 'object') {
        lockPackages.value = data.packages;
      }
    }
  } catch {
    // 拿不到 lock（离线 / 非标准部署）时退化成手写目录，搜索功能仍然可用
  } finally {
    catalogLoaded.value = true;
  }
};

const catalog = computed(() => {
  const map = new Map<string, CatalogEntry>();
  const put = (entry: CatalogEntry) => {
    const key = normalizeName(entry.name);
    const existing = map.get(key);
    // lock 里可能存在 pillow / Pillow 两条重复项，优先保留名字本身就是规范形式的那条
    if (existing && existing.name.toLowerCase() === key) return;
    map.set(key, entry);
  };

  for (const [key, pkg] of Object.entries(lockPackages.value)) {
    const custom = CURATED[key.toLowerCase()];
    put({
      name: key,
      version: pkg.version,
      descZh: custom?.zh || tf('pkgBuiltinDescription', { version: pkg.version || '' }),
      descEn: custom?.en || t('pkgBuiltinDescriptionNoVersion'),
      source: 'builtin',
      category: custom?.category || '其他',
      depends: pkg.depends || []
    });
  }

  for (const [name, info] of Object.entries(CURATED)) {
    if (map.has(normalizeName(name))) continue;
    put({ name, descZh: info.zh, descEn: info.en, source: 'pypi', category: info.category, depends: [] });
  }

  for (const [name, info] of Object.entries(UNSUPPORTED)) {
    put({ name, descZh: info.zh, descEn: info.en, source: 'unsupported', category: '不支持', depends: [] });
  }

  return map;
});

const findEntry = (name: string): CatalogEntry | undefined => catalog.value.get(normalizeName(name));

const recommendedPackages = computed(() =>
  RECOMMENDED.map((name) => findEntry(name)).filter((entry): entry is CatalogEntry => !!entry)
);

const isInstalled = (name: string) => installedSet.value.has(normalizeName(name));

function packageDescription(pkg: { descZh: string; descEn: string }) {
  return locale.value === 'zh' ? pkg.descZh : pkg.descEn;
}

function matchesQuery(pkg: { name: string; descZh: string; descEn: string; category?: string }) {
  const q = filterQuery.value.trim().toLowerCase();
  if (!q) return true;
  return (
    pkg.name.toLowerCase().includes(q) ||
    pkg.descZh.toLowerCase().includes(q) ||
    pkg.descEn.toLowerCase().includes(q) ||
    (pkg.category || '').toLowerCase().includes(q)
  );
}

function sourceLabel(pkg: CatalogEntry) {
  return t(pkg.source === 'builtin'
    ? 'pkgSourceBuiltin'
    : pkg.source === 'pypi'
      ? 'pkgSourcePypi'
      : 'pkgSourceUnsupported');
}

function packageVersionText(pkg: CatalogEntry) {
  return pkg.version ? `v${pkg.version}` : '';
}

// 「已安装」默认只显示与本应用相关的包：经本应用安装过（最近安装记录）或工作区代码 import 过。
// 其余（发行版预装、被其他依赖顺带装上的）视为环境自带，默认隐藏——扫描 conda 这类环境时列表不会上百项
const showBuiltin = ref(false);

const relatedInstalledNames = computed(() => {
  const names = new Set(recentList.value.map((pkg) => normalizeName(pkg.name)));
  for (const name of referencedPackages.value) names.add(normalizeName(name));
  return names;
});

const isRelatedInstalled = (name: string) => relatedInstalledNames.value.has(normalizeName(name));

const installedEntries = computed<CatalogEntry[]>(() =>
  Array.from(installedSet.value).map((name) =>
    findEntry(name) || {
      name,
      descZh: `已安装扩展包 '${name}'`,
      descEn: `Installed extension package '${name}'`,
      source: 'builtin',
      category: '',
      depends: []
    }
  )
);

const installedPackages = computed(() =>
  installedEntries.value.filter(
    (pkg) => matchesQuery(pkg) && (showBuiltin.value || isRelatedInstalled(pkg.name))
  )
);

// 被默认隐藏的已安装包数量：用于空态提示（列表空不代表真的没装）
const hiddenInstalledCount = computed(() =>
  installedEntries.value.filter((pkg) => matchesQuery(pkg) && !isRelatedInstalled(pkg.name)).length
);

// 未搜索时只展示推荐清单；一旦输入关键词，就搜索 lock 里的全部包 + PyPI 扩展
const availablePackages = computed(() => {
  const query = filterQuery.value.trim();
  const pool = query
    ? Array.from(catalog.value.values())
        .filter(matchesQuery)
        .sort((a, b) => a.name.localeCompare(b.name))
        .slice(0, SEARCH_LIMIT)
    : recommendedPackages.value;
  return pool.filter((pkg) => !isInstalled(pkg.name));
});

const searchTruncated = computed(() => {
  if (!filterQuery.value.trim()) return false;
  return Array.from(catalog.value.values()).filter((pkg) => matchesQuery(pkg) && !isInstalled(pkg.name)).length > SEARCH_LIMIT;
});

// 安装失败提示（FR-5.3：页面内联错误 + Toast，不静默无声）
const installError = ref('');

// NFR-5.3：安装前确认（包名 + 来源 + 风险），确认后才真正执行
const pendingInstall = ref<string | null>(null);

const requestInstall = (pkgName: string) => {
  const cleanName = pkgName.trim();
  const key = normalizeName(cleanName);
  if (!key || installingSet.value.has(key)) return;
  if (findEntry(key)?.source === 'unsupported') {
    emit('show-toast', t('pkgUnsupportedHint'));
    return;
  }
  pendingInstall.value = cleanName;
};

const installTargetText = computed(() => {
  const name = pendingInstall.value || '';
  if (nativePython.supported && nativePython.enabled && nativePython.versions.value.length > 0) {
    return tf('pkgConfirmTargetLocal', { name });
  }
  return findEntry(name)?.source === 'pypi'
    ? tf('pkgConfirmTargetPypi', { name })
    : tf('pkgConfirmTargetWasm', { name });
});

const handleConfirmInstall = async () => {
  const cleanName = pendingInstall.value;
  pendingInstall.value = null;
  if (cleanName) await handleInstall(cleanName);
};

const handleInstall = async (pkgName: string) => {
  const displayName = pkgName.trim();
  const cleanName = normalizeName(displayName);
  if (!cleanName || installingSet.value.has(cleanName)) return;
  if (findEntry(cleanName)?.source === 'unsupported') {
    emit('show-toast', t('pkgUnsupportedHint'));
    return;
  }

  installError.value = '';
  installingSet.value.add(cleanName);

  // FR-5.6：安装任务登记到标题栏后台指示区，进度随 pip 输出实时更新
  const taskId = `install-pkg-${cleanName}`;
  addBackendTask(taskId, tf('statusInstallingPkg', { name: displayName }));
  const ok = await pythonRunner.loadPackage(displayName, (out) => {
    emit('add-console-output', out);
  }, (progress) => {
    updateBackendTask(taskId, { progress });
  });
  finishBackendTask(taskId, ok ? 'done' : 'failed');

  if (ok) {
    // 安装后引擎可能刚从「未初始化」切到 Pyodide，按最终引擎写入记录
    engineKind.value = await pythonRunner.packageStorageEngine();
    installedSet.value = new Set(addStoredInstalledPackage(cleanName, engineKind.value).map(normalizeName));
    recordPackageInstall(cleanName);
    recentList.value = getRecentPackages();
    customPackageName.value = '';
  } else {
    // 失败：错误详情已进终端面板，页面内联摘要 + Toast 双重反馈
    const msg = tf('pkgInstallFailedMsg', { name: cleanName });
    installError.value = msg;
    emit('show-toast', msg);
    customPackageName.value = '';
  }
  installingSet.value.delete(cleanName);
};

// 扫描本机包列表时的占位指示器：立即显示，并保证至少停留 0.5s——
// 既不会因为太快而"闪一下"，也不会在慢操作期间让列表空着像卡住
const packagesLoading = ref(false);
const PACKAGES_LOADING_MIN_MS = 1000;
let packagesLoadingStartedAt = 0;
let packagesLoadingTimer: ReturnType<typeof setTimeout> | null = null;

const beginPackagesLoading = () => {
  if (packagesLoadingTimer !== null) {
    clearTimeout(packagesLoadingTimer);
    packagesLoadingTimer = null;
  }
  packagesLoadingStartedAt = Date.now();
  packagesLoading.value = true;
};

const endPackagesLoading = () => {
  const remaining = Math.max(0, PACKAGES_LOADING_MIN_MS - (Date.now() - packagesLoadingStartedAt));
  if (remaining === 0) {
    packagesLoading.value = false;
    return;
  }
  if (packagesLoadingTimer !== null) clearTimeout(packagesLoadingTimer);
  packagesLoadingTimer = setTimeout(() => {
    packagesLoading.value = false;
    packagesLoadingTimer = null;
  }, remaining);
};

// 手动扫描本机已安装的包：并入已安装列表（仅本机引擎可枚举，其余引擎说明原因）
const handleRefreshPackages = async () => {
  const taskId = 'scan-packages';
  addBackendTask(taskId, t('statusScanningPackages'));
  beginPackagesLoading();
  try {
    const found = await pythonRunner.scanInstalledPackages();
    if (!found) {
      emit('show-toast', t('scanPackagesUnsupported'));
      return;
    }
    engineKind.value = 'native';
    installedSet.value = new Set([...installedSet.value, ...Array.from(found).map(normalizeName)]);
    saveInstalledPackages(Array.from(installedSet.value), engineKind.value);
    emit('show-toast', tf('scanPackagesDone', { count: String(found.size) }));
  } finally {
    endPackagesLoading();
    finishBackendTask(taskId);
  }
};

// 从本地文件安装扩展包（wheel / sdist）：仅本机引擎可用，安装后并入已安装列表
const handleImportPackage = async () => {
  const path = await nativeApi.pickFile([
    { name: t('pythonInstallerFilter'), extensions: ['whl', 'gz', 'zip', 'tar'] }
  ]);
  if (!path) return;
  const fileName = path.split(/[\\/]/).pop() || path;

  const taskId = `install-file-${fileName}`;
  addBackendTask(taskId, tf('statusInstallingPkg', { name: fileName }));
  const ok = await pythonRunner.installPackageFile(path, fileName, (out) => {
    emit('add-console-output', out);
  }, (progress) => {
    updateBackendTask(taskId, { progress });
  });
  finishBackendTask(taskId, ok ? 'done' : 'failed');

  if (ok) {
    // 轮子文件名形如 包名-版本-...，取第一段作为包名并入已装列表
    const distName = normalizeName(fileName.replace(/\.(whl|tar\.gz|zip)$/i, '').split('-')[0]);
    if (distName) {
      engineKind.value = await pythonRunner.packageStorageEngine();
      installedSet.value = new Set(addStoredInstalledPackage(distName, engineKind.value).map(normalizeName));
      recordPackageInstall(distName);
      recentList.value = getRecentPackages();
    }
    emit('show-toast', tf('importPkgInstalled', { name: fileName }));
  } else {
    emit('show-toast', tf('pkgInstallFailedMsg', { name: fileName }));
  }
};

// 卸载：本机引擎走真实 pip 卸载；其他引擎只能移出应用记录（FR-5.4，结果如实告知）
const handleUninstall = async (pkgName: string) => {
  const cleanName = pkgName.trim();
  if (!cleanName) return;
  // 引擎可能刚就绪（本机检测 / Pyodide 初始化），按当前真实引擎决定卸载路径与记录
  engineKind.value = await pythonRunner.packageStorageEngine();

  const taskId = `uninstall-pkg-${cleanName}`;
  addBackendTask(taskId, tf('statusUninstallingPkg', { name: cleanName }));
  const result = await pythonRunner.uninstallPackage(cleanName, (out) => {
    emit('add-console-output', out);
  }, (progress) => {
    updateBackendTask(taskId, { progress });
  });
  finishBackendTask(taskId, result === 'failed' ? 'failed' : 'done');

  if (result === 'failed') {
    // 真实卸载失败：保留在已安装列表，等用户看终端输出
    emit('show-toast', tf('pkgUninstallFailedMsg', { name: cleanName }));
    return;
  }
  installedSet.value = new Set(removeStoredInstalledPackage(normalizeName(cleanName), engineKind.value).map(normalizeName));
  emit('show-toast', result === 'done'
    ? tf('pkgUninstalledReal', { name: cleanName })
    : tf('pkgUninstalledListOnlyToast', { name: cleanName }));
};
</script>

<template>
  <m3e-content-pane class="package-manager-container">
    <!-- Top Header -->
    <PageHeader :title="t('pkgTitle')" :subtitle="t('pkgSubtitle')" />

    <!-- Custom Package Install Bar (Placed Below Header) -->
    <div class="install-section">
      <div class="install-bar-card">
        <div class="input-flex-grow">
          <m3e-search-bar clearable @clear="customPackageName = ''; filterQuery = ''">
            <span slot="leading" class="material-symbols-rounded">search</span>
            <input slot="input" v-model="customPackageName" :placeholder="t('pkgSearchPlaceholder')"
              @input="filterQuery = customPackageName" @keydown.enter.prevent="requestInstall(customPackageName)" />
          </m3e-search-bar>
        </div>
        <m3e-button variant="filled" size="small" :disabled="installingSet.has(customPackageName.trim().toLowerCase()) || !customPackageName.trim()"
          @click="requestInstall(customPackageName)">
          <span slot="icon" class="material-symbols-rounded">download</span>
          {{ installingSet.has(customPackageName.trim().toLowerCase()) ? t('installing') : t('installPkg') }}
        </m3e-button>
        <!-- 扫描已安装的扩展包 / 从本地文件安装（.whl / .tar.gz），与相邻按钮各留 4dp 间隔 -->
        <m3e-icon-button class="pkg-icon-btn" size="extra-small" :title="t('refreshPackagesTooltip')"
          @click="handleRefreshPackages">
          <span class="material-symbols-rounded">refresh</span>
        </m3e-icon-button>
        <m3e-icon-button v-if="nativeApi.available()" class="pkg-icon-btn" size="extra-small" :title="t('importPkgTooltip')"
          @click="handleImportPackage">
          <span class="material-symbols-rounded">upload_file</span>
        </m3e-icon-button>
      </div>
      <p v-if="installError" class="install-error">{{ installError }}</p>
    </div>

    <!-- 包列表：m3e-tabs 三档切换（最近安装 / 推荐安装 / 已安装），不再用卡片分组 -->
    <m3e-tabs class="pkg-tabs density-3" variant="primary">
      <m3e-tab selected for="pkg-recent" @click="activePkgTab = 'recent'">
        {{ t('pkgTabRecent') }}
      </m3e-tab>
      <m3e-tab for="pkg-recommended" @click="activePkgTab = 'recommended'">
        {{ t('pkgTabRecommended') }}
      </m3e-tab>
      <m3e-tab for="pkg-installed" @click="activePkgTab = 'installed'">
        {{ t('pkgTabInstalled') }}
      </m3e-tab>

      <!-- 最近安装（本应用装过的，按时间倒序） -->
      <m3e-tab-panel id="pkg-recent">
        <div v-if="visitedPkgTabs.has('recent')" v-show="activePkgTab === 'recent'" class="pkg-tab-body">
          <div class="pkg-tab-summary">
            <m3e-badge class="count-tag">{{ tf('pkgCountText', { count: recentPackages.length }) }}</m3e-badge>
          </div>
          <div v-if="packagesLoading" class="pkg-loading">
            <m3e-loading-indicator></m3e-loading-indicator>
            <span>{{ t('pkgListLoading') }}</span>
          </div>
          <template v-else>
            <m3e-list v-if="recentPackages.length > 0" variant="segmented">
              <m3e-list-item v-for="pkg in recentPackages" :key="pkg.name">
                <span slot="leading" class="material-symbols-rounded">extension</span>
                {{ pkg.name }}
                <span slot="supporting-text">{{ tf('pkgInstalledAt', { time: pkg.time }) }}</span>
                <div slot="trailing" class="item-actions">
                  <m3e-button v-if="!isInstalled(pkg.name)" variant="filled" size="extra-small"
                    @click="requestInstall(pkg.name)">
                    <span slot="icon" class="material-symbols-rounded">download</span>
                    {{ t('loadPkg') }}
                  </m3e-button>
                </div>
              </m3e-list-item>
            </m3e-list>
            <EmptyState v-else icon="history" :text="t('pkgRecentEmpty')" />
          </template>
        </div>
      </m3e-tab-panel>

      <!-- 推荐安装（预设包中尚未安装的） -->
      <m3e-tab-panel id="pkg-recommended">
        <div v-if="visitedPkgTabs.has('recommended')" v-show="activePkgTab === 'recommended'" class="pkg-tab-body">
          <div class="pkg-tab-summary">
            <m3e-badge class="count-tag">{{ tf('pkgCountText', { count: availablePackages.length }) }}</m3e-badge>
            <span v-if="filterQuery.trim() && catalogLoaded && Object.keys(lockPackages).length > 0" class="pkg-catalog-hint">
              {{ tf('pkgSearchHint', { count: String(Object.keys(lockPackages).length) }) }}
            </span>
          </div>
          <div v-if="packagesLoading" class="pkg-loading">
            <m3e-loading-indicator></m3e-loading-indicator>
            <span>{{ t('pkgListLoading') }}</span>
          </div>
          <template v-else>
            <m3e-list v-if="availablePackages.length > 0" variant="segmented">
              <m3e-list-item v-for="pkg in availablePackages" :key="pkg.name">
                <span slot="leading" class="material-symbols-rounded">extension</span>
                <span class="pkg-name-line">
                  {{ pkg.name }}
                  <span class="pkg-source" :class="`is-${pkg.source}`">{{ sourceLabel(pkg) }}</span>
                  <span v-if="pkg.version" class="pkg-version">{{ packageVersionText(pkg) }}</span>
                </span>
                <span slot="supporting-text">{{ packageDescription(pkg) }}</span>
                <div slot="trailing" class="item-actions">
                  <span v-if="referencedPackages.has(normalizeName(pkg.name))" class="pkg-ref-tag">{{ t('pkgReferencedHint') }}</span>
                  <m3e-button v-if="pkg.source !== 'unsupported'" variant="filled" size="extra-small"
                    :disabled="installingSet.has(normalizeName(pkg.name))" @click="requestInstall(pkg.name)">
                    <span slot="icon" class="material-symbols-rounded">download</span>
                    {{ installingSet.has(normalizeName(pkg.name)) ? t('installing') : t('loadPkg') }}
                  </m3e-button>
                  <span v-else class="pkg-unsupported" :title="t('pkgUnsupportedHint')">
                    {{ t('pkgSourceUnsupported') }}
                  </span>
                </div>
              </m3e-list-item>
            </m3e-list>
            <EmptyState v-else icon="inventory_2" :text="t('pkgNoAvailable')" />
            <p v-if="searchTruncated" class="pkg-catalog-hint pkg-search-truncated">
              {{ tf('pkgSearchTruncated', { count: String(SEARCH_LIMIT) }) }}
            </p>
          </template>
        </div>
      </m3e-tab-panel>

      <!-- 已安装 -->
      <m3e-tab-panel id="pkg-installed">
        <div v-if="visitedPkgTabs.has('installed')" v-show="activePkgTab === 'installed'" class="pkg-tab-body">
          <div class="pkg-tab-summary">
            <m3e-button variant="text" size="extra-small" @click="showBuiltin = !showBuiltin">
              <span slot="icon" class="material-symbols-rounded">{{ showBuiltin ? 'visibility_off' : 'visibility'
                }}</span>
              {{ showBuiltin ? t('pkgHideBuiltin') : t('pkgShowBuiltin') }}
            </m3e-button>
            <m3e-badge class="count-tag">{{ tf('pkgCountText', { count: installedPackages.length }) }}</m3e-badge>
          </div>
          <div v-if="packagesLoading" class="pkg-loading">
            <m3e-loading-indicator></m3e-loading-indicator>
            <span>{{ t('pkgListLoading') }}</span>
          </div>
          <template v-else>
            <m3e-list v-if="installedPackages.length > 0" variant="segmented">
              <m3e-list-item v-for="pkg in installedPackages" :key="pkg.name">
                <span slot="leading" class="material-symbols-rounded">extension</span>
                <span class="pkg-name-line">
                  {{ pkg.name }}
                  <span v-if="pkg.version" class="pkg-version">{{ packageVersionText(pkg) }}</span>
                  <span v-if="pkg.source === 'pypi'" class="pkg-source is-pypi">{{ sourceLabel(pkg) }}</span>
                </span>
                <span slot="supporting-text">{{ packageDescription(pkg) }}</span>
                <div slot="trailing" class="item-actions">
                  <m3e-button variant="outlined" size="extra-small" @click="handleUninstall(pkg.name)">
                    <span slot="icon" class="material-symbols-rounded">delete</span>
                    {{ t('uninstall') }}
                  </m3e-button>
                </div>
              </m3e-list-item>
            </m3e-list>
            <EmptyState v-else icon="extension_off"
              :text="hiddenInstalledCount > 0 ? t('pkgInstalledAllHidden') : t('pkgNoInstalled')" />
          </template>
        </div>
      </m3e-tab-panel>
    </m3e-tabs>

    <!-- 安装确认（NFR-5.3）：包名、来源与风险提示 -->
    <AppDialog :open="!!pendingInstall" @cancel="pendingInstall = null" @closed="pendingInstall = null">
      <template #header>
        <span class="pkg-dialog-title-row">
          <span class="material-symbols-rounded pkg-dialog-icon">download</span>
          <span class="pkg-dialog-title">{{ t('pkgConfirmTitle') }}</span>
        </span>
      </template>
      <p class="pkg-dialog-desc">{{ installTargetText }}</p>
      <p class="pkg-dialog-desc is-risk">{{ t('pkgConfirmRisk') }}</p>
      <template #actions>
        <div class="pkg-dialog-actions">
          <m3e-button variant="text" size="small" @click="pendingInstall = null">{{ t('cancel') }}</m3e-button>
          <m3e-button variant="filled" size="small" @click="handleConfirmInstall">{{ t('pkgConfirmInstall') }}
          </m3e-button>
        </div>
      </template>
    </AppDialog>
  </m3e-content-pane>
</template>

<style scoped>
.package-manager-container {
  height: 100%;
  /* 与 REPL 终端卡片一致：surface 色卡片充满整个页面，留 12px 外边距与 10px 圆角；
     背景/圆角/内边距由 m3e-content-pane 的 shadow 内元素绘制，经变量控制 */
  margin: 0 12px 12px;
  --m3e-content-pane-container-shape: 12px; /* CornerMedium，与其余主面板一致 */
  --m3e-content-pane-container-color: var(--surface-color);
  --m3e-content-pane-container-padding: 2rem;
}

/* 与设置界面一致：内容列居中（72rem 最大宽 + 左右自动外边距） */
.install-section {
  margin-bottom: 1.5rem;
  max-width: 72rem;
  margin-left: auto;
  margin-right: auto;
  width: 100%;
}

.install-bar-card {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 4px 0;
}

.pkg-icon-btn {
  margin-left: 4px;
}

.input-flex-grow {
  flex: 1;
  min-width: 0;
}

.install-error {
  margin: 6px 0 0;
  font-size: 0.8125rem;
  color: var(--error);
}

/* 页签容器：与设置界面一致的居中列宽 */
.pkg-tabs {
  max-width: 72rem;
  margin-left: auto;
  margin-right: auto;
  width: 100%;
}

/* density-3 只用来压紧页签条本身。--md-sys-density-scale 是会继承的 CSS 变量，
   而页签面板是 m3e-tabs 的子元素，不重置就会漏进面板：里面 32px 的 extra-small
   按钮会被压成 20px（图标 24px 塞不下），列表里的操作按钮高度因此不正常。 */
.pkg-tabs m3e-tab-panel {
  --md-sys-density-scale: 0;
}

.pkg-tab-body {
  display: flex;
  flex-direction: column;
  padding-top: 8px;
}

.pkg-tab-summary {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
  padding: 0 4px 4px;
}

/* 慢操作（扫描本机包列表）时的占位指示器，避免列表空着让人以为卡住 */
.pkg-loading {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  padding: 48px 0;
  font-size: 0.8125rem;
  color: var(--text-tertiary);
}

/* 分区计数统一走 m3e-badge，保持与其它分类计数同一形态 */
.count-tag {
  --m3e-badge-container-color: var(--surface-variant);
  --m3e-badge-color: var(--text-secondary);
  --m3e-badge-medium-size: 18px;
  --m3e-badge-medium-font-size: 0.75rem;
  --m3e-badge-medium-font-weight: 500;
  vertical-align: middle;
}

.item-actions {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-shrink: 0;
}

.pkg-ref-tag {
  font-size: 0.6875rem;
  color: var(--text-tertiary);
  white-space: nowrap;
}

.pkg-name-line {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}

.pkg-version {
  font-size: 0.6875rem;
  color: var(--text-tertiary);
  font-family: var(--font-mono);
}

.pkg-source {
  font-size: 0.625rem;
  line-height: 1;
  padding: 3px 6px;
  border-radius: 999px;
  background: color-mix(in srgb, var(--text-color) 8%, transparent);
  color: var(--text-tertiary);
  white-space: nowrap;
}

.pkg-source.is-pypi {
  background: color-mix(in srgb, var(--primary) 14%, transparent);
  color: var(--primary);
}

.pkg-source.is-unsupported {
  background: color-mix(in srgb, #f87171 14%, transparent);
  color: #f87171;
}

.pkg-unsupported {
  font-size: 0.6875rem;
  color: var(--text-tertiary);
  white-space: nowrap;
}

.pkg-catalog-hint {
  font-size: 0.6875rem;
  color: var(--text-tertiary);
}

.pkg-search-truncated {
  padding: 8px 4px;
  text-align: center;
}

/* 安装确认弹窗 */
.pkg-dialog-title-row {
  display: flex;
  align-items: center;
  gap: 12px;
}

.pkg-dialog-icon {
  font-size: 1.25rem;
  color: var(--primary);
}

.pkg-dialog-title {
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--text-color);
}

.pkg-dialog-desc {
  font-size: 0.9375rem;
  line-height: 1.5;
  color: var(--text-secondary);
  margin: 0 0 8px;
}

.pkg-dialog-desc.is-risk {
  color: var(--error);
}

.pkg-dialog-actions {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 10px;
}

</style>
