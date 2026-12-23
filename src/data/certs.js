// 자격증 데이터 6종 (2026년 기준, 2026-12-22 공식 출처 대조용 초안)
// 속성 이름·형태는 PRD.md "5️⃣ 데이터 설계"를 따릅니다.
// 모르는 값은 "확인 중", 아직 계산하지 않은 값은 null 입니다.
// 팀원이 원본과 대조한 자격증만 source.status를 "확인 완료"로, checkedAt을 대조한 날짜로 바꾸세요.
// studyOrder는 시험 과목 순서, nextStep은 진홍 조사의 응시 조건을 바탕으로 한 "제안"입니다.
// support.youthExamFee50은 나래 조사(2026년 기준, 한국산업인력공단 시행 시험만 대상)를 따르며, 큐넷 2종은 공단 시행 시험이라 true입니다(종목별 원본 대조 필요).
// 후기(review)는 과제용으로 지어낸 예시이며 실제 합격자의 후기가 아닙니다. 화면에 보이는 "(예시)" 표시를 지우지 마세요.
// 시험 정보는 2026년 기준, 합격률(passRate)은 가장 최근 통계인 2025년 기준입니다.
// difficulty는 PRD "값 산정 기준"(2026-12-22 확정)을 따릅니다: 마지막 단계 시험 합격률 50% 이상 쉬움, 35% 이상 50% 미만 보통, 35% 미만 어려움.
//   리눅스마스터 2급(전체 26.37)·네트워크관리사 2급(전체 33.99)은 단계별 합격률이 없어 null(산정 중)입니다.
// recommendedJobs는 시행처·커리어넷·고용24 설명을 바탕으로 한 "제안", support.naeilCard는 2026년 훈련과정 유무 기준입니다.
// 분야(category) 매핑은 PRD의 "제안"이며 확정 전입니다.

