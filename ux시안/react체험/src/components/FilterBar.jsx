import { Link } from "react-router-dom";
import { IDENTITIES, FIELDS, EDUCATIONS, countFilters } from "../lib/filter.js";

// 조건 바: 신분 / 관심 분야(체크박스) / 학력. 바꾸면 바로 onChange로 알립니다.
// id="filter-bar"는 certs 화면의 "내 조건" 버튼(aria-controls)과 연결됩니다.
export default function FilterBar({ filters, onChange, onApply, selectRef }) {
  function toggleField(name) {
    const field = filters.field.includes(name) ? filters.field.filter((f) => f !== name) : [...filters.field, name];
    onChange({ ...filters, field });
  }

  return (
    <form id="filter-bar" className="filter-bar" onSubmit={(e) => e.preventDefault()}>
      <label>신분
        <select ref={selectRef} value={filters.identity} onChange={(e) => onChange({ ...filters, identity: e.target.value })}>
          <option value="">선택 안 함</option>
          {IDENTITIES.map((v) => <option key={v} value={v}>{v}</option>)}
        </select>
      </label>
      <fieldset>
        <legend>관심 분야</legend>
        <span className="field-list">
          {FIELDS.map((v) => (
            <label key={v} className="check">
              <input type="checkbox" checked={filters.field.includes(v)} onChange={() => toggleField(v)} /> {v}
            </label>
          ))}
        </span>
      </fieldset>
      <label>학력
        <select value={filters.edu} onChange={(e) => onChange({ ...filters, edu: e.target.value })}>
          <option value="">선택 안 함</option>
          {EDUCATIONS.map((v) => <option key={v} value={v}>{v}</option>)}
        </select>
      </label>
      <div className="filter-actions">
        {/* 강조 버튼(.btn)은 화면에 1개만 두므로 여기서는 일반 버튼. 조건이 0개면 누를 수 없습니다. */}
        <button type="button" onClick={onApply} disabled={filters.field.length === 0}>조건 적용</button>
        <Link className="link-btn" to="/">처음부터 다시 고르기</Link>
      </div>
    </form>
  );
}
