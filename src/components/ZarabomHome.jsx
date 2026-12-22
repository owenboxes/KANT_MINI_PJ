import { useEffect, useRef, useState } from "react";
import { HOME_CLIPS, HOME_SPEED, HOME_SCENES, partOfDay } from "../lib/zarabomMotion.js";

// 홈 맨 위 자라봄 (영성 님 home 시안 방식): 투명 이미지를 canvas에 1초 24장씩, 오른쪽에 맞춰 그려요.
// 장면: 시작 동작(intro) → 반복 동작(loop) → 시간대가 바뀌면 마무리 동작(outro) 뒤 다음 장면
// 이미지 위치: public/zarabom/home/media/동작이름/000.webp … (이름·번호는 영성 님 media 그대로)
// 받은 장면이 일부뿐이면 있는 장면만으로 움직이고, 반복 동작이 없으면 시작 동작의 있는 장면을 앞뒤로 반복해요.
const store = {};
const base = () => (typeof window !== "undefined" && window.ZARABOM_BASE) || "/zarabom";
const urlOf = (name, i) => {
  const custom = typeof window !== "undefined" && window.ZARABOM_HOME_URL;
  return custom ? custom(name, i) : `${base()}/home/media/${name}/${String(i).padStart(3, "0")}.webp`;
};
function load(name) {
  if (store[name]) return store[name];
  const n = HOME_CLIPS[name] || 0;
  const pack = typeof window !== "undefined" && window.ZARABOM_PACK;
  const srcs = pack ? pack("home", name) : Promise.resolve(null);
  store[name] = srcs.then((packed) => Promise.all(Array.from({ length: n }, (_, i) => new Promise((ok) => {
    const im = new Image();
    im.onload = () => ok(im);
    im.onerror = () => ok(null);
    const src = packed ? packed[i] : urlOf(name, i);
    if (!src) ok(null); else im.src = src;
  })))).then((list) => list.filter(Boolean));
  return store[name];
}
const calm = () => typeof window !== "undefined" && window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

export default function ZarabomHome({ part: forced }) {
  const boxRef = useRef(null);
  const cvRef = useRef(null);
  const [part, setPart] = useState(forced || partOfDay());
  const [showing, setShowing] = useState(false);
  const [asleep, setAsleep] = useState(false);

  // 켜 둔 채 시간이 바뀌면 장면도 바뀜 (30초마다 확인)
  useEffect(() => {
    if (forced) { setPart(forced); return undefined; }
    // 미리보기에서 시간대를 바꿔 볼 때: window.ZARABOM_FORCE_PART + "zarabom-part" 이벤트
    const now = () => (typeof window !== "undefined" && window.ZARABOM_FORCE_PART) || partOfDay();
    setPart(now());
    const onForce = () => setPart(now());
    window.addEventListener("zarabom-part", onForce);
    const t = setInterval(() => setPart(now()), 30000);
    return () => { clearInterval(t); window.removeEventListener("zarabom-part", onForce); };
  }, [forced]);

  // 홈 맨 위 띠에 지금 시간대를 표시 (밤 하늘·글자색용)
  useEffect(() => {
    const band = boxRef.current && boxRef.current.closest(".home-top");
    if (band) band.dataset.part = part;
  }, [part]);

  const prevRef = useRef({ scene: null, looping: false });

  useEffect(() => {
    const cv = cvRef.current;
    const ctx = cv && cv.getContext("2d");
    if (!ctx) return undefined;
    let alive = true;
    let raf = 0;
    const draw = (im) => { ctx.clearRect(0, 0, cv.width, cv.height); if (im) ctx.drawImage(im, cv.width - im.naturalWidth, 0); };
    const play = (list, speed, back = false) => new Promise((done) => {
      if (!list.length) return done(false);
      setShowing(true);
      const fps = 24 * speed;
      const last = list.length - 1;
      const t0 = performance.now();
      const step = (now) => {
        if (!alive) return done(false);
        const i = Math.min(last, Math.max(0, Math.floor(((now - t0) / 1000) * fps)));
        draw(list[back ? last - i : i]);
        if (i < last) raf = requestAnimationFrame(step); else done(true);
      };
      raf = requestAnimationFrame(step);
    });
    const s = HOME_SCENES[part];
    const prev = prevRef.current;
    const outro = prev.looping && prev.scene && HOME_SCENES[prev.scene].outro;
    prevRef.current = { scene: part, looping: false };
    setAsleep(false);

    (async () => {
      if (calm()) {
        const list = (await load(s.loop)).length ? await load(s.loop) : await load(s.intro[0]);
        if (alive && list.length) { setShowing(true); draw(list[list.length - 1]); }
        setAsleep(part === "night");
        return;
      }
      if (outro) await play(await load(outro[0]), HOME_SPEED[outro[1] ? "wake" : outro[0]], !!outro[1]);
      let lastList = [];
      for (const n of s.intro) {
        if (!alive) return;
        const list = await load(n);
        if (list.length) { await play(list, HOME_SPEED[n]); lastList = list; }
      }
      if (!alive) return;
      prevRef.current.looping = true;
      setAsleep(part === "night");
      let loopList = await load(s.loop);
      let pingPong = false;
      if (!loopList.length) { loopList = lastList; pingPong = true; } // 반복 동작이 아직 없으면 있는 장면을 앞뒤로
      if (!loopList.length) return;
      while (alive) {
        await play(loopList, HOME_SPEED[s.loop] || 1);
        if (pingPong && alive) await play(loopList, HOME_SPEED[s.loop] || 1, true);
        if (s.rest && alive) await wait(s.rest);
      }
    })();
    return () => { alive = false; cancelAnimationFrame(raf); };
  }, [part]);

  return (
    <div ref={boxRef} className={`character zarabom-home${showing ? " is-playing" : ""}${asleep ? " is-asleep" : ""}`} aria-hidden="true">
      <canvas ref={cvRef} width="912" height="640" />
      <span className="zzz"><i>z</i><i>z</i><i>Z</i></span>
    </div>
  );
}
