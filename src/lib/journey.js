// 홈 "내 자격증 여정": 추천 자격증(/certs)에 담긴 자격증을 같은 순서로 막대 한 칸씩 보여 줍니다.
import { findCert } from "../data/certs.js";
import { eligibilityStatus } from "./filter.js";

const MAX = 8; // 두 줄(4칸 × 2). 넘으면 마지막 칸은 "외 N개"
const NOW = 40; // 첫 자격증의 진행 정도(%): 진행 기록 기능이 없어서 예시 값

// 추천 목록이 비었을 때: 자라봄이 빈 길 앞에 서 있는 한 칸
const EMPTY = [{ id: "empty", name: "아직 담은 자격증이 없어요", state: "조건을 고르면 추천 자격증이 순서대로 나와요", fill: 10, empty: true, here: true }];

// owned: 취득한 자격증 id. 취득해서 새로 볼 수 있게 된 자격증에 "자격 확인 필요"가 붙지 않게 함
export function journeySteps(ids, added, filters, owned = []) {
  if (ids.length === 0) return EMPTY;
  // 칸이 모자라면 직접 추가한 자격증을 먼저 남기고, 순서는 추천 목록 그대로 둡니다.
  let shown = ids;
  if (ids.length > MAX) {
    const mine = ids.filter((id) => added.includes(id)).slice(0, MAX - 1);
    const rest = ids.filter((id) => !added.includes(id)).slice(0, MAX - 1 - mine.length);
    shown = ids.filter((id) => mine.includes(id) || rest.includes(id));
  }
  const steps = shown.map((id, i) => {
    const cert = findCert(id);
    const check = eligibilityStatus(cert, filters, owned) !== "응시 가능";
    const order = i === 0 ? "먼저 준비해요" : `${ids.indexOf(id) + 1}번째`;
    return {
      id,
      name: cert.name.replace(/\s*\(.*\)$/, ""), // "ADsP (데이터분석 준전문가)" → "ADsP"
      state: check ? `${order} · 자격 확인 필요` : order,
      fill: i === 0 ? NOW : 0,
      empty: i !== 0,
      here: i === 0
    };
  });
  if (ids.length > MAX) steps.push({ id: "more", name: `외 ${ids.length - shown.length}개`, state: "추천 자격증에서 볼 수 있어요", fill: 0, empty: true });
  return steps;
}
