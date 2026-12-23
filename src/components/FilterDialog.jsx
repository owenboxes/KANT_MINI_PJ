import { useEffect, useRef } from "react";
import OptionGroup from "./OptionGroup.jsx";
import { keepPageWidth, showBarOnScroll } from "../lib/softScroll.js";
import { IDENTITIES, FIELDS, EDUCATIONS, countFilters } from "../lib/filter.js";

// 목록 화면에서 조건을 고르는 팝업. 고르는 즉시 onChange로 알려 목록이 바로 바뀝니다.
// 신분·학력은 하나만(다시 누르면 해제), 관심 분야는 여러 개. 닫기 버튼·Esc·바깥 클릭으로도 닫힙니다.
export default function FilterDialog({ open, filters, count, onChange, onClose }) {
  const ref = useRef(null);

  useEffect(() => {
    const dialog = ref.current;
    if (open && !dialog.open) {
      keepPageWidth();
      dialog.showModal();
      dialog.focus({ preventScroll: true }); // 닫기 버튼이 눌린 것처럼 보이지 않게 팝업 자체에 포커스
      dialog.scrollTop = 0;
    }
    if (!open && dialog.open) dialog.close();
  }, [open]);

  function onBackdropClick(e) {
    const dialog = ref.current;
    if (e.target !== dialog) return;
    const r = dialog.getBoundingClientRect();
    const outside = e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    if (outside) dialog.close();
  }

  const pickOne = (key, label) => onChange({ ...filters, [key]: filters[key] === label ? "" : label });
  const pickField = (label) => onChange({
    ...filters,
    field: filters.field.includes(label) ? filters.field.filter((f) => f !== label) : [...filters.field, label]
  });
  const empty = countFilters(filters) === 0;

  return (
    <dialog ref={ref} className="filter-dialog soft-scroll" onScroll={showBarOnScroll} aria-labelledby="filter-title" tabIndex={-1} onClose={onClose} onClick={onBackdropClick}>
      <div className="filter-head">
        <h2 id="filter-title">조건 고르기</h2>
        <button type="button" className="dialog-close" aria-label="닫기" title="닫기" onClick={() => ref.current.close()}>✕</button>
      </div>

      <div className="filter-group" role="group" aria-labelledby="filter-identity">
        <h3 id="filter-identity">신분</h3>
        <OptionGroup options={IDENTITIES} isSelected={(l) => filters.identity === l} onChoose={(l) => pickOne("identity", l)} />
      </div>
      <div className="filter-group" role="group" aria-labelledby="filter-field">
        <h3 id="filter-field">관심 분야 <small>여러 개 가능</small></h3>
        <OptionGroup options={FIELDS} multi isSelected={(l) => filters.field.includes(l)} onChoose={pickField} />
      </div>
      <div className="filter-group" role="group" aria-labelledby="filter-edu">
        <h3 id="filter-edu">학력</h3>
        <OptionGroup options={EDUCATIONS} isSelected={(l) => filters.edu === l} onChoose={(l) => pickOne("edu", l)} />
      </div>

      <div className="filter-foot">
        <button type="button" className="btn" disabled={empty} onClick={() => ref.current.close()}>
          <span aria-live="polite">{empty ? "조건을 1개 이상 골라 주세요" : `결과 ${count}개 보기`}</span>
        </button>
      </div>
    </dialog>
  );
}
