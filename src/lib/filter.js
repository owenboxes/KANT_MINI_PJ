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

// 신분·학력만으로는 응시할 수 있는지 알 수 없을 때의 응시 상태. 화면에도 이 글자가 나옵니다. (끝에 !를 붙임)
// 우리가 아직 조사하지 못했다는 뜻의 "확인 중"과 헷갈리지 않게 이름을 나눴어요.
export const NEED_CHECK = "상세 자격 확인 필요";

// 응시 제한이 있는 자격증만 여기에 적습니다. (여기에 없는 자격증은 제한 없음 = 항상 "응시 가능")
//   edu      : 이 학력이면 응시 가능
//   identity : 이 신분이면 응시 가능
//   maybeEdu : 학년·졸업 시기 등에 따라 달라서 NEED_CHECK로 보여 줄 학력
//   other    : 자격증 보유·전공처럼 지금 필터로 알 수 없는 조건이 있으면 true ("제외" 대신 NEED_CHECK)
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
  "bigdata-engineer": ENGINEER,                    // 빅데이터분석기사: 106학점 이상도 대학 졸업예정자로 봄 (데이터자격검정 안내)
  // 정보통신 2종: 학력은 관련학과만, 경력은 통신·방송·무선과 그 유사 분야(전기·전자 등)만 인정 (KCA 안내)
  // 전공과 경력 분야는 지금 필터로 알 수 없어서 늘 확인 필요
  "telecom-industrial": { other: true },           // 정보통신산업기사
  "telecom-engineer": { other: true },             // 정보통신기사
  "sqlp": { identity: WORK4, other: true },        // 고졸+실무 4년. 학사 이상은 졸업 "예정"과 구분할 수 없어 확인 필요
  "adp": { other: true },                          // ADsP 취득 또는 학력+경력
  "network1": { other: true }                      // 네트워크관리사 2급 취득 등
};

// ───── 취득한 자격증 규칙 (PRD_2차.md "기능 2") ─────
// 아래 함수들의 owned는 취득한 자격증 id 목록입니다. 예: ["adsp"]

// 취득한 자격증 → 함께 숨길, 이름이 이어지는 아래 급수
const LOWER_GRADES = {
  "sqlp": ["sqld"],
  "adp": ["adsp"],
  "network1": ["network2"],
  "linux1": ["linux2"],
  "gtq1": ["gtq2"],
  "info-processing-engineer": ["info-processing-industrial"],
  "security-engineer": ["security-industrial"],
  "telecom-engineer": ["telecom-industrial", "telecom-craftsman"],
  "telecom-industrial": ["telecom-craftsman"]
};

// 추천에서 제외할 자격증: 이 중 하나를 취득했으면 제외 (이유에 쓸 이름은 앞에 적은 것부터 고름)
const EXCLUDED_BY = {
  "programming": ["info-processing-engineer", "info-processing-industrial"]
};

// "응시 가능"으로 바뀌는 자격증: 이 중 하나를 취득했으면 바로 응시 가능
// 산업기사·기사 취득으로 열리는 규칙은 공식 확인(큐넷·KCA·ICQA) 후에 여기에 추가합니다.
const UNLOCKED_BY = {
  "sqlp": ["sqld", "dasp"],
  "adp": ["adsp"],
  "network1": ["network2"]
};

// 추천 화면에서 숨길 id: 취득한 자격증 + 그 아래 급수
export function hiddenIds(owned = []) {
  return [...new Set(owned.flatMap((id) => [id, ...(LOWER_GRADES[id] || [])]))];
}

// 추천에서 제외됐으면 이유가 된 취득 자격증 id, 아니면 null
export function excludedBy(id, owned = []) {
  return (EXCLUDED_BY[id] || []).find((x) => owned.includes(x)) || null;
}

// 취득한 덕분에 새로 열렸으면 그 취득 자격증 id, 원래 응시할 수 있었거나 아직 못 열렸으면 null
export function unlockedBy(cert, filters, owned = []) {
  if (eligibilityStatus(cert, filters) === "응시 가능") return null;
  return (UNLOCKED_BY[cert.id] || []).find((id) => owned.includes(id)) || null;
}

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

// 응시 상태: "응시 가능" / NEED_CHECK("상세 자격 확인 필요") / "제외"
export function eligibilityStatus(cert, filters, owned = []) {
  if ((UNLOCKED_BY[cert.id] || []).some((id) => owned.includes(id))) return "응시 가능";
  const rule = ELIGIBILITY_RULES[cert.id];
  if (rule) {
    const eduOk = (rule.edu || []).includes(filters.edu);
    const idOk = (rule.identity || []).includes(filters.identity);
    if (eduOk || idOk) return "응시 가능";
    // 학력과 신분을 모두 골랐는데 맞는 조건이 없을 때만 제외합니다.
    const answered = Boolean(filters.edu && filters.identity);
    const unsure = rule.other || (rule.maybeEdu || []).includes(filters.edu);
    return answered && !unsure ? "제외" : NEED_CHECK;
  }
  if (cert.eligibility === "확인 중") return NEED_CHECK; // 응시 조건을 아직 조사하지 못한 자격증
  return "응시 가능";
}

function levelOrder(cert) {
  const i = LEVELS.indexOf(cert.difficulty);
  return i === -1 ? LEVELS.length : i;
}

// 조건에 맞는 자격증 목록 (정렬까지). 조건이 1개도 없으면 빈 목록이 아니라 호출하는 쪽에서 안내 화면을 보여 줍니다.
export function filterCerts(certs, filters, owned = []) {
  const list = certs
    .map((cert) => ({
      cert,
      status: eligibilityStatus(cert, filters, owned),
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
