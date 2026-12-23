// index 5단계 흐름 + 캐릭터 영상 재생 (HTML·CSS·JS만 사용)
const $ = s => document.querySelector(s);
const app = $('#app'), panel = $('#panel'), cv = $('#cv'), ctx = cv.getContext('2d');
const still = $('#still'), toast = $('#toast');
const FPS = 24;
// 프레임마다 보여 줄 시각(ms)을 미리 계산: clips.js의 SPEED로 구간별 속도를 조절
function timeline(name, n) {
  const seg = SPEED[name] || [[0, 1]], at = [0];
  for (let i = 1; i < n; i++) {
    const rate = seg.filter(s => i > s[0]).pop()?.[1] || seg[0][1];
    at.push(at[i - 1] + 1000 / FPS / rate);
  }
  return at;
}

// ---------- 영상 프레임 미리 불러오기 ----------
const frames = {};
function load(name) {
  if (frames[name]) return frames[name].ready;
  const list = [], n = CLIPS[name];
  const ready = Promise.all(Array.from({ length: n }, (_, i) => new Promise(res => {
    const im = new Image(); im.onload = im.onerror = res;
    im.src = `media/${name}/${String(i).padStart(3, '0')}.webp`; list[i] = im;
  })));
  frames[name] = { list, ready };
  return ready;
}
const ORDER = ['wave', 'hop', 'takeout', 'dig', 'seed', 'tuck', 'water', 'sprout'];
function draw(im) { if (im && im.complete && im.naturalWidth) { ctx.clearRect(0, 0, cv.width, cv.height); ctx.drawImage(im, 0, 0, cv.width, cv.height); } }

let run = 0;
async function play(name, cue, onCue) {              // cue: 이 프레임에 오면 onCue 실행
  const id = run;
  await load(name);
  const list = frames[name].list, n = list.length, at = timeline(name, n);
  if (still.checked) { draw(list[n - 1]); onCue && onCue(); return; }          // 움직임 줄이기: 마지막 장면만
  return new Promise(done => {
    const t0 = performance.now(); let i = 0;
    (function step(now) {
      if (id !== run) return done();
      while (i < n - 1 && now - t0 >= at[i + 1]) i++;
      draw(list[i]);
      if (onCue && i >= cue) { onCue(); onCue = null; }
      i < n - 1 ? requestAnimationFrame(step) : done();
    })(t0);
  });
}
async function playAll(names) { for (const n of names) { const id = run; await play(n); if (id !== run) return false; } return true; }

// ---------- 화면 단계 ----------
const answers = { identity: null, fields: [], edu: null };
function dots(step) { [...document.querySelectorAll('#dots i')].forEach((d, i) => d.className = i + 1 < step ? 'past' : i + 1 === step ? 'now' : ''); app.dataset.step = step; }
function say(t) { toast.textContent = t; clearTimeout(say.t); say.t = setTimeout(() => toast.textContent = '', 2600); }
function render({ step, talk, title, sub, options = [], multi = false, next = false, busy = false, extra = '' }) {
  dots(step);
  panel.className = busy ? 'busy' : '';
  panel.innerHTML = `<span class="talk">${talk}</span><h1 tabindex="-1">${title}</h1><p>${sub}</p>
    ${options.length ? `<div class="options">${options.map(o => `<button class="opt" aria-pressed="false" data-v="${o[0]}">${o[0]}${o[1] ? `<small>${o[1]}</small>` : ''}</button>`).join('')}</div>` : ''}
    ${next ? '<button class="next" disabled>다음 <span>→</span></button>' : ''}${extra}`;
  panel.dataset.multi = multi;
}

const STEP1 = () => render({ step: 1, talk: '반가워, 나는 자라봄이야!', title: '전공과 경력을 알려 줘', sub: '너에게 맞는 IT 자격증을 함께 찾아볼게.',
  options: [['비전공자'], ['전공자'], ['비전공자', '동일·유사 직무 4년 이상']] });
