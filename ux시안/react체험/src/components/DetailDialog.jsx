import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import DetailBody from "./DetailBody.jsx";

// 상세 팝업. cert가 있으면 열리고, 닫기 버튼·Esc·바깥 클릭으로 닫힙니다.
// 닫히면 onClose가 불리고, 부르는 쪽(certs)이 직전에 누른 카드로 포커스를 돌려줍니다.
export default function DetailDialog({ cert, status, detailTo, onClose }) {
  const ref = useRef(null);

  useEffect(() => {
    const dialog = ref.current;
    if (cert && !dialog.open) {
      dialog.showModal();
      dialog.scrollTop = 0;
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

  return (
    <dialog
      ref={ref}
      className="detail-dialog"
      aria-labelledby="detail-title"
      onClose={onClose}
      onClick={onBackdropClick}
    >
      <div className="dialog-actions">
        {cert && detailTo && <Link className="link-btn" to={detailTo}>전체 화면으로 보기</Link>}{" "}
        <button type="button" className="dialog-close" aria-label="닫기" title="닫기" onClick={() => ref.current.close()}>✕</button>
      </div>
      {cert && <DetailBody cert={cert} status={status} inModal />}
    </dialog>
  );
}
