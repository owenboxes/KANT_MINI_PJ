import { useLayoutEffect } from "react";
import OptionGroup from "../common/OptionGroup.jsx";
import { IDENTITIES, FIELDS, EDUCATIONS } from "../../lib/filter.js";

const EDGE = 6; // 줄 안쪽 여백(certs.css의 0.375rem)만큼 띄워서 맞춥니다.

// 버튼이 줄 밖으로 잘려 있으면 그 줄만 옆으로 밀어 보여 줍니다. (페이지는 움직이지 않음)
function showInRow(button) {
  const row = button.closest(".options");
  const b = button.getBoundingClientRect();
  const r = row.getBoundingClientRect();
  if (b.right + EDGE > r.right) row.scrollLeft += Math.ceil(b.right + EDGE - r.right);
  else if (b.left - EDGE < r.left) row.scrollLeft -= Math.ceil(r.left - b.left + EDGE);
}

// 추천 목록 "내 조건" 상자 안에서 펼치고 접는 선택 버튼 3줄. 고르는 즉시 onChange로 알려 목록이 바로 바뀝니다.
// 신분·학력은 하나만(다시 누르면 해제), 관심 분야는 여러 개. 접히면(hidden) 화면과 키보드 순서에서 모두 빠집니다.
export default function ConditionPanel({ id, open, filters, onChange, panelRef }) {
  // 휴대폰은 버튼 줄을 옆으로 밀어 봅니다. 펼칠 때 한 번만, 고른 버튼이 보이게 맞춥니다.
  useLayoutEffect(() => {
    if (!open) return;
    panelRef.current.querySelectorAll(".options").forEach((row) => {
      row.scrollLeft = 0;
      const picked = [...row.querySelectorAll(".option.on")].pop();
      if (picked) showInRow(picked);
    });
  }, [open, panelRef]);

  // 키보드(Tab)로 옮겨 갈 때만 잘린 버튼을 보여 줍니다. 손가락·마우스로 고를 때는 움직이지 않습니다.
  function onFocus(e) {
    if (e.target.matches(".option:focus-visible")) showInRow(e.target);
  }

  const pickOne = (key, label) => onChange({ ...filters, [key]: filters[key] === label ? "" : label });
  const pickField = (label) => onChange({
    ...filters,
    field: filters.field.includes(label) ? filters.field.filter((f) => f !== label) : [...filters.field, label]
  });

  return (
    <div ref={panelRef} id={id} className="condition-panel" hidden={!open} onFocus={onFocus}>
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
