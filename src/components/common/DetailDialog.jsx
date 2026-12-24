import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import DetailBody from "./DetailBody.jsx";
import { keepPageWidth, quietFocus, showBarOnScroll } from "../../lib/softScroll.js";
import useSwipeClose from "../../lib/useSwipeClose.js";
import useSheetPage from "../../lib/useSheetPage.js";

// 상세 팝업. cert가 있으면 열리고, 닫기 버튼·Esc·바깥 클릭으로 닫힙니다. 휴대폰에서는 맨 위에서 아래로 내려도 닫혀요.
// 닫히면 onClose가 불리고, 부르는 쪽이 직전에 누른 항목으로 포커스를 돌려줍니다.
export default function DetailDialog({ cert, status, onClose }) {
  const ref = useRef(null);
  const scrollRef = useRef(null); // 닫기 줄은 그대로 있고 이 상자만 스크롤됩니다.
  useSwipeClose(ref);
  const openSheet = useSheetPage(ref); // 휴대폰: 페이지 내용으로 열기

  useEffect(() => {
    const dialog = ref.current;
    if (cert && !dialog.open) {
      keepPageWidth();
      if (!openSheet()) dialog.showModal();
      quietFocus(scrollRef.current); // 열자마자 방향키로 스크롤되게 내용 상자에 포커스 (Shift+Tab 한 번이면 닫기 버튼)
      scrollRef.current.scrollTop = 0;
    }
    if (!cert && dialog.open) dialog.close();
  }, [cert]);

  // 바깥(배경)을 눌렀을 때만 닫습니다. 팝업 안쪽 여백을 누른 경우는 좌표가 팝업 상자 안이라 닫지 않습니다.
  function onBackdropClick(e) {
    const dialog = ref.current;
    if (e.target !== dialog) return;
    const r = dialog.getBoundingClientRect();
    const outside = e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    if (outside) dialog.close();
  }

  // 뒤 화면(#root)과 따로 스크롤되게 body 바로 아래에 그려요.
  return createPortal(
    <dialog
      ref={ref}
      className="detail-dialog"
      aria-labelledby="detail-title"
      tabIndex={-1}
      onClose={onClose}
      onClick={onBackdropClick}
    >
      <div className="detail-top">
        <button type="button" className="dialog-close" aria-label="닫기" title="닫기" onClick={() => ref.current.close()}>✕</button>
      </div>
      <div ref={scrollRef} className="detail-scroll soft-scroll" onScroll={showBarOnScroll} tabIndex={0} role="region" aria-labelledby="detail-title">
        {cert && <DetailBody cert={cert} status={status} inModal />}
      </div>
    </dialog>,
    document.body
  );
}
