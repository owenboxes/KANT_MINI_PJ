import { TREND_FACTS, TREND_REASONS, TREND_SOURCES, CERT_TRENDS } from "../data/trends.js";

// 추천 목록 아래 "요즘 흐름" 안내 (12/23 민규 요청, 시안 B·C). 미리보기에서는 html[data-certtrend]로 하나만 보여 줘요.
const src = (key) => TREND_SOURCES[key] ? TREND_SOURCES[key].label : "출처 확인 중";

// 카드 안 한 줄 (시안 A). 출처가 있는 자격증만 나와요.
export function TrendLine({ id }) {
  const t = CERT_TRENDS[id];
  if (!t) return null;
  return (
    <span className="trend-line">
      <span className="trend-up" aria-hidden="true">▲</span> {t.text}
      <small> · {src(t.source)}</small>
    </span>
  );
}

export default function CertTrends() {
  return (
    <>
      {/* 시안 B: 요즘 흐름 패널 */}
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

      {/* 시안 C: 자라봄 말풍선 팁 */}
      <aside className="trend-tip" aria-label="자라봄 팁">
        <span className="trend-tip-char" aria-hidden="true" />
        <p className="trend-tip-bubble">
          <b>알고 있었어?</b> 데이터 자격증 ADsP 응시자가 2024년에 7만 명을 넘었어. 10년 전보다 50배쯤 많아졌대. 개발이 아닌 직무에서도 데이터 분석을 쓰기 때문이래.
          <small> · {src("kdata2024")}</small>
        </p>
      </aside>
    </>
  );
}
