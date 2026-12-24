// 추천 목록에서 직접 추가한 자격증(added)과 뺀 추천 카드(removed)를 이 탭에서만 기억합니다. (탭을 닫으면 사라짐)
// - 직접 추가한 자격증은 조건을 바꿔도 남아 있어요.
// - 뺀 카드는 그때의 조건(query)에서만 빠지고, 조건을 바꾸면 다시 추천돼요.
import { CERTS, findCert } from "../data/certs.js";
import { countFilters, filterCerts } from "./filter.js";

const KEY = "ddajago-my-certs";
const EMPTY = { added: [], removed: [], query: "" };

export function readMyCerts() {
  try {
    const saved = JSON.parse(sessionStorage.getItem(KEY)) || EMPTY;
    const ids = (v) => (Array.isArray(v) ? v.filter((id) => findCert(id)) : []);
    return { added: ids(saved.added), removed: ids(saved.removed), query: String(saved.query || "") };
  } catch {
    return EMPTY;
  }
}

export function saveMyCerts(my) {
  try { sessionStorage.setItem(KEY, JSON.stringify(my)); } catch { /* 저장이 막힌 브라우저: 기억만 안 함 */ }
}

// 조건에 맞는 자격증을 둘로 나눕니다.
// ready: 바로 "응시 가능" → 추천 목록 / check: 신분·학력만으로 알 수 없음 → 아래 "자격을 확인하면 볼 수 있어요"
export function recommend(filters) {
  const all = countFilters(filters) > 0 ? filterCerts(CERTS, filters) : [];
  return {
    ready: all.filter((item) => item.status === "응시 가능"),
    check: all.filter((item) => item.status !== "응시 가능")
  };
}

// 추천 결과에서 뺀 것을 지우고, 직접 추가한 것을 뒤에 붙인 "화면에 보일 id 목록"
export function pickedIds(recommended, my, query) {
  const removed = my.query === query ? my.removed : [];
  const shown = recommended.filter((id) => !removed.includes(id));
  return [...shown, ...my.added.filter((id) => !recommended.includes(id))];
}

// 담겨 있으면 빼고, 없으면 담습니다.
export function toggleCert(id, recommended, my, query) {
  const removed = my.query === query ? my.removed : [];
  const isIn = pickedIds(recommended, my, query).includes(id);
  const without = (list) => list.filter((x) => x !== id);
  if (recommended.includes(id)) {
    return { added: without(my.added), removed: isIn ? [...removed, id] : without(removed), query };
  }
  return { added: isIn ? without(my.added) : [...my.added, id], removed, query };
}
