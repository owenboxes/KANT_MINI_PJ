// 취득한 자격증에 따라 달라지는 규칙 표. (PRD_2차.md "기능 2"의 규칙 1·3과 같게 유지해 주세요)
// 마이페이지 스티커가 쓰고, 추천 규칙(B2: filter.js, myCerts.js)도 이 표를 가져다 쓰면 두 화면이 달라지지 않아요.

// 위 급수를 취득하면 추천에서 숨기는, 이름이 이어지는 아래 급수. { 취득한 자격증: [숨기는 자격증] }
export const LOWER_CERTS = {
  sqlp: ["sqld"],
  adp: ["adsp"],
  network1: ["network2"],
  linux1: ["linux2"],
  gtq1: ["gtq2"],
  "info-processing-engineer": ["info-processing-industrial"],
  "security-engineer": ["security-industrial"],
  "telecom-engineer": ["telecom-industrial", "telecom-craftsman"],
  "telecom-industrial": ["telecom-craftsman"]
};

// 취득하면 바로 응시할 수 있게 되는 자격증. { 취득한 자격증: [열리는 자격증] }
// 산업기사·기사로 열리는 규칙은 공식 확인(큐넷·KCA·ICQA)이 끝난 뒤에 추가합니다.
export const OPENED_CERTS = {
  sqld: ["sqlp"],
  dasp: ["sqlp"],
  adsp: ["adp"],
  network2: ["network1"]
};
