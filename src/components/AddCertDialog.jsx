import { useEffect, useRef, useState } from "react";
import DetailBody from "./DetailBody.jsx";
import { CERTS, findCert } from "../data/certs.js";
import { keepPageWidth, showBarOnScroll } from "../lib/softScroll.js";
import useSwipeClose from "../lib/useSwipeClose.js";
import { certImage } from "../lib/certImages.js";
import { eligibilityStatus } from "../lib/filter.js";

// 추가/담았어요 버튼. 누를 때마다 담기와 빼기가 바뀝니다.
function PickButton({ cert, picked, onToggle }) {
  return (
    <button type="button" className={`pick ${picked ? "is-on" : "is-go"}`} aria-label={`${cert.name} ${picked ? "빼기" : "추가"}`} onClick={() => onToggle(cert.id)}>
      {picked ? <>✓ 담<span className="pick-long">았어요</span><span className="pick-short">음</span></> : "추가"}
    </button>
  );
}

// 전체 자격증 팝업. 목록 ↔ 상세보기를 같은 팝업 안에서 바꿔 보여 줍니다.
// 닫기 버튼·완료·Esc·바깥 클릭으로 닫힙니다. 휴대폰에서는 맨 위에서 아래로 내려도 닫혀요.
export default function AddCertDialog({ open, pickedIds, filters, onToggle, onClose }) {
  const ref = useRef(null);
  const bodyRef = useRef(null);
  useSwipeClose(ref);
  const lastSeen = useRef(null);
  const [detailId, setDetailId] = useState(null);
  const cert = detailId ? findCert(detailId) : null;

  useEffect(() => {
    const dialog = ref.current;
    if (open && !dialog.open) {
      setDetailId(null);
      lastSeen.current = null;
      keepPageWidth();
      dialog.showModal();
      dialog.focus({ preventScroll: true });
    }
    if (!open && dialog.open) dialog.close();
  }, [open]);

  // 상세로 들어가면 맨 위부터, 목록으로 돌아오면 눌렀던 "상세보기" 버튼으로 포커스
  useEffect(() => {
    ref.current.removeAttribute("data-full"); // 목록 ↔ 상세를 오가거나 다시 열면 둥근 위쪽 끝이 보이는 상태부터
    if (!open) return;
    if (detailId) {
      lastSeen.current = detailId;
      bodyRef.current.scrollTop = 0;
      bodyRef.current.focus({ preventScroll: true });
    } else if (lastSeen.current) {
      ref.current.querySelector(`[data-see="${lastSeen.current}"]`)?.focus();
    }
  }, [open, detailId]); // eslint-disable-line react-hooks/exhaustive-deps

  // 휴대폰: 상세 내용을 내리면 팝업이 화면을 꽉 채우고, 맨 위로 올리면 둥근 위쪽 끝이 다시 보여요. (모양은 theme.css의 data-full)
  function onDetailScroll(e) {
    showBarOnScroll(e);
    const box = e.currentTarget;
    const isLong = box.scrollHeight - box.clientHeight > 80; // 짧은 내용은 커지면 스크롤이 없어져서 그대로 둠
    const isFull = ref.current.hasAttribute("data-full");
    ref.current.toggleAttribute("data-full", box.scrollTop > 8 && (isFull || isLong));
  }

  function onBackdropClick(e) {
    const dialog = ref.current;
    if (e.target !== dialog) return;
    const r = dialog.getBoundingClientRect();
    const outside = e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    if (outside) dialog.close();
  }

  const close = () => ref.current.close();
  const closeButton = <button type="button" className="add-close" aria-label="닫기" title="닫기" onClick={close}>✕</button>;

  return (
    <dialog ref={ref} className={`add-dialog${cert ? " is-detail" : ""}`} aria-labelledby={cert ? "detail-title" : "add-title"} tabIndex={-1} onClose={onClose} onClick={onBackdropClick}>
      {open && !cert && (
        <div className="add-list-view">
          <div className="add-head">
            <div>
              <h2 id="add-title">전체 자격증</h2>
              <p>추천 목록에 넣고 싶은 자격증을 골라 주세요</p>
            </div>
            {closeButton}
          </div>
          <ul className="add-list soft-scroll" onScroll={showBarOnScroll}>
            {CERTS.map((c) => (
              <li key={c.id}>
                {certImage(c) && <img src={certImage(c)} width="256" height="256" alt="" />}
                <div className="add-info">
                  <strong>{c.name}</strong>
                  <span>{c.category.join(", ")} · <i className="pick-long">난이도 </i>{c.difficulty || "산정 중"}</span>
                </div>
                <div className="add-actions">
                  <button type="button" className="pick" data-see={c.id} aria-label={`${c.name} 상세보기`} onClick={() => setDetailId(c.id)}>상세보기</button>
                  <PickButton cert={c} picked={pickedIds.includes(c.id)} onToggle={onToggle} />
                </div>
              </li>
            ))}
          </ul>
          <button type="button" className="btn add-done" onClick={close}><span aria-live="polite">완료 · {pickedIds.length}개 담음</span></button>
        </div>
      )}
      {open && cert && (
        <>
          <div className="add-detail-bar">
            <button type="button" className="add-back" onClick={() => setDetailId(null)}><span aria-hidden="true">←</span> 목록으로</button>
            <PickButton cert={cert} picked={pickedIds.includes(cert.id)} onToggle={onToggle} />
            {closeButton}
          </div>
          <div ref={bodyRef} className="add-detail-scroll soft-scroll" onScroll={onDetailScroll} tabIndex={0} role="region" aria-label="자격증 상세 내용">
            <DetailBody cert={cert} status={eligibilityStatus(cert, filters)} inModal />
          </div>
        </>
      )}
    </dialog>
  );
}
