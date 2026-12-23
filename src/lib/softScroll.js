// 팝업 스크롤 바: 스크롤하는 동안만 보이고, 멈추면 잠시 뒤 사라져요.
// 쓰는 법: className에 "soft-scroll", onScroll에 showBarOnScroll (모양은 styles/theme.css)
const HIDE_AFTER = 800; // 멈춘 뒤 사라질 때까지 (1000 = 1초)
const timers = new WeakMap();

export function showBarOnScroll(e) {
  const box = e.currentTarget;
  box.dataset.scrolling = "";
  clearTimeout(timers.get(box));
  timers.set(box, setTimeout(() => { delete box.dataset.scrolling; }, HIDE_AFTER));
}
