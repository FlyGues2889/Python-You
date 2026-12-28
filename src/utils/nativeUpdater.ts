// 自更新入口：查 GitHub Release、下载新版单文件 exe、替换并重启。
// 真实的 invoke / listen 在 native.ts 门面，这里保留对外形状供设置页与启动检查复用。
// 这组能力只在桌面端存在（纯浏览器环境没有可替换的自身），调用前先看 available()。
import { nativeApi, type UpdateInfo } from './native';

export type { UpdateInfo };

export const nativeUpdater = {
  available(): boolean {
    return nativeApi.available();
  },

  check(): Promise<UpdateInfo> {
    return nativeApi.checkUpdate();
  },

  /** 按候选列表依次下载并校验，成功返回临时文件路径 */
  download(urls: string[], expectedSha256: string | null): Promise<string> {
    return nativeApi.downloadUpdate(urls, expectedSha256);
  },

  /** 取消正在进行的下载；下载命令会以「已取消下载」失败返回 */
  cancelDownload(): Promise<void> {
    return nativeApi.cancelUpdateDownload();
  },

  replaceAndRestart(): Promise<void> {
    return nativeApi.replaceAndRestart();
  },

  /** 下载进度（0-100），返回取消监听的函数 */
  onProgress(cb: (percent: number) => void): Promise<() => void> {
    return nativeApi.onUpdateProgress(cb);
  },
};
