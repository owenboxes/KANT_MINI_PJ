import { useEffect, useRef, useState } from "react";
import { HOME_CLIPS, HOME_SPEED, HOME_SCENES, homeScene, partOfDay } from "../../lib/zarabomMotion.js";

// 홈 맨 위 자라봄 (영성 님 home 시안 방식): 투명 이미지를 canvas에 1초 24장씩, 오른쪽에 맞춰 그려요.
// 장면: 시작 동작(intro) → 할 일(acts)을 차례로 반복 → 낮밤이 바뀌면 하던 일을 정리(leave·outro)하고 다음 장면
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
  const [failed, setFailed] = useState(false); // 첫 장면을 못 받았을 때만 정지 그림을 보여 줌
  const drawnRef = useRef(false);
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

  const prevRef = useRef({ scene: null, looping: false, leave: null }); // leave: 지금 하는 일을 끝낼 때의 동작 (예: 책상 정리)
  const scene = homeScene(part); // 낮 → 저녁으로 바뀔 때는 하던 일을 끊지 않음

  useEffect(() => {
    const cv = cvRef.current;
    const ctx = cv && cv.getContext("2d");
    if (!ctx) return undefined;
    let alive = true;
    let raf = 0;
    const draw = (im) => { drawnRef.current = true; ctx.clearRect(0, 0, cv.width, cv.height); if (im) ctx.drawImage(im, cv.width - im.naturalWidth, 0); };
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
    const s = HOME_SCENES[scene];
    // 동작 이미지를 다 받을 때까지 첫 장면을 먼저 보여 줌. 크기가 같아서 캐릭터가 갑자기 커지지 않음
    if (!drawnRef.current) {
      const first = new Image();
      first.onload = () => { if (alive && !drawnRef.current) { draw(first); setShowing(true); } };
      first.onerror = () => { if (alive) setFailed(true); };
      first.src = urlOf(s.intro[0], 0);
    }
    const prev = prevRef.current;
    const outro = prev.looping && prev.scene ? HOME_SCENES[prev.scene].outro : null;
    const leave = prev.looping ? prev.leave : null;
    prevRef.current = { scene, looping: false, leave: null };
    setAsleep(false);

    // 동작을 한 번씩 차례로 재생하고, 마지막으로 재생한 장면들을 돌려줌
    const playAll = async (names) => {
      let last = [];
      for (const n of names || []) {
        if (!alive) return last;
        const { clip, from = 0, back = false } = typeof n === "string" ? { clip: n } : n;
        const list = (await load(clip)).slice(from);
        if (list.length) { await play(list, HOME_SPEED[clip], back); last = list; }
      }
      return last;
    };

    (async () => {
      if (calm()) {
        const still = s.acts[0].loop;
        const list = (await load(still)).length ? await load(still) : await load(s.intro[0]);
        if (alive && list.length) { setShowing(true); draw(list[list.length - 1]); }
        setAsleep(scene === "night");
        return;
      }
      await playAll(leave);
      if (alive && outro) await play(await load(outro[0]), HOME_SPEED[outro[1] ? "wake" : outro[0]], !!outro[1]);
      const introList = await playAll(s.intro);
      if (!alive) return;
      prevRef.current.looping = true;
      setAsleep(scene === "night");

      let first = true;
      for (let i = 0; alive; i = (i + 1) % s.acts.length) {
        const act = s.acts[i];
        const next = s.acts[(i + 1) % s.acts.length];
        prevRef.current.leave = act.leave || null;
        const enterList = first ? [] : await playAll(act.enter); // 첫 번째 일은 인사(intro)에서 바로 이어짐
        first = false;
        if (!alive) return;
        [...(next.enter || []), next.loop].forEach((n) => load(n.clip || n)); // 다음 일로 넘어갈 때 끊기지 않게 미리 받아 둠
        let loopList = await load(act.loop);
        let pingPong = false;
        if (!loopList.length) { loopList = enterList.length ? enterList : introList; pingPong = true; } // 반복 동작이 아직 없으면 있는 장면을 앞뒤로
        if (!loopList.length) return;
        for (let n = 0; alive && n < (act.times || Infinity); n += 1) {
          await play(loopList, HOME_SPEED[act.loop] || 1);
          if (pingPong && alive) await play(loopList, HOME_SPEED[act.loop] || 1, true);
          if (act.rest && alive) await wait(act.rest);
        }
        await playAll(act.leave);
      }
    })();
    return () => { alive = false; cancelAnimationFrame(raf); };
  }, [scene]);

  return (
    <div ref={boxRef} className={`character zarabom-home${showing ? " is-playing" : failed ? "" : " is-loading"}${asleep ? " is-asleep" : ""}`} aria-hidden="true">
      <canvas ref={cvRef} width="912" height="640" />
      <span className="zzz"><i>z</i><i>z</i><i>Z</i></span>
    </div>
  );
}
