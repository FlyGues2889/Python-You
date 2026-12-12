// 导出落盘：桌面端走 native 桥的保存对话框 + 原生写入，网页端走 Blob 下载。
import { nativeApi } from './native';

export type StudyExportFormat = 'markdown' | 'json';

export interface StudyExportOutcome {
  /** 用户在保存对话框里点了取消 */
  canceled: boolean;
  /** 桌面端保存到的绝对路径 */
  path?: string;
  /** 网页端走了浏览器下载 */
  downloaded: boolean;
}

const filterOf = (format: StudyExportFormat) => (format === 'markdown'
  ? { name: 'Markdown', extensions: ['md'] }
  : { name: 'JSON', extensions: ['json'] });

function downloadInBrowser(name: string, content: string, format: StudyExportFormat) {
  const mime = format === 'markdown' ? 'text/markdown;charset=utf-8' : 'application/json;charset=utf-8';
  const url = URL.createObjectURL(new Blob([content], { type: mime }));
  const link = document.createElement('a');
  link.href = url;
  link.download = name;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 4000);
}

export async function saveStudyExport(
  fileName: string,
  content: string,
  format: StudyExportFormat,
): Promise<StudyExportOutcome> {
  if (!nativeApi.available()) {
    downloadInBrowser(fileName, content, format);
    return { canceled: false, downloaded: true };
  }
  const filter = filterOf(format);
  // 保存对话框在个别环境会因权限/插件异常失败，退回「下载到下载目录」不让导出直接失败
  try {
    const target = await nativeApi.saveAs(fileName, filter.extensions, filter.name);
    if (!target) return { canceled: true, downloaded: false };
    await nativeApi.writeFile(target, content);
    return { canceled: false, path: target, downloaded: false };
  } catch {
    const path = await nativeApi.exportFile(fileName, content);
    return { canceled: false, path, downloaded: false };
  }
}
