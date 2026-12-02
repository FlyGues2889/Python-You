import { onBeforeUnmount, onMounted, type Ref } from 'vue';

/**
 * 把滚动容器的实测滚动条宽度写入 CSS 变量。
 *
 * 列表始终显示滚动条（overflow-y: scroll）时，滚动条会占掉容器右侧的宽度：
 * 右边距若直接写 12px，内容实际离面板边缘就是 12px + 滚动条宽度，和左边距对不上。
 * CSS 侧用 max(0px, calc(12px - var(--...))) 扣掉这段宽度，两侧视觉边距才一致。
 * 不同平台/内核的滚动条宽度不同（thin 档 10px、默认 15px），因此实测而不是写死。
 */
export function useScrollbarWidthVar(elRef: Ref<HTMLElement | null>, varName: string) {
  const measure = () => {
    const el = elRef.value;
    if (!el) return;
    el.style.setProperty(varName, `${Math.max(0, el.offsetWidth - el.clientWidth)}px`);
  };

  let observer: ResizeObserver | null = null;

  onMounted(() => {
    measure();
    const el = elRef.value;
    if (el) {
      // 滚动条出现/消失会改变内容盒宽度（offsetWidth 不变），挂载瞬间样式可能还没生效，
      // 用 ResizeObserver 在布局稳定后补测一次；同值重复写入不会触发新的布局。
      observer = new ResizeObserver(measure);
      observer.observe(el);
    }
    window.addEventListener('resize', measure);
  });

  onBeforeUnmount(() => {
    observer?.disconnect();
    observer = null;
    window.removeEventListener('resize', measure);
  });
}
