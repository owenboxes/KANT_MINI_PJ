import { useCallback, useLayoutEffect } from "react";

const PHONE = "(max-width: 37.5rem)";

// 휴대폰에서 팝업을 "페이지 내용"으로 엽니다. (모양은 styles/theme.css의 html.is-sheet)
// 왜: 아이폰 사파리는 showModal()로 연 팝업과 화면에 고정된 상자를 시계·주소창 앞에서 잘라요.
//     평범한 페이지 내용으로 넣으면 홈 화면처럼 그 뒤까지 이어져요.
// 방법: 뒤 화면(#root)은 보던 자리에서 멈춘 작은 상자로 두고, 팝업이 페이지 길이를 정하게 합니다. 닫으면 보던 위치로 돌아가요.
// 돌려주는 함수: 휴대폰이면 팝업을 열고 true, 아니면 아무것도 하지 않고 false (그때는 showModal을 쓰세요)
export default function useSheetPage(dialogRef) {
  const openSheet = useCallback(() => {
    if (!window.matchMedia(PHONE).matches) return false;
    const html = document.documentElement;
    const page = document.getElementById("root");
    const dialog = dialogRef.current;
    const y = window.scrollY;

    html.classList.add("is-sheet");
    page.scrollTop = y;
    page.inert = true; // showModal처럼 뒤 화면은 누르거나 초점을 줄 수 없게
    dialog.setAttribute("aria-modal", "true");
    dialog.show();
    window.scrollTo(0, 0);

    const onScroll = () => html.toggleAttribute("data-sheet-full", window.scrollY > 8);
    const onKey = (e) => { if (e.key === "Escape") dialog.close(); };
    const onTap = (e) => { if (e.target === document.body || e.target === html) dialog.close(); }; // 위쪽 어두운 곳
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("keydown", onKey);
    document.body.addEventListener("click", onTap);

    cleanup = () => {
      cleanup = null;
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("keydown", onKey);
      document.body.removeEventListener("click", onTap);
      dialog.removeAttribute("aria-modal");
      html.classList.remove("is-sheet");
      html.removeAttribute("data-sheet-full");
      page.inert = false;
    };
    // capture: 부르는 쪽 onClose가 누른 카드로 초점을 돌려주기 전에 뒤 화면을 먼저 풀어 줌
    dialog.addEventListener("close", () => {
      if (!cleanup) return;
      cleanup();
      window.scrollTo(0, y);
    }, { once: true, capture: true });
    return true;
  }, [dialogRef]);

  // 팝업이 열린 채로 다른 화면으로 넘어가면 닫힘 신호가 오지 않으므로 여기서 정리
  useLayoutEffect(() => () => cleanup?.(), []);

  return openSheet;
}

let cleanup = null; // 지금 열려 있는 팝업을 되돌리는 함수 (한 번에 하나만 열림)
