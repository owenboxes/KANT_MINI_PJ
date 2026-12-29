// 로그인한 사용자의 정보와 기록을 읽고 쓰는 곳. 화면은 이 파일의 함수만 부릅니다.
// 담당: 영성만 고칩니다. 나머지는 가져다 쓰기만 해요.
//
// - 구글 로그인을 하면 기록이 Firestore(구글의 저장 서비스)에 저장돼요. 새로고침하거나 다른 기기에서도 남아 있어요.
// - 바꾸는 함수는 화면을 먼저 바꾸고 저장합니다. 저장에 실패하면 원래대로 되돌리고 false를 돌려줘요. (성공하면 true)
// - 로그인하지 않았을 때 부르면 아무 일도 하지 않아요.

import { toDateText } from "./date.js";
import { filtersSent, forgetOnDevice, loadAccountFilters } from "./lastFilters.js";
import { readMyCerts, saveMyCerts } from "./myCerts.js";

// 로그인하지 않았을 때의 모양
const SIGNED_OUT = {
  status: "out",   // "loading"(확인 중) / "out"(로그인 안 함) / "in"(로그인함)
  user: null,      // { name, email }
  joinedAt: null,  // 가입한 날(Date). 마이페이지의 "함께한 지 N일째"에 씀
  ownedCerts: [],  // 취득한 자격증 id
  ownedDates: {},  // { adsp: "2026-11-20" } 취득한 날짜. 날짜를 모르면 ""
  addedCerts: [],  // 추천 목록에 직접 추가한 자격증 id
  filtersVersion: 0, // 로그인하면서 조건이 바뀐 횟수. 바뀌면 화면이 조건을 다시 읽음 (App.jsx)
  months: {},      // { "2026-12": { "24": [{ id, text, done }] } } 날짜별 할 일. loadMonth()를 부르기 전에는 비어 있음
  answers: {}      // { programming: { "p-001": 2 } } 문제마다 고른 보기(1~4). loadAnswers()를 부르기 전에는 비어 있음
};

let state = { ...SIGNED_OUT, status: "loading" };
let uid = null; // 구글 로그인이 준 고유 번호
const listeners = new Set();

function update(next) {
  state = { ...state, ...next };
  listeners.forEach((fn) => fn());
}

// useUser.js가 씁니다. 화면에서는 useUser()를 쓰세요.
export const getState = () => state;
export function subscribe(fn) {
  listeners.add(fn);
  start();
  return () => listeners.delete(fn);
}

// 오늘 날짜(사용자 기기 기준): { month: "2026-12", day: "24" }
export function today(date = new Date()) {
  const text = toDateText(date);
  return { month: text.slice(0, 7), day: text.slice(8) };
}

// ───── Firebase 불러오기 ─────
// 첫 화면이 늦어지지 않게 따로 불러옵니다. 미리 불러 두어야 버튼을 누른 순간 로그인 창이 열려요. (사파리는 늦게 열면 막음)
let fb = null;
let loading = null;
function start() {
  loading ??= import("./firebase.js").then((module) => {
    fb = module;
    fb.watchAuth(
      (user) => {
        if (user) return enter(user).catch(() => leave());
        forgetOnDevice(false); // 로그인이 풀려 있음. 이미 로그아웃한 뒤라면 지울 것이 없음
        return leave();
      },
      () => leave()
    );
    return fb;
  }).catch(() => {
    loading = null; // 인터넷이 끊겼을 때: 로그인 버튼을 누르면 다시 시도
    leave();
    return null;
  });
  return loading;
}

function leave() {
  uid = null;
  update({ ...SIGNED_OUT, filtersVersion: state.filtersVersion });
}

