// 조건(필터) 읽기·걸러내기·정렬. 화면과 무관한 계산만 모아 둡니다.
// 주소 형태: certs.html?identity=비전공자&field=개발,데이터&edu=4년제 재학

export const IDENTITIES = ["비전공자", "전공자", "비전공자 (실무 4년 이상)"];
// 난이도 순서. 여기에 없는 값(null = 산정 중)은 맨 뒤로 갑니다.
export const LEVELS = ["쉬움", "보통", "어려움"];
export const FIELDS = ["개발", "웹·디자인", "데이터", "서버·네트워크"];
export const EDUCATIONS = [
  "고등학교 졸업 이하",
  "전문대 졸업(예정)·재학",
  "4년제 재학",
  "4년제 졸업(예정)",
  "학점은행제 등 106학점 이상"
];

// 응시 제한이 있는 자격증만 여기에 적습니다. (지금 6종은 모두 제한 없음이라 비어 있음)
// 예: { sample: { edu: ["4년제 졸업(예정)"], identity: ["비전공자 (실무 4년 이상)"] } }
// 학력이나 신분 중 하나라도 맞으면 응시 가능, 둘 다 골랐는데 모두 안 맞으면 제외합니다.
export const ELIGIBILITY_RULES = {};

// 주소(검색 문자열)에서 조건을 읽습니다.
export function readFilters(search) {
  const p = new URLSearchParams(search);
  const field = (p.get("field") || "").split(",").filter((f) => FIELDS.includes(f));
  const identity = IDENTITIES.includes(p.get("identity")) ? p.get("identity") : "";
  const edu = EDUCATIONS.includes(p.get("edu")) ? p.get("edu") : "";
  return { identity, field, edu };
}

// 조건을 주소 문자열로 바꿉니다. (값이 없는 조건은 넣지 않음)
export function buildQuery(filters, extra) {
  const p = new URLSearchParams();
  if (extra) Object.keys(extra).forEach((k) => p.set(k, extra[k]));
  if (filters.identity) p.set("identity", filters.identity);
  if (filters.field.length) p.set("field", filters.field.join(","));
  if (filters.edu) p.set("edu", filters.edu);
  const s = p.toString();
  return s ? "?" + s : "";
}

export function countFilters(filters) {
  return (filters.identity ? 1 : 0) + (filters.field.length ? 1 : 0) + (filters.edu ? 1 : 0);
}

// 응시 상태: "응시 가능" / "확인 중" / "제외"
export function eligibilityStatus(cert, filters) {
  const rule = ELIGIBILITY_RULES[cert.id];
  if (rule) {
    const eduOk = !rule.edu || !filters.edu || rule.edu.includes(filters.edu);
    const idOk = !rule.identity || !filters.identity || rule.identity.includes(filters.identity);
    if (filters.edu && filters.identity && !eduOk && !idOk) return "제외";
    if (filters.edu && !filters.identity && !eduOk) return "제외";
    if (filters.identity && !filters.edu && !idOk) return "제외";
  }
  if (cert.eligibility === "확인 중") return "확인 중";
  return "응시 가능";
}

function levelOrder(cert) {
  const i = LEVELS.indexOf(cert.difficulty);
  return i === -1 ? LEVELS.length : i;
}

// 조건에 맞는 자격증 목록 (정렬까지). 조건이 1개도 없으면 빈 목록이 아니라 호출하는 쪽에서 안내 화면을 보여 줍니다.
export function filterCerts(certs, filters) {
  const list = certs
    .map((cert) => ({
      cert,
      status: eligibilityStatus(cert, filters),
      score: cert.category.filter((c) => filters.field.includes(c)).length
    }))
    .filter((item) => item.status !== "제외")
    .filter((item) => filters.field.length === 0 || item.score > 0);

  // 겹치는 분야가 많은 순 → 난이도 쉬운 순(산정 중은 맨 뒤) → 이름 가나다순
  list.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    const la = levelOrder(a.cert);
    const lb = levelOrder(b.cert);
    if (la !== lb) return la - lb;
    return a.cert.name.localeCompare(b.cert.name, "ko");
  });
  return list;
}

// 고른 조건은 이 탭에서만 기억합니다. (탭을 닫으면 사라짐)
// 신분·학력 같은 개인 조건이 주소창·방문 기록에 남지 않게, 화면을 옮길 때 주소에 붙이지 않고 여기에 저장한 뒤 이동합니다.
const LAST_KEY = "dwai-last-filters";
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
