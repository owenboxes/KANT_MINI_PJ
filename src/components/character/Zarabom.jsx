import { useEffect, useRef, useState } from "react";
import { CLIPS, SPEED, TRIM } from "../../lib/zarabomMotion.js";

// 자라봄 캐릭터: 투명 이미지 장면을 canvas에 1초 24장씩 그려 움직여요 (영성 님 player.js 방식)
// - play: 한 번씩 차례로 재생할 동작들, loop: 그 뒤 계속 반복할 동작
// - poster: 이 동작의 첫 장면을 먼저 보여 줘요 (동작 이미지를 다 받을 때까지. 크기가 같아서 바뀌는 순간이 안 보임)
// - 영상이 아직 없거나 못 불러온 동작은 건너뛰고, 첫 장면도 못 받으면 정지 3D 그림이 살짝 숨 쉬듯 움직여요
// - skip 숫자가 커지면: 하던 동작과 기다리던 동작을 멈추고 마지막 장면으로 바로 넘어가요 (애니메이션 스킵)
// - 움직임 줄이기 설정이면 영상 대신 정지 그림
const FPS = 24;
const cache = {};
const base = () => (typeof window !== "undefined" && window.ZARABOM_BASE) || "/zarabom";
// 미리보기처럼 일부 장면만 있을 때: window.ZARABOM_FRAMES = { 동작: [장면 번호…] }
const frameNumbers = (name) => {
  const only = typeof window !== "undefined" && window.ZARABOM_FRAMES && window.ZARABOM_FRAMES[name];
  if (only) return only;
  const n = CLIPS[name];
  return n ? Array.from({ length: n }, (_, i) => i) : null;
};

function load(name) {
  if (cache[name]) return cache[name];
  const nums = frameNumbers(name);
  if (!nums) return (cache[name] = Promise.resolve(null));
  // 미리보기처럼 장면을 한 파일에 묶어 둔 경우: window.ZARABOM_PACK("index", 이름) → 주소 목록
  const pack = typeof window !== "undefined" && window.ZARABOM_PACK;
  const srcs = pack ? pack("index", name) : Promise.resolve(null);
  cache[name] = srcs.then((list) => Promise.all(nums.map((i) => new Promise((res) => {
    const im = new Image();
    im.onload = () => res(im);
    im.onerror = () => res(null);
    const custom = typeof window !== "undefined" && window.ZARABOM_URL;
    const src = list ? list[i] : custom ? custom(name, i) : `${base()}/media/${name}/${String(i).padStart(3, "0")}.webp`;
    if (!src) res(null); else im.src = src;
  })))).then((list) => (list.every(Boolean) ? list : null));
  return cache[name];
}

function timeline(name, n) {
  const seg = SPEED[name] || [[0, 1]];
  const at = [0];
  for (let i = 1; i < n; i++) {
    const hit = seg.filter((s) => i > s[0]).pop();
    at.push(at[i - 1] + 1000 / FPS / (hit ? hit[1] : seg[0][1]));
  }
  return at;
}

function reduced() {
  return typeof window !== "undefined" && window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export default function Zarabom({ play = [], loop = null, poster = null, className = "", onDone, skip = 0 }) {
  const canvasRef = useRef(null);
  const [showing, setShowing] = useState(false); // canvas에 장면이 그려져 있는지
  const [failed, setFailed] = useState(!poster); // 첫 장면을 못 받았는지 (그때만 정지 그림)
  const key = play.join(",") + "|" + (loop || "");
  // 단계가 빨리 넘어가도 하던 동작은 끝까지 하고, 새 동작은 그 뒤에 이어서 (영성 님 시안과 같은 방식)
  const chainRef = useRef(Promise.resolve());
  const genRef = useRef(0);       // 반복 동작을 멈출 때 쓰는 번호
  const aliveRef = useRef(true);
  const rafRef = useRef(0);

  const onDoneRef = useRef(onDone); // 이번 동작들이 끝났을 때 알려 줄 함수 (질문 화면 연출 단계용)
  onDoneRef.current = onDone;

  const skipRef = useRef(skip);
  skipRef.current = skip;

  const queuedKeyRef = useRef(null); // 같은 차례를 두 번 넣지 않게 (개발 모드 StrictMode는 효과를 두 번 실행해요)
  useEffect(() => {
    aliveRef.current = true;
    return () => { aliveRef.current = false; cancelAnimationFrame(rafRef.current); };
  }, []);

  const drawnRef = useRef(false); // 동작이 이미 시작됐으면 첫 장면으로 덮어쓰지 않음
  useEffect(() => {
    if (!poster) return undefined;
    let on = true;
    const im = new Image();
    im.onload = () => {
      if (!on || drawnRef.current) return;
      canvasRef.current.getContext("2d").drawImage(im, 0, 0, 763, 640);
      setShowing(true);
    };
    im.onerror = () => { if (on) setFailed(true); };
    im.src = `${base()}/media/${poster}/000.webp`;
    load(poster); // 로고가 나오는 동안 나머지 장면도 미리 받아 둠
    return () => { on = false; };
  }, [poster]);

  useEffect(() => {
    const cv = canvasRef.current;
    const ctx = cv && cv.getContext("2d");
    const draw = (im) => { if (ctx && im) { ctx.clearRect(0, 0, cv.width, cv.height); ctx.drawImage(im, 0, 0, cv.width, cv.height); } };
    if (queuedKeyRef.current === key) return undefined;
    queuedKeyRef.current = key;
    const gen = ++genRef.current;     // 앞의 반복 동작은 이번 차례에서 멈춤
    const live = () => aliveRef.current;
    const skipAt = skipRef.current;   // 이 차례를 시작한 뒤 스킵을 눌렀는지 비교할 값
    const skipped = () => skipRef.current !== skipAt;

    const run = (name, stopOnNewer) => new Promise((done) => {
      load(name).then((all) => {
        const list = all && TRIM[name] ? all.slice(TRIM[name][0], TRIM[name][1]) : all; // 일부 장면만 쓰는 동작
        if (!live() || !list || (stopOnNewer && gen !== genRef.current)) return done(false);
        drawnRef.current = true;
        setShowing(true);
        if (reduced() || skipped()) { draw(list[list.length - 1]); return done(true); }
        const at = timeline(name, list.length);
        const t0 = performance.now();
        let i = 0;
        const step = (now) => {
          if (!live() || (stopOnNewer && gen !== genRef.current)) return done(false);
          if (skipped()) { draw(list[list.length - 1]); return done(true); }
          while (i < list.length - 1 && now - t0 >= at[i + 1]) i++;
          draw(list[i]);
          if (i < list.length - 1) rafRef.current = requestAnimationFrame(step); else done(true);
        };
        rafRef.current = requestAnimationFrame(step);
      });
    });

    play.forEach((n) => load(n)); // 미리 불러오기
    chainRef.current = chainRef.current.then(async () => {
      for (const [i, name] of play.entries()) {
        if (!live()) return;
        if (skipped() && i < play.length - 1) continue; // 스킵하면 마지막 동작의 마지막 장면만 보여 줌
        await run(name, false);
      }
      // 이 차례의 동작이 다 끝났고 그사이 새 차례가 없으면 알려 줌
      if (live() && gen === genRef.current && onDoneRef.current) onDoneRef.current();
      if (!loop || reduced()) return;
      while (live() && gen === genRef.current) { const ok = await run(loop, true); if (!ok) return; }
    });
  }, [key]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className={`character zarabom${showing ? " is-playing" : failed ? "" : " is-loading"} ${className}`} aria-hidden="true">
      <canvas ref={canvasRef} width="763" height="640" />
    </div>
  );
}
