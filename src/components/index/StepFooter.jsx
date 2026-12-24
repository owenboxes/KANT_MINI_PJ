import { Link } from "react-router-dom";
import { clearLastFilters } from "../../lib/lastFilters.js";

// index 하단 줄: 뒤로가기 + 진행 점 + 건너뛰기
// onSkipMotion이 있으면(캐릭터 동작이 나오는 단계) 가운데에 "애니메이션 스킵"만 보여 줘요.
// 질문 전체를 건너뛰는 "건너뛰기"와 헷갈려 고른 조건이 지워지지 않게, 그동안은 숨깁니다.
export default function StepFooter({ steps, current, onPrev, onSkipMotion }) {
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
      {onSkipMotion
        ? <button type="button" className="skip-motion" onClick={onSkipMotion}>애니메이션 스킵</button>
        : <Link className="skip-btn link-btn" to="/certs" onClick={clearLastFilters}>건너뛰기</Link>}
    </footer>
  );
}
