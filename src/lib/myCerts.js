// 추천 목록에서 직접 추가한 자격증(added)과 뺀 추천 카드(removed)를 이 탭에서만 기억합니다. (탭을 닫으면 사라짐)
// - 직접 추가한 자격증은 조건을 바꿔도 남아 있어요.
// - 뺀 카드는 그때의 조건(query)에서만 빠지고, 조건을 바꾸면 다시 추천돼요.
import { CERTS, findCert } from "../data/certs.js";
import { buildQuery, countFilters, excludedBy, filterCerts, hiddenIds } from "./filter.js";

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

// 조건에 맞는 자격증을 셋으로 나눕니다.
// ready: 바로 "응시 가능" → 추천 목록 / check: 신분·학력만으로 알 수 없음 → 아래 "자격을 확인하면 볼 수 있어요"
// excluded: 취득한 자격증보다 등급이 낮아 추천에서 제외함. by는 이유가 된 취득 자격증 id
// owned(취득한 자격증 id)와 그 아래 급수는 셋 중 어디에도 넣지 않아요. (규칙표는 filter.js)
export function recommend(filters, owned = []) {
  const hidden = hiddenIds(owned);
  const all = (countFilters(filters) > 0 ? filterCerts(CERTS, filters, owned) : [])
    .filter((item) => !hidden.includes(item.cert.id))
    .map((item) => ({ ...item, by: excludedBy(item.cert.id, owned) }));
  const rest = all.filter((item) => !item.by);
  return {
    ready: rest.filter((item) => item.status === "응시 가능"),
    check: rest.filter((item) => item.status !== "응시 가능"),
    excluded: all.filter((item) => item.by)
  };
}

// 추천 결과에서 뺀 것을 지우고, 직접 추가한 것을 뒤에 붙인 "화면에 보일 id 목록"
// 취득한 자격증과 아래 급수는 직접 추가했어도 빼요. 저장한 목록은 그대로라서 취득을 지우면 다시 나와요.
export function pickedIds(recommended, my, query, owned = []) {
  const removed = my.query === query ? my.removed : [];
  const hidden = hiddenIds(owned);
  const shown = recommended.filter((id) => !removed.includes(id));
  return [...shown, ...my.added.filter((id) => !recommended.includes(id))].filter((id) => !hidden.includes(id));
}

// 추천 자격증 화면에 보이는 자격증 id를 같은 순서로. 홈의 여정, 연습 문제, 마이페이지 스티커가 같이 씁니다.
export function currentPicks(filters, my, owned = []) {
  if (countFilters(filters) === 0) return [];
  return pickedIds(recommend(filters, owned).ready.map((item) => item.cert.id), my, buildQuery(filters), owned);
}

// 지금 조건에서 실제로 빠진 취득 자격증 개수. 함께 숨긴 아래 급수와 제외된 자격증은 세지 않아요.
export function removedOwnedCount(filters, my, owned = []) {
  const { ready, check } = recommend(filters);
  const would = [...ready, ...check].map((item) => item.cert.id).concat(my.added);
  return owned.filter((id) => would.includes(id)).length;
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