const STEP3 = () => render({ step: 3, talk: '네 관심사가 씨앗이 될 거야', title: '어떤 분야가 궁금해?', sub: '여러 개 골라도 좋아.',
  options: [['개발'], ['웹·디자인'], ['데이터'], ['서버·네트워크']], multi: true, next: true });
const STEP4 = () => render({ step: 4, talk: '씨앗을 잘 심었어!', title: '학력은 어떻게 돼?', sub: '응시 자격을 확인하는 데만 쓸게.',
  options: [['고등학교 졸업 이하'], ['전문대 졸업(예정)·재학'], ['4년제 재학'], ['4년제 졸업(예정)'], ['학점은행제 등', '106학점 이상']] });

let greeting = Promise.resolve();
async function start() {
  run++; Object.assign(answers, { identity: null, fields: [], edu: null });
  STEP1(); panel.classList.add('busy');
  await load('wave'); draw(frames.wave.list[0]);
  (async () => { for (const n of ORDER) await load(n); })();   // 나머지는 재생 순서대로 하나씩 미리 불러오기
  // 1단계: 인사. 손을 흔드는 중(2초)에 버튼을 먼저 켜고, 일찍 고르면 인사를 마친 뒤 이어서 재생
  const id = run;
  greeting = play('wave', 48, () => { if (id === run) panel.classList.remove('busy'); });
}

panel.addEventListener('click', async e => {
  const opt = e.target.closest('.opt'), next = e.target.closest('.next');
  const step = +app.dataset.step;
  if (opt) {
    if (panel.dataset.multi === 'true') {    // 3단계: 여러 개 선택
      opt.setAttribute('aria-pressed', opt.getAttribute('aria-pressed') !== 'true');
      answers.fields = [...panel.querySelectorAll('.opt[aria-pressed=true]')].map(o => o.dataset.v);
      panel.querySelector('.next').disabled = !answers.fields.length;
      return;
    }
    panel.querySelectorAll('.opt').forEach(o => o.setAttribute('aria-pressed', o === opt));
    if (step === 1) {                          // 1 → 2단계: 이해(깡충) → 삽 꺼내기 → 땅 파기
      answers.identity = opt.textContent;
      render({ step: 2, talk: '아하, 그렇구나!', title: '씨앗 심을 자리를 만들어 볼게', sub: '잠깐만 기다려 줘.', busy: true });
      const id = run; await greeting; if (id !== run) return;
      if (await playAll(['hop', 'takeout', 'dig'])) STEP3();
    } else if (step === 4) {                   // 4 → 5단계: 삽 넣기 → 물 주기 → 새싹
      answers.edu = opt.textContent;
      render({ step: 5, talk: '이제 물을 줄게!', title: '네 씨앗이 자라고 있어', sub: '조금만 기다려 줘.', busy: true });
      if (await playAll(['tuck', 'water', 'sprout'])) {
        render({ step: 5, talk: '새싹이 났어!', title: '너에게 맞는 자격증을 찾았어', sub: `${answers.identity} · ${answers.fields.join(', ')} · ${answers.edu}`,
          extra: '<button class="next go">추천 자격증 보기 <span>→</span></button><br><button class="restart" id="restart">처음부터 다시</button>' });
      }
    }
  } else if (next && next.classList.contains('go')) {
    say('시안: 여기서 추천 목록(certs)으로 이동해요');
  } else if (next && step === 3) {             // 3 → 4단계: 씨앗이 빛나며 나와 심고 덮기
    render({ step: 3, talk: '네가 고른 분야로 씨앗을 만들었어!', title: '씨앗을 심고 있어', sub: answers.fields.join(' · '), busy: true });
    if (await playAll(['seed'])) STEP4();
  } else if (e.target.closest('#restart')) start();
});
$('#login').onclick = () => say('로그인은 준비 중이에요');
$('#skip').onclick = () => say('시안: 건너뛰면 값 없이 추천 목록으로 이동해요');
start();
