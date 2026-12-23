import { TREND_FACTS, TREND_REASONS, TREND_SOURCES } from "../data/trends.js";

// 추천 목록 아래 "요즘 IT 자격증 흐름" 패널 (12/23 민규 요청, B안 확정). 숫자·출처는 data/trends.js
const src = (key) => TREND_SOURCES[key] ? TREND_SOURCES[key].label : "출처 확인 중";

export default function CertTrends() {
  return (
    <section className="trend-panel" aria-labelledby="trend-title">
      <div className="trend-head">
        <h2 id="trend-title">요즘 IT 자격증 흐름</h2>
        <span className="trend-sub">고르기 전에 참고만 해요</span>
      </div>
      <ul className="trend-stats">
        {TREND_FACTS.map((f) => (
          <li key={f.title}>
            <span className="trend-name">{f.title}</span>
            <strong className="trend-stat">{f.stat}</strong>
            <span className="trend-note">{f.note}</span>
            <small className="trend-src">{src(f.source)}</small>
          </li>
        ))}
      </ul>
      <div className="trend-why">
        <h3>왜 많이 딸까요?</h3>
        <ul>{TREND_REASONS.map((r) => <li key={r}>{r}</li>)}</ul>
      </div>
    </section>
  );
}
