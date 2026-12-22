import { useEffect, useRef, useState } from "react";
import { CLIPS, SPEED } from "../lib/zarabomMotion.js";

// 자라봄 캐릭터: 투명 이미지 장면을 canvas에 1초 24장씩 그려 움직여요 (영성 님 player.js 방식)
// - play: 한 번씩 차례로 재생할 동작들, loop: 그 뒤 계속 반복할 동작
// - 영상이 아직 없거나 못 불러온 동작은 건너뛰고, 정지 3D 그림이 살짝 숨 쉬듯 움직여요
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
  cache[name] = Promise.all(nums.map((i) => new Promise((res) => {
    const im = new Image();
    im.onload = () => res(im);
    im.onerror = () => res(null);
    const custom = typeof window !== "undefined" && window.ZARABOM_URL;
    im.src = custom ? custom(name, i) : `${base()}/media/${name}/${String(i).padStart(3, "0")}.webp`;
  }))).then((list) => (list.every(Boolean) ? list : null));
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

export default function Zarabom({ play = [], loop = null, className = "" }) {
  const canvasRef = useRef(null);
  const [showing, setShowing] = useState(false); // canvas에 장면이 그려져 있는지
  const key = play.join(",") + "|" + (loop || "");

  useEffect(() => {
    let alive = true;
    let raf = 0;
    const cv = canvasRef.current;
    const ctx = cv && cv.getContext("2d");
    const draw = (im) => { if (ctx && im) { ctx.clearRect(0, 0, cv.width, cv.height); ctx.drawImage(im, 0, 0, cv.width, cv.height); } };

    const run = (name) => new Promise((done) => {
      load(name).then((list) => {
        if (!alive || !list) return done(false);
        setShowing(true);
        if (reduced()) { draw(list[list.length - 1]); return done(true); }
        const at = timeline(name, list.length);
        const t0 = performance.now();
        let i = 0;
        const step = (now) => {
          if (!alive) return done(false);
          while (i < list.length - 1 && now - t0 >= at[i + 1]) i++;
          draw(list[i]);
          if (i < list.length - 1) raf = requestAnimationFrame(step); else done(true);
        };
        raf = requestAnimationFrame(step);
      });
    });

    (async () => {
      for (const name of play) { if (!alive) return; await run(name); }
      if (!loop || reduced()) return;
      // 반복 동작: 영상이 없으면 한 번 확인하고 멈춰요 (정지 그림이 대신 숨 쉬어요)
      while (alive) { const ok = await run(loop); if (!ok) return; }
    })();
    return () => { alive = false; cancelAnimationFrame(raf); };
  }, [key]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className={`character zarabom${showing ? " is-playing" : ""} ${className}`} aria-hidden="true">
      <canvas ref={canvasRef} width="763" height="640" />
    </div>
  );
}
