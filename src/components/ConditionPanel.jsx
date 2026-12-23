import OptionGroup from "./OptionGroup.jsx";
import { IDENTITIES, FIELDS, EDUCATIONS } from "../lib/filter.js";

// 추천 목록 "내 조건" 줄 바로 밑에 펼쳐지는 선택 버튼 3줄. 고르는 즉시 onChange로 알려 목록이 바로 바뀝니다.
// 신분·학력은 하나만(다시 누르면 해제), 관심 분야는 여러 개. 접히면(hidden) 화면과 키보드 순서에서 모두 빠집니다.
export default function ConditionPanel({ id, open, filters, onChange, panelRef }) {
  const pickOne = (key, label) => onChange({ ...filters, [key]: filters[key] === label ? "" : label });
  const pickField = (label) => onChange({
    ...filters,
    field: filters.field.includes(label) ? filters.field.filter((f) => f !== label) : [...filters.field, label]
  });

  return (
    <div ref={panelRef} id={id} className="condition-panel" hidden={!open}>
      <div className="condition-group" role="group" aria-labelledby="condition-identity">
        <span id="condition-identity" className="condition-group-name">신분</span>
        <OptionGroup options={IDENTITIES} isSelected={(l) => filters.identity === l} onChoose={(l) => pickOne("identity", l)} />
      </div>
      <div className="condition-group" role="group" aria-labelledby="condition-field">
        <span id="condition-field" className="condition-group-name">관심 분야</span>
        <OptionGroup options={FIELDS} multi isSelected={(l) => filters.field.includes(l)} onChoose={pickField} />
      </div>
      <div className="condition-group" role="group" aria-labelledby="condition-edu">
        <span id="condition-edu" className="condition-group-name">학력</span>
        <OptionGroup options={EDUCATIONS} isSelected={(l) => filters.edu === l} onChoose={(l) => pickOne("edu", l)} />
      </div>
    </div>
  );
}
