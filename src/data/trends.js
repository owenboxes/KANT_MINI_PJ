// 자격증 인기·추세 정보 (12/23 민규 요청, 12/28 영성: 6종으로 늘리고 공식 통계와 맞춤).
// 숫자는 확인한 출처가 있는 것만 넣었어요. "응시자"는 시험을 본 사람, "접수자"는 신청한 사람이라 섞어 쓰지 않기.
// 값을 바꾸면 출처·기준 연도도 같이 바꿔 주세요. 출처가 없는 자격증은 일부러 비워 뒀어요(지어내지 않기).

export const TREND_SOURCES = {
  // pqi.or.kr 자격취득현황: 데이터분석(qulId=13214), SQL(3675), AICE(96468), 리눅스마스터(433). 2026-12-28 조회
  pqi2025: { label: "민간자격정보서비스 자격취득현황 (2025년)", year: 2025 },
  // KCA 자격검정통계를 옮긴 글 2곳의 숫자가 같은 것을 확인. KCA 원문은 직접 열지 못함 (2026-12-28)
  kca2025: { label: "한국방송통신전파진흥원 자격검정통계 (2025년 필기)", year: 2025 },
  hrdk2024: { label: "한국산업인력공단 2025 국가기술자격통계연보, 뉴시스 2025.6.26 보도", year: 2024 },
  hankyung2025: { label: "이유: 한국경제 2025.8.1 보도", year: 2025 }
};

// 패널에 2개씩 묶어 순서대로 보여 줌. id: certs.js의 자격증, count: 지금 숫자, before: 비교하는 해의 숫자
export const TREND_FACTS = [
  { id: "adsp", title: "ADsP", count: 72708, before: 57849, beforeLabel: "2024년", nowLabel: "2025년", when: "2025년 응시자", growth: "1년 새 +25.7%", source: "pqi2025" },
  { id: "sqld", title: "SQLD", count: 62664, before: 23391, beforeLabel: "2021년", nowLabel: "2025년", when: "2025년 응시자", growth: "4년 새 약 2.7배", source: "pqi2025" },
  // before는 보도의 증가율(+13.63%)로 거꾸로 계산한 값이라 막대 길이에만 씀
  { id: "info-processing-engineer", title: "정보처리기사", count: 187548, before: 165052, beforeLabel: "2023년", nowLabel: "2024년", when: "2024년 접수자", growth: "1년 새 +13.6%", source: "hrdk2024" },
  { id: "security-engineer", title: "정보보안기사", count: 7899, before: 6456, beforeLabel: "2024년", nowLabel: "2025년", when: "2025년 필기 응시자", growth: "1년 새 +22.4%", source: "kca2025" },
  { id: "aice-associate", title: "AICE Associate", count: 6299, before: 2348, beforeLabel: "2024년", nowLabel: "2025년", when: "2025년 응시자", growth: "1년 새 약 2.7배", source: "pqi2025" },
  { id: "linux2", title: "리눅스마스터 2급", count: 19731, before: 16479, beforeLabel: "2023년", nowLabel: "2025년", when: "2025년 응시자", growth: "2년 새 +19.7%", source: "pqi2025" }
];

// 데이터 자격증을 왜 많이 딸까: 위 한국경제 보도에서 말한 이유를 짧게 옮김
export const TREND_REASONS = [
  { head: "쓰는 곳이 넓어요", text: "기획·마케팅·인사처럼 개발이 아닌 직무에서도 데이터 분석을 써요" },
  { head: "채용에서 봐요", text: "기업이 데이터를 다루는 역량을 중요하게 본다고 해요" },
  { head: "시작하기 쉬워요", text: "입문용 자격이라 비전공자가 첫 자격증으로 많이 골라요" }
];
