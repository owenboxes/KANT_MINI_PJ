// 마이페이지 스티커 계산. 화면과 무관한 계산만 모아 둡니다. 담당: 영성
import { CERTS, findCert } from "../data/certs.js";
import { hiddenIds, unlockedBy } from "./filter.js"; // 취득 규칙표는 filter.js에 있어요 (추천 화면과 같은 규칙)

// 스티커에 쓰는 짧은 이름: "SQLD (SQL 개발자)" → "SQLD", "GTQ 그래픽기술자격 1급" → "GTQ 1급"
export const shortName = (cert) => cert.name.replace(/\s*\(.*\)$/, "").replace("그래픽기술자격 ", "");

const NO_FILTERS = { identity: "", field: [], edu: "" };

// 이 스티커의 상태: { kind, label }
//   own  땄어요 / next 다음 단계(취득한 덕분에 새로 볼 수 있음) / part ○○에 포함(위 급수를 취득함) / pick 추천(추천 자격증 화면에 있음) / none 아직
export function stickerState(id, owned, picks = []) {
  if (owned.includes(id)) return { kind: "own", label: "땄어요" };
  const upper = owned.find((own) => hiddenIds([own]).includes(id));
  if (upper) {
    const name = shortName(findCert(upper));
    return { kind: "part", label: name.length > 5 ? "위 급수에 포함" : `${name}에 포함` }; // 긴 이름은 두 줄이 되어 카드가 커지므로
  }
  if (unlockedBy(findCert(id), NO_FILTERS, owned)) return { kind: "next", label: "다음 단계" };
  if (picks.includes(id)) return { kind: "pick", label: "추천" };
  return { kind: "none", label: "아직" };
}

// 보여 줄 순서: 추천 자격증(추천 화면과 같은 순서) → 땄어요 → 다음 단계 → 포함 → 아직. 같은 상태끼리는 certs.js 순서 그대로
const ORDER = ["own", "next", "part", "none"];
export function stickerOrder(owned, picks) {
  const rank = (cert) => ORDER.indexOf(stickerState(cert.id, owned).kind);
  const rest = CERTS.filter((cert) => !picks.includes(cert.id)).sort((a, b) => rank(a) - rank(b));
  return [...picks, ...rest.map((cert) => cert.id)];
}

// 프로필 한 줄 소개. 신분도 분야도 고르지 않았으면 "" (학력은 보여 주지 않음)
export function introText({ identity, field }) {
  const who = identity.replace(/\s*\(.*\)$/, ""); // "비전공자 (실무 4년 이상)" → "비전공자"
  if (!who && field.length === 0) return "";
  const what = field.length > 2 ? `${field[0]} 외 ${field.length - 1}개 분야` : `${field.join(" · ")} 분야`;
  if (field.length === 0) return `자격증을 준비하는 ${who}예요`;
  return who ? `${what}를 준비하는 ${who}예요` : `${what}를 준비하고 있어요`;
}

// 가입한 날을 1일째로 센 날 수
export function daysTogether(joinedAt, now = new Date()) {
  const day = (d) => Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000;
  return Math.max(1, day(now) - day(joinedAt) + 1);
}

// ───── 취득한 날짜 ───── "2026-11-20"처럼 적어요. 글자끼리 비교해도 날짜 순서와 같음
export const FIRST_DAY = "1980-01-01";
export function todayText(now = new Date()) {
  const two = (n) => String(n).padStart(2, "0");
  return `${now.getFullYear()}-${two(now.getMonth() + 1)}-${two(now.getDate())}`;
}
// "2026-11-20" → "2026년 11월 20일"
export function dateText(date) {
  const [y, m, d] = date.split("-").map(Number);
  return `${y}년 ${m}월 ${d}일`;
}

// 언제를 취득한 날짜로 볼지 안내. 시험이 두 단계인 자격증은 모두 합격했을 때만 받을 수 있음
export function stageNote({ examFormat }) {
  if (/^1차/.test(examFormat)) return "1차와 2차를 모두 합격했다면, 최종 합격한 날짜를 알려 주세요";
  if (/^필기(?!만)/.test(examFormat) && !examFormat.includes("함께 시행")) return "필기와 실기를 모두 합격했다면, 최종 합격한 날짜를 알려 주세요";
  return "합격한 날짜를 알려 주세요";
}
