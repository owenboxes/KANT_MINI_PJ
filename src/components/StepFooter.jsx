import { Link } from "react-router-dom";
import { clearLastFilters } from "../lib/filter.js";

// index 하단 줄: 뒤로가기 + 진행 점 + 건너뛰기
export default function StepFooter({ steps, current, onPrev }) {
  function dotLabel(i) {
    const base = `${i + 1}단계 ${steps[i]}`;
    if (i < current) return `${base} 완료`;
    if (i === current) return `${base} 현재`;
    return base;
  }

  return (
    <footer className="step-foot">
      {current > 0 && (
        <button type="button" className="back-step-btn link-btn" onClick={onPrev}>
          <span aria-hidden="true">← </span>뒤로가기
        </button>
      )}
      <ol className="dots" aria-label={`진행 단계 (총 ${steps.length}단계)`}>
        {steps.map((name, i) => (
          <li
            key={name}
            className={i === current ? "on" : ""}
            aria-label={dotLabel(i)}
            title={dotLabel(i)}
            aria-current={i === current ? "step" : undefined}
          />
        ))}
      </ol>
      <Link className="skip-btn link-btn" to="/certs" onClick={clearLastFilters}>건너뛰기</Link>
    </footer>
  );
}
