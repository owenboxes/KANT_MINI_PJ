// 고른 조건을 기억하는 곳. (조건 계산은 filter.js, 저장은 여기) 담당: 영성
import { buildQuery, countFilters, readFilters } from "./filter.js";

// 신분·학력 같은 개인 조건이 주소창·방문 기록에 남지 않게, 화면을 옮길 때 주소에 붙이지 않고 여기에 저장한 뒤 이동합니다.
// - 로그인 전: 이 탭에서만 기억 (sessionStorage, 탭을 닫으면 사라짐)
// - 로그인한 동안: 이 기기에 기억 (localStorage, 브라우저를 닫아도 남음). 계정에는 저장하지 않아요.
// - 로그아웃: 기기에서 지우고 지금 탭에서만 기억. 여럿이 쓰는 컴퓨터에 남지 않게 하기 위해서예요.
const LAST_KEY = "ddajago-last-filters";
let lastQuery = ""; // 저장이 막힌 브라우저에서도 화면을 옮기는 동안은 기억하게
let signedIn = false;

// 저장이 막힌 브라우저에서는 오류가 나므로, 그때는 없는 것으로 봄
const read = (where) => { try { return window[where].getItem(LAST_KEY); } catch { return null; } };
const write = (where, query) => { try { window[where].setItem(LAST_KEY, query); } catch { /* lastQuery만 씀 */ } };

// 기기에 저장한 값은 로그인했을 때만 있으므로, 있으면 그것이 가장 최근 조건
const lastSaved = () => read("localStorage") ?? read("sessionStorage") ?? lastQuery;

export function saveLastFilters(filters) {
  lastQuery = buildQuery(filters);
  write("sessionStorage", lastQuery);
  // 새로고침 직후 로그인을 확인하는 동안에도, 기기에 저장한 값이 있으면 함께 바꿈
  if (signedIn || read("localStorage") !== null) write("localStorage", lastQuery);
}

export function readLastFilters() {
  return readFilters(lastSaved());
}

// ───── 아래 두 개는 userStore.js만 부릅니다 ─────
// 로그인했을 때: 이 탭의 조건을 기기에도 저장. 이미 저장한 조건이 있으면 그대로 둠
export function keepOnDevice() {
  signedIn = true;
  if (read("localStorage") === null) write("localStorage", lastSaved());
}
// 로그아웃했을 때: 기기에서 지움. keepInTab이 true면 지금 탭에서는 계속 기억
export function forgetOnDevice(keepInTab) {
  signedIn = false;
  if (keepInTab) {
    lastQuery = lastSaved();
    write("sessionStorage", lastQuery);
  }
  try { localStorage.removeItem(LAST_KEY); } catch { /* 저장이 막힌 브라우저 */ }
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
