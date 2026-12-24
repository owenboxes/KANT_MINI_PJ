import * as React from "react";
import { FIELDS } from "../../lib/filter.js";

// 조건 칩: 질문 화면 마지막 연출과 추천 목록 "내 조건"이 같이 씁니다. (영성 님 12/23 요청)
// 두 화면의 칩에 같은 이름을 붙여 두면, 화면이 바뀔 때 React <ViewTransition>이 칩을 "내 조건" 자리로 옮겨 줘요.
// React 버전에 따라 ViewTransition이 없거나 unstable_ 이름일 수 있어서, 없으면 효과 없이 칩만 보여 줍니다.
const VT = React.ViewTransition || React.unstable_ViewTransition || null;

export default function ConditionChips({ filters }) {
  const chips = [];
  if (filters.identity) chips.push({ id: "identity", label: filters.identity });
  filters.field.forEach((f) => chips.push({ id: `field-${FIELDS.indexOf(f)}`, label: f }));
  if (filters.edu) chips.push({ id: "edu", label: filters.edu });

  return chips.map((c) => {
    const chip = <span className="condition-chip">{c.label}</span>;
    // name은 영어로만 (띄어쓰기·괄호가 있는 한글 이름은 문제가 될 수 있음)
    // default="none": 목록에서 조건을 바꿀 때는 칩이 움직이지 않게
    return VT
      ? <VT key={c.id} name={`chip-${c.id}`} default="none" share="chip-move">{chip}</VT>
      : <React.Fragment key={c.id}>{chip}</React.Fragment>;
  });
}