// 로그인한 사람의 정보를 읽어 옴. 처음이면 새로 만듦
let entering = null; // { uid, done }: 같은 사람을 두 번 읽지 않게
function enter(user) {
  if (uid === user.uid) return Promise.resolve();
  if (entering?.uid === user.uid) return entering.done;
  const job = { uid: user.uid };
  job.done = (async () => {
    const name = user.displayName || "사용자";
    const email = user.email || "";
    let saved = await fb.readDoc(["users", user.uid]);
    const joinedAt = saved ? saved.createdAt?.toDate?.() ?? null : new Date(); // 처음이면 오늘
    if (!saved) {
      saved = { name, email, ownedCerts: [], addedCerts: [] };
      await fb.createProfile(user.uid, saved);
    }
    if (entering !== job) return; // 읽는 동안 로그아웃했거나 다른 계정으로 바뀜
    uid = user.uid;
    const changed = loadAccountFilters(saved.filters, (filters) => saveFilters(user.uid, filters)); // 계정에 저장한 조건으로 바꿈
    update({
      ...SIGNED_OUT, filtersVersion: state.filtersVersion + (changed ? 1 : 0), status: "in", user: { name, email }, joinedAt,
      ownedCerts: saved.ownedCerts || [], ownedDates: saved.ownedDates || {}, addedCerts: saved.addedCerts || []
    });
    moveAddedCerts();
  })().finally(() => { if (entering === job) entering = null; });
  entering = job;
  return job.done;
}

// 로그인 전에 이 탭에서 직접 추가한 자격증을 계정으로 옮김. 이미 계정에 있는 것은 한 번만 남김
// 저장에 실패하면 이 탭에 남겨 두고, 다음에 로그인을 확인할 때 다시 옮김
async function moveAddedCerts() {
  const { added } = readMyCerts();
  if (added.length === 0) return;
  if (await saveAddedCerts([...state.addedCerts, ...added])) saveMyCerts({ ...readMyCerts(), added: [] });
}

// 고른 조건을 계정에 저장. 화면과 기기에는 lastFilters.js가 이미 적어 두었으므로 실패해도 되돌리지 않음
async function saveFilters(who, filters) {
  try {
    await fb.patchDoc(["users", who], { filters });
    return true;
  } catch (error) {
    console.error("조건을 계정에 저장하지 못했어요.", error);
    return false;
  }
}

// 화면을 먼저 바꾸고 저장. 실패하면 되돌림
async function save(next, path, value) {
  const who = uid;
  if (!who) return false;
  const before = Object.fromEntries(Object.keys(next).map((key) => [key, state[key]]));
  update(next);
  try {
    await fb.patchDoc(["users", who, ...path], value);
    return true;
  } catch (error) {
    console.error("기록을 저장하지 못했어요.", error);
    if (uid === who) update(before);
    return false;
  }
}

// ───── 로그인 ─────
const LOGIN_ERRORS = {
  "auth/popup-closed-by-user": "로그인 창을 닫았어요. 다시 눌러 주세요.",
  "auth/cancelled-popup-request": "로그인 창을 닫았어요. 다시 눌러 주세요.",
  "auth/popup-blocked": "브라우저가 로그인 창을 막았어요. 팝업을 허용하고 다시 눌러 주세요.",
  "auth/network-request-failed": "인터넷 연결을 확인하고 다시 눌러 주세요.",
  "auth/unauthorized-domain": "이 주소에서는 로그인할 수 없어요.",
  "auth/user-mismatch": "지금 로그인한 계정과 같은 계정을 골라 주세요."
};
const reason = (error) => LOGIN_ERRORS[error?.code] || "잠시 후 다시 시도해 주세요.";

// 버튼을 누른 순간 바로 부르세요. 성공하면 "", 실패하면 보여 줄 안내 문구를 돌려줌
export async function login() {
  let user = null;
  try {
    if (!fb && !(await start())) return "인터넷 연결을 확인하고 다시 눌러 주세요.";
    user = await fb.signIn();
    await enter(user);
    return "";
  } catch (error) {
    console.error("로그인하지 못했어요.", error);
    if (user) { // 로그인은 됐는데 기록을 읽지 못함
      await fb.signOutUser().catch(() => {});
      return "기록을 불러오지 못했어요. 잠시 후 다시 시도해 주세요.";
    }
    return reason(error);
  }
}
export async function logout() {
  entering = null;
  forgetOnDevice(true);
  leave();
  await filtersSent(); // 마지막으로 바꾼 조건까지 계정에 저장한 뒤 로그아웃
  await fb?.signOutUser();
}
// 계정과 기록을 모두 지움. 구글 창으로 본인 확인을 한 번 더 함. 성공하면 "", 실패하면 안내 문구를 돌려줌
export async function deleteAccount() {
  if (!uid) return "먼저 로그인해 주세요.";
  try {
    await fb.removeUser();
    forgetOnDevice(true);
    leave();
    return "";
  } catch (error) {
    console.error("탈퇴하지 못했어요.", error);
    return reason(error);
  }
}

