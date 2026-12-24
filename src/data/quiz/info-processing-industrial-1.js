// 1~10일 차 (난이도 하). 직접 만든 문제예요. 칸 설명은 index.js에 있어요.
// 검증(정답을 가리고 풀기, 해설 확인)을 통과하면 status를 "확인 완료"로 바꿔요.
export default [
  {
    id: "info-processing-industrial-001", certId: "info-processing-industrial", day: 1, subject: "정보시스템 기반 기술", status: "확인 완료",
    question: "P1, P2, P3이 0초에 이 순서로 도착했고 필요한 시간은 5초, 3초, 4초이다. 2초씩 돌아가며 처리하는 라운드 로빈 방식일 때 P2가 끝나는 시각은? (작업을 바꾸는 시간은 0초)",
    code: null,
    choices: [
      "7초",
      "8초",
      "9초",
      "11초"
    ],
    answer: 3,
    explain: "P1(0~2), P2(2~4), P3(4~6), P1(6~8), P2(8~9) 차례예요. P2는 두 번째 차례에 1초만 남아 있어서 2초를 다 쓰지 않고 9초에 끝나요."
  },
  {
    id: "info-processing-industrial-002", certId: "info-processing-industrial", day: 1, subject: "프로그래밍언어 활용", status: "확인 완료",
    question: "웹 입력창에서 받은 값은 글자이다. 다음 JavaScript 코드의 출력 결과는?",
    code: "const input = \"10\";\nconsole.log(input + 5, input - 5);",
    choices: [
      "105 5",
      "15 5",
      "105 NaN",
      "15 NaN"
    ],
    answer: 1,
    explain: "글자에 +를 쓰면 이어 붙여서 \"105\"가 되고, -는 숫자로 바꿔 계산해서 5가 돼요. 입력값을 더할 때는 Number(input)처럼 먼저 숫자로 바꿔야 해요."
  },
  {
    id: "info-processing-industrial-003", certId: "info-processing-industrial", day: 1, subject: "데이터베이스 활용", status: "확인 완료",
    question: "다음 SQL의 결과는?",
    code: "[주문]\n번호 | 상태 | 금액\n1 | 완료 | 3000\n2 | 취소 | 5000\n3 | 완료 | 2000\n4 | 대기 | 4000\n\nSELECT SUM(CASE WHEN 상태 = '완료' THEN 금액 ELSE 0 END),\n       SUM(CASE WHEN 상태 = '취소' THEN 1 ELSE 0 END)\nFROM 주문;",
    choices: [
      "5000 5000",
      "2 1",
      "14000 1",
      "5000 1"
    ],
    answer: 4,
    explain: "첫 번째는 완료 주문의 금액만 더해 5000이고, 두 번째는 취소일 때마다 1을 더해 건수 1이 돼요. CASE를 쓰면 한 번의 조회로 상태별 합계와 건수를 함께 구할 수 있어요."
  },
  {
    id: "info-processing-industrial-004", certId: "info-processing-industrial", day: 2, subject: "정보시스템 기반 기술", status: "확인 완료",
    question: "주문 모듈은 완성했지만 주문 모듈이 호출하는 결제 모듈은 아직 없다. 주문 모듈을 먼저 시험하려고 할 때, 결제 모듈의 자리에 넣어야 하는 것은?",
    code: null,
    choices: [
      "테스트 스텁",
      "테스트 오라클",
      "테스트 슈트",
      "테스트 드라이버"
    ],
    answer: 1,
    explain: "스텁은 아직 없는 하위 모듈 대신 간단한 결과를 돌려주는 가짜 모듈이에요. 드라이버는 반대로 하위 모듈을 시험하려고 상위 모듈 대신 호출해 줘요. 오라클은 결과가 맞는지 판단하는 기준이고, 슈트는 시험 항목을 모은 묶음이에요."
  },
  {
    id: "info-processing-industrial-005", certId: "info-processing-industrial", day: 2, subject: "프로그래밍언어 활용", status: "확인 완료",
    question: "다음 파이썬 코드의 출력 결과는?",
    code: "temps = [18, 21, 25, 19, 23, 27]\nhot = [t for t in temps[1:5] if t >= 21]\nprint(len(hot), hot[-1])",
    choices: [
      "4 27",
      "3 23",
      "3 27",
      "2 23"
    ],
    answer: 2,
    explain: "temps[1:5]는 1~4번 값인 21, 25, 19, 23이고 21 이상은 21, 25, 23이에요. 끝 번호 5는 포함하지 않아서 27은 처음부터 빠져요."
  },
  {
    id: "info-processing-industrial-006", certId: "info-processing-industrial", day: 2, subject: "데이터베이스 활용", status: "확인 완료",
    question: "학생 한 명은 여러 강의를, 강의 하나는 여러 학생을 가질 수 있다. 수강 신청일도 저장해야 할 때 관계형 데이터베이스의 표로 옮기는 가장 알맞은 방법은?",
    code: null,
    choices: [
      "강의 표에 학번을 외래키로 추가한다",
      "학생 표와 강의 표를 하나의 표로 합친다",
      "학생 표에 강의번호1, 강의번호2 열을 추가한다",
      "두 표의 기본키를 함께 담은 표를 새로 만든다"
    ],
    answer: 4,
    explain: "다대다(N:M) 관계는 양쪽의 키를 가진 중간 표로 풀어요. 신청일은 학생과 강의가 만나야 정해지는 값이라 중간 표에 두는 것이 맞고, 강의 표에 학번을 두면 강의마다 학생을 한 명만 적을 수 있어요."
  },
  {
    id: "info-processing-industrial-007", certId: "info-processing-industrial", day: 3, subject: "정보시스템 기반 기술", status: "확인 완료",
    question: "한 부서의 PC 50대에 IP 주소를 하나씩 주려고 한다. 낭비가 가장 적은 서브넷 크기는? (네트워크 주소와 브로드캐스트 주소는 PC에 쓸 수 없다)",
    code: null,
    choices: [
      "/25",
      "/26",
      "/27",
      "/28"
    ],
    answer: 2,
    explain: "/26은 주소가 64개이고 2개를 빼면 62대까지 쓸 수 있어요. /27은 32개 중 30대만 쓸 수 있어 부족하고, /25는 126대까지라 많이 남아요."
  },
  {
    id: "info-processing-industrial-008", certId: "info-processing-industrial", day: 3, subject: "프로그래밍언어 활용", status: "확인 완료",
    question: "다음 C 코드의 출력 결과는?",
    code: "int a[5] = {3, 6, 9, 12, 15};\nint *p = a + 1;\nprintf(\"%d %d\", *p + 2, *(p + 2));",
    choices: [
      "8 12",
      "12 12",
      "9 12",
      "8 9"
    ],
    answer: 1,
    explain: "p는 a[1]을 가리켜요. *p + 2는 값 6에 2를 더한 8이고, *(p + 2)는 두 칸 뒤인 a[3]의 값 12예요."
  },
  {
    id: "info-processing-industrial-009", certId: "info-processing-industrial", day: 3, subject: "데이터베이스 활용", status: "확인 완료",
    question: "다음 두 SQL의 결과 행 수를 차례대로 쓴 것은?",
    code: "[온라인]\n고객\n민수\n지영\n현우\n\n[매장]\n고객\n지영\n서연\n\nSELECT 고객 FROM 온라인 UNION SELECT 고객 FROM 매장;\nSELECT 고객 FROM 온라인 UNION ALL SELECT 고객 FROM 매장;",
    choices: [
      "4행, 4행",
      "5행, 4행",
      "1행, 5행",
      "4행, 5행"
    ],
    answer: 4,
    explain: "UNION은 겹치는 지영을 한 번만 남겨 4행, UNION ALL은 그대로 모두 이어 5행이에요. 겹칠 일이 없으면 중복을 찾지 않는 UNION ALL이 더 가벼워요."
  },
  {
    id: "info-processing-industrial-010", certId: "info-processing-industrial", day: 4, subject: "정보시스템 기반 기술", status: "확인 완료",
    question: "유스케이스 다이어그램에서 '주문하기'를 하면 '재고 확인'이 항상 실행된다. 두 유스케이스의 관계는?",
    code: null,
    choices: [
      "주문하기가 재고 확인을 포함(include)한다",
      "재고 확인이 주문하기를 확장(extend)한다",
      "재고 확인이 주문하기를 일반화(generalization)한다",
      "주문하기와 재고 확인은 각각의 액터이다"
    ],
    answer: 1,
    explain: "항상 함께 실행되는 기능은 포함(include) 관계예요. 쿠폰 사용처럼 조건이 맞을 때만 덧붙는 기능이면 확장(extend)을 써요."
  },
  {
    id: "info-processing-industrial-011", certId: "info-processing-industrial", day: 4, subject: "프로그래밍언어 활용", status: "확인 완료",
    question: "다음 Java 코드의 출력 결과는?",
    code: "class Shape {\n  String name() { return \"도형\"; }\n  void show() { System.out.print(name()); }\n}\nclass Circle extends Shape {\n  String name() { return \"원\"; }\n}\npublic class Main {\n  public static void main(String[] args) {\n    Shape s = new Circle();\n    s.show();\n  }\n}",
    choices: [
      "도형원",
      "도형",
      "컴파일 오류",
      "원"
    ],
    answer: 4,
    explain: "실제로 만든 객체가 Circle이라서 show 안에서 부른 name도 Circle이 다시 정의한 것이 실행돼요. 변수의 자료형이 Shape라는 것은 어떤 메서드를 부를 수 있는지만 정해요."
  },
  {
    id: "info-processing-industrial-012", certId: "info-processing-industrial", day: 4, subject: "데이터베이스 활용", status: "확인 완료",
    question: "기본키가 (학번, 과목)인 아래 수강 표에서 학과는 학번만 알면 정해지고, 점수는 학번과 과목을 모두 알아야 정해진다. 제2정규형으로 만드는 방법은?",
    code: "학번 | 과목 | 학과 | 점수\n101 | DB | 경영 | 90\n101 | C언어 | 경영 | 85\n102 | DB | 회계 | 70",
    choices: [
      "기본키에 학과를 더해 세 열로 만든다",
      "학번과 학과를 따로 표로 나눈다",
      "학번과 점수를 따로 표로 나눈다",
      "과목과 점수를 따로 표로 나눈다"
    ],
    answer: 2,
    explain: "학과는 기본키의 일부인 학번에만 달려 있어서(부분 함수 종속) 떼어 내야 해요. 점수는 학번과 과목이 모두 있어야 정해지므로 원래 표에 남겨요."
  },
  {
    id: "info-processing-industrial-013", certId: "info-processing-industrial", day: 5, subject: "정보시스템 기반 기술", status: "확인 완료",
    question: "페이지 틀이 3개이고 처음에는 모두 비어 있다. 아래 순서로 페이지를 요청하고, 가장 오래 쓰지 않은 페이지를 내보내는 LRU 방식을 쓸 때 페이지 부재는 몇 번인가?",
    code: "1, 2, 3, 1, 4, 2",
    choices: [
      "3번",
      "4번",
      "5번",
      "6번"
    ],
    answer: 3,
    explain: "1, 2, 3은 처음이라 부재이고 네 번째 1은 이미 있어요. 4가 들어올 때 가장 오래 안 쓴 2를 내보내서, 마지막 2도 다시 부재가 돼요. 먼저 들어온 것을 내보내는 FIFO라면 2가 남아 있어 4번이에요."
  },
  {
    id: "info-processing-industrial-014", certId: "info-processing-industrial", day: 5, subject: "프로그래밍언어 활용", status: "확인 완료",
    question: "2행 3열의 표를 만들려고 다음 파이썬 코드를 썼다. 출력 결과는?",
    code: "board = [[0] * 3] * 2\nboard[0][1] = 5\nprint(board[1])",
    choices: [
      "[0, 5]",
      "[5, 0, 0]",
      "[0, 0, 0]",
      "[0, 5, 0]"
    ],
    answer: 4,
    explain: "바깥의 * 2는 안쪽 리스트를 새로 만들지 않고 같은 리스트를 두 번 가리켜서 두 행이 함께 바뀌어요. [[0] * 3 for _ in range(2)]로 만들면 행마다 다른 리스트가 돼요."
  },
  {
    id: "info-processing-industrial-015", certId: "info-processing-industrial", day: 5, subject: "데이터베이스 활용", status: "확인 완료",
    question: "주문이 없는 고객은 주문 수가 0으로 나와야 한다. 빈칸에 들어갈 것은?",
    code: "[고객]\n고객번호 | 이름\n1 | 민수\n2 | 지영\n\n[주문]\n주문번호 | 고객번호\n11 | 1\n12 | 1\n\nSELECT 고객.이름, (   ) AS 주문수\nFROM 고객\nLEFT JOIN 주문 ON 고객.고객번호 = 주문.고객번호\nGROUP BY 고객.고객번호, 고객.이름;",
    choices: [
      "COUNT(주문.주문번호)",
      "COUNT(고객.고객번호)",
      "SUM(주문.주문번호)",
      "COUNT(*)"
    ],
    answer: 1,
    explain: "LEFT JOIN은 주문이 없는 지영도 주문번호를 NULL로 채워 한 행을 남겨요. COUNT(*)는 그 행까지 세어 1이 되지만, COUNT(주문.주문번호)는 NULL을 세지 않아 0이 돼요."
  },
  {
    id: "info-processing-industrial-016", certId: "info-processing-industrial", day: 6, subject: "정보시스템 기반 기술", status: "확인 완료",
    question: "포인트가 0~999는 일반, 1000~4999는 우수, 5000~10000은 최우수 등급이다. 이 밖의 값은 오류로 처리한다. 동등 분할로 유효한 구간마다 대표값을 하나씩 고른 것은?",
    code: null,
    choices: [
      "-1, 5000, 10001",
      "500, 3000, 7000",
      "0, 999, 1000",
      "1000, 2500, 4500"
    ],
    answer: 2,
    explain: "동등 분할은 같은 결과가 나올 값끼리 묶고 묶음마다 하나씩 시험해요. 1000, 2500, 4500은 모두 우수 등급이라 세 번 시험해도 나머지 두 구간을 확인하지 못해요."
  },
  {
    id: "info-processing-industrial-017", certId: "info-processing-industrial", day: 6, subject: "프로그래밍언어 활용", status: "확인 완료",
    question: "다음 C 코드의 출력 결과는?",
    code: "int ticket(void) {\n  static int no = 0;\n  int today = 0;\n  no++;\n  today++;\n  return no * 10 + today;\n}\nint main(void) {\n  ticket();\n  ticket();\n  printf(\"%d\", ticket());\n  return 0;\n}",
    choices: [
      "11",
      "13",
      "31",
      "33"
    ],
    answer: 3,
    explain: "static 변수 no는 처음 한 번만 0으로 만들어지고 값이 계속 남아 세 번째에 3이 돼요. today는 부를 때마다 새로 만들어져 항상 1이므로 3 × 10 + 1 = 31이에요."
  },
  {
    id: "info-processing-industrial-018", certId: "info-processing-industrial", day: 6, subject: "데이터베이스 활용", status: "확인 완료",
    question: "PostgreSQL에서 아래 명령을 차례로 실행한 뒤 재고 표에 저장된 수량은?",
    code: "[재고]\n상품 | 수량\n연필 | 100\n\nBEGIN;\nUPDATE 재고 SET 수량 = 수량 - 10;\nSAVEPOINT s1;\nUPDATE 재고 SET 수량 = 수량 - 30;\nROLLBACK TO s1;\nUPDATE 재고 SET 수량 = 수량 - 5;\nCOMMIT;",
    choices: [
      "55",
      "60",
      "85",
      "95"
    ],
    answer: 3,
    explain: "ROLLBACK TO s1은 저장점 뒤의 -30만 취소하고 앞의 -10은 남겨요. 90에서 다시 5를 빼 85가 저장돼요. 저장점을 적지 않은 ROLLBACK이었다면 -10까지 취소돼요."
  },
  {
    id: "info-processing-industrial-019", certId: "info-processing-industrial", day: 7, subject: "정보시스템 기반 기술", status: "확인 완료",
    question: "브랜치를 합치다가 파일에 아래 표시가 생겼다. 두 할인 규칙을 모두 살려야 할 때 할 일은?",
    code: "<<<<<<< HEAD\nrate = 10   # 우수 회원 할인\n=======\nrate = 15   # 생일 할인\n>>>>>>> birthday",
    choices: [
      "git merge --abort를 실행한 뒤 커밋한다",
      "코드를 직접 고치고 표시를 지운 뒤 커밋한다",
      "표시를 그대로 둔 채 파일을 추가하고 커밋한다",
      "HEAD 쪽의 코드를 남기고 나머지를 지운 뒤 커밋한다"
    ],
    answer: 2,
    explain: "충돌 표시는 Git이 어느 쪽이 맞는지 정하지 못했다는 뜻이라 사람이 뜻에 맞게 고쳐야 해요. merge --abort는 합치는 일을 취소하고 합치기 전으로 돌아가는 명령이에요."
  },
  {
    id: "info-processing-industrial-020", certId: "info-processing-industrial", day: 7, subject: "프로그래밍언어 활용", status: "확인 완료",
    question: "휴대폰 번호 입력을 검사하는 다음 JavaScript 코드에서 true가 나오는 입력은?",
    code: "const rule = /^010-\\d{4}-\\d{4}$/;\nconsole.log(rule.test(input));",
    choices: [
      "010-123-4567",
      "01012345678",
      "010-1234-56789",
      "010-1234-5678"
    ],
    answer: 4,
    explain: "\\d{4}는 숫자 정확히 4개, ^와 $는 글자의 처음과 끝이에요. 끝에 $가 있어서 뒤에 숫자가 하나 더 붙은 번호도 통과하지 못해요."
  },
  {
    id: "info-processing-industrial-021", certId: "info-processing-industrial", day: 7, subject: "데이터베이스 활용", status: "확인 완료",
    question: "직원 표에는 이름, 부서, 급여가 있다. 상담 담당자에게 급여를 숨기고 이름과 부서만 조회하게 하려면?",
    code: null,
    choices: [
      "직원 표의 UPDATE 권한을 주고 SELECT 권한은 주지 않는다",
      "직원 표의 SELECT 권한을 주고 급여는 보지 말라고 안내한다",
      "필요한 열로 뷰를 만들고 그 뷰의 SELECT 권한을 준다",
      "필요한 열로 인덱스를 만들고 직원 표의 SELECT 권한을 준다"
    ],
    answer: 3,
    explain: "뷰는 필요한 열만 보여 주는 가상의 표라서 원래 표의 권한을 주지 않아도 돼요. 인덱스는 빨리 찾기 위한 것이라 보이는 열을 막아 주지 않아요."
  },
  {
    id: "info-processing-industrial-022", certId: "info-processing-industrial", day: 8, subject: "정보시스템 기반 기술", status: "확인 완료",
    question: "서버에 ping은 잘 되는데 8080 포트에 접속하면 기다림 없이 바로 'connection refused(연결 거부)'가 나온다. 중간과 서버에 방화벽은 없다. 가장 가능성이 큰 원인은?",
    code: null,
    choices: [
      "8080 포트를 쓰는 서버 프로그램이 꺼져 있다",
      "서버 이름을 IP 주소로 바꾸지 못하고 있다",
      "서버의 전원이 꺼져 있다",
      "서버까지 가는 경로가 끊어져 있다"
    ],
    answer: 1,
    explain: "서버까지는 도착했지만 그 포트에서 기다리는 프로그램이 없으면 운영체제가 바로 거부해요. 전원이 꺼졌거나 경로가 끊겼거나 서버 이름을 주소로 바꾸지 못했다면 ping도 안 돼요."
  },
  {
    id: "info-processing-industrial-023", certId: "info-processing-industrial", day: 8, subject: "프로그래밍언어 활용", status: "확인 완료",
    question: "다음 Java 코드의 출력 결과는?",
    code: "try {\n  int[] a = {1, 2, 3};\n  System.out.print(\"A\");\n  System.out.print(a[3]);\n  System.out.print(\"B\");\n} catch (ArrayIndexOutOfBoundsException e) {\n  System.out.print(\"C\");\n} finally {\n  System.out.print(\"D\");\n}",
    choices: [
      "ABCD",
      "AC",
      "ACD",
      "A3BD"
    ],
    answer: 3,
    explain: "배열 번호는 0~2라서 a[3]에서 예외가 나고, 남은 줄을 건너뛰어 catch로 가요. finally는 예외가 났든 안 났든 마지막에 실행돼요."
  },
  {
    id: "info-processing-industrial-024", certId: "info-processing-industrial", day: 8, subject: "데이터베이스 활용", status: "확인 완료",
    question: "다음 SQL의 결과에서 현우의 두 순위를 차례대로 쓴 것은?",
    code: "[성적]\n이름 | 점수\n민수 | 95\n지영 | 90\n서연 | 90\n현우 | 80\n\nSELECT 이름,\n       RANK() OVER (ORDER BY 점수 DESC) AS r1,\n       DENSE_RANK() OVER (ORDER BY 점수 DESC) AS r2\nFROM 성적;",
    choices: [
      "4, 3",
      "3, 3",
      "4, 4",
      "3, 4"
    ],
    answer: 1,
    explain: "공동 2등이 두 명일 때 RANK는 다음 등수를 건너뛰어 4등, DENSE_RANK는 건너뛰지 않아 3등이에요."
  },
  {
    id: "info-processing-industrial-025", certId: "info-processing-industrial", day: 9, subject: "정보시스템 기반 기술", status: "확인 완료",
    question: "작업 A는 계좌1을 잠근 뒤 계좌2를, 작업 B는 계좌2를 잠근 뒤 계좌1을 잠그려다 둘 다 멈췄다. 동시에 일하는 것은 유지하면서 다시 생기지 않게 하려면?",
    code: null,
    choices: [
      "계좌를 잠근 뒤 기다리는 시간을 더 길게 늘린다",
      "두 작업의 우선순위를 같은 값으로 맞춘다",
      "잠그기 전에 계좌의 잔액을 한 번 더 조회한다",
      "모든 작업이 계좌번호가 작은 순서로 잠그게 한다"
    ],
    answer: 4,
    explain: "잠그는 순서를 하나로 정하면 서로의 자원을 기다리는 고리(환형 대기)가 생기지 않아요. 기다리는 시간을 늘리면 멈춘 채로 더 오래 있을 뿐이에요."
  },
  {
    id: "info-processing-industrial-026", certId: "info-processing-industrial", day: 9, subject: "프로그래밍언어 활용", status: "확인 완료",
    question: "다음 파이썬 코드의 출력 결과는?",
    code: "items = [(\"우유\", 3, 900), (\"빵\", 1, 2500), (\"귤\", 5, 500)]\nitems.sort(key=lambda x: x[1] * x[2], reverse=True)\nprint([name for name, _, _ in items])",
    choices: [
      "['빵', '귤', '우유']",
      "['우유', '빵', '귤']",
      "['빵', '우유', '귤']",
      "['귤', '우유', '빵']"
    ],
    answer: 2,
    explain: "수량 × 단가인 2700, 2500, 2500을 큰 순서로 정렬해요. 값이 같은 빵과 귤은 원래 순서를 지켜서(안정 정렬) 빵이 먼저예요. 단가만으로 정렬했다면 빵이 맨 앞에 와요."
  },
  {
    id: "info-processing-industrial-027", certId: "info-processing-industrial", day: 9, subject: "데이터베이스 활용", status: "확인 완료",
    question: "다음 SQL을 실행한 뒤 직원 표에 남는 행의 수는? (외래키 검사가 켜져 있다)",
    code: "[부서]\n부서번호\n10\n20\n\n[직원]\n직원번호 | 부서번호\n1 | 10\n2 | 10\n3 | 20\n4 | NULL\n\n직원 표를 만들 때 넣은 외래키 조건:\nFOREIGN KEY (부서번호) REFERENCES 부서(부서번호) ON DELETE CASCADE\n\n실행한 SQL:\nDELETE FROM 부서 WHERE 부서번호 = 10;",
    choices: [
      "1행",
      "2행",
      "3행",
      "4행"
    ],
    answer: 2,
    explain: "ON DELETE CASCADE라서 10번 부서를 지우면 그 부서의 직원 1, 2도 함께 지워져요. 부서번호가 NULL인 직원 4는 어느 부서도 가리키지 않으므로 직원 3과 함께 남아요."
  },
  {
    id: "info-processing-industrial-028", certId: "info-processing-industrial", day: 10, subject: "정보시스템 기반 기술", status: "확인 완료",
    question: "아래 코드에서 모든 문장을 한 번씩 실행하는 데 필요한 최소 테스트 수와, 모든 분기(참·거짓)를 한 번씩 지나는 데 필요한 최소 테스트 수는? (a와 b는 서로 관계없이 정할 수 있다)",
    code: "x = 0; y = 0;\nif (a > 0) { x = 1; }\nif (b > 0) { y = 1; }",
    choices: [
      "문장 1개, 분기 2개",
      "문장 2개, 분기 2개",
      "문장 2개, 분기 4개",
      "문장 1개, 분기 4개"
    ],
    answer: 1,
    explain: "a와 b가 모두 양수이면 모든 문장이 한 번에 실행돼요. 분기는 모두 거짓인 경우를 하나 더하면 되므로 2개예요. 4개는 참·거짓의 모든 조합(경로)을 시험할 때 필요한 수예요."
  },
  {
    id: "info-processing-industrial-029", certId: "info-processing-industrial", day: 10, subject: "프로그래밍언어 활용", status: "확인 완료",
    question: "글자를 정수로 바꿔 더하고, 바꿀 수 없는 글자는 하나에 100으로 치는 코드이다. 출력 결과는?",
    code: "total = 0\nfor v in [\"10\", \"3.5\", \" 7 \", \"\", \"2\"]:\n    try:\n        total += int(v)\n    except ValueError:\n        total += 100\nprint(total)",
    choices: [
      "22",
      "119",
      "219",
      "319"
    ],
    answer: 3,
    explain: "int()는 앞뒤 빈칸은 무시해서 \" 7 \"을 7로 바꾸지만, 소수점이 있는 글자와 빈 글자는 ValueError를 내요. 10 + 100 + 7 + 100 + 2 = 219예요."
  },
  {
    id: "info-processing-industrial-030", certId: "info-processing-industrial", day: 10, subject: "데이터베이스 활용", status: "확인 완료",
    question: "주문일 열에 인덱스가 있고 값은 '2026-03-15' 같은 글자이다. 2026년 주문을 찾을 때 이 인덱스로 필요한 범위만 읽기에 가장 좋은 조건은? (함수를 위한 인덱스는 따로 없다)",
    code: null,
    choices: [
      "WHERE CAST(SUBSTR(주문일, 1, 4) AS INTEGER) = 2026",
      "WHERE 주문일 >= '2026-01-01' AND 주문일 < '2027-01-01'",
      "WHERE 주문일 || '' LIKE '2026%'",
      "WHERE SUBSTR(주문일, 1, 4) = '2026'"
    ],
    answer: 2,
    explain: "인덱스는 원래 열 값의 순서로 정리되어 있어서 열을 그대로 두고 범위로 물어야 필요한 곳만 읽어요. 열을 함수나 연산으로 바꾸면 행마다 계산해야 해서 전체를 읽게 돼요."
  }
];
