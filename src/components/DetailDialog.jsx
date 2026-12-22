import { useEffect, useRef } from "react";
import DetailBody from "./DetailBody.jsx";

// 상세 팝업. cert가 있으면 열리고, 닫기 버튼·Esc·바깥 클릭으로 닫힙니다.
export default function DetailDialog({ cert, status, onClose }) {
  const ref = useRef(null);

  useEffect(() => {
    const dialog = ref.current;
    if (cert && !dialog.open) {
      dialog.showModal();
      dialog.scrollTop = 0;
    }
    if (!cert && dialog.open) dialog.close();
  }, [cert]);

  return (
    <dialog
      ref={ref}
      className="detail-dialog"
      aria-labelledby="detail-title"
      onClose={onClose}
      onClick={(e) => { if (e.target === ref.current) ref.current.close(); }}
    >
      <button type="button" className="dialog-close" aria-label="닫기" onClick={() => ref.current.close()}>✕</button>
      {cert && <DetailBody cert={cert} status={status} />}
    </dialog>
  );
}
