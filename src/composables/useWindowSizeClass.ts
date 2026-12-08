import { onBeforeUnmount, ref } from 'vue';

// M3 窗口尺寸档（原 window size classes）：compact <600、medium 600–839、expanded 840–1199、
// large 1200–1599、xlarge ≥1600。布局分支只从这里取尺寸，不再各自监听窗口宽度。
export type WindowSizeClass = 'compact' | 'medium' | 'expanded' | 'large' | 'xlarge';

const QUERIES: Array<{ name: WindowSizeClass; query: string }> = [
  { name: 'compact', query: '(max-width: 599.98px)' },
  { name: 'medium', query: '(min-width: 600px) and (max-width: 839.98px)' },
  { name: 'expanded', query: '(min-width: 840px) and (max-width: 1199.98px)' },
  { name: 'large', query: '(min-width: 1200px) and (max-width: 1599.98px)' },
  { name: 'xlarge', query: '(min-width: 1600px)' },
];

export const useWindowSizeClass = () => {
  const mediaLists = QUERIES.map(({ name, query }) => ({ name, list: window.matchMedia(query) }));
  const read = (): WindowSizeClass =>
    (mediaLists.find(({ list }) => list.matches)?.name ?? 'large') as WindowSizeClass;

  const sizeClass = ref<WindowSizeClass>(read());
  const sync = () => {
    sizeClass.value = read();
  };

  // 各档查询互斥且覆盖全部宽度，跨档时只有一对查询同时变化
  mediaLists.forEach(({ list }) => list.addEventListener('change', sync));

  onBeforeUnmount(() => {
    mediaLists.forEach(({ list }) => list.removeEventListener('change', sync));
  });

  return { sizeClass };
};
