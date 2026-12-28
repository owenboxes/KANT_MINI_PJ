import { useEffect, useRef, useState } from "react";
import { prefersCalm } from "../../lib/motion.js";
import TrendCard from "./TrendCard.jsx";

const PER_PAGE = 2;     // 한 번에 보이는 카드 수
const STAY = 6000;      // 한 쪽에 머무는 시간(밀리초)

// 카드를 2개씩 자동으로 넘깁니다. 옆으로 밀거나 아래 점을 눌러 직접 넘길 수도 있어요.
// 마우스를 올리거나, 누르고 있거나, Tab 키로 고른 동안과 화면 밖에 있을 때는 멈춰요. 담당: 영성
export default function TrendSlides({ facts, sourceNumber, onOpen, paused }) {
  const trackRef = useRef(null);
  const settleRef = useRef(0);
  const [page, setPage] = useState(0);
  const [auto, setAuto] = useState(() => !prefersCalm()); // "동작 줄이기"를 켠 기기는 멈춘 채로 시작
  const [hold, setHold] = useState(false);
  const [seen, setSeen] = useState(false); // 지금 화면에 보이는지

  const pages = [];
  for (let i = 0; i < facts.length; i += PER_PAGE) pages.push(facts.slice(i, i + PER_PAGE));

  useEffect(() => {
    const watch = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.4 });
    watch.observe(trackRef.current);
    return () => { watch.disconnect(); clearTimeout(settleRef.current); };
  }, []);

  function go(to) {
    const track = trackRef.current;
    setPage(to);
    track.scrollTo({ left: to * track.clientWidth, behavior: prefersCalm() ? "auto" : "smooth" });
  }

  const running = auto && seen && !hold && !paused;
  useEffect(() => {
    if (!running) return undefined;
    const timer = setInterval(() => { if (!document.hidden) go((page + 1) % pages.length); }, STAY);
    return () => clearInterval(timer);
  }, [running, page, pages.length]);

  // 손으로 밀었을 때: 움직임이 멈춘 다음 지금 쪽을 맞춤 (처음으로 돌아갈 때 중간 쪽이 잠깐 켜지지 않게)
  function onScroll() {
    clearTimeout(settleRef.current);
    settleRef.current = setTimeout(() => {
      const track = trackRef.current;
      if (track) setPage(Math.round(track.scrollLeft / track.clientWidth));
    }, 140);
  }

  return (
    <div
      className="trend-slides"
      onPointerEnter={(e) => e.pointerType === "mouse" && setHold(true)}
      onPointerLeave={() => setHold(false)}
      onPointerDown={() => setHold(true)}
      onPointerUp={(e) => e.pointerType !== "mouse" && setHold(false)}
      onPointerCancel={() => setHold(false)}
      onFocus={(e) => e.target.matches(":focus-visible") && setHold(true)}
      onBlur={() => setHold(false)}
    >
      <div className="trend-track" ref={trackRef} onScroll={onScroll}>
        {pages.map((group, i) => (
          <ul className="trend-page" key={group[0].id} aria-label={`${i + 1} / ${pages.length}쪽`}>
            {group.map((fact) => (
              <li key={fact.id}>
                <TrendCard fact={fact} active={seen && i === page} source={sourceNumber(fact.source)} onOpen={onOpen} />
              </li>
            ))}
          </ul>
        ))}
      </div>

      <div className="trend-control">
        {pages.map((group, i) => (
          <button
            key={group[0].id}
            type="button"
            className="trend-dot"
            aria-label={`${i + 1}쪽: ${group.map((f) => f.title).join(", ")}`}
            aria-current={i === page ? "true" : undefined}
            onClick={() => go(i)}
          />
        ))}
        <button type="button" className="trend-auto" onClick={() => setAuto(!auto)}>
          {auto ? "멈추기" : "자동 넘김"}
        </button>
      </div>
    </div>
  );
}