// ───── 자격증 ─────
const saveCerts = (key, ids) => save({ [key]: ids }, [], { [key]: ids });
// 취득한 자격증 등록. 이미 있으면 날짜만 바꿈. date: "2026-11-20", 날짜를 모르면 ""
export async function addOwnedCert(id, date = "") {
  return saveOwned(state.ownedCerts.includes(id) ? state.ownedCerts : [...state.ownedCerts, id], id, date);
}
export const removeOwnedCert = async (id) => saveOwned(state.ownedCerts.filter((x) => x !== id), id, "");
// 목록과 날짜를 한 번에 저장해서, 하나만 저장되는 일이 없게 함
function saveOwned(ownedCerts, id, date) {
  const ownedDates = { ...state.ownedDates, [id]: date };
  return save({ ownedCerts, ownedDates }, [], { ownedCerts, ownedDates });
}
export const saveAddedCerts = async (ids) => saveCerts("addedCerts", [...new Set(ids)]);

// ───── 오늘 할 일·공부 기록 ─────
// 달·자격증 하나를 한 번만 읽어 state[key][id]에 넣음. 읽었으면 true
async function load(key, id, path, field) {
  const who = uid;
  if (!who) return false;
  if (state[key][id]) return true;
  try {
    const saved = await fb.readDoc(["users", who, ...path]);
    if (uid !== who) return false;
    if (!state[key][id]) update({ [key]: { ...state[key], [id]: saved?.[field] || {} } });
    return true;
  } catch (error) {
    console.error("기록을 읽지 못했어요.", error);
    return false;
  }
}

export const loadMonth = (month) => load("months", month, ["months", month], "days"); // 결과는 useUser().months[month]
export async function saveTodayTasks(tasks) { // tasks: [{ id, text, done }]
  const { month, day } = today();
  if (!(await loadMonth(month))) return false;
  const months = { ...state.months, [month]: { ...state.months[month], [day]: tasks } };
  return save({ months }, ["months", month], { days: { [day]: tasks } });
}
// 오늘 할 일이 아직 없으면 tasks를 저장. 이미 있으면 그대로 둠 (하루 동안 바뀌지 않게)
export async function startToday(tasks) {
  const { month, day } = today();
  if (!(await loadMonth(month))) return false;
  if (state.months[month][day]?.length || tasks.length === 0) return true;
  return saveTodayTasks(tasks);
}
export async function setTaskDone(taskId, done) {
  const { month, day } = today();
  if (!(await loadMonth(month))) return false;
  const tasks = state.months[month][day] || [];
  if (!tasks.some((t) => t.id === taskId && t.done !== done)) return true; // 오늘 할 일에 없거나 이미 그 상태
  return saveTodayTasks(tasks.map((t) => (t.id === taskId ? { ...t, done } : t)));
}
// 연습 문제를 다 풀었을 때 completeTask("quiz")를 부름. 오늘 할 일에 없으면 아무 일도 하지 않음
export const completeTask = (taskId) => setTaskDone(taskId, true);

// ───── 연습 문제 ─────
export const loadAnswers = (certId) => load("answers", certId, ["quiz", certId], "answers"); // 결과는 useUser().answers[certId]
export async function saveAnswer(certId, questionId, choice) {
  if (!(await loadAnswers(certId))) return false;
  const answers = { ...state.answers, [certId]: { ...state.answers[certId], [questionId]: choice } };
  return save({ answers }, ["quiz", certId], { answers: { [questionId]: choice } });
}
