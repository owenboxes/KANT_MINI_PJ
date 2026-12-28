import { useEffect, useRef, useState } from "react";
import { prefersCalm } from "../../lib/motion.js";
import TrendCard from "./TrendCard.jsx";

const PER_PAGE = 2;     // 한 번에 보이는 카드 수
const STAY = 7000;      // 한 쪽에 머무는 시간(밀리초, 넘어가는 시간 포함)
const SLIDE = 1000;     // 다음 쪽으로 넘어가는 데 걸리는 시간(밀리초)

const ease = (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2); // 천천히 출발해서 천천히 멈춤

// 카드를 2개씩 자동으로 넘깁니다. 옆으로 밀거나 아래 점을 눌러 직접 넘길 수도 있어요.
// 끝없이 도는 것처럼 보이게 양 끝에 복사본을 둬요: [3쪽 복사본][1쪽][2쪽][3쪽][1쪽 복사본]
// 복사본에 도착하면 똑같이 생긴 진짜 쪽으로 몰래 옮겨서, 3쪽 다음에도 오른쪽으로 1쪽이 나와요.
// 마우스를 올리거나, 누르고 있거나, Tab 키로 고른 동안과 화면 밖에 있을 때는 멈춰요. 담당: 영성
export default function TrendSlides({ facts, sourceNumber, onOpen, paused }) {
  const trackRef = useRef(null);
  const frameRef = useRef(0);  // 넘어가는 중이면 0이 아님
  const settleRef = useRef(0);
  const pageRef = useRef(0);
  const [page, setPage] = useState(0);
  const [leaving, setLeaving] = useState(-1); // 넘어가는 동안 밖으로 나가고 있는 쪽
  const [auto, setAuto] = useState(() => !prefersCalm()); // "동작 줄이기"를 켠 기기는 멈춘 채로 시작
  const [hold, setHold] = useState(false);
  const [seen, setSeen] = useState(false);     // 지금 화면에 보이는지
  const [opened, setOpened] = useState(false); // 한 번이라도 보였는지 (숫자를 처음 올리는 때)

  const pages = [];
  for (let i = 0; i < facts.length; i += PER_PAGE) pages.push(facts.slice(i, i + PER_PAGE));
  const n = pages.length;
  const slots = [n - 1, ...pages.keys(), 0]; // 칸마다 보여 줄 쪽 번호. 첫 칸과 마지막 칸이 복사본

  function show(next) {
    pageRef.current = next;
    setPage(next);
  }
  // 움직임 없이 지금 쪽의 진짜 칸으로 맞춤
  function jump() {
    const track = trackRef.current;
    track.scrollLeft = (pageRef.current + 1) * track.clientWidth;
  }
  function stop() {
    cancelAnimationFrame(frameRef.current);
    frameRef.current = 0;
    trackRef.current?.classList.remove("is-moving");
    setLeaving(-1);
  }

  useEffect(() => {
    const track = trackRef.current;
    const watch = new IntersectionObserver(([e]) => {
      setSeen(e.isIntersecting);
      if (e.isIntersecting) setOpened(true);
    }, { threshold: 0.4 });
    const resize = new ResizeObserver(() => { stop(); jump(); }); // 처음 한 번과 화면 크기가 바뀔 때
    watch.observe(track);
    resize.observe(track);
    return () => { watch.disconnect(); resize.disconnect(); stop(); clearTimeout(settleRef.current); };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  function go(next) {
    if (next === pageRef.current) return;
    const track = trackRef.current;
    stop();
    clearTimeout(settleRef.current);
    setLeaving(pageRef.current);
    show(next);
    if (prefersCalm()) { setLeaving(-1); jump(); return; }

    const width = track.clientWidth;
    const from = track.scrollLeft;
    // 같은 쪽이 있는 칸(진짜, 복사본) 중에서 가까운 칸으로 감. 거리가 같으면 오른쪽
    const slot = slots.flatMap((p, i) => (p === next ? [i] : []))
      .sort((a, b) => Math.abs(a - from / width) - Math.abs(b - from / width) || b - a)[0];
    const start = performance.now();
    track.classList.add("is-moving"); // 넘어가는 동안 칸에 붙는 기능(scroll-snap)을 끔
    const step = (now) => {
      const t = Math.min(1, Math.max(0, now - start) / SLIDE);
      track.scrollLeft = from + (slot * width - from) * ease(t);
      if (t < 1) { frameRef.current = requestAnimationFrame(step); return; }
      jump();
      stop();
    };
    frameRef.current = requestAnimationFrame(step);
  }

  const running = auto && seen && !hold && !paused;
  useEffect(() => {
    if (!running) return undefined;
    const timer = setInterval(() => { if (!document.hidden) go((page + 1) % n); }, STAY);
    return () => clearInterval(timer);
  }, [running, page, n]); // eslint-disable-line react-hooks/exhaustive-deps

  // 손으로 밀었을 때: 움직임이 멈춘 다음 지금 쪽을 맞추고, 복사본이면 진짜 쪽으로 옮김
  function onScroll() {
    if (frameRef.current) return;
    clearTimeout(settleRef.current);
    settleRef.current = setTimeout(() => {
      const track = trackRef.current;
      if (!track || frameRef.current) return;
      const slot = Math.round(track.scrollLeft / track.clientWidth);
      show(slots[slot]);
      if (slot === 0 || slot === n + 1) jump();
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
      <div className="trend-track" ref={trackRef} onScroll={onScroll} onTouchStart={() => frameRef.current && stop()}>
        {slots.map((p, slot) => {
          const copy = slot === 0 || slot === n + 1;
          return (
            <ul className="trend-page" key={slot} aria-label={`${p + 1} / ${n}쪽`} aria-hidden={copy || undefined} inert={copy}>
              {pages[p].map((fact) => (
                <li key={fact.id}>
                  <TrendCard
                    fact={fact}
                    active={opened && p === page}
                    resting={p !== page && p !== leaving}
                    source={sourceNumber(fact.source)}
                    onOpen={onOpen}
                  />
                </li>
              ))}
            </ul>
          );
        })}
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
