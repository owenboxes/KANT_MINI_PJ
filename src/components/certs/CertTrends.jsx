import { TREND_FACTS, TREND_REASONS, TREND_SOURCES } from "../../data/trends.js";
import TrendSlides from "./TrendSlides.jsx";
import "../../styles/trends.css";

// 추천 목록 아래 "요즘 많이 찾는 IT 자격증" 패널 (12/23 민규 요청). 숫자·출처는 data/trends.js
// 카드는 2개씩 자동으로 넘어가고(TrendSlides), 출처는 맨 아래에 번호 순서대로 모아서 보여 줘요.
// onOpen: 카드를 누르면 상세 팝업 열기, paused: 팝업이 떠 있는 동안 자동 넘김 멈추기
export default function CertTrends({ onOpen, paused }) {
  const sourceKeys = [...new Set([...TREND_FACTS.map((f) => f.source), "hankyung2025"])];

  return (
    <section className="trend-panel" aria-labelledby="trend-title">
      <div className="trend-head">
        <span className="trend-eyebrow">참고</span>
        <h2 id="trend-title">요즘 많이 찾는 IT 자격증</h2>
        <p className="trend-sub">몇 년 사이 도전하는 사람이 늘어난 자격증이에요</p>
      </div>

      <TrendSlides facts={TREND_FACTS} sourceNumber={(key) => sourceKeys.indexOf(key) + 1} onOpen={onOpen} paused={paused} />

      <div className="trend-why">
        <h3>데이터 자격증은 왜 많이 딸까요?</h3>
        <ul>
          {TREND_REASONS.map((r) => (
            <li key={r.head}><b>{r.head}</b><span>{r.text}</span></li>
          ))}
        </ul>
      </div>

      <ol className="trend-sources">
        {sourceKeys.map((k) => <li key={k}>{TREND_SOURCES[k].label}</li>)}
      </ol>
    </section>
  );
}
