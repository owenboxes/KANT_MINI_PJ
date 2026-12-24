import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import DetailBody from "../common/DetailBody.jsx";
import CertSearch from "./CertSearch.jsx";
import { CERTS, findCert } from "../../data/certs.js";
import { keepPageWidth, quietFocus, showBarOnScroll } from "../../lib/softScroll.js";
import useSwipeClose from "../../lib/useSwipeClose.js";
import useSheetPage from "../../lib/useSheetPage.js";
import { certImage } from "../../lib/certImages.js";
import { eligibilityStatus, hiddenIds } from "../../lib/filter.js";
import { searchCerts } from "../../lib/certTools.js";

// 추가/담았어요 버튼. 누를 때마다 담기와 빼기가 바뀝니다.
function PickButton({ cert, picked, onToggle }) {
  return (
    <button type="button" className={`pick ${picked ? "is-on" : "is-go"}`} aria-label={`${cert.name} ${picked ? "빼기" : "추가"}`} onClick={() => onToggle(cert.id)}>
      {picked ? <>✓ 담<span className="pick-long">았어요</span><span className="pick-short">음</span></> : "추가"}
    </button>
  );
}

// 전체 자격증 팝업. 목록 ↔ 상세보기를 같은 팝업 안에서 바꿔 보여 줍니다.
// 취득한 자격증(owned)과 아래 급수는 목록에 보여 주지 않아요.
// 닫기 버튼·완료·Esc·바깥 클릭으로 닫힙니다. 휴대폰에서는 맨 위에서 아래로 내려도 닫혀요.
export default function AddCertDialog({ open, pickedIds, filters, owned = [], onToggle, onClose }) {
  const ref = useRef(null);
  const bodyRef = useRef(null);
  useSwipeClose(ref);
  const openSheet = useSheetPage(ref); // 휴대폰: 페이지 내용으로 열기
  const lastSeen = useRef(null);
  const [detailId, setDetailId] = useState(null);
  const [word, setWord] = useState(""); // 이름 검색. 상세보기에 다녀와도 남고, 팝업을 새로 열면 비움
  const hidden = hiddenIds(owned);
  const found = searchCerts(CERTS.filter((c) => !hidden.includes(c.id)), word);
  const cert = detailId ? findCert(detailId) : null;

  useEffect(() => {
    const dialog = ref.current;
    if (open && !dialog.open) {
      setDetailId(null);
      setWord("");
      lastSeen.current = null;
      keepPageWidth();
      if (!openSheet()) dialog.showModal();
      dialog.focus({ preventScroll: true });
    }
    if (!open && dialog.open) dialog.close();
  }, [open]);

  // 상세로 들어가면 맨 위부터, 목록으로 돌아오면 눌렀던 "상세보기" 버튼으로 포커스
  useEffect(() => {
    if (!open) return;
    if (detailId) {
      lastSeen.current = detailId;
      bodyRef.current.scrollTop = 0;
      if (document.documentElement.classList.contains("is-sheet")) window.scrollTo(0, 0);
      quietFocus(bodyRef.current);
    } else if (lastSeen.current) {
      ref.current.querySelector(`[data-see="${lastSeen.current}"]`)?.focus();
    }
  }, [detailId]); // eslint-disable-line react-hooks/exhaustive-deps

  function onBackdropClick(e) {
    const dialog = ref.current;
    if (e.target !== dialog) return;
    const r = dialog.getBoundingClientRect();
    const outside = e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    if (outside) dialog.close();
  }

  const close = () => ref.current.close();
  const closeButton = <button type="button" className="add-close" aria-label="닫기" title="닫기" onClick={close}>✕</button>;

  // 뒤 화면(#root)과 따로 스크롤되게 body 바로 아래에 그려요.
  return createPortal(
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
          <CertSearch word={word} onWord={setWord} />
          <p className="add-found" aria-live="polite">{word.trim() ? `검색 결과 ${found.length}개` : `전체 ${found.length}개`}</p>
          {found.length === 0 && (
            <div className="add-none">
              <strong>‘{word.trim()}’ 자격증을 찾지 못했어요</strong>
              <p>{hidden.length > 0 ? "이미 취득한 자격증과 그 아래 급수는 여기에 나오지 않아요" : "이름의 일부만 넣어도 찾을 수 있어요"}</p>
            </div>
          )}
          <ul className="add-list soft-scroll" onScroll={showBarOnScroll}>
            {found.map((c) => (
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
          <div ref={bodyRef} className="add-detail-scroll soft-scroll" onScroll={showBarOnScroll} tabIndex={0} role="region" aria-label="자격증 상세 내용">
            <DetailBody cert={cert} status={eligibilityStatus(cert, filters, owned)} inModal />
          </div>
        </>
      )}
    </dialog>,
    document.body
  );
}
