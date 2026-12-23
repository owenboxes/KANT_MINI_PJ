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

// 응시 제한이 있는 자격증만 여기에 적습니다. (여기에 없는 자격증은 제한 없음 = 항상 "응시 가능")
//   edu      : 이 학력이면 응시 가능
//   identity : 이 신분이면 응시 가능
//   maybeEdu : 학년·졸업 시기 등에 따라 달라서 "확인 중"으로 보여 줄 학력
//   other    : 자격증 보유·전공처럼 지금 필터로 알 수 없는 조건이 있으면 true ("제외" 대신 "확인 중")
// 학력이나 신분 중 하나라도 맞으면 응시 가능합니다.
const WORK4 = ["비전공자 (실무 4년 이상)"];
const BACHELOR = ["4년제 졸업(예정)", "학점은행제 등 106학점 이상"];
// 산업기사(전공 무관): 전문대는 졸업(예정)자, 4년제 재학생은 절반 이상 수료해야 해서 maybeEdu
// 실무 2년, 기능사+실무 1년으로도 볼 수 있는데 지금 필터로는 알 수 없어서 other: true (목록에서 빼지 않음)
const INDUSTRIAL = { edu: BACHELOR, maybeEdu: ["전문대 졸업(예정)·재학", "4년제 재학"], identity: WORK4, other: true };
// 기사(전공 무관): 산업기사+실무 1년, 기능사+실무 3년으로도 볼 수 있어서 other: true
const ENGINEER = { edu: BACHELOR, identity: WORK4, other: true };

export const ELIGIBILITY_RULES = {
  "info-processing-industrial": INDUSTRIAL,        // 정보처리산업기사
  "office-automation": INDUSTRIAL,                 // 사무자동화산업기사
  "security-industrial": INDUSTRIAL,               // 정보보안산업기사
  "info-processing-engineer": ENGINEER,            // 정보처리기사
  "computer-system-engineer": ENGINEER,            // 컴퓨터시스템기사
  "security-engineer": ENGINEER,                   // 정보보안기사
  "bigdata-engineer": { edu: ["4년제 졸업(예정)"], identity: WORK4, other: true }, // 빅데이터분석기사: 대학 졸업(예정) 또는 경력 4년, 전문대+경력 등은 확인 필요
  "telecom-industrial": { identity: WORK4, other: true },  // 정보통신산업기사: 학력은 관련학과만
  "telecom-engineer": { identity: WORK4, other: true },    // 정보통신기사: 학력은 관련학과만
  "sqlp": { identity: WORK4, other: true },        // 고졸+실무 4년. 학사 이상은 졸업 "예정"과 구분할 수 없어 확인 필요
  "adp": { other: true },                          // ADsP 취득 또는 학력+경력
  "network1": { other: true }                      // 네트워크관리사 2급 취득 등
};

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
    const eduOk = (rule.edu || []).includes(filters.edu);
    const idOk = (rule.identity || []).includes(filters.identity);
    if (eduOk || idOk) return "응시 가능";
    // 학력과 신분을 모두 골랐는데 맞는 조건이 없을 때만 제외합니다.
    const answered = Boolean(filters.edu && filters.identity);
    const unsure = rule.other || (rule.maybeEdu || []).includes(filters.edu);
    return answered && !unsure ? "제외" : "확인 중";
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
