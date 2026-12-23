import { useCallback, useLayoutEffect } from "react";

// 휴대폰에서 팝업을 "페이지처럼" 스크롤되게 합니다. (모양은 styles/theme.css의 html.is-sheet)
// 왜: 아이폰 사파리는 화면에 고정된 팝업을 시계·주소창 앞에서 잘라요. 페이지 스크롤로 바꾸면 홈 화면처럼 내용이 그 뒤까지 지나가요.
// 방법: 여는 동안 뒤 화면(#root)을 지금 위치에 멈춰 두고, 팝업이 페이지 길이를 정하게 합니다. 닫으면 보던 위치로 돌아가요.
export default function useSheetPage(dialogRef) {
  const start = useCallback(() => {
    const root = document.documentElement;
    if (root.classList.contains("is-sheet") || !window.matchMedia("(max-width: 37.5rem)").matches) return;
    const y = window.scrollY;
    root.style.setProperty("--sheet-y", `${-y}px`);
    root.classList.add("is-sheet");
    window.scrollTo(0, 0);

    const mark = () => {
      if (!root.classList.contains("is-sheet")) window.removeEventListener("scroll", mark); // 팝업이 열린 채 화면이 바뀐 경우
      else root.toggleAttribute("data-sheet-full", window.scrollY > 8);
    };
    window.addEventListener("scroll", mark, { passive: true });
    dialogRef.current.addEventListener("close", () => stop(y, mark), { once: true });
  }, [dialogRef]);

  // 팝업이 열린 채로 다른 화면으로 넘어가면 닫힘 신호가 오지 않으므로 여기서도 정리
  useLayoutEffect(() => () => {
    if (dialogRef.current?.open || !document.querySelector("dialog[open]")) clear();
  }, [dialogRef]);

  return start;
}

function clear() {
  const root = document.documentElement;
  root.classList.remove("is-sheet");
  root.removeAttribute("data-sheet-full");
  root.style.removeProperty("--sheet-y");
}

function stop(y, mark) {
  window.removeEventListener("scroll", mark);
  clear();
  window.scrollTo(0, y);
}
