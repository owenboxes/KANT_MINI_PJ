// 11~20일 차 (난이도 중). 직접 만든 문제예요. 칸 설명은 index.js에 있어요.
// 검증(정답을 가리고 풀기, 해설 확인)을 통과하면 status를 "확인 완료"로 바꿔요.
export default [
  {
    id: "info-processing-industrial-031", certId: "info-processing-industrial", day: 11, subject: "정보시스템 기반 기술", status: "확인 완료",
    question: "UML 클래스 다이어그램에 아래처럼 적혀 있다. 선 끝의 수는 그쪽 대상이 몇 개 이어지는지를 뜻한다. 이 그림에 어긋나는 것은?",
    code: "회원  1 ──────── 0..*  주문\n주문  1 ──────── 1..*  주문상품",
    choices: [
      "주문 하나에 상품이 다섯 개 담겨 있다",
      "회원 한 명이 주문을 세 번 했다",
      "상품을 하나도 담지 않은 주문이 저장되어 있다",
      "가입만 하고 주문한 적이 없는 회원이 있다"
    ],
    answer: 3,
    explain: "1..*는 하나 이상이라는 뜻이라 주문에는 상품이 적어도 하나 있어야 해요. 0..*는 없어도 되고 여러 개여도 된다는 뜻이라 주문이 없는 회원은 괜찮아요."
  },
  {
    id: "info-processing-industrial-032", certId: "info-processing-industrial", day: 11, subject: "프로그래밍언어 활용", status: "확인 완료",
    question: "다음 파이썬 코드의 출력 결과는?",
    code: "s = \" kim , lee,,park \"\nnames = [p.strip() for p in s.split(\",\") if p.strip()]\nprint(len(names), \"-\".join(names))",
    choices: [
      "4 kim-lee-park",
      "3 kim-lee--park",
      "4 kim-lee--park",
      "3 kim-lee-park"
    ],
    answer: 4,
    explain: "쉼표로 나누면 네 조각인데, 쉼표 두 개 사이의 빈 조각은 if에서 빠져요. strip은 양 끝의 빈칸을 지우고 join은 남은 셋을 -로 이어요."
  },
  {
    id: "info-processing-industrial-033", certId: "info-processing-industrial", day: 11, subject: "데이터베이스 활용", status: "확인 완료",
    question: "다음 SQL의 결과를 나오는 순서대로 쓴 것은?",
    code: "[학생]\n학번 | 이름\n1 | 민수\n2 | 지영\n3 | 현우\n\n[수강]\n학생번호 | 과목번호\n1 | 10\n1 | 20\n2 | 10\n3 | 20\n\n[과목]\n과목코드 | 학점\n10 | 3\n20 | 2\n\nSELECT 이름, SUM(학점) AS 합\nFROM 학생\nJOIN 수강 ON 학번 = 학생번호\nJOIN 과목 ON 과목번호 = 과목코드\nGROUP BY 학번, 이름\nHAVING SUM(학점) >= 3\nORDER BY 합 DESC;",
    choices: [
      "민수 5, 지영 3",
      "민수 5, 지영 3, 현우 2",
      "지영 3, 민수 5",
      "민수 5"
    ],
    answer: 1,
    explain: "민수는 두 과목이라 3 + 2 = 5, 지영은 3, 현우는 2예요. HAVING이 3보다 작은 현우를 빼고, DESC라서 큰 수부터 나와요."
  },
  {
    id: "info-processing-industrial-034", certId: "info-processing-industrial", day: 12, subject: "정보시스템 기반 기술", status: "확인 완료",
    question: "프린터 2대를 세마포어(함께 쓰는 자원의 수를 세는 변수, 처음 값 2)로 관리한다. P는 값을 1 줄이고 결과가 음수이면 기다린다. V는 값을 1 늘리고, 기다리는 작업이 있으면 먼저 기다린 작업부터 프린터를 준다. 아래 순서가 끝난 뒤 프린터를 쓰는 작업과 세마포어 값은?",
    code: "A가 P → B가 P → C가 P → D가 P → A가 V",
    choices: [
      "B와 C, 값은 -1",
      "B와 D, 값은 -1",
      "B와 C, 값은 0",
      "C와 D, 값은 -2"
    ],
    answer: 1,
    explain: "값은 2에서 1, 0, -1, -2로 줄어서 C와 D가 기다려요. A가 다 쓰고 V를 하면 -1이 되고 먼저 기다린 C가 프린터를 받아요. -1은 아직 D 하나가 기다린다는 뜻이에요."
  },
  {
    id: "info-processing-industrial-035", certId: "info-processing-industrial", day: 12, subject: "프로그래밍언어 활용", status: "확인 완료",
    question: "장바구니 금액에 배송비 1,000원을 더하는 다음 JavaScript 코드의 출력 결과는?",
    code: "const cart = [\n  { price: 1200, qty: 2 },\n  { price: 500, qty: 0 },\n  { price: 3000, qty: 1 },\n];\nconst total = cart\n  .filter(x => x.qty > 0)\n  .map(x => x.price * x.qty)\n  .reduce((a, b) => a + b, 1000);\nconsole.log(total);",
    choices: [
      "5400",
      "4200",
      "6400",
      "5200"
    ],
    answer: 3,
    explain: "filter로 두 상품만 남기고 map으로 2400과 3000을 만들어요. reduce는 처음 값 1000에서 시작해 차례로 더하므로 6400이에요."
  },
  {
    id: "info-processing-industrial-036", certId: "info-processing-industrial", day: 12, subject: "데이터베이스 활용", status: "확인 완료",
    question: "반품한 적이 있는 고객에게 안내 쿠폰을 한 장씩만 보내려고 한다. 알맞은 SQL과 까닭은?",
    code: "[고객]\n번호 | 이름\n1 | 민수\n2 | 지영\n3 | 현우\n\n[반품]\n고객번호 | 상품\n1 | 연필\n1 | 공책\n3 | 필통\n\n가) SELECT 이름 FROM 고객\n    JOIN 반품 ON 번호 = 고객번호;\n나) SELECT 이름 FROM 고객\n    WHERE EXISTS (SELECT 1 FROM 반품 WHERE 고객번호 = 번호);",
    choices: [
      "나 — 반품하지 않은 지영도 나온다",
      "나 — 민수가 한 번만 나온다",
      "가 — 반품하지 않은 지영도 나온다",
      "가 — 민수가 한 번만 나온다"
    ],
    answer: 2,
    explain: "조인은 반품이 2건인 민수를 두 번 보여 줘요. EXISTS는 짝이 되는 반품이 하나라도 있는지만 보므로 민수와 현우가 한 번씩 나와요."
  },
  {
    id: "info-processing-industrial-037", certId: "info-processing-industrial", day: 13, subject: "정보시스템 기반 기술", status: "확인 완료",
    question: "코드를 올릴 때마다 아래 단계를 차례로 실행하고, 한 단계라도 실패하면 거기서 멈춘다. 하루에 10번 올려 2번은 단위 테스트에서 실패하고 8번은 끝까지 통과했다. 이날 걸린 시간은 모두 몇 분인가? (실패한 단계도 정해진 시간을 다 쓴다)",
    code: "1. 코드 내려받기        1분\n2. 단위 테스트          3분\n3. 실행 파일 만들기     4분\n4. 전체 화면 테스트     20분",
    choices: [
      "224분",
      "232분",
      "280분",
      "226분"
    ],
    answer: 2,
    explain: "끝까지 가면 1 + 3 + 4 + 20 = 28분, 단위 테스트에서 멈추면 1 + 3 = 4분이에요. 8 × 28 + 2 × 4 = 232분이에요. 280분은 실패해도 끝까지 간다고 본 값이에요. 짧은 테스트를 앞에 두면 잘못된 코드에 드는 시간이 줄어요."
  },
  {
    id: "info-processing-industrial-038", certId: "info-processing-industrial", day: 13, subject: "프로그래밍언어 활용", status: "확인 완료",
    question: "다음 Java 코드의 출력 결과는?",
    code: "interface Pay { int fee(int amount); }\nclass Card implements Pay {\n    public int fee(int amount) { return amount / 100; }\n}\nclass Cash implements Pay {\n    public int fee(int amount) { return 0; }\n}\n\n// main 안\nPay[] list = { new Card(), new Cash(), new Card() };\nint sum = 0;\nfor (Pay p : list) sum += p.fee(1250);\nSystem.out.print(sum);",
    choices: [
      "36",
      "24",
      "12",
      "25"
    ],
    answer: 2,
    explain: "변수의 형은 모두 Pay이지만 실제 객체의 fee가 실행돼요. 1250 / 100은 정수 나눗셈이라 12이고, 카드가 두 번이라 12 + 0 + 12 = 24예요."
  },
  {
    id: "info-processing-industrial-039", certId: "info-processing-industrial", day: 13, subject: "데이터베이스 활용", status: "확인 완료",
    question: "회원 표에 (지역, 가입일) 순서로 만든 인덱스가 있다. 지역이 같은 회원끼리 모여 있고 그 안에서 가입일 순으로 놓인다. 이 인덱스로 읽을 범위를 가장 좁게 줄이는 조건은?",
    code: null,
    choices: [
      "WHERE 지역 = '서울' AND 가입일 >= '2026-01-01'",
      "WHERE 지역 LIKE '%서울' AND 가입일 >= '2026-01-01'",
      "WHERE 가입일 >= '2026-01-01'",
      "WHERE 지역 <> '서울' AND 가입일 >= '2026-01-01'"
    ],
    answer: 1,
    explain: "앞의 열이 한 값으로 정해져야 그 묶음 안에서 가입일 범위를 바로 찾아요. 지역을 모르거나 '아니다', '%로 시작'처럼 쓰면 여러 지역에 흩어진 곳을 다 봐야 해요. 전화번호부에서 성을 모르고 이름만으로 찾는 것과 같아요."
  },
  {
    id: "info-processing-industrial-040", certId: "info-processing-industrial", day: 14, subject: "정보시스템 기반 기술", status: "확인 완료",
    question: "192.168.5.0/24를 크기가 같은 네트워크 4개로 나누어 네 부서에 차례로 주었다. 세 번째 부서의 PC에 줄 수 있는 주소의 범위는? (맨 앞 주소와 맨 뒤 주소는 PC에 주지 않는다)",
    code: null,
    choices: [
      "192.168.5.128 ~ 192.168.5.191",
      "192.168.5.129 ~ 192.168.5.190",
      "192.168.5.129 ~ 192.168.5.254",
      "192.168.5.65 ~ 192.168.5.126"
    ],
    answer: 2,
    explain: "256개를 넷으로 나누면 64개씩이라 0, 64, 128, 192에서 시작해요. 세 번째는 128~191이고, 맨 앞의 네트워크 주소와 맨 뒤의 브로드캐스트 주소를 빼면 129~190이에요."
  },
  {
    id: "info-processing-industrial-041", certId: "info-processing-industrial", day: 14, subject: "프로그래밍언어 활용", status: "확인 완료",
    question: "다음 C 코드의 출력 결과는?",
    code: "struct Item { int price; int qty; };\nstruct Item a[3] = {{500, 3}, {1200, 1}, {300, 5}};\nint m = 0;\nfor (int i = 1; i < 3; i++)\n    if (a[i].price * a[i].qty > a[m].price * a[m].qty)\n        m = i;\nprintf(\"%d %d\", m, a[m].price);",
    choices: [
      "0 1500",
      "0 500",
      "1 1200",
      "2 300"
    ],
    answer: 2,
    explain: "가격과 수량을 곱한 값은 1500, 1200, 1500이에요. 더 클 때만 m을 바꾸므로 값이 같은 2번으로는 바뀌지 않고 처음의 0번이 남아요. 출력하는 것은 곱한 값이 아니라 가격이에요."
  },
  {
    id: "info-processing-industrial-042", certId: "info-processing-industrial", day: 14, subject: "데이터베이스 활용", status: "확인 완료",
    question: "담당 교수는 과목마다 한 명으로 정해져 있고, 이 정보는 아래 표에만 있다. 수강을 취소하면 그 행을 지운다. 어느 행을 지우면 '그 과목의 담당 교수'까지 알 수 없게 되는가?",
    code: "학번 | 과목 | 담당 교수\n1 | SQL | 김교수\n2 | SQL | 김교수\n2 | 자바 | 이교수\n3 | 자바 | 이교수\n3 | 통계 | 박교수",
    choices: [
      "학번 1의 SQL",
      "학번 3의 자바",
      "학번 2의 자바",
      "학번 3의 통계"
    ],
    answer: 4,
    explain: "통계를 듣는 학생은 한 명뿐이라 그 행을 지우면 박교수가 통계를 맡는다는 사실도 사라져요. 이런 일을 삭제 이상이라고 하고, 과목과 교수를 따로 표로 나누면 막을 수 있어요."
  },
  {
    id: "info-processing-industrial-043", certId: "info-processing-industrial", day: 15, subject: "정보시스템 기반 기술", status: "확인 완료",
    question: "주문 시스템이 재고 시스템에서 받은 JSON 자료(이름과 값으로 적는 글자 형식)를 저장하다가 실패했다. 약속한 규격에 어긋난 것은?",
    code: "규격 : item  글자 (영문, 숫자, - 를 쓸 수 있음)\n       qty   정수\n       date  글자 (연-월-일, 예 2026-01-31)\n\n받은 자료 : { \"item\": \"A-17\", \"qty\": \"12\", \"date\": \"2026-03-05\" }",
    choices: [
      "item과 date가 큰따옴표로 싸여 왔다",
      "item에 숫자가 섞여 왔다",
      "qty가 글자로 왔다",
      "date의 연·월·일 순서가 바뀌었다"
    ],
    answer: 3,
    explain: "\"12\"처럼 큰따옴표로 싸면 정수가 아니라 글자예요. item과 date는 글자로 약속했으니 큰따옴표가 있어야 맞아요."
  },
  {
    id: "info-processing-industrial-044", certId: "info-processing-industrial", day: 15, subject: "프로그래밍언어 활용", status: "확인 완료",
    question: "다음 파이썬 코드의 출력 결과는?",
    code: "def read(x):\n    try:\n        return 10 // x\n    finally:\n        print(\"닫기\", end=\" \")\n\nfor v in [5, 0]:\n    try:\n        print(read(v), end=\" \")\n    except ZeroDivisionError:\n        print(\"오류\", end=\" \")",
    choices: [
      "2 닫기 오류 닫기",
      "닫기 2 닫기 오류",
      "2 닫기 오류",
      "닫기 2 오류"
    ],
    answer: 2,
    explain: "finally는 값을 돌려줄 때도 오류가 날 때도 함수를 떠나기 전에 실행돼요. 그래서 5일 때는 닫기 다음에 2가, 0일 때는 닫기 다음에 부른 쪽의 오류가 나와요."
  },
  {
    id: "info-processing-industrial-045", certId: "info-processing-industrial", day: 15, subject: "데이터베이스 활용", status: "확인 완료",
    question: "다음 SQL의 결과에서 잔액이 처음으로 0보다 작아지는 날과 그때의 잔액은?",
    code: "[거래]\n날 | 금액\n1 | 500\n2 | -200\n3 | 300\n4 | -700\n5 | 400\n\nSELECT 날, SUM(금액) OVER (ORDER BY 날) AS 잔액\nFROM 거래 ORDER BY 날;",
    choices: [
      "4일, -100",
      "4일, -700",
      "5일, -300",
      "2일, -200"
    ],
    answer: 1,
    explain: "SUM에 OVER (ORDER BY 날)을 붙이면 첫날부터 그날까지 더한 값이 행마다 나와요. 500, 300, 600, -100, 300이라 4일에 처음 음수가 돼요."
  },
  {
    id: "info-processing-industrial-046", certId: "info-processing-industrial", day: 16, subject: "정보시스템 기반 기술", status: "확인 완료",
    question: "배송비는 회원인지, 30,000원 이상인지, 쿠폰을 썼는지에 따라 달라진다. 비회원에게는 쿠폰 칸이 나오지 않아 쿠폰을 쓸 수 없다. 일어날 수 있는 조합을 하나씩 모두 시험하려면 몇 가지가 필요한가?",
    code: null,
    choices: [
      "3가지",
      "5가지",
      "8가지",
      "6가지"
    ],
    answer: 4,
    explain: "세 조건이 각각 예·아니요라서 2 × 2 × 2 = 8가지예요. 비회원이면서 쿠폰을 쓴 경우는 금액에 따라 2가지인데 일어날 수 없으므로 빼면 6가지예요."
  },
  {
    id: "info-processing-industrial-047", certId: "info-processing-industrial", day: 16, subject: "프로그래밍언어 활용", status: "확인 완료",
    question: "다음 JavaScript 코드의 출력 결과는?",
    code: "function counter() {\n  let n = 0;\n  return () => { n += 1; return n; };\n}\nconst a = counter();\nconst b = counter();\na();\na();\nconsole.log(a(), b());",
    choices: [
      "3 4",
      "1 1",
      "1 2",
      "3 1"
    ],
    answer: 4,
    explain: "counter를 부를 때마다 새 n이 생기고, 돌려받은 함수가 그 n을 계속 기억해요. 이것을 클로저라고 해요. a는 세 번째 불려 3, b는 처음 불려 1이에요."
  },
  {
    id: "info-processing-industrial-048", certId: "info-processing-industrial", day: 16, subject: "데이터베이스 활용", status: "확인 완료",
    question: "다음 SQL의 두 결과를 차례로 쓴 것은? COALESCE(할인, 0)은 할인이 NULL이면 0을 쓴다.",
    code: "[주문]\n번호 | 금액 | 할인\n1 | 5000 | 500\n2 | 3000 | NULL\n3 | 2000 | 200\n\nSELECT SUM(금액 - 할인),\n       SUM(금액 - COALESCE(할인, 0))\nFROM 주문;",
    choices: [
      "NULL, 9300",
      "9300, 9300",
      "6300, 6300",
      "6300, 9300"
    ],
    answer: 4,
    explain: "NULL이 든 계산은 결과도 NULL이고, SUM은 NULL인 행을 건너뛰어요. 그래서 첫 번째는 2번 주문의 3000원이 통째로 빠져 4500 + 1800 = 6300이에요."
  },
  {
    id: "info-processing-industrial-049", certId: "info-processing-industrial", day: 17, subject: "정보시스템 기반 기술", status: "확인 완료",
    question: "메모리를 1,000바이트씩 나눈 페이지로 관리한다(계산하기 쉽게 정한 크기). 페이지 표가 아래와 같을 때, 프로그램이 쓴 주소 2350은 실제 메모리의 몇 번지인가? (번호는 모두 0부터 센다)",
    code: "페이지 번호   실제 메모리의 칸 번호\n0             5\n1             3\n2             7\n3             1",
    choices: [
      "7350",
      "9350",
      "3350",
      "2357"
    ],
    answer: 1,
    explain: "2350은 2번 페이지의 350번째 자리예요. 2번 페이지는 실제 메모리의 7번 칸에 있으므로 7 × 1000 + 350 = 7350이에요."
  },
  {
    id: "info-processing-industrial-050", certId: "info-processing-industrial", day: 17, subject: "프로그래밍언어 활용", status: "확인 완료",
    question: "정렬된 리스트에서 값을 찾는 코드인데 find([10, 20, 30, 40], 40)이 끝나지 않는다. 고치는 방법으로 알맞은 것은?",
    code: "def find(a, x):\n    lo, hi = 0, len(a) - 1\n    while lo <= hi:\n        mid = (lo + hi) // 2\n        if a[mid] == x:\n            return mid\n        if a[mid] < x:\n            lo = mid\n        else:\n            hi = mid - 1\n    return -1",
    choices: [
      "hi = mid - 1을 hi = mid로 바꾼다",
      "return -1을 while 안으로 옮긴다",
      "lo = mid를 lo = mid + 1로 바꾼다",
      "lo <= hi를 lo < hi로 바꾼다"
    ],
    answer: 3,
    explain: "lo가 2, hi가 3이면 mid도 2라서 lo = mid로는 범위가 줄지 않아요. 이미 확인한 mid를 빼고 mid + 1부터 찾아야 끝나요."
  },
  {
    id: "info-processing-industrial-051", certId: "info-processing-industrial", day: 17, subject: "데이터베이스 활용", status: "확인 완료",
    question: "일시 열에는 날짜와 시각이 함께 저장된다. 3월 주문을 찾으려고 일시 BETWEEN '2026-03-01' AND '2026-03-31'을 썼더니 31일 오전 10시 30분의 주문이 빠졌다. 시각을 안 쓰면 0시로 본다. 3월 주문만 빠짐없이 찾는 조건은?",
    code: null,
    choices: [
      "일시 BETWEEN '2026-03-01' AND '2026-04-01'",
      "일시 >= '2026-03-01' AND 일시 < '2026-04-01'",
      "일시 > '2026-03-01' AND 일시 < '2026-03-31'",
      "일시 >= '2026-03-01' AND 일시 <= '2026-04-01'"
    ],
    answer: 2,
    explain: "'2026-03-31'은 31일 0시라서 그 뒤의 주문이 빠져요. 다음 달 1일 0시보다 작다고 하면 31일 밤까지 들어와요. BETWEEN이나 <=로 4월 1일까지 쓰면 4월 1일 0시의 주문이 섞여요."
  },
  {
    id: "info-processing-industrial-052", certId: "info-processing-industrial", day: 18, subject: "정보시스템 기반 기술", status: "확인 완료",
    question: "화상 회의의 소리를 보내려고 한다. 늦게 도착한 소리는 다시 받아도 쓸모가 없고, 아주 조금 빠지는 것은 괜찮다. 알맞은 전송 방식과 까닭은?",
    code: null,
    choices: [
      "UDP — 빠진 자료를 다시 기다리지 않고 이어 보낸다",
      "TCP — 빠진 자료를 다시 기다리지 않고 이어 보낸다",
      "TCP — 빠진 자료를 다시 보내 순서대로 맞춘다",
      "UDP — 빠진 자료를 다시 보내 순서대로 맞춘다"
    ],
    answer: 1,
    explain: "TCP는 빠진 자료를 다시 보내고 순서를 맞추느라 뒤의 소리까지 늦어질 수 있어요. UDP는 스스로 다시 보내지 않아서, 조금 빠져도 늦지 않는 것이 중요한 소리에 맞아요."
  },
  {
    id: "info-processing-industrial-053", certId: "info-processing-industrial", day: 18, subject: "프로그래밍언어 활용", status: "확인 완료",
    question: "다음 파이썬 코드의 출력 결과는?",
    code: "yesterday = {\"민수\", \"지영\", \"현우\"}\ntoday = {\"지영\", \"서연\", \"현우\", \"유진\"}\nprint(len(today - yesterday), len(today | yesterday))",
    choices: [
      "2 5",
      "2 2",
      "1 5",
      "2 7"
    ],
    answer: 1,
    explain: "today - yesterday는 오늘만 온 서연과 유진이라 2명이에요. |는 두 집합을 합치되 겹치는 사람은 한 번만 넣으므로 5명이에요."
  },
  {
    id: "info-processing-industrial-054", certId: "info-processing-industrial", day: 18, subject: "데이터베이스 활용", status: "확인 완료",
    question: "병원의 진료 기록 표를 만든다. 아래 규칙에 맞는 기본키는?",
    code: "- 의사 한 명은 여러 환자를, 환자 한 명은 여러 의사를 만난다\n- 환자는 같은 의사에게 여러 날 진료받을 수 있다\n- 진료는 하루에 한 의사와 한 환자가 한 번까지만 한다",
    choices: [
      "(환자번호, 진료일)",
      "(의사번호, 환자번호)",
      "(의사번호, 환자번호, 진료일)",
      "(의사번호, 진료일)"
    ],
    answer: 3,
    explain: "같은 의사와 환자가 다른 날 또 만나므로 두 번호만으로는 겹쳐요. 하루에 환자가 다른 의사도, 의사가 다른 환자도 만날 수 있어서 셋이 함께 있어야 한 줄씩 구별돼요."
  },
  {
    id: "info-processing-industrial-055", certId: "info-processing-industrial", day: 19, subject: "정보시스템 기반 기술", status: "확인 완료",
    question: "2주씩 나누어 개발하는 팀이다. 지난 세 번 끝낸 일의 양은 18점, 22점, 20점이다. 남은 일은 120점이고, 2주마다 새 일이 5점씩 늘어난다. 평균 속도가 그대로라면 몇 주 뒤에 모두 끝나는가?",
    code: null,
    choices: [
      "8주",
      "10주",
      "12주",
      "16주"
    ],
    answer: 4,
    explain: "평균 속도는 2주에 20점이지만 새 일이 5점씩 늘어나서 실제로는 15점씩 줄어요. 120 ÷ 15 = 8번이고 한 번이 2주이므로 16주예요."
  },
  {
    id: "info-processing-industrial-056", certId: "info-processing-industrial", day: 19, subject: "프로그래밍언어 활용", status: "확인 완료",
    question: "다음 파이썬 코드의 출력 결과는?",
    code: "log = [\"10:01 INFO 로그인\", \"10:02 ERROR 결제 실패\",\n       \"10:05 ERROR 재고 부족\", \"10:07 ERROR 결제 실패\"]\nseen = {}\nfor line in log:\n    time, level, msg = line.split(\" \", 2)\n    if level == \"ERROR\" and msg not in seen:\n        seen[msg] = time\nprint(seen[\"결제 실패\"], len(seen))",
    choices: [
      "10:02 3",
      "10:07 3",
      "10:07 2",
      "10:02 2"
    ],
    answer: 4,
    explain: "이미 있는 오류는 다시 넣지 않으므로 결제 실패에는 처음 난 때인 10:02가 남아요. 오류 줄은 셋이지만 종류는 결제 실패와 재고 부족 둘이에요."
  },
  {
    id: "info-processing-industrial-057", certId: "info-processing-industrial", day: 19, subject: "데이터베이스 활용", status: "확인 완료",
    question: "주문 표에 행이 새로 들어올(INSERT) 때마다 재고에서 주문 수량을 빼는 트리거만 있다. 트리거는 정해진 일이 생기면 저절로 실행되는 SQL이다. 연필의 재고가 50일 때 아래를 실행하면 마지막 재고는?",
    code: "INSERT INTO 주문 (번호, 상품, 수량) VALUES (1, '연필', 5);\nINSERT INTO 주문 (번호, 상품, 수량) VALUES (2, '연필', 10);\nDELETE FROM 주문 WHERE 번호 = 2;",
    choices: [
      "40",
      "50",
      "35",
      "45"
    ],
    answer: 3,
    explain: "주문을 넣을 때마다 5와 10이 빠져 35가 돼요. 이 트리거는 INSERT 때만 실행되므로 주문을 지워도 재고가 돌아오지 않아요. 돌려놓으려면 DELETE 때 실행할 트리거도 필요해요."
  },
  {
    id: "info-processing-industrial-058", certId: "info-processing-industrial", day: 20, subject: "정보시스템 기반 기술", status: "확인 완료",
    question: "메모리의 빈 곳이 차례로 300KB, 120KB, 500KB, 200KB이다. 들어갈 수 있는 곳 가운데 가장 작은 곳에 넣는다(최적 적합). 180KB 작업을 넣은 다음 250KB 작업을 넣을 때, 250KB 작업이 들어간 곳과 거기에 남는 크기는?",
    code: null,
    choices: [
      "300KB인 곳, 50KB 남음",
      "500KB인 곳, 250KB 남음",
      "300KB인 곳, 120KB 남음",
      "500KB인 곳, 70KB 남음"
    ],
    answer: 1,
    explain: "180KB 작업은 200KB인 곳에 들어가요. 250KB가 들어갈 수 있는 곳은 300KB와 500KB이고 더 작은 300KB를 골라 50KB가 남아요."
  },
  {
    id: "info-processing-industrial-059", certId: "info-processing-industrial", day: 20, subject: "프로그래밍언어 활용", status: "확인 완료",
    question: "다음 파이썬 코드의 출력 결과는?",
    code: "class Fee:\n    def calc(self, n):\n        return n * 100\n\nclass NightFee(Fee):\n    def calc(self, n):\n        return super().calc(n) + 500\n\nclass MemberNightFee(NightFee):\n    def calc(self, n):\n        return super().calc(n) // 2\n\nprint(MemberNightFee().calc(10))",
    choices: [
      "1000",
      "500",
      "750",
      "1500"
    ],
    answer: 3,
    explain: "super()는 바로 위 부모의 메서드를 불러요. 맨 위에서 1000, 그다음 500을 더해 1500, 마지막에 반으로 나누어 750이에요. 500을 나중에 더하는 것이 아니에요."
  },
  {
    id: "info-processing-industrial-060", certId: "info-processing-industrial", day: 20, subject: "데이터베이스 활용", status: "확인 완료",
    question: "댓글 수를 빨리 보여 주려고 글 표에 '댓글 수' 열을 두었다. 지금 댓글은 10개이고 댓글 수도 10이다. 댓글 하나를 더 넣다가 'UPDATE' 바로 앞에서 서버가 꺼졌다. 다시 켰을 때 댓글 표의 실제 댓글과 댓글 수 열의 값은?",
    code: "가) BEGIN; INSERT 댓글; COMMIT;\n    BEGIN; UPDATE 글 (댓글 수 + 1); COMMIT;\n\n나) BEGIN; INSERT 댓글;\n    UPDATE 글 (댓글 수 + 1); COMMIT;",
    choices: [
      "가는 11개와 10, 나는 11개와 10",
      "가는 11개와 10, 나는 10개와 10",
      "가는 10개와 10, 나는 11개와 10",
      "가는 10개와 10, 나는 10개와 10"
    ],
    answer: 2,
    explain: "가는 댓글을 이미 확정(COMMIT)한 뒤라 댓글만 늘고 댓글 수는 그대로여서 어긋나요. 나는 확정하기 전에 꺼져서 댓글도 함께 취소돼요. 읽기를 빠르게 하려고 정보를 겹쳐 두는 것을 반정규화라고 하고, 이때는 두 변경을 한 트랜잭션으로 묶어야 해요."
  }
];
