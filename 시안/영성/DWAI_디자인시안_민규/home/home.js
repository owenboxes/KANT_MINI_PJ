// 홈 상단 캐릭터 시안: 투명 이미지를 1초에 24장씩 순서대로 그립니다 (index와 같은 방식)
// 동작 이름: 이미지 수
const CLIPS = { hello: 111, pour: 62, desk: 80, studyin: 24, study: 78, tidy: 96, wear: 96, sleep: 98 };
// 재생 속도: 숫자가 클수록 빨라요 (wake는 wear를 거꾸로 재생할 때)
const SPEED = { hello: 1.3, pour: 1, desk: 1.1, studyin: 1, study: .85, tidy: 1.3, wear: .85, wake: 1.1, sleep: .8 };
// 장면: 시작 동작(intro) → 반복 동작(loop) → 다른 장면으로 바뀔 때 마무리 동작(outro)
const SCENES = {
  day:     { intro: ['hello'],           loop: 'pour',  rest: 1600, title: '반가워요!', sub: '오늘도 한 뼘 자라 볼까요?' },
  evening: { intro: ['desk', 'studyin'], loop: 'study', outro: ['tidy'], title: '오늘도 한 걸음 더!', sub: '자라봄도 옆에서 같이 공부하고 있어요.' },
  night:   { intro: ['wear'],            loop: 'sleep', outro: ['wear', true], title: '오늘도 고생했어요', sub: '새싹도 자라봄도 쉬어 가는 시간이에요.' }
};
const $ = s => document.querySelector(s);
const cv = $('#cv'), ctx = cv.getContext('2d'), old = document.createElement('canvas');
old.width = cv.width; old.height = cv.height;
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;   // 움직임을 줄인 사용자
const wait = ms => new Promise(r => setTimeout(r, ms));
const store = {};
let run = 0, scene = '', looping = false, fadeFrom = 0;

function load(name) {
  return store[name] ??= Promise.all(Array.from({ length: CLIPS[name] }, (_, i) => new Promise(ok => {
    const im = new Image(); im.onload = im.onerror = () => ok(im);
    im.src = `media/${name}/${String(i).padStart(3, '0')}.webp`;
  })));
}
// 이미지는 오른쪽에 맞춰 그림 (tidy만 왼쪽이 더 넓음). 장면이 바뀌면 0.2초 동안 앞 장면과 겹쳐 부드럽게 넘김
function draw(im) {
  ctx.clearRect(0, 0, cv.width, cv.height);
  if (im.naturalWidth) ctx.drawImage(im, cv.width - im.naturalWidth, 0);
  const a = 1 - (performance.now() - fadeFrom) / 200;
  if (a > 0) { ctx.globalAlpha = a; ctx.drawImage(old, 0, 0); ctx.globalAlpha = 1; }
}
async function play(name, id, back = false) {          // back: 거꾸로 재생
  const list = await load(name); if (id !== run) return;
  const fps = 24 * SPEED[back ? 'wake' : name], last = list.length - 1;
  await new Promise(done => {
    const t0 = performance.now();
    (function step(now) {
      if (id !== run) return done();
      const i = Math.min(last, Math.max(0, Math.floor((now - t0) / 1000 * fps)));
      draw(list[back ? last - i : i]); i < last ? requestAnimationFrame(step) : done();
    })(t0);
  });
}
async function start(v) {
  if (v === scene) return;
  const id = ++run, s = SCENES[v], before = looping && SCENES[scene].outro;
  const octx = old.getContext('2d'); octx.clearRect(0, 0, old.width, old.height); octx.drawImage(cv, 0, 0); fadeFrom = performance.now();
  scene = v; looping = false;
  document.body.className = v;
  $('h1').textContent = s.title;
  $('.hello p').textContent = s.sub;
  document.querySelectorAll('.pick button').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === v));
  if (calm) { document.body.classList.toggle('asleep', v === 'night'); return draw((await load(s.loop))[0]); }
  if (before) await play(before[0], id, before[1]);     // 앞 장면 마무리: 책상 정리, 잠옷 넣기
  [...s.intro, s.loop, s.outro?.[0]].forEach(n => n && load(n));
  for (const n of s.intro) await play(n, id);
  if (id !== run) return;
  looping = true;
  document.body.classList.toggle('asleep', v === 'night');   // Zzz 보이기
  while (id === run) { await play(s.loop, id); if (s.rest) await wait(s.rest); }
}
document.querySelectorAll('.pick button').forEach(b => b.onclick = () => start(b.dataset.v));
// 지금 시각에 맞는 장면: 밤 22~8시, 저녁 18~22시, 낮 8~18시
const byClock = (h = new Date().getHours()) => h >= 22 || h < 8 ? 'night' : h >= 18 ? 'evening' : 'day';
let clock = byClock();
start(clock);
setInterval(() => { const c = byClock(); if (c !== clock) { clock = c; start(c); } }, 30000);   // 켜 둔 채 시간이 바뀌면 장면도 바뀜
