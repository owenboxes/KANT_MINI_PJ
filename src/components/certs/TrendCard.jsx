import { useEffect, useState } from "react";
import { prefersCalm } from "../../lib/motion.js";

const RISE = 1300; // 숫자가 다 올라가는 시간(밀리초)
const WAIT = 250;  // 카드가 들어오기 시작한 뒤 숫자가 움직이기까지

// 자격증 하나의 응시자 수와 증가 막대. active가 되면 숫자가 0부터 올라가고 막대가 자랍니다.
// 밖으로 나가는 동안에는 숫자를 그대로 두고, 완전히 나간 뒤(resting)에 0으로 되돌려요. 담당: 영성
export default function TrendCard({ fact, active, resting, source, onOpen }) {
  const [rate, setRate] = useState(0); // 0(시작) ~ 1(끝)

  useEffect(() => {
    if (!active || prefersCalm()) return undefined;
    let frame;
    const start = performance.now();
    const step = (now) => {
      const t = Math.min(1, Math.max(0, now - start - WAIT) / RISE);
      setRate(1 - (1 - t) ** 3); // 끝으로 갈수록 천천히
      if (t < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [active]);

  useEffect(() => {
    if (resting) setRate(0);
  }, [resting]);

  const now = prefersCalm() ? 1 : rate;
  const most = Math.max(fact.count, fact.before);
  const bars = [
    { label: fact.beforeLabel, value: fact.before, kind: "is-before" },
    { label: fact.nowLabel, value: fact.count, kind: "is-now" }
  ];

  return (
    <button
      type="button"
      className="trend-card"
      aria-label={`${fact.title}, ${fact.when} ${fact.count.toLocaleString()}명, ${fact.growth}. 상세보기`}
      onClick={(e) => onOpen(fact.id, e.currentTarget)}
    >
      <span className="trend-card-top">
        <span className="trend-name">{fact.title}</span>
        <span className="trend-growth">{fact.growth}</span>
      </span>
      <span className="trend-stat"><strong>{Math.round(fact.count * now).toLocaleString()}</strong>명<sup>{source}</sup></span>
      <span className="trend-when">{fact.when}</span>
      <span className="trend-bars">
        {bars.map((b) => (
          <span className={`trend-bar ${b.kind}`} key={b.kind}>
            <span>{b.label}</span>
            <span className="trend-bar-line"><i style={{ width: `${(b.value / most) * 100 * now}%` }} /></span>
          </span>
        ))}
      </span>
    </button>
  );
}
