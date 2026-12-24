// 고른 조건을 기억하는 곳. (조건 계산은 filter.js, 저장은 여기)
// 담당: 1번(로그인). 2차에서 로그인한 동안에는 localStorage에 저장하도록 바꿀 자리예요. (A5)
import { buildQuery, countFilters, readFilters } from "./filter.js";

// 고른 조건은 이 탭에서만 기억합니다. (탭을 닫으면 사라짐)
// 신분·학력 같은 개인 조건이 주소창·방문 기록에 남지 않게, 화면을 옮길 때 주소에 붙이지 않고 여기에 저장한 뒤 이동합니다.
const LAST_KEY = "ddajago-last-filters";
let lastQuery = ""; // sessionStorage가 막힌 브라우저에서도 화면을 옮기는 동안은 기억하게

export function saveLastFilters(filters) {
  lastQuery = buildQuery(filters);
  try { sessionStorage.setItem(LAST_KEY, lastQuery); } catch { /* 저장이 막힌 브라우저: lastQuery만 씀 */ }
}

export function readLastFilters() {
  try { return readFilters(sessionStorage.getItem(LAST_KEY) || lastQuery); } catch { return readFilters(lastQuery); }
}

// 예전 링크처럼 주소에 조건이 있으면 그것을, 없으면 이 탭에 저장한 조건을 씁니다.
export function currentFilters(search) {
  const fromUrl = readFilters(search);
  const raw = countFilters(fromUrl) > 0 ? fromUrl : readLastFilters();
  return { ...raw, field: [...new Set(raw.field)] };
}

export function clearLastFilters() {
  saveLastFilters({ identity: "", field: [], edu: "" });
}
