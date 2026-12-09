// 仓库地址单点定义：content.ts 与 content.zh/en 都要用，独立成模块避免 content.zh/en 反向
// import content.ts 造成循环初始化（REPO 在建表阶段会被读到）。
export const REPO = 'https://github.com/flygues2889/Python-You';
export const RELEASES = `${REPO}/releases/latest`;
