// index 화면: 한 화면에서 5단계가 바뀝니다.
// 1 신분 → 2 연출(느낌표·땅 파기) → 3 관심 분야(여러 개) → 4 학력 → 5 연출(물 주기·새싹) → certs로 이동
// 건너뛰기: 값 없이 certs로 이동 (certs에서 "필터 없음" 안내가 보임)

const STEPS = [
  { no: 1, title: "신분", greeting: "너는 누구야?", sub: "해당하는 걸 하나 골라 줘", type: "single", options: IDENTITIES, key: "identity" },
  { no: 2, title: "연출", greeting: "!", sub: "", type: "fx", fx: "dig", ms: 1600 },
  { no: 3, title: "관심 분야", greeting: "관심 분야를 골라 줘", sub: "여러 개를 골라도 돼요", type: "multi", options: FIELDS, key: "field" },
  { no: 4, title: "학력", greeting: "학력은 어떻게 돼?", sub: "하나만 골라 줘", type: "single", options: EDUCATIONS, key: "edu" },
  { no: 5, title: "연출", greeting: "", sub: "", type: "fx", fx: "water", ms: 2200 }
];

const state = { step: 0, identity: "", field: [], edu: "" };
let timer = null;

const els = {
  stage: document.getElementById("stage"),
  pill: document.getElementById("step-pill"),
  greeting: document.getElementById("greeting"),
  sub: document.getElementById("sub"),
  options: document.getElementById("options"),
  next: document.getElementById("next-btn"),
  dots: document.getElementById("dots"),
  skip: document.getElementById("skip-btn")
};

// 움직임 줄이기 설정이면 연출 시간을 짧게 합니다. (모션 자체는 CSS에서 끔)
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function goCerts(filters) {
  location.href = "certs.html" + (filters ? buildQuery(filters) : "");
}

function renderDots() {
  els.dots.innerHTML = STEPS.map((s, i) =>
    `<li class="${i === state.step ? "on" : ""}" aria-current="${i === state.step ? "step" : "false"}"></li>`
  ).join("");
}

function renderStep() {
  clearTimeout(timer);
  const s = STEPS[state.step];
  els.stage.dataset.step = String(s.no);
  els.stage.dataset.fx = s.type === "fx" ? s.fx : "idle";
  els.pill.textContent = `${s.no} / ${STEPS.length}` + (s.type === "fx" ? "" : ` · ${s.title}`);
  els.greeting.textContent = s.greeting;
  els.sub.textContent = s.sub;
  els.options.innerHTML = "";
  els.next.hidden = true;
  renderDots();

  if (s.type === "fx") {
    // 연출 단계: 선택지 없이 잠시 보여 준 뒤 자동으로 넘어갑니다.
    timer = setTimeout(nextStep, reduceMotion ? 400 : s.ms);
    return;
  }

  // 선택지 (2×2 카드, 홀수는 아래줄 가운데: CSS의 flex-wrap + 가운데 정렬)
  els.options.innerHTML = s.options.map((label) => {
    const selected = s.type === "multi" ? state.field.includes(label) : state[s.key] === label;
    return `<button type="button" class="option ${selected ? "on" : ""}" aria-pressed="${selected}" data-label="${label}">${label}</button>`;
  }).join("");

  // "다음" 버튼은 여러 개를 고르는 단계(3단계)에만 둡니다.
  els.next.hidden = s.type !== "multi";
}

function nextStep() {
  if (state.step >= STEPS.length - 1) {
    goCerts({ identity: state.identity, field: state.field, edu: state.edu });
    return;
  }
  state.step += 1;
  renderStep();
  // 마지막(5단계) 연출이 끝나면 renderStep의 타이머가 nextStep을 불러 certs로 이동합니다.
}

els.options.addEventListener("click", (e) => {
  const btn = e.target.closest(".option");
  if (!btn) return;
  const s = STEPS[state.step];
  const label = btn.dataset.label;
  if (s.type === "multi") {
    // 고른 분야를 켜고 끕니다. 씨앗에 반응이 생기도록 data-fields에 기록합니다.
    state.field = state.field.includes(label) ? state.field.filter((f) => f !== label) : [...state.field, label];
    els.stage.dataset.fields = state.field.join(",");
    renderStep();
  } else {
    state[s.key] = label;
    els.stage.dataset[s.key] = label;   // 입력값에 따라 모션을 다르게 줄 때 CSS가 읽는 자리
    nextStep();
  }
});

els.next.addEventListener("click", nextStep);
els.skip.addEventListener("click", () => goCerts(null));

// 둘러보기 목록: 6종을 한 줄씩. 누르면 상세 페이지로 갑니다.
document.getElementById("browse-list").innerHTML = CERTS.map((c) =>
  `<li><a href="detail.html?id=${encodeURIComponent(c.id)}"><span>${esc(c.name)}</span><small>${esc(c.category.join(" · "))}</small><span aria-hidden="true">›</span></a></li>`
).join("");

renderHeader("");
renderStep();