export const CERTS = [
  // 응시료: 큐넷 종목 페이지. 일정: 진홍 조사(2026년 기준).
  // 합격률: 2025년 정보처리기능사 시절 통계. PRD 기준 출처는 2026 국가기술자격 통계연보 Ⅰ270쪽(표 이름: 정보처리).
  // 연습 링크: 옛 정보처리기능사 기출이 많아 현재 과목과 다를 수 있음. 내일배움카드: 근거를 못 찾아 "확인 중".
  {
    id: "programming",
    name: "프로그래밍기능사",
    category: ["개발"],
    issuer: "한국산업인력공단 (큐넷)",
    eligibility: "제한 없음",
    examFormat: "필기 + 실기(작업형) (필기: 프로그래밍 언어, 응용SW기초기술, SQL 활용, 정보시스템 기초기술 / 실기: 기초프로그래밍 실무. 2026년 기준)",
    fee: "필기 14,500원 / 실기 17,200원 (2026년 기준)",
    schedule: "연 4회 (2026년 기준)",
    passRate: { written: 71.1, practical: 41.2, year: 2025 },
    difficulty: "보통",
    steps: ["원서 접수", "준비", "시험", "합격 확인·자격증 발급"],
    studyOrder: ["프로그래밍 언어", "응용SW기초기술", "SQL 활용", "정보시스템 기초기술", "실기: 기초프로그래밍 실무"],
    links: { apply: "https://www.q-net.or.kr/", practice: "https://www.comcbt.com/xe/j1" },
    source: { url: "https://www.q-net.or.kr/crf005.do?id=crf00503&jmCd=6921", checkedAt: null, status: "확인 중" },
    imageUrl: null,
    description: "프로그래밍 언어와 SQL 등 기초 개발 능력을 확인하는 국가기술자격(기능사)",
    recommendedJobs: ["응용소프트웨어 개발자", "시스템소프트웨어 개발자"],
    nextStep: ["정보처리산업기사 (기능사+실무 1년, 학력 조건, 실무 2년 등 중 하나 필요)"],
    support: { youthExamFee50: true, naeilCard: "확인 중" },
    review: [{ reviewer: "김**", text: "변수가 뭔지도 몰랐던 문과생이에요. 실기에서 한 번 떨어졌는데, 매일 코드 한 개씩 따라 치다 보니 어느 날 읽히더라고요. 합격 화면 보고 한참 웃었어요." }]
  },
  // 응시료: 큐넷 종목 페이지. 실기 3시간·연습 링크: 큐넷 공개문제(2026).
  // 합격률: 2026 국가기술자격 통계연보 Ⅰ223쪽(표의 이름은 옛 이름 "웹디자인").
  // 일정: 진홍 조사(2026년 기준).
  {
    id: "webdesign",
    name: "웹디자인개발기능사",
    category: ["웹·디자인"],
    issuer: "한국산업인력공단 (큐넷)",
    eligibility: "제한 없음",
    examFormat: "필기 + 실기(작업형) (필기: 웹페이지구현, 웹페이지제작 / 실기: 웹디자인 실무작업, 3시간)",
    fee: "필기 14,500원 / 실기 20,100원 (2026년 기준)",
    schedule: "연 4회 (2026년 기준)",
    passRate: { written: 56.5, practical: 51.7, year: 2025 },
    difficulty: "쉬움",
    steps: ["원서 접수", "준비", "시험", "합격 확인·자격증 발급"],
    studyOrder: ["웹페이지구현", "웹페이지제작", "실기: 웹디자인 실무작업"],
    links: { apply: "https://www.q-net.or.kr/", practice: "https://www.q-net.or.kr/cst006.do?id=cst00602&gSite=Q&brdId=Q006&code=1204&artlSeq=5199079" },
    source: { url: "https://www.q-net.or.kr/crf005.do?id=crf00503&jmCd=7798", checkedAt: null, status: "확인 중" },
    imageUrl: null,
    description: "웹페이지 제작과 웹디자인 실무 능력을 확인하는 국가기술자격(기능사)",
    recommendedJobs: ["웹디자이너", "웹퍼블리셔"],
    nextStep: ["멀티미디어콘텐츠제작전문가 (응시 제한 없음)"],
    support: { youthExamFee50: true, naeilCard: true },
    review: [{ reviewer: "문**", text: "디자인도 코딩도 처음이라 첫 페이지는 엉망이었어요. 그래도 같은 화면을 여러 번 다시 만들다 보니 시간 안에 끝내는 날이 왔고, 결국 합격했어요." }]
  },
  // 응시료: 나래 조사(2026-12-17, 데이터자격검정 접수 안내). 합격률: 민규 조사(2026-12-16, 민간자격정보서비스 qulId=3675).
  // 2026년 연 4회: 공식 일정 페이지를 옮긴 민간 글 기준(진홍 조사는 기준 연도 미확인).
  {
    id: "sqld",
    name: "SQLD (SQL 개발자)",
    category: ["데이터"],
    issuer: "한국데이터산업진흥원",
    eligibility: "제한 없음",
    examFormat: "필기만, 90분 (데이터 모델링의 이해, SQL 기본 및 활용)",
    fee: "50,000원",
    schedule: "연 4회 (2026년 기준)",
    passRate: { written: 41.68, practical: null, year: 2025 },
    difficulty: "보통",
    steps: ["원서 접수", "준비", "시험", "합격 확인·자격증 발급"],
    studyOrder: ["데이터 모델링의 이해", "SQL 기본 및 활용"],
    links: { apply: "https://www.dataq.or.kr/www/main.do", practice: "https://www.sqldpass.com/past-exams" },
    source: { url: "https://www.dataq.or.kr/www/main.do", checkedAt: null, status: "확인 중" },
    imageUrl: null,
    description: "데이터 모델링과 SQL 활용 능력을 확인하는 국가공인 민간자격",
    recommendedJobs: ["SQL·데이터베이스 개발자", "응용소프트웨어 개발자"],
    nextStep: ["SQLP (SQL 전문가, SQLD 취득 시 응시 가능)"],
    support: { youthExamFee50: false, naeilCard: true },
    review: [{ reviewer: "이**", text: "엑셀만 쓰던 사무직이었어요. JOIN에서 며칠을 헤맸는데 표를 손으로 그려 보니 이해됐어요. 전공보다 직접 써 본 횟수가 중요했어요." }]
  },
  // 응시료: 나래 조사(2026-12-17, 데이터자격검정 접수 안내). 합격률: 민규 조사(2026-12-16, 민간자격정보서비스 qulId=13214).
  // 2026년 연 4회: 공식 일정 페이지를 옮긴 민간 글 기준(진홍 조사는 기준 연도 미확인).
  {
    id: "adsp",
    name: "ADsP (데이터분석 준전문가)",
    category: ["데이터"],
    issuer: "한국데이터산업진흥원",
    eligibility: "제한 없음",
    examFormat: "필기만, 객관식 50문항 90분 (데이터 이해, 데이터 분석 기획, 데이터 분석)",
    fee: "50,000원",
    schedule: "연 4회 (2026년 기준)",
    passRate: { written: 67.26, practical: null, year: 2025 },
    difficulty: "쉬움",
    steps: ["원서 접수", "준비", "시험", "합격 확인·자격증 발급"],
    studyOrder: ["데이터 이해", "데이터 분석 기획", "데이터 분석"],
    links: { apply: "https://www.dataq.or.kr/www/main.do", practice: "https://www.sqldpass.com/past-exams?cert=ADSP" },
    source: { url: "https://www.dataq.or.kr/www/main.do", checkedAt: null, status: "확인 중" },
    imageUrl: null,
    description: "데이터 이해와 분석 기획·분석 기초 지식을 확인하는 국가공인 민간자격",
    recommendedJobs: ["데이터 분석 실무자", "데이터 분석 기획 실무자"],
    nextStep: ["ADP (데이터분석 전문가, ADsP 취득 시 응시 가능)"],
    support: { youthExamFee50: false, naeilCard: true },
    review: [{ reviewer: "박**", text: "수학을 놓은 지 오래라 통계 부분은 덮고 싶었어요. 모르는 용어를 하나씩 내 말로 바꿔 적었더니 문제가 보였고, 비전공자인 저도 합격했어요." }]
  },
  // 일정: 진홍 조사(2026년 기준). 응시료: 나래 조사(2026년). 2027년 시험부터 인상 예정이라 갱신 필요.
  // 합격률: 민간자격정보서비스(qulId=433) 2025년 26.37은 1차·2차 구분이 없어 written/practical에 넣지 않음(팀 결정 필요).
  {
    id: "linux2",
    name: "리눅스마스터 2급",
    category: ["서버·네트워크"],
    issuer: "한국정보통신진흥협회 (KAIT)",
    eligibility: "제한 없음 (2차는 1차 합격자만 응시)",
    examFormat: "1차 + 2차 (1차: 온라인 객관식 50문항 60분, 리눅스 일반 / 2차: 필기 80문항 100분, 리눅스 운영 및 관리·리눅스 활용)",
    fee: "1차 22,000원 / 2차 44,000원 (2026년 기준)",
    schedule: "연 4회 (2026년 기준)",
    passRate: { written: "확인 중", practical: "확인 중", year: "확인 중" },
    difficulty: null,
    steps: ["1차 접수", "1차 시험(온라인)", "2차 접수", "2차 시험(고사장)", "합격 확인·자격증 발급"],
    studyOrder: ["1차: 리눅스 일반", "2차: 리눅스 운영 및 관리", "2차: 리눅스 활용"],
    links: { apply: "https://www.ihd.or.kr/memaccept1.do", practice: "https://www.ihd.or.kr/guidequestion.do" },
    source: { url: "https://www.ihd.or.kr/introducesubject1.do", checkedAt: null, status: "확인 중" },
    imageUrl: null,
    description: "리눅스 기초 지식과 운영·관리·활용 능력을 확인하는 국가공인 민간자격",
    recommendedJobs: ["리눅스 시스템 관리자", "서버 운영 담당자"],
    nextStep: ["리눅스마스터 1급"],
    support: { youthExamFee50: false, naeilCard: true },
    review: [{ reviewer: "유**", text: "까만 화면이 무서워서 명령어 세 개로 시작했어요. 외우기보다 직접 쳐 보니 손이 먼저 기억하더라고요. 2차까지 붙고 나니 서버 일이 궁금해졌어요." }]
  },
  // 응시자격·응시료: ICQA 네트워크관리사 검정 안내(2025년에 저장된 사본). 2026년 연 4회: IT위키 기준(진홍 조사는 2027년 연 4회).
  // 합격률: 민간자격정보서비스(qulId=351) 2025년 33.99는 필기·실기 구분이 없어 written/practical에 넣지 않음(팀 결정 필요).
  {
    id: "network2",
    name: "네트워크관리사 2급",
    category: ["서버·네트워크"],
    issuer: "한국정보통신자격협회 (ICQA)",
    eligibility: "제한 없음 (실기는 필기 합격일부터 2년 이내 응시)",
    examFormat: "필기 50문항 50분 + 실기 80분(작업·서술·선택형) (필기: 네트워크 일반, TCP/IP, NOS, 네트워크 운용기기 / 실기: LAN 전송매체, 네트워크 설계/구축, TCP/IP, NOS, 네트워크 운용기기)",
    fee: "필기 43,000원 / 실기 78,000원 (실기는 2025년 공지 기준, 2026년 확인 중)",
    schedule: "연 4회 (2026년 기준)",
    passRate: { written: "확인 중", practical: "확인 중", year: "확인 중" },
    difficulty: null,
    steps: ["원서 접수", "준비", "시험", "합격 확인·자격증 발급"],
    studyOrder: ["네트워크 일반", "TCP/IP", "NOS (네트워크 운영체제)", "네트워크 운용기기", "실기: 네트워크 설계/구축 등"],
    links: { apply: "https://www.icqa.or.kr/cn/page/network", practice: "https://www.icqa.or.kr/cn/board/dataroom" },
    source: { url: "https://www.icqa.or.kr/cn/page/network", checkedAt: null, status: "확인 중" },
    imageUrl: null,
    description: "네트워크 기초 지식과 설계·구축·운용 능력을 확인하는 국가공인 민간자격",
    recommendedJobs: ["네트워크 관리자", "시스템 운영자"],
    nextStep: ["네트워크관리사 1급 (2급 취득 시 응시 가능)"],
    support: { youthExamFee50: false, naeilCard: true },
    review: [{ reviewer: "류**", text: "IP 주소가 뭔지 검색하는 것부터 시작했어요. 서브넷 계산에서 포기할 뻔했지만 매일 몇 문제씩 풀었고, 지금은 공유기 설정 화면이 읽혀요." }]
  }
];

export function findCert(id) {
  return CERTS.find((c) => c.id === id) || null;
}
