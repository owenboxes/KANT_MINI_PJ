// 고른 조건을 기억하는 곳. (조건 계산은 filter.js, 저장은 여기) 담당: 영성
import { buildQuery, countFilters, readFilters } from "./filter.js";

// 신분·학력 같은 개인 조건이 주소창·방문 기록에 남지 않게, 화면을 옮길 때 주소에 붙이지 않고 여기에 저장한 뒤 이동합니다.
// - 로그인 전: 이 탭에서만 기억 (sessionStorage, 탭을 닫으면 사라짐)
// - 로그인한 동안: 계정에 저장하고, 화면을 바로 그릴 수 있게 이 기기에도 기억 (localStorage)
// - 로그아웃: 기기에서 지우고 지금 탭에서만 기억. 여럿이 쓰는 컴퓨터에 남지 않게 하기 위해서예요.
// - 다시 로그인: 로그아웃한 동안 바꾼 값이 아니라 계정에 저장한 마지막 값으로 돌아가요.
const LAST_KEY = "ddajago-last-filters";
const UNSENT_KEY = "ddajago-filters-unsent"; // 기기에는 있지만 아직 계정에 저장하지 못한 변경이 있음 (localStorage)
const LEFT_KEY = "ddajago-filters-left";     // 로그아웃한 사람이 이 탭에 남긴 조건 (sessionStorage)
let lastQuery = ""; // 저장이 막힌 브라우저에서도 화면을 옮기는 동안은 기억하게
let signedIn = false;
let fromAccount = false;   // 계정에 저장돼 있던 조건을 불러왔는지
let sendToAccount = null;  // 계정에 저장하는 함수. userStore.js가 로그인할 때 넣어 줌

// 저장이 막힌 브라우저에서는 오류가 나므로, 그때는 없는 것으로 봄
const read = (where, key = LAST_KEY) => { try { return window[where].getItem(key); } catch { return null; } };
const write = (where, query, key = LAST_KEY) => { try { window[where].setItem(key, query); } catch { /* lastQuery만 씀 */ } };
const erase = (where, key) => { try { window[where].removeItem(key); } catch { /* 저장이 막힌 브라우저 */ } };

// 기기에 저장한 값은 로그인했을 때만 있으므로, 있으면 그것이 가장 최근 조건
const lastSaved = () => read("localStorage") ?? read("sessionStorage") ?? lastQuery;

export function saveLastFilters(filters) {
  lastQuery = buildQuery(filters);
  write("sessionStorage", lastQuery);
  erase("sessionStorage", LEFT_KEY); // 새로 고른 조건이므로 남긴 조건이 아님
  // 새로고침 직후 로그인을 확인하는 동안에도, 기기에 저장한 값이 있으면 함께 바꿈 (확인이 끝나면 계정에 저장)
  if (!signedIn && read("localStorage") === null) return;
  write("localStorage", lastQuery);
  write("localStorage", "1", UNSENT_KEY);
  if (signedIn) sendLatest(lastQuery);
}

// 계정에 저장. 빠르게 여러 번 바꾸면 하나씩 차례로 보내서, 먼저 고른 값이 나중 값을 덮지 않게 함
let waiting = null;
let sending = null;
function sendLatest(query) {
  waiting = query;
  sending ??= (async () => {
    while (waiting !== null) {
      const now = waiting;
      waiting = null;
      const saved = await sendToAccount(readFilters(now));
      if (saved && waiting === null) erase("localStorage", UNSENT_KEY); // 실패하면 남겨 두고 다음에 로그인을 확인할 때 다시 저장
    }
  })().finally(() => { sending = null; });
}

export function readLastFilters() {
  return readFilters(lastSaved());
}

// 계정에 저장돼 있던 조건을 쓰는 중인지 (첫 화면에서 질문 도중에 로그인했을 때, 고르던 답으로 덮지 않으려고 봄)
export const hasAccountFilters = () => fromAccount;

// ───── 아래 세 개는 userStore.js만 부릅니다 ─────
// 로그인했을 때: 계정에 저장한 조건을 불러옴. 화면에 보이던 조건과 달라졌으면 true
// - 계정에 조건이 없으면(첫 로그인) 지금 탭에서 고른 조건을 계정에 저장
// - 아직 계정에 저장하지 못한 변경이 이 기기에 있으면 그것이 가장 최근 값이라 계정에 저장
export function loadAccountFilters(saved, send) {
  const before = lastSaved();
  const unsent = read("localStorage", UNSENT_KEY) !== null && read("localStorage") !== null;
  signedIn = true;
  sendToAccount = send;
  fromAccount = !unsent && Boolean(saved) && countFilters(saved) > 0;
  // 다른 사람이 로그아웃하며 이 탭에 남긴 조건은 내 계정에 저장하지 않음
  const mine = read("sessionStorage", LEFT_KEY) === null ? before : "";
  lastQuery = fromAccount ? buildQuery(saved) : mine;
  erase("sessionStorage", LEFT_KEY);
  write("sessionStorage", lastQuery);
  write("localStorage", lastQuery);
  if (unsent || (!fromAccount && lastQuery)) {
    write("localStorage", "1", UNSENT_KEY);
    sendLatest(lastQuery);
  }
  return lastQuery !== before;
}
// 로그아웃하기 전에 저장 중인 조건을 기다림. 인터넷이 느려도 로그아웃이 막히지 않게 3초까지만
export const filtersSent = () => Promise.race([sending, new Promise((done) => setTimeout(done, 3000))]);
// 로그아웃했을 때: 기기에서 지움. keepInTab이 true면 지금 탭에서는 계속 기억
export function forgetOnDevice(keepInTab) {
  signedIn = false;
  fromAccount = false;
  if (keepInTab) {
    lastQuery = lastSaved();
    write("sessionStorage", lastQuery);
    write("sessionStorage", "1", LEFT_KEY);
  }
  erase("localStorage", LAST_KEY);
  erase("localStorage", UNSENT_KEY);
}

// 예전 링크처럼 주소에 조건이 있으면 그것을, 없으면 저장한 조건을 씁니다.
export function currentFilters(search) {
  const fromUrl = readFilters(search);
  const raw = countFilters(fromUrl) > 0 ? fromUrl : readLastFilters();
  return { ...raw, field: [...new Set(raw.field)] };
}

export function clearLastFilters() {
  saveLastFilters({ identity: "", field: [], edu: "" });
}
