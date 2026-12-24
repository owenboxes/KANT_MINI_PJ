// 자격증 이름 검색(전체 자격증 팝업)과 정렬(추천 목록). 화면과 무관한 계산만 모아 둡니다. 담당: 태호
import { applyInfo } from "./applyInfo.js";
import { LEVELS } from "./filter.js";

// guide: 순서 안내 문장, short: 휴대폰에 보여 줄 짧은 문장
export const SORTS = [
  { id: "rec", label: "추천순", guide: "추천순: 관심 분야가 많이 겹치는 순서 → 난이도가 쉬운 순서 → 이름 순서로 보여 드려요", short: "분야가 겹치는 순 → 쉬운 순 → 이름순" },
  { id: "apply", label: "접수 빠른순", guide: "접수 빠른순: 접수 중이거나 접수가 빨리 시작하는 순서예요. 일정을 모르는 자격증은 뒤에 있어요", short: "접수 중 → 빨리 시작하는 순" },
  { id: "easy", label: "쉬운순", guide: "쉬운순: 난이도 쉬움 → 보통 → 어려움 순서예요. 산정 중인 자격증은 뒤에 있어요", short: "쉬움 → 보통 → 어려움 → 산정 중" },
  { id: "name", label: "이름순", guide: "이름순: 자격증 이름 순서예요", short: "자격증 이름 순서" }
];

const byName = (a, b) => a.cert.name.localeCompare(b.cert.name, "ko");
const level = ({ cert }) => (LEVELS.includes(cert.difficulty) ? LEVELS.indexOf(cert.difficulty) : LEVELS.length);
const applyStart = ({ cert }) => applyInfo(cert.id).start || "9999"; // 일정을 모르면 맨 뒤

const RULES = {
  apply: (a, b) => (applyStart(a) < applyStart(b) ? -1 : applyStart(a) > applyStart(b) ? 1 : byName(a, b)),
  easy: (a, b) => level(a) - level(b) || byName(a, b),
  name: byName
};

// 추천순은 받은 순서(추천 순서 + 직접 추가한 순서)를 그대로 둡니다.
export function sortItems(items, sort) {
  return RULES[sort] ? [...items].sort(RULES[sort]) : items;
}

// 이름 일부만 넣어도 찾고, 띄어쓰기와 대소문자는 구분하지 않아요.
const plain = (text) => text.toLowerCase().replace(/\s/g, "");
export function searchCerts(certs, word) {
  const key = plain(word);
  return key ? certs.filter((cert) => plain(cert.name).includes(key)) : certs;
}
