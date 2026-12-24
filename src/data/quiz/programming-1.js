// 1~10일 차 (난이도 하). 직접 만든 문제예요. 칸 설명은 index.js에 있어요.
// 검증(정답을 가리고 풀기, 해설 확인)을 통과하면 status를 "확인 완료"로 바꿔요.
export default [
  {
    id: "programming-001", certId: "programming", day: 1, subject: "프로그래밍 언어", status: "확인 완료",
    question: "3,400원짜리 도시락 2개를 사고 10,000원을 냈다. 거스름돈을 천 원짜리와 백 원짜리로 나누는 다음 파이썬 코드의 출력 결과는?",
    code: "change = 10000 - 3400 * 2\nprint(change // 1000, change % 1000 // 100)",
    choices: [
      "13 2",
      "3 200",
      "3.2 2",
      "3 2"
    ],
    answer: 4,
    explain: "곱셈을 먼저 하므로 거스름돈은 3200이에요. //는 몫만 구해서 천 원 3장, 나머지 200을 100으로 나눠 백 원 2개예요. 왼쪽부터 빼면 6600 × 2가 되어 틀려요."
  },
  {
    id: "programming-002", certId: "programming", day: 1, subject: "SQL 활용", status: "확인 완료",
    question: "다음 SQL을 실행했을 때 가장 먼저 나오는 회원은?",
    code: "[회원]\n이름 | 등급 | 포인트\n민수 | 일반 | 700\n지영 | 우수 | 1500\n현우 | 일반 | 900\n서연 | 일반 | 300\n\nSELECT 이름 FROM 회원\nWHERE 등급 = '일반' AND 포인트 >= 500\nORDER BY 포인트 DESC;",
    choices: [
      "지영",
      "현우",
      "서연",
      "민수"
    ],
    answer: 2,
    explain: "두 조건을 모두 만족하는 회원은 민수(700)와 현우(900)이고, DESC는 큰 값부터라 현우가 먼저예요. 지영은 포인트가 가장 많지만 우수 등급이라 빠져요."
  },
  {
    id: "programming-003", certId: "programming", day: 1, subject: "응용SW기초기술", status: "확인 완료",
    question: "회사 PC에서 웹사이트가 이름(www.example.com)으로는 열리지 않는데, 같은 서버의 IP 주소로는 열린다. 가장 먼저 확인할 것은?",
    code: null,
    choices: [
      "랜선 연결 상태",
      "웹 서버의 전원",
      "기본 게이트웨이 주소",
      "DNS 서버 설정"
    ],
    answer: 4,
    explain: "IP로 연결되므로 선, 게이트웨이, 서버는 정상이에요. 기본 게이트웨이는 다른 네트워크로 나가는 출입구예요. 이름을 IP 주소로 바꿔 주는 DNS(도메인 이름 서비스)만 문제일 가능성이 커요."
  },
  {
    id: "programming-004", certId: "programming", day: 2, subject: "프로그래밍 언어", status: "확인 완료",
    question: "점수 4개의 합이 17일 때 평균을 구하려고 다음 C 코드를 썼다. 출력 결과는?",
    code: "int sum = 17, n = 4;\nprintf(\"%.1f\", (float)(sum / n));",
    choices: [
      "4.0",
      "4.2",
      "4.3",
      "5.0"
    ],
    answer: 1,
    explain: "괄호 안의 17 / 4가 정수끼리 먼저 계산되어 4가 된 뒤에 실수로 바뀌어요. 소수까지 구하려면 (float)sum / n처럼 나누기 전에 바꿔야 해요."
  },
  {
    id: "programming-005", certId: "programming", day: 2, subject: "정보시스템 기초기술", status: "확인 완료",
    question: "입장객 나이는 1~100의 정수만 받아야 한다. 경계값 분석으로 고른 시험 값으로 가장 알맞은 것은?",
    code: null,
    choices: [
      "-50, 0, 50, 150",
      "10, 20, 30, 40",
      "0, 1, 100, 101",
      "1, 25, 50, 100"
    ],
    answer: 3,
    explain: "오류는 허용 범위의 끝에서 자주 생겨서, 끝값과 바로 바깥 값을 함께 넣어 봐요. 범위 안의 값만 넣으면 0이나 101을 잘못 받아들이는 오류를 못 찾아요."
  },
  {
    id: "programming-006", certId: "programming", day: 2, subject: "응용SW기초기술", status: "확인 완료",
    question: "쇼핑몰 회원 표에서 각 회원을 구분하는 기본키로 고르기에 가장 알맞은 열은? (휴대폰 번호는 비워 둘 수 있다)",
    code: null,
    choices: [
      "회원의 이름과 생년월일",
      "가입할 때 하나씩 부여한 회원번호",
      "회원이 입력한 휴대폰 번호",
      "회원이 마지막으로 접속한 시각"
    ],
    answer: 2,
    explain: "기본키는 겹치지 않고 비어 있으면 안 돼요. 휴대폰 번호는 비울 수 있고, 이름과 생년월일은 같은 사람이 있을 수 있어서 알맞지 않아요."
  },
  {
    id: "programming-007", certId: "programming", day: 3, subject: "SQL 활용", status: "확인 완료",
    question: "다음 SQL의 두 결과를 차례대로 쓴 것은?",
    code: "[고객]\n번호 | 전화번호\n1 | 010-1111-0001\n2 | NULL\n3 | 010-1111-0003\n4 | NULL\n5 | 010-1111-0005\n\nSELECT COUNT(*), COUNT(전화번호) FROM 고객;",
    choices: [
      "3 5",
      "3 3",
      "5 5",
      "5 3"
    ],
    answer: 4,
    explain: "COUNT(*)는 행의 수를 세고, COUNT(열)은 그 열이 NULL이 아닌 행만 세요. 그래서 전화번호를 적지 않은 2명이 빠져요."
  },
  {
    id: "programming-008", certId: "programming", day: 3, subject: "프로그래밍 언어", status: "확인 완료",
    question: "다음 파이썬 코드의 출력 결과는?",
    code: "scores = [70, 85, 90]\nscores[1] = 95\nscores.append(60)\nprint(max(scores), scores[-1])",
    choices: [
      "95 60",
      "90 60",
      "60 95",
      "95 90"
    ],
    answer: 1,
    explain: "번호는 0부터라 scores[1]은 85이고 이 값이 95로 바뀌어요. append는 맨 뒤에 넣으므로 마지막 값을 뜻하는 scores[-1]은 60이에요."
  },
  {
    id: "programming-009", certId: "programming", day: 3, subject: "정보시스템 기초기술", status: "확인 완료",
    question: "장바구니와 결제 모듈은 따로 시험했을 때 모두 통과했다. 그런데 장바구니에서 결제로 넘긴 금액이 다르게 도착한다. 이 오류를 찾는 데 가장 알맞은 테스트는?",
    code: null,
    choices: [
      "회귀 테스트",
      "통합 테스트",
      "인수 테스트",
      "단위 테스트"
    ],
    answer: 2,
    explain: "통합 테스트는 모듈을 연결해 주고받는 값이 맞는지 봐요. 단위 테스트는 모듈 하나만 보기 때문에 사이에서 생기는 오류를 놓쳐요."
  },
  {
    id: "programming-010", certId: "programming", day: 4, subject: "응용SW기초기술", status: "확인 완료",
    question: "리눅스에서 run.sh의 권한이 -rw-r--r-- 이다. 파일 소유자에게만 실행 권한을 더하는 명령은?",
    code: null,
    choices: [
      "chown u+x run.sh",
      "chmod a+x run.sh",
      "chmod u+x run.sh",
      "chmod o+x run.sh"
    ],
    answer: 3,
    explain: "u는 소유자(user), +x는 실행 권한 추가예요. o는 소유자(owner)가 아니라 '그 밖의 사용자(others)'라서 자주 헷갈려요."
  },
  {
    id: "programming-011", certId: "programming", day: 4, subject: "프로그래밍 언어", status: "확인 완료",
    question: "예산 3,000원 안에서 물건을 차례로 담는 다음 코드의 출력 결과는?",
    code: "total = 0\nfor price in [1200, 800, 3000, 500]:\n    if total + price > 3000:\n        continue\n    total += price\nprint(total)",
    choices: [
      "2000",
      "2500",
      "3000",
      "5500"
    ],
    answer: 2,
    explain: "3000원짜리는 예산을 넘어서 continue로 건너뛰고, 다음 500원짜리는 담아요. break였다면 거기서 반복이 끝나 2000이 나와요."
  },
  {
    id: "programming-012", certId: "programming", day: 4, subject: "SQL 활용", status: "확인 완료",
    question: "주문 표에서 2번 이상 주문한 고객을 찾는 올바른 SQL은?",
    code: "[주문]\n주문번호 | 고객\n1 | 민수\n2 | 지영\n3 | 민수\n4 | 현우",
    choices: [
      "SELECT 고객 FROM 주문 GROUP BY 고객 WHERE COUNT(*) >= 2;",
      "SELECT 고객 FROM 주문 WHERE COUNT(*) >= 2 GROUP BY 고객;",
      "SELECT 고객 FROM 주문 GROUP BY 고객 HAVING COUNT(*) > 2;",
      "SELECT 고객 FROM 주문 GROUP BY 고객 HAVING COUNT(*) >= 2;"
    ],
    answer: 4,
    explain: "고객별로 묶은(GROUP BY) 다음, 묶음의 개수 조건은 HAVING에 써요. > 2는 3번 이상이라는 뜻이라 2번 주문한 민수가 빠져요. WHERE는 묶기 전에 행을 거르는 곳이라 COUNT 같은 집계 함수를 쓸 수 없어요."
  },
  {
    id: "programming-013", certId: "programming", day: 5, subject: "정보시스템 기초기술", status: "확인 완료",
    question: "잘못된 커밋을 이미 원격 저장소에 올렸고 팀원들도 받아 갔다. 지금까지의 기록을 지우지 않고 그 변경만 취소하려면?",
    code: null,
    choices: [
      "git revert <그 커밋> 실행 후 푸시",
      "git stash 실행 후 푸시",
      "git reset --hard <이전 커밋> 실행 후 강제 푸시",
      "git commit --amend 실행 후 강제 푸시"
    ],
    answer: 1,
    explain: "git revert는 되돌리는 내용의 새 커밋을 추가해서 기존 기록이 그대로 남아요. reset이나 amend 뒤에 강제로 푸시하면 기록이 바뀌어 팀원의 저장소와 어긋나요. stash는 아직 커밋하지 않은 변경만 잠시 치워 둬요."
  },
  {
    id: "programming-014", certId: "programming", day: 5, subject: "프로그래밍 언어", status: "확인 완료",
    question: "다음 파이썬 코드의 출력 결과는?",
    code: "point = 100\n\ndef add(p):\n    p += 50\n    return p\n\nadd(point)\nprint(point)",
    choices: [
      "None",
      "150",
      "100",
      "50"
    ],
    answer: 3,
    explain: "함수가 돌려준 150을 어디에도 저장하지 않아서 point는 그대로 100이에요. 바꾸려면 point = add(point)라고 써야 해요."
  },
  {
    id: "programming-015", certId: "programming", day: 5, subject: "SQL 활용", status: "확인 완료",
    question: "상품번호 3의 가격만 5,000원으로 바꾸려다가 다음 SQL을 그대로 실행했다. 결과는? (SQL 도구의 안전 설정은 모두 꺼져 있다)",
    code: "[상품]\n상품번호 | 가격\n1 | 1000\n2 | 2000\n3 | 3000\n4 | 4000\n\nUPDATE 상품 SET 가격 = 5000;",
    choices: [
      "첫 번째 상품의 가격만 5000이 된다",
      "조건이 없어서 오류가 나고 바뀌지 않는다",
      "가격이 5000인 상품이 새로 추가된다",
      "네 상품의 가격이 모두 5000이 된다"
    ],
    answer: 4,
    explain: "UPDATE에 WHERE가 없으면 표의 모든 행을 바꿔요. 안전 설정이 꺼져 있으면 오류로 막아 주지 않으므로, 실행 전에 바꿀 행의 조건으로 SELECT를 먼저 해 보면 안전해요."
  },
  {
    id: "programming-016", certId: "programming", day: 6, subject: "응용SW기초기술", status: "확인 완료",
    question: "PC의 IP 주소가 192.168.0.15, 서브넷 마스크가 255.255.255.0이다. 라우터를 거치지 않고 바로 통신할 수 있는 같은 네트워크의 주소는?",
    code: null,
    choices: [
      "192.186.0.16",
      "192.168.0.200",
      "192.169.0.15",
      "192.168.1.15"
    ],
    answer: 2,
    explain: "마스크의 255가 있는 앞 세 칸이 같아야 같은 네트워크예요. 192.168.1.15는 마지막 칸은 같지만 세 번째 칸이 달라서 다른 네트워크예요."
  },
  {
    id: "programming-017", certId: "programming", day: 6, subject: "프로그래밍 언어", status: "확인 완료",
    question: "다음 C 코드의 출력 결과는?",
    code: "void change(int *a, int b) {\n  *a = 10;\n  b = 20;\n}\nint main(void) {\n  int x = 1, y = 2;\n  change(&x, y);\n  printf(\"%d %d\", x, y);\n  return 0;\n}",
    choices: [
      "1 2",
      "10 20",
      "10 2",
      "1 20"
    ],
    answer: 3,
    explain: "x는 주소를 넘겨서 함수가 원래 값을 바꿀 수 있어요. y는 값만 복사해서 넘겼기 때문에 함수 안에서 바꿔도 밖의 y는 2예요."
  },
  {
    id: "programming-018", certId: "programming", day: 6, subject: "SQL 활용", status: "확인 완료",
    question: "다음 SQL의 결과는 몇 행인가?",
    code: "[고객]\n고객번호 | 이름\n1 | 민수\n2 | 지영\n3 | 현우\n\n[주문]\n주문번호 | 고객번호\n11 | 1\n12 | 1\n13 | 3\n\nSELECT 고객.이름, 주문.주문번호\nFROM 고객\nLEFT JOIN 주문 ON 고객.고객번호 = 주문.고객번호;",
    choices: [
      "2행",
      "3행",
      "4행",
      "5행"
    ],
    answer: 3,
    explain: "민수는 주문이 2건이라 2행, 현우는 1행이에요. LEFT JOIN은 주문이 없는 지영도 주문번호를 NULL로 채워 1행 남겨서 모두 4행이에요."
  },
  {
    id: "programming-019", certId: "programming", day: 7, subject: "정보시스템 기초기술", status: "확인 완료",
    question: "데이터베이스 비밀번호를 적은 소스 파일을 공개 Git 저장소에 올린 것을 발견했다. 가장 알맞은 조치는?",
    code: null,
    choices: [
      "비밀번호 줄을 주석으로 바꿔 커밋한다",
      "소스에서 비밀번호를 지우고 다시 커밋한다",
      "그 파일 이름을 .gitignore에 추가한다",
      "비밀번호를 새로 바꾸고 소스 밖에 보관한다"
    ],
    answer: 4,
    explain: "지우고 다시 커밋해도 이전 기록에 비밀번호가 남아 있으므로 이미 샌 것으로 보고 바꿔야 해요. 새 비밀번호는 환경 변수처럼 소스 밖에 두어요."
  },
  {
    id: "programming-020", certId: "programming", day: 7, subject: "응용SW기초기술", status: "확인 완료",
    question: "계좌 이체 중 출금은 성공했는데 입금에서 오류가 났다. 아직 확정(COMMIT)하기 전일 때, 두 작업을 모두 없던 일로 하는 명령은?",
    code: null,
    choices: [
      "COMMIT",
      "ROLLBACK",
      "DELETE",
      "REVOKE"
    ],
    answer: 2,
    explain: "ROLLBACK은 트랜잭션(한 묶음으로 처리할 작업)을 시작 전 상태로 되돌려요. COMMIT을 하면 출금만 된 상태가 그대로 저장돼요."
  },
  {
    id: "programming-021", certId: "programming", day: 7, subject: "프로그래밍 언어", status: "확인 완료",
    question: "다음 Java 코드의 출력 결과는?",
    code: "String a = new String(\"ok\");\nString b = new String(\"ok\");\nSystem.out.print(a == b);\nSystem.out.print(\" \");\nSystem.out.print(a.equals(b));",
    choices: [
      "false true",
      "true false",
      "true true",
      "false false"
    ],
    answer: 1,
    explain: "==는 두 변수가 같은 객체를 가리키는지, equals는 글자 내용이 같은지 봐요. new로 따로 만든 객체라 ==는 false이므로 글자를 비교할 때는 equals를 써야 해요."
  },
  {
    id: "programming-022", certId: "programming", day: 8, subject: "SQL 활용", status: "확인 완료",
    question: "다음 SQL로 나오는 상품은?",
    code: "[상품]\n이름 | 가격\n연필 | 1000\n공책 | 3000\n필통 | 4000\n가방 | 8000\n\nSELECT 이름 FROM 상품\nWHERE 가격 > (SELECT AVG(가격) FROM 상품);",
    choices: [
      "연필, 공책",
      "필통, 가방",
      "공책, 필통, 가방",
      "가방"
    ],
    answer: 4,
    explain: "괄호 안의 SQL이 먼저 평균 4000을 구해요. >는 같은 값을 빼므로 4000원인 필통은 나오지 않아요."
  },
  {
    id: "programming-023", certId: "programming", day: 8, subject: "응용SW기초기술", status: "확인 완료",
    question: "동시에 도착한 작업 A(5초), B(2초), C(10초)를 짧은 작업부터 처리(SJF)한다. 세 작업의 평균 대기 시간은?",
    code: null,
    choices: [
      "3초",
      "4초",
      "6초",
      "9초"
    ],
    answer: 1,
    explain: "B, A, C 순서라 기다린 시간은 0초, 2초, 7초이고 평균은 3초예요. 도착한 순서대로 A, B, C를 처리하면 0, 5, 7초로 평균 4초가 돼요."
  },
  {
    id: "programming-024", certId: "programming", day: 8, subject: "프로그래밍 언어", status: "확인 완료",
    question: "투표 결과를 세는 다음 코드의 출력 결과는?",
    code: "votes = [\"A\", \"B\", \"A\", \"C\", \"A\", \"B\"]\ncount = {}\nfor v in votes:\n    count[v] = count.get(v, 0) + 1\nprint(count[\"B\"], len(count))",
    choices: [
      "3 3",
      "2 3",
      "1 3",
      "2 6"
    ],
    answer: 2,
    explain: "get(v, 0)은 처음 나온 후보면 0을 주므로 거기에 1씩 더해요. len(count)는 전체 표의 수가 아니라 후보의 종류 수인 3이에요."
  },
  {
    id: "programming-025", certId: "programming", day: 9, subject: "정보시스템 기초기술", status: "확인 완료",
    question: "요구사항은 '30,000원을 넘으면 배송비 무료'이다. 아래 코드가 요구사항과 다르게 동작하는 것을 드러내는 입력은?",
    code: "fee = 0 if total >= 30000 else 3000",
    choices: [
      "0",
      "29999",
      "30000",
      "30001"
    ],
    answer: 3,
    explain: "'넘으면'은 30,000원을 포함하지 않아서 배송비 3,000원이 나와야 하는데 코드는 0원을 줘요. 다른 입력에서는 코드와 요구사항의 결과가 같아서 오류가 보이지 않아요."
  },
  {
    id: "programming-026", certId: "programming", day: 9, subject: "SQL 활용", status: "확인 완료",
    question: "할인율이 10이 아닌 상품을 찾으려고 다음 SQL을 썼다. 결과로 나오는 행의 수는?",
    code: "[상품]\n이름 | 할인율\n연필 | 10\n공책 | 20\n필통 | NULL\n가방 | 0\n자 | NULL\n\nSELECT 이름 FROM 상품 WHERE 할인율 <> 10;",
    choices: [
      "2개",
      "3개",
      "4개",
      "5개"
    ],
    answer: 1,
    explain: "20과 0인 두 행만 나와요. NULL은 '모르는 값'이라 10과 다른지도 판단할 수 없어 빠지므로, 포함하려면 OR 할인율 IS NULL을 붙여야 해요."
  },
  {
    id: "programming-027", certId: "programming", day: 9, subject: "응용SW기초기술", status: "확인 완료",
    question: "아래 주문 표에서는 고객이 이사하면 그 고객의 모든 주문 행을 고쳐야 한다. 이 문제를 줄이는 설계는?",
    code: "주문번호 | 고객번호 | 고객주소 | 상품\n1 | 101 | 서울 | 연필\n2 | 101 | 서울 | 공책\n3 | 102 | 부산 | 필통",
    choices: [
      "주문번호와 고객주소를 묶어 기본키로 정한다",
      "주문 표에 새 주소를 적을 열을 하나 더 만든다",
      "고객 표를 따로 만들고 주문 표에는 고객번호만 둔다",
      "고객주소 열에 인덱스를 만들어 빨리 찾게 한다"
    ],
    answer: 3,
    explain: "주소를 고객 표에 한 번만 저장하면 한 행만 고치면 돼요. 인덱스는 찾는 속도를 높일 뿐, 같은 주소가 여러 번 저장되는 문제는 그대로예요."
  },
  {
    id: "programming-028", certId: "programming", day: 10, subject: "프로그래밍 언어", status: "확인 완료",
    question: "다음 파이썬 코드의 출력 결과는?",
    code: "def pick(items):\n    result = []\n    for name, price in items:\n        if price < 2000:\n            result.append(name)\n    return result\n\nmenu = [(\"김밥\", 3500), (\"우유\", 1200), (\"빵\", 1800)]\npicked = pick(menu)\nmenu.append((\"사탕\", 500))\nprint(len(picked), len(menu))",
    choices: [
      "2 4",
      "3 3",
      "3 4",
      "2 3"
    ],
    answer: 1,
    explain: "pick은 부른 순간의 메뉴로 새 리스트를 만들어 우유와 빵 2개를 돌려줘요. 나중에 사탕을 넣으면 menu만 4개가 되고 picked는 그대로예요."
  },
  {
    id: "programming-029", certId: "programming", day: 10, subject: "SQL 활용", status: "확인 완료",
    question: "다음 SQL의 결과에서 첫 번째 행은?",
    code: "[직원]\n직원번호 | 부서\n1 | 영업\n2 | 영업\n3 | 온라인\n\n[매출]\n직원번호 | 금액\n1 | 300\n2 | 200\n3 | 450\n1 | 100\n\nSELECT 직원.부서, SUM(매출.금액) AS 합계\nFROM 직원\nJOIN 매출 ON 직원.직원번호 = 매출.직원번호\nGROUP BY 직원.부서\nORDER BY 합계 DESC;",
    choices: [
      "영업 400",
      "온라인 450",
      "영업 600",
      "영업 500"
    ],
    answer: 3,
    explain: "조인하면 영업은 300 + 200 + 100 = 600, 온라인은 450이고 합계가 큰 영업이 먼저예요. 직원 1의 매출이 두 건이라는 것을 놓치면 500으로 잘못 계산해요."
  },
  {
    id: "programming-030", certId: "programming", day: 10, subject: "정보시스템 기초기술", status: "확인 완료",
    question: "개발 PC에서 잘 돌던 파이썬 프로그램을 새 서버에 옮겼더니 아래 오류가 났다. 가장 먼저 할 일은?",
    code: "ModuleNotFoundError: No module named 'requests'",
    choices: [
      "서버의 네트워크 방화벽을 열어 준다",
      "서버의 실행 환경에 requests 패키지를 설치한다",
      "import requests 줄을 지우고 실행한다",
      "프로그램 파일의 읽기 권한을 다시 설정한다"
    ],
    answer: 2,
    explain: "오류는 서버에 이 패키지가 없다는 뜻이에요. 필요한 패키지와 버전을 목록 파일로 관리하면 새 서버에도 같은 환경을 만들 수 있어요."
  }
];
