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

// 팝업을 열기 직전에 부르면 지금 화면의 스크롤 바 폭을 재 둡니다. (팝업이 열리면 뒤 화면이 잠기면서 스크롤 바가 사라져요)
export function keepPageWidth() {
  const root = document.documentElement;
  root.style.setProperty("--page-bar", `${window.innerWidth - root.clientWidth}px`);
}

// 팝업을 열면서 내용 상자에 자동으로 포커스를 줄 때, "선택된 것"처럼 보이는 테두리는 그리지 않습니다.
// 다른 곳에 갔다가 Tab 키로 다시 오면 평소처럼 테두리가 보여요.
export function quietFocus(el) {
  el.dataset.quiet = "";
  el.addEventListener("blur", () => { delete el.dataset.quiet; }, { once: true });
  el.focus({ preventScroll: true });
}
