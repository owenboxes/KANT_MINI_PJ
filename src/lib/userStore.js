// 로그인한 사용자의 정보와 기록을 읽고 쓰는 곳. 화면은 이 파일의 함수만 부릅니다.
// 담당: 1번(로그인)만 고칩니다. 나머지는 가져다 쓰기만 해요.
//
// ※ 지금은 뼈대라서 진짜 로그인이 아니에요. login()을 부르면 예시 사용자로 바뀌고, 새로고침하면 모두 사라집니다.
//   A3에서 함수 안쪽만 Firebase로 바꿉니다. 함수 이름과 돌려주는 모양은 그대로 두세요. (다른 화면이 쓰고 있어요)

// 로그인하지 않았을 때의 모양
const SIGNED_OUT = {
  status: "out",   // "loading"(확인 중) / "out"(로그인 안 함) / "in"(로그인함)
  user: null,      // { name, email }
  ownedCerts: [],  // 취득한 자격증 id
  addedCerts: [],  // 추천 목록에 직접 추가한 자격증 id
  months: {},      // { "2026-12": { "24": [{ id, text, done }] } } 날짜별 할 일
  answers: {}      // { programming: { "p-001": 2 } } 문제마다 고른 보기(1~4)
};

// 개발할 때 쓰는 예시 사용자
const SAMPLE = {
  ...SIGNED_OUT,
  status: "in",
  user: { name: "예시 사용자", email: "sample@example.com" },
  ownedCerts: ["sqld"]
};

let state = SIGNED_OUT;
const listeners = new Set();

function update(next) {
  state = { ...state, ...next };
  listeners.forEach((fn) => fn());
}

// useUser.js가 씁니다. 화면에서는 useUser()를 쓰세요.
export const getState = () => state;
export function subscribe(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

// 오늘 날짜(사용자 기기 기준): { month: "2026-12", day: "24" }
export function today(date = new Date()) {
  const two = (n) => String(n).padStart(2, "0");
  return { month: `${date.getFullYear()}-${two(date.getMonth() + 1)}`, day: two(date.getDate()) };
}

// ───── 로그인 ─────
export async function login() { update(SAMPLE); }
export async function logout() { update(SIGNED_OUT); }
export async function deleteAccount() { update(SIGNED_OUT); } // 계정과 기록을 모두 지움

// ───── 자격증 ─────
export async function addOwnedCert(id) {
  if (!state.ownedCerts.includes(id)) update({ ownedCerts: [...state.ownedCerts, id] });
}
export async function removeOwnedCert(id) {
  update({ ownedCerts: state.ownedCerts.filter((x) => x !== id) });
}
export async function saveAddedCerts(ids) { update({ addedCerts: [...new Set(ids)] }); }

// ───── 오늘 할 일·공부 기록 ─────
export async function loadMonth(month) { // 달력을 보여 주기 전에 부름. 결과는 useUser().months[month]
  if (!state.months[month]) update({ months: { ...state.months, [month]: {} } });
}
export async function saveTodayTasks(tasks) {
  const { month, day } = today();
  update({ months: { ...state.months, [month]: { ...state.months[month], [day]: tasks } } });
}
export async function setTaskDone(taskId, done) {
  const { month, day } = today();
  const tasks = state.months[month]?.[day] || [];
  await saveTodayTasks(tasks.map((t) => (t.id === taskId ? { ...t, done } : t)));
}
// 연습 문제를 다 풀었을 때 4번이 completeTask("quiz")를 부름. 오늘 할 일에 없으면 아무 일도 하지 않음
export const completeTask = (taskId) => setTaskDone(taskId, true);

// ───── 연습 문제 ─────
export async function loadAnswers(certId) { // 결과는 useUser().answers[certId]
  if (!state.answers[certId]) update({ answers: { ...state.answers, [certId]: {} } });
}
export async function saveAnswer(certId, questionId, choice) {
  update({ answers: { ...state.answers, [certId]: { ...state.answers[certId], [questionId]: choice } } });
}
