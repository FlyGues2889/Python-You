// 更新下载源的候选计算：把清单给出的 sources 与用户配置的 updateSource 换算成实际尝试的 URL 列表。
// 纯函数，不碰存储与网络，供设置页与单测共用。

export const AUTO_UPDATE_SOURCE = 'auto';

export interface UpdateSourceLike {
  id: string;
  label: string;
  url: string;
  latencyMs?: number | null;
  /** 探测到的下载速度（KiB/s） */
  speedKbps?: number | null;
}

/** 是否 GitHub 官方主机（非官方源缺少校验值时不允许使用） */
export function isGithubSource(source: Pick<UpdateSourceLike, 'url'> | string | null | undefined): boolean {
  const url = typeof source === 'string' ? source : source?.url || '';
  return /^https:\/\/(?:www\.)?github\.com\//i.test(url);
}

/** 该源是否可用：非 GitHub 官方源必须有校验值 */
export function sourceAllowed(source: UpdateSourceLike, hasSha: boolean): boolean {
  return hasSha || isGithubSource(source);
}

/**
 * 计算本次下载要尝试的候选地址。
 * - auto / 未设置：全部可用源，保持传入顺序（后端已按下载速度降序、不可用在后）
 * - 指定某个 id：只走该源；该源不存在或缺少校验而不可用时返回空数组
 */
export function selectDownloadUrls(
  sources: UpdateSourceLike[] | null | undefined,
  mode: string | undefined,
  hasSha: boolean
): string[] {
  const usable = (Array.isArray(sources) ? sources : []).filter(
    (source) => !!source && typeof source.url === 'string' && source.url.length > 0 && sourceAllowed(source, hasSha)
  );
  if (!mode || mode === AUTO_UPDATE_SOURCE) return usable.map((source) => source.url);
  const chosen = usable.find((source) => source.id === mode);
  return chosen ? [chosen.url] : [];
}

/** 当前实际生效的模式：配置的 id 在清单中不可用时按 auto 处理，不报错 */
export function resolveUpdateSourceMode(
  sources: UpdateSourceLike[] | null | undefined,
  configId: string | undefined,
  hasSha: boolean
): string {
  if (!configId || configId === AUTO_UPDATE_SOURCE) return AUTO_UPDATE_SOURCE;
  const usable = (Array.isArray(sources) ? sources : []).filter((source) => !!source && sourceAllowed(source, hasSha));
  return usable.some((source) => source.id === configId) ? configId : AUTO_UPDATE_SOURCE;
}
