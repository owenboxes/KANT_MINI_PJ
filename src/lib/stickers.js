// 마이페이지 스티커 계산. 화면과 무관한 계산만 모아 둡니다. 담당: 영성
import { CERTS, findCert } from "../data/certs.js";
import { LOWER_CERTS, OPENED_CERTS } from "../data/ownedRules.js";

// 스티커에 쓰는 짧은 이름: "SQLD (SQL 개발자)" → "SQLD", "GTQ 그래픽기술자격 1급" → "GTQ 1급"
export const shortName = (cert) => cert.name.replace(/\s*\(.*\)$/, "").replace("그래픽기술자격 ", "");

// 이 스티커의 상태: { kind, label }
//   own  땄어요 / next 다음 단계(취득한 덕분에 새로 볼 수 있음) / part ○○에 포함(위 급수를 취득함) / none 아직
export function stickerState(id, owned) {
  if (owned.includes(id)) return { kind: "own", label: "땄어요" };
  const upper = owned.find((own) => LOWER_CERTS[own]?.includes(id));
  if (upper) return { kind: "part", label: `${shortName(findCert(upper))}에 포함` };
  if (owned.some((own) => OPENED_CERTS[own]?.includes(id))) return { kind: "next", label: "다음 단계" };
  return { kind: "none", label: "아직" };
}

// 보여 줄 순서: 땄어요 → 다음 단계 → 포함 → 아직. 같은 상태끼리는 certs.js 순서 그대로
const ORDER = ["own", "next", "part", "none"];
export function stickerOrder(owned) {
  const rank = (cert) => ORDER.indexOf(stickerState(cert.id, owned).kind);
  return [...CERTS].sort((a, b) => rank(a) - rank(b)).map((cert) => cert.id);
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
