// installProgress.ts：pip 进度片段的识别与解析（FR-5.6）——只喂后台指示器，不进终端
import { isInstallProgressLine, parseInstallProgress } from '../src/utils/installProgress';
import { test, assertEq } from './harness.mjs';

test('识别：真实 pip 进度条（块字符）', () => {
  assertEq(isInstallProgressLine('━━━╸ 3.2/14.5 MB 2.1 MB/s eta 0:00:05'), true);
});

test('识别：字节比值 / eta / 短百分比', () => {
  assertEq(isInstallProgressLine('3.2/14.5 MB'), true);
  assertEq(isInstallProgressLine('eta 0:00:05'), true);
  assertEq(isInstallProgressLine('45%'), true);
});

test('识别：普通日志行不算进度', () => {
  assertEq(isInstallProgressLine('Collecting numpy'), false);
  assertEq(isInstallProgressLine('Installing collected packages: numpy'), false);
  assertEq(isInstallProgressLine(''), false);
});

test('识别：长文本里的百分比不误判（长度上限 24）', () => {
  assertEq(isInstallProgressLine('this line is quite long and contains 45% somewhere'), false);
  assertEq(isInstallProgressLine('50% done'), true);
});

test('识别：超过 100 的百分比仍算进度片段（解析时再拒绝）', () => {
  assertEq(isInstallProgressLine('150%'), true);
  assertEq(parseInstallProgress('150%'), null);
});

test('解析：字节比值四舍五入并夹在 0..100', () => {
  assertEq(parseInstallProgress('3.2/14.5 MB'), 22);
  assertEq(parseInstallProgress('200/100 MB'), 100);
  assertEq(parseInstallProgress('0/10 MB'), 0);
});

test('解析：百分比片段与大小写单位', () => {
  assertEq(parseInstallProgress('45%'), 45);
  assertEq(parseInstallProgress('3.2/14.5 mb'), 22, '单位大小写不敏感');
  assertEq(parseInstallProgress('100%'), 100);
});

test('解析：只有进度条没有数字时返回 null（保持不确定态）', () => {
  assertEq(parseInstallProgress('━━━╸'), null);
  assertEq(parseInstallProgress('━━╸ 2.1 MB/s eta 0:00:05'), null);
});

test('解析：优先字节比值，比值不可用时退回百分比', () => {
  assertEq(parseInstallProgress('50% 3.2/14.5 MB'), 22, '有字节比值时不用百分比');
  assertEq(parseInstallProgress('45%'), 45, '无字节比值时退回百分比');
});
