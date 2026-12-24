import { isPending } from "../../lib/text.js";

// 띠 색: 연보라에서 시작해 마지막 단계는 항상 진보라 (단계 수가 달라도 고르게 진해짐)
const START = [239, 234, 255];
const END = [179, 161, 245];

function bandColor(i, total) {
  if (i === total - 1 && total > 1) return "var(--primary-strong)";
  const t = total > 2 ? i / (total - 2) : 0;
  return `rgb(${START.map((v, k) => Math.round(v + (END[k] - v) * t)).join(", ")})`;
}

// "실기: 과목", "1차: 과목"처럼 앞에 시험 구분이 있으면 번호 옆으로 뗍니다.
function splitStep(text) {
  const m = /^(필기|실기|\d차):\s*(.+)$/.exec(text);
  if (!m) return { exam: "", name: text };
  return { exam: m[1].endsWith("차") ? `${m[1]} 시험` : m[1], name: m[2] };
}

// 공부 순서 화살표 띠 (12/23 확정). 넓은 화면은 가로, 좁은 화면은 아래로 내려가는 세로 띠입니다.
export default function StudyBand({ items }) {
  const steps = (Array.isArray(items) ? items : [items]).filter((v) => !isPending(v));
  if (steps.length === 0) return <p>확인 중</p>;

  return (
    <ol className="study-band">
      {steps.map((text, i) => {
        const { exam, name } = splitStep(text);
        const last = i === steps.length - 1 && steps.length > 1;
        return (
          <li key={i} className={last ? "is-last" : ""} style={{ background: bandColor(i, steps.length) }}>
            <span className="band-num">{i + 1}{exam && ` · ${exam}`}</span>
            <span className="band-name">{name}</span>
          </li>
        );
      })}
    </ol>
  );
}
