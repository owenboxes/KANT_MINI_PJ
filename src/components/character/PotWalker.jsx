import { useEffect, useRef } from "react";
import { POT } from "../../lib/zarabomMotion.js";
import { prefersCalm } from "../../lib/motion.js";

// "내 자격증 여정" 막대 위 화분 든 자라봄 (영성 home 시안의 화분걷기·화분도착 영상).
// 첫 막대 왼쪽 끝에서 지금 단계까지 걸어와, 화분을 보여 준 뒤 그 자리에 서 있습니다.
// 막대가 화면에 보일 때 이미지를 불러와 출발하고, 움직임을 줄인 사용자에게는 도착한 모습만 보여 줍니다.
const cache = {};
function load(name, count) {
  const base = window.ZARABOM_BASE || "/zarabom";
  cache[name] ??= Promise.all(Array.from({ length: count }, (_, i) => new Promise((done) => {
    const im = new Image();
    im.onload = () => done(im);
    im.onerror = () => done(null);
    im.src = `${base}/home/media/${name}/${String(i).padStart(3, "0")}.webp`;
  }))).then((list) => list.filter(Boolean));
  return cache[name];
}

export default function PotWalker() {
  const actorRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const actor = actorRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const bars = [...actor.closest(".journey-steps").querySelectorAll(".journey-bar")];
    const mine = actor.parentElement;
    let alive = true;
    let raf = 0;

    const draw = (im) => { ctx.clearRect(0, 0, canvas.width, canvas.height); if (im) ctx.drawImage(im, 0, 0); };
    // 목적지까지 남은 거리(px)만큼 캐릭터를 뒤로 두고, 막대도 캐릭터가 지나간 만큼만 칠합니다.
    const place = (rest) => {
      actor.style.setProperty("--rest", `${-rest}px`);
      const goal = mine.getBoundingClientRect().left + mine.clientWidth * (parseFloat(mine.style.getPropertyValue("--fill")) / 100);
      bars.slice(0, bars.indexOf(mine) + 1).forEach((bar) => {
        const r = bar.getBoundingClientRect();
        const pct = Math.min(100, Math.max(0, ((goal - rest - r.left) / r.width) * 100));
        bar.style.setProperty("--walk", `${pct}%`);
      });
    };
    const finish = () => {
      actor.style.removeProperty("--rest");
      bars.forEach((bar) => bar.style.removeProperty("--walk"));
    };

    // 출발 전에는 막대를 비워 둡니다. (움직임을 줄인 사용자는 처음부터 도착한 모습)
    const calm = prefersCalm();
    if (!calm) bars.slice(0, bars.indexOf(mine) + 1).forEach((bar) => bar.style.setProperty("--walk", "0%"));

    async function start() {
      const [walk, stop] = await Promise.all([load("potwalk", POT.walk), load("potstop", POT.stop)]);
      if (!alive) return;
      if (!stop.length) { finish(); return; }
      actor.classList.add("is-ready");
      if (!walk.length || calm) {
        finish();
        draw(stop[stop.length - 1]);
        return;
      }
      const goal = mine.getBoundingClientRect().left + mine.clientWidth * (parseFloat(mine.style.getPropertyValue("--fill")) / 100);
      const distance = Math.max(0, goal - bars[0].getBoundingClientRect().left);
      const fps = 24 * POT.speed;
      const seconds = Math.max(1.5, distance / POT.pace);
      const total = Math.round(seconds * fps);
      const n = walk.length;
      const t0 = performance.now();
      let arrived = false;
      const step = (now) => {
        if (!alive) return;
        const t = Math.max(0, (now - t0) / 1000);
        const f = Math.floor(t * fps);
        if (f < total) {
          place(distance * (1 - Math.min(1, t / seconds)));
          draw(walk[(((POT.join - total + f) % n) + n) % n]); // 도착할 때 멈춤 동작의 첫 자세와 이어지게
        } else {
          if (!arrived) { arrived = true; finish(); }
          let k = Math.floor((t - total / fps) * 24 * POT.show);
          const last = stop.length - 1;
          if (k > last) { k = (k - last) % 50; k = k < 25 ? last - k : last - 50 + k; } // 서 있는 구간을 앞뒤로 반복
          draw(stop[Math.max(0, k)]);
        }
        raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    }

    const seen = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) { seen.disconnect(); start(); }
    }, { threshold: 0.5 }); // 1이면 소수점 크기 때문에 "다 보임"이 안 잡히는 브라우저가 있음
    seen.observe(mine);
    return () => { alive = false; cancelAnimationFrame(raf); seen.disconnect(); finish(); };
  }, []);

  return (
    <div ref={actorRef} className="journey-actor">
      <canvas ref={canvasRef} width={POT.width} height={POT.height} />
    </div>
  );
}
