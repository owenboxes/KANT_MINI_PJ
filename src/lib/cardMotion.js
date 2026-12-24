// 추천 카드가 빠지거나 돌아올 때의 움직임. 브라우저 기본 기능(element.animate)만 씁니다.
// "움직임 줄이기"를 켠 사람에게는 효과 없이 바로 바뀝니다.
import { flushSync } from "react-dom";

const isCalm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// 카드 하나가 줄어들며 사라짐. 끝날 때까지 기다릴 수 있게 Promise를 돌려줍니다.
export async function shrinkAway(el) {
  if (!el || isCalm()) return;
  await el.animate(
    [{ transform: "scale(1)", opacity: 1 }, { transform: "scale(.9)", opacity: 0 }],
    { duration: 200, easing: "ease-in", fill: "forwards" }
  ).finished;
}

// change로 목록을 바꾸고, 남은 카드는 전 자리에서 새 자리로 부드럽게 옮기고, 새 카드는 커지며 나타나게 합니다.
export function glideCards(grid, change) {
  if (!grid || isCalm()) {
    flushSync(change);
    return;
  }
  const before = new Map([...grid.children].map((el) => [el, el.getBoundingClientRect()]));
  flushSync(change); // 화면을 바로 바꿔야 새 자리를 잴 수 있음
  [...grid.children].forEach((el) => {
    const from = before.get(el);
    if (!from) {
      el.animate([{ transform: "scale(.9)", opacity: 0 }, { transform: "scale(1)", opacity: 1 }], { duration: 200, easing: "ease-out" });
      return;
    }
    const to = el.getBoundingClientRect();
    const x = from.left - to.left;
    const y = from.top - to.top;
    if (x || y) el.animate([{ transform: `translate(${x}px, ${y}px)` }, { transform: "none" }], { duration: 240, easing: "cubic-bezier(.2, .8, .2, 1)" });
  });
}
