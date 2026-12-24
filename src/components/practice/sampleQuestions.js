// 임시: 팀 문제가 올라오기 전에 화면을 확인하려고 만든 예시 문제예요. 담당: 나래
// 개발할 때(npm run dev)만 쓰고, 배포한 사이트에는 들어가지 않아요. 사용자 기록에도 저장하지 않아요.
const SAMPLES = [
  {
    question: "다음 중 C언어의 반복문이 아닌 것은?", code: null,
    choices: ["for", "while", "do-while", "if"], answer: 4,
    explain: "if는 조건에 따라 한 번 실행할지 정하는 조건문이에요. 나머지 셋은 같은 일을 여러 번 하는 반복문이에요."
  },
  {
    question: "다음 C언어 코드를 실행하면 무엇이 출력될까요?", code: "int a = 7, b = 2;\nprintf(\"%d\", a / b);",
    choices: ["3.5", "3", "4", "1"], answer: 2,
    explain: "정수끼리 나누면 소수점 아래를 버려요. 7 / 2는 3.5가 아니라 3이에요."
  },
  {
    question: "SQL에서 표의 데이터를 조회할 때 쓰는 명령어는?", code: null,
    choices: ["INSERT", "UPDATE", "SELECT", "DELETE"], answer: 3,
    explain: "SELECT는 데이터를 조회해요. INSERT는 추가, UPDATE는 수정, DELETE는 삭제할 때 써요."
  }
];

export function sampleQuestions(certId, days = 30) {
  return Array.from({ length: days }, (_, i) => i + 1).flatMap((day) =>
    SAMPLES.map((q, n) => ({ ...q, id: `sample-${certId}-${day}-${n + 1}`, certId, day, sample: true })));
}
