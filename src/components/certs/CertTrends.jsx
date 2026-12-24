import { TREND_FACTS, TREND_REASONS, TREND_SOURCES } from "../../data/trends.js";

// 추천 목록 아래 "요즘 IT 자격증 흐름" 패널 (12/23 민규 요청, B안 확정). 숫자·출처는 data/trends.js
// 숫자 카드마다 작은 번호를 달고, 출처는 패널 맨 아래에 번호 순서대로 모아서 보여 줘요.
export default function CertTrends() {
  const sourceKeys = [...new Set(TREND_FACTS.map((f) => f.source))];
  const num = (key) => sourceKeys.indexOf(key) + 1;

  return (
    <section className="trend-panel" aria-labelledby="trend-title">
      <div className="trend-head">
        <span className="trend-eyebrow">참고</span>
        <h2 id="trend-title">요즘 많이 찾는 IT 자격증</h2>
        <p className="trend-sub">응시자가 꾸준히 늘고 있는 자격증이에요</p>
      </div>

      <ul className="trend-stats">
        {TREND_FACTS.map((f) => (
          <li key={f.title}>
            <span className="trend-name">{f.title}</span>
            <span className="trend-stat"><strong>{f.stat}</strong>{f.unit}<sup>{num(f.source)}</sup></span>
            <span className="trend-when">{f.when}</span>
            <span className="trend-growth">{f.growth}</span>
          </li>
        ))}
      </ul>

      <div className="trend-why">
        <h3>왜 많이 딸까요?</h3>
        <ul>
          {TREND_REASONS.map((r) => (
            <li key={r.head}><b>{r.head}</b><span>{r.text}</span></li>
          ))}
        </ul>
      </div>

      <ol className="trend-sources">
        {sourceKeys.map((k) => <li key={k}>{TREND_SOURCES[k] ? TREND_SOURCES[k].label : "출처 확인 중"}</li>)}
      </ol>
    </section>
  );
}
