// 21~30일 차 (난이도 상). 직접 만든 문제예요. 칸 설명은 index.js에 있어요.
// 검증(정답을 가리고 풀기, 해설 확인)을 통과하면 status를 "확인 완료"로 바꿔요.
export default [
  {
    id: "info-processing-industrial-061", certId: "info-processing-industrial", day: 21, subject: "정보시스템 기반 기술", status: "확인 완료",
    question: "서버 4대가 1초에 850건의 접속을 똑같이 나눠 받는다. 한 대는 1초에 300건까지 처리한다. 서버를 더 빌리지 않고 새 버전으로 바꾸려고 한다. 접속을 놓치지 않고, 새 버전에 문제가 있어도 전체 접속의 4분의 1까지만 겪게 하는 방법은? (바꾸는 동안 그 서버는 접속을 받지 못한다)",
    code: null,
    choices: [
      "2대를 바꿔 지켜본 뒤, 나머지 2대를 바꾼다",
      "1대를 바꿔 지켜본 뒤, 나머지를 1대씩 바꾼다",
      "1대를 바꿔 지켜본 뒤, 나머지 3대를 함께 바꾼다",
      "4대를 1대씩 쉬지 않고 바꾼 뒤, 함께 지켜본다"
    ],
    answer: 2,
    explain: "1대를 쉬게 하면 3 × 300 = 900건을 받을 수 있지만, 2대를 쉬게 하면 600건이라 850건을 놓쳐요. 먼저 1대만 바꿔 지켜보면 문제가 있어도 4분의 1만 겪어요. 이렇게 일부에 먼저 내보이는 것을 카나리 배포라고 해요."
  },
  {
    id: "info-processing-industrial-062", certId: "info-processing-industrial", day: 21, subject: "프로그래밍언어 활용", status: "확인 완료",
    question: "파이썬에서 함수의 기본값은 함수를 만들 때 한 번만 만들어진다. 다음 코드의 출력 결과는?",
    code: "def add(item, box=[]):\n    box.append(item)\n    return box\n\na = add(\"연필\")\nb = add(\"공책\", [])\nc = add(\"필통\")\nprint(len(a), len(b), len(c))",
    choices: [
      "3 3 3",
      "1 1 2",
      "2 1 2",
      "1 1 1"
    ],
    answer: 3,
    explain: "리스트를 넘기지 않은 a와 c는 처음에 만든 같은 리스트를 가리켜요. 그래서 필통을 넣으면 a로 보아도 2개예요. b는 따로 넘긴 새 리스트라 1개예요."
  },
  {
    id: "info-processing-industrial-063", certId: "info-processing-industrial", day: 21, subject: "데이터베이스 활용", status: "확인 완료",
    question: "고객마다 가장 최근에 주문한 상품을 하나씩 찾으려고 한다. 빈칸 □에 들어갈 것은?",
    code: "[주문]\n고객 | 상품 | 주문일\n민수 | 연필 | 2026-03-01\n민수 | 공책 | 2026-03-09\n지영 | 필통 | 2026-03-05\n지영 | 가방 | 2026-03-02\n\nSELECT 고객, 상품\nFROM (SELECT 고객, 상품,\n             ROW_NUMBER() OVER (□) AS 순서\n      FROM 주문) AS t\nWHERE 순서 = 1;",
    choices: [
      "ORDER BY 고객, 주문일 DESC",
      "PARTITION BY 주문일 ORDER BY 고객 DESC",
      "PARTITION BY 고객 ORDER BY 주문일 DESC",
      "PARTITION BY 고객 ORDER BY 주문일"
    ],
    answer: 3,
    explain: "PARTITION BY 고객은 고객마다 번호를 1부터 다시 매겨요. 그 안에서 늦은 날부터 놓아야 최근 주문이 1번이 돼서 민수 공책, 지영 필통이 나와요. PARTITION BY가 없으면 전체에서 한 행만 나와요."
  },
  {
    id: "info-processing-industrial-064", certId: "info-processing-industrial", day: 22, subject: "정보시스템 기반 기술", status: "확인 완료",
    question: "CPU가 하나이고, 더 급한 작업이 오면 하던 일을 멈추고 바로 바꾼다. 급한 순서는 1이 가장 급하다. 도착해서 끝날 때까지 걸린 시간의 평균은?",
    code: "작업   도착한 때   필요한 시간   급한 순서\nA      0초        6초          3\nB      1초        3초          1\nC      2초        2초          2",
    choices: [
      "6초",
      "5초",
      "8초",
      "11초"
    ],
    answer: 1,
    explain: "A(0~1), B(1~4), C(4~6), A(6~11) 차례로 처리해요. 걸린 시간은 끝난 때에서 도착한 때를 뺀 A 11초, B 3초, C 4초라서 평균은 18 ÷ 3 = 6초예요."
  },
  {
    id: "info-processing-industrial-065", certId: "info-processing-industrial", day: 22, subject: "프로그래밍언어 활용", status: "확인 완료",
    question: "S에서 E까지 위, 아래, 왼쪽, 오른쪽으로 한 칸씩 간다. #은 지나갈 수 없다. 가까운 칸부터 차례로 넓혀 찾는(너비 우선 탐색) 다음 코드의 출력 결과는?",
    code: "from collections import deque\ng = [\"S.#E\",\n     \"..#.\",\n     \"#...\"]\ndist = {(0, 0): 0}\nq = deque([(0, 0)])\nwhile q:\n    r, c = q.popleft()\n    for y, x in [(r-1, c), (r+1, c), (r, c-1), (r, c+1)]:\n        if 0 <= y < 3 and 0 <= x < 4 and g[y][x] != \"#\":\n            if (y, x) not in dist:\n                dist[(y, x)] = dist[(r, c)] + 1\n                q.append((y, x))\nprint(dist[(0, 3)])",
    choices: [
      "7",
      "8",
      "5",
      "3"
    ],
    answer: 1,
    explain: "#을 피해 가운데 줄에서 아래로 내려가, 맨 아래 줄을 지나 다시 위로 올라와야 해요. 한 칸 갈 때마다 1씩 늘어 (1, 1)이 2, (2, 1)이 3, (2, 3)이 5, E가 7이에요. 8은 출발 칸까지 센 칸의 수예요."
  },
  {
    id: "info-processing-industrial-066", certId: "info-processing-industrial", day: 22, subject: "데이터베이스 활용", status: "확인 완료",
    question: "아래 표를 (직원, 프로젝트)와 (프로젝트, 역할)의 두 표로 나누었다. 두 표를 프로젝트로 다시 이으면?",
    code: "직원 | 프로젝트 | 역할\n민수 | A | 개발\n지영 | A | 시험\n민수 | B | 시험",
    choices: [
      "9행이 되어 모든 조합이 다 나온다",
      "5행이 되어 원래 없던 행이 섞인다",
      "3행이 되어 원래 표와 똑같아진다",
      "2행이 되어 원래 있던 행이 빠진다"
    ],
    answer: 2,
    explain: "프로젝트 A에는 직원 2명과 역할 2개가 있어서 2 × 2 = 4행, B는 1행이라 모두 5행이에요. '민수, A, 시험' 같은 가짜 행이 생겨요. 이어 주는 열이 한쪽 표의 키가 되도록 나누어야 안전해요."
  },
  {
    id: "info-processing-industrial-067", certId: "info-processing-industrial", day: 23, subject: "정보시스템 기반 기술", status: "확인 완료",
    question: "장비 12대를 세 작업이 나눠 쓰고 있고 지금 3대가 남아 있다. 작업은 필요한 장비를 모두 받아야 끝나며, 끝나면 가진 것을 전부 돌려준다. 세 작업을 모두 끝낼 수 있는 순서는?",
    code: "작업   지금 가진 수   끝내는 데 필요한 전체 수\nA      5              10\nB      2              4\nC      2              9",
    choices: [
      "A → B → C",
      "B → A → C",
      "C → B → A",
      "B → C → A"
    ],
    answer: 2,
    explain: "더 필요한 수는 A 5, B 2, C 7이라 남은 3대로는 B만 끝낼 수 있어요. B가 끝나면 5대가 남아 A를, A가 끝나면 10대가 남아 C를 끝내요. 이렇게 모두 끝낼 순서가 있는지 미리 따져 교착 상태를 피하는 방법이 은행원 알고리즘이에요."
  },
  {
    id: "info-processing-industrial-068", certId: "info-processing-industrial", day: 23, subject: "프로그래밍언어 활용", status: "확인 완료",
    question: "다음 Java 코드의 출력 결과는?",
    code: "class A {\n    int x = 1;\n    void up() { x += 1; }\n    int get() { return x; }\n}\nclass B extends A {\n    void up() { super.up(); x *= 3; }\n    int get() { return x + 10; }\n}\n\n// main 안\nA a = new B();\na.up();\na.up();\nSystem.out.print(a.get());",
    choices: [
      "13",
      "3",
      "21",
      "31"
    ],
    answer: 4,
    explain: "변수의 형은 A여도 실제 객체가 B라서 B의 메서드가 실행돼요. x는 (1 + 1) × 3 = 6, 다시 (6 + 1) × 3 = 21이 되고 get이 10을 더해 31이에요."
  },
  {
    id: "info-processing-industrial-069", certId: "info-processing-industrial", day: 23, subject: "데이터베이스 활용", status: "확인 완료",
    question: "남은 상품은 1개인데 두 사람이 거의 동시에 주문한다. 한 사람에게만 팔리게 하는 방법은?",
    code: null,
    choices: [
      "SELECT로 수량이 0보다 큰지 읽고, 따로 UPDATE로 1을 뺀 뒤 판다",
      "'수량 > 0'을 조건으로 넣은 UPDATE로 1을 빼고, 바뀐 행이 있을 때만 판다",
      "주문을 먼저 모두 받아서 팔고, 밤마다 수량이 0보다 작은 상품을 찾는다",
      "SELECT로 수량을 두 번 읽어 두 값이 같을 때, 따로 UPDATE로 1을 빼고 판다"
    ],
    answer: 2,
    explain: "확인과 빼기가 UPDATE 하나로 묶이면 데이터베이스가 같은 행을 한 번에 하나씩 고치므로 뒤의 요청은 조건에 맞지 않아 0행이 바뀌어요. 읽기와 빼기를 따로 하면 두 사람이 모두 1을 읽은 다음 빼는 일이 생겨요."
  },
  {
    id: "info-processing-industrial-070", certId: "info-processing-industrial", day: 24, subject: "정보시스템 기반 기술", status: "확인 완료",
    question: "192.168.7.0/24 하나를 PC 100대인 영업, 50대인 개발, 20대인 인사에 나누어 준다. 대수가 모자라지 않고 서로 겹치지도 않는 것은? (맨 앞과 맨 뒤 주소는 PC에 줄 수 없다)",
    code: null,
    choices: [
      "영업 .0/25, 개발 .128/26, 인사 .192/28",
      "영업 .0/25, 개발 .64/26, 인사 .192/27",
      "영업 .0/25, 개발 .128/26, 인사 .192/27",
      "영업 .0/26, 개발 .128/26, 인사 .192/27"
    ],
    answer: 3,
    explain: "PC에 줄 수 있는 수는 /25가 126대, /26이 62대, /27이 30대, /28이 14대예요. 영업은 0~127번을 쓰므로 개발은 128번부터 써야 겹치지 않아요. 인사 20대에는 /28이 모자라요."
  },
  {
    id: "info-processing-industrial-071", certId: "info-processing-industrial", day: 24, subject: "프로그래밍언어 활용", status: "확인 완료",
    question: "다음 C 코드에서 f를 부른 뒤 배열 a의 값은?",
    code: "void f(int *p, int n) {\n    if (n <= 1) return;\n    int t = p[0];\n    p[0] = p[n - 1];\n    p[n - 1] = t;\n    f(p + 1, n - 2);\n}\n\n// main 안\nint a[5] = {1, 2, 3, 4, 5};\nf(a + 1, 4);",
    choices: [
      "5 4 3 2 1",
      "1 5 4 3 2",
      "4 3 2 1 5",
      "1 5 3 4 2"
    ],
    answer: 2,
    explain: "a + 1부터 네 칸인 2, 3, 4, 5만 다뤄요. 양 끝의 2와 5를 바꾸고, 한 칸 안쪽으로 들어가 3과 4를 바꿔요. 첫 칸의 1은 그대로예요."
  },
  {
    id: "info-processing-industrial-072", certId: "info-processing-industrial", day: 24, subject: "데이터베이스 활용", status: "확인 완료",
    question: "조직도에서 2번 직원과 그 아래 직원을 모두 찾는 SQL이다. 찾은 결과 t에 다시 직원 표를 이어, 더 나올 사람이 없을 때까지 되풀이한다. 결과는?",
    code: "[직원]\n번호 | 상사\n1 | NULL\n2 | 1\n3 | 2\n4 | 2\n5 | 1\n6 | 3\n\nWITH RECURSIVE t AS (\n  SELECT 번호, 0 AS 단계 FROM 직원 WHERE 번호 = 2\n  UNION ALL\n  SELECT 직원.번호, t.단계 + 1\n  FROM 직원 JOIN t ON 직원.상사 = t.번호\n)\nSELECT COUNT(*), MAX(단계) FROM t;",
    choices: [
      "3, 2",
      "6, 3",
      "3, 1",
      "4, 2"
    ],
    answer: 4,
    explain: "2번에서 시작해(단계 0) 3번과 4번(단계 1)을 찾고, 3번 아래의 6번(단계 2)까지 찾아요. 시작한 2번도 세므로 모두 4명이에요."
  },
  {
    id: "info-processing-industrial-073", certId: "info-processing-industrial", day: 25, subject: "정보시스템 기반 기술", status: "확인 완료",
    question: "방화벽은 규칙을 위에서부터 견주어 처음 맞는 것 하나만 쓴다. 개발팀(10.0.2.0/24)도 DB의 5432 포트에 접속하게 하되, 10.0.으로 시작하는 다른 주소는 계속 막으려면?",
    code: "순서   보내는 곳       받는 곳      처리\n1      10.0.1.0/24     DB 5432      허용\n2      10.0.0.0/16     DB 5432      거부\n3      모든 곳         웹 443       허용\n4      모든 곳         모든 곳      거부",
    choices: [
      "개발팀을 허용하는 규칙을 4번의 아래에 넣는다",
      "개발팀을 허용하는 규칙을 2번과 3번 사이에 넣는다",
      "2번을 지워서 개발팀이 3번까지 내려가게 한다",
      "개발팀을 허용하는 규칙을 1번과 2번 사이에 넣는다"
    ],
    answer: 4,
    explain: "개발팀 주소는 2번의 10.0.0.0/16에도 들어가서, 2번보다 위에 있어야 허용돼요. 2번을 지워도 3번은 웹 규칙이라 맞지 않고 4번에서 막혀요."
  },
  {
    id: "info-processing-industrial-074", certId: "info-processing-industrial", day: 25, subject: "프로그래밍언어 활용", status: "확인 완료",
    question: "JavaScript에서 async 함수가 await를 만나면 거기서 멈추고, 부른 쪽의 다음 줄이 먼저 실행된다. 남은 부분은 지금 하던 코드가 끝난 뒤에 이어진다. 다음 코드의 출력 결과를 차례로 쓴 것은?",
    code: "let stock = 0;\nasync function load() {\n  stock = 5;\n  await null;\n  stock = 9;\n}\nload();\nconsole.log(stock);\nsetTimeout(() => console.log(stock), 0);",
    choices: [
      "0 9",
      "5 5",
      "5 9",
      "9 9"
    ],
    answer: 3,
    explain: "await 앞의 stock = 5는 바로 실행돼서 첫 출력은 5예요. 하던 코드가 끝나면 load의 남은 부분이 이어져 9가 되고, 그다음 setTimeout에 맡긴 출력이 나와요. 다 끝난 값이 필요하면 await load()로 기다려야 해요."
  },
  {
    id: "info-processing-industrial-075", certId: "info-processing-industrial", day: 25, subject: "데이터베이스 활용", status: "확인 완료",
    question: "필수 과목 두 개를 모두 이수한 사람을 찾는 SQL이다. 결과에 잘못 섞이는 사람과 고치는 방법은?",
    code: "[필수]\n과목명\nSQL\n자바\n\n[이수]\n이름 | 과목\n민수 | SQL\n민수 | 자바\n지영 | SQL\n지영 | 통계\n현우 | SQL\n현우 | 자바\n현우 | 통계\n서연 | SQL\n서연 | SQL\n\nSELECT 이름 FROM 이수\nWHERE 과목 IN (SELECT 과목명 FROM 필수)\nGROUP BY 이름\nHAVING COUNT(과목) = 2;",
    choices: [
      "현우가 섞인다. WHERE 줄을 지운다",
      "지영이 섞인다. COUNT(DISTINCT 과목)으로 센다",
      "서연이 섞인다. = 2를 >= 2로 바꾼다",
      "서연이 섞인다. COUNT(DISTINCT 과목)으로 센다"
    ],
    answer: 4,
    explain: "서연은 SQL을 두 번 들어 행이 2개라서 두 과목을 들은 것처럼 세어져요. DISTINCT를 쓰면 같은 과목을 한 번만 세어 서연이 빠져요. 통계는 WHERE에서 빠지므로 지영은 1, 현우는 2로 바르게 세어져요."
  },
  {
    id: "info-processing-industrial-076", certId: "info-processing-industrial", day: 26, subject: "정보시스템 기반 기술", status: "확인 완료",
    question: "주문의 상태가 아래처럼 바뀐다. 시험 하나는 '주문됨'에서 시작해 화살표를 따라가다 '취소' 또는 '반품'에서 끝난다. 모든 화살표를 적어도 한 번씩 지나려면 시험은 최소 몇 개가 필요한가?",
    code: "주문됨 → 결제됨      주문됨 → 취소\n결제됨 → 배송 중     결제됨 → 취소\n배송 중 → 완료       배송 중 → 반품\n완료 → 반품",
    choices: [
      "7개",
      "3개",
      "4개",
      "2개"
    ],
    answer: 3,
    explain: "끝나는 화살표가 주문됨 → 취소, 결제됨 → 취소, 배송 중 → 반품, 완료 → 반품의 네 개이고 시험 하나는 한 번만 끝나요. 그래서 적어도 4개가 필요하고, 이 네 길이 나머지 화살표도 모두 지나요."
  },
  {
    id: "info-processing-industrial-077", certId: "info-processing-industrial", day: 26, subject: "프로그래밍언어 활용", status: "확인 완료",
    question: "계단을 한 번에 1칸 또는 2칸 오른다. 3번 계단은 고장 나 밟을 수 없다. 6번 계단까지 오르는 방법의 수를 구하는 다음 코드의 출력 결과는?",
    code: "broken = 3\nways = [1, 1]\nfor i in range(2, 7):\n    if i == broken:\n        ways.append(0)\n    else:\n        ways.append(ways[i - 1] + ways[i - 2])\nprint(ways[6])",
    choices: [
      "6",
      "13",
      "2",
      "4"
    ],
    answer: 4,
    explain: "i번 계단까지의 방법은 바로 앞과 두 칸 앞의 방법을 더한 수예요. 0번부터 1, 1, 2, 0, 2, 2, 4가 돼요. 13은 고장 난 계단이 없을 때의 수예요."
  },
  {
    id: "info-processing-industrial-078", certId: "info-processing-industrial", day: 26, subject: "데이터베이스 활용", status: "확인 완료",
    question: "주문이 1,000만 건인 표에서 아래 조회가 자주 일어난다. 저장이 느려지지 않게 인덱스는 한 열에만 만들기로 했다. 알맞은 열과 까닭은? (고객은 100만 명이고 고객마다 주문 수가 비슷하다. 배송 중인 주문은 전체의 4분의 1이다)",
    code: "WHERE 고객번호 = 123 AND 상태 = '배송 중'",
    choices: [
      "상태 — 10건쯤만 찾아 고객번호를 확인하면 된다",
      "고객번호 — 10건쯤만 찾아 상태를 확인하면 된다",
      "상태 — 250만 건쯤을 찾지만 종류가 적어 더 빠르다",
      "고객번호 — 250만 건쯤을 찾지만 번호라서 더 빠르다"
    ],
    answer: 2,
    explain: "고객 한 명의 주문은 1,000만 ÷ 100만 = 10건쯤이고, 배송 중인 주문은 250만 건이에요. 값이 잘게 나뉘는 열로 먼저 찾아야 읽을 행이 적어요."
  },
  {
    id: "info-processing-industrial-079", certId: "info-processing-industrial", day: 27, subject: "정보시스템 기반 기술", status: "확인 완료",
    question: "자료를 찾을 때 먼저 캐시(빠른 임시 저장소)를 보는 데 10ns가 걸린다. 없으면 메모리에서 100ns를 더 들여 읽는다. 지금은 90%가 캐시에 있다. 평균 시간이 가장 짧아지는 방법은?",
    code: null,
    choices: [
      "메모리 읽는 시간을 70ns로 줄인다",
      "캐시 보는 시간을 5ns로 줄이는 대신 있는 비율이 85%가 된다",
      "캐시 보는 시간을 6ns로 줄인다",
      "캐시에 있는 비율을 95%로 높인다"
    ],
    answer: 4,
    explain: "평균은 '캐시 시간 + 없을 비율 × 메모리 시간'이에요. 지금은 10 + 0.1 × 100 = 20ns이고, 비율을 95%로 높이면 10 + 0.05 × 100 = 15ns가 돼요. 나머지는 차례로 17ns, 16ns, 20ns예요."
  },
  {
    id: "info-processing-industrial-080", certId: "info-processing-industrial", day: 27, subject: "프로그래밍언어 활용", status: "확인 완료",
    question: "정렬된 두 리스트를 하나로 합치는 코드이다. merge([1, 4, 9], [2, 3])이 [1, 2, 3]만 돌려준다. 고치는 방법으로 알맞은 것은?",
    code: "def merge(a, b):\n    i = j = 0\n    r = []\n    while i < len(a) and j < len(b):\n        if a[i] <= b[j]:\n            r.append(a[i])\n            i += 1\n        else:\n            r.append(b[j])\n            j += 1\n    return r",
    choices: [
      "return 앞에 r += a[i:] + b[j:]를 넣는다",
      "a[i] <= b[j]를 a[i] < b[j]로 바꾼다",
      "return 앞에 r += a + b를 넣는다",
      "while의 and를 or로 바꾼다"
    ],
    answer: 1,
    explain: "한쪽이 끝나면 반복이 멈춰서 다른 쪽에 남은 4와 9가 빠져요. 남은 부분만 이어 붙이면 돼요. a + b를 붙이면 이미 넣은 값까지 겹치고, or로 바꾸면 끝난 쪽에서 없는 칸을 읽어 오류가 나요."
  },
  {
    id: "info-processing-industrial-081", certId: "info-processing-industrial", day: 27, subject: "데이터베이스 활용", status: "확인 완료",
    question: "LAG(금액)은 바로 앞 행의 금액을 가져온다. 다음 SQL의 결과로 나오는 월은?",
    code: "[매출]\n월 | 금액\n1 | 100\n2 | 150\n3 | 120\n4 | 180\n\nSELECT 월\nFROM (SELECT 월, 금액 - LAG(금액) OVER (ORDER BY 월) AS 차이\n      FROM 매출) AS t\nWHERE 차이 < 0 OR 차이 IS NULL\nORDER BY 월;",
    choices: [
      "1, 3",
      "1, 2, 4",
      "2, 4",
      "3"
    ],
    answer: 1,
    explain: "차이는 차례로 NULL, 50, -30, 60이에요. 1월은 앞 행이 없어 NULL이 되고 IS NULL 조건에 걸려 함께 나와요. 줄어든 달만 보려면 OR 뒤의 조건을 빼야 해요."
  },
  {
    id: "info-processing-industrial-082", certId: "info-processing-industrial", day: 28, subject: "정보시스템 기반 기술", status: "확인 완료",
    question: "운영 서버(커밋 A)에서 급한 오류가 나와 아래처럼 처리했다. 2번과 4번이 끝났을 때 운영 서버에 든 커밋을 차례로 쓴 것은?",
    code: "main : A → B → C   (B, C는 만드는 중인 기능)\n\n1. A에서 hotfix 브랜치를 만들어 오류를 고치고 커밋 H를 만듦\n2. hotfix 브랜치를 운영 서버에 배포\n3. main에서 기능을 마저 만들어 커밋 D를 만듦\n4. main 브랜치를 운영 서버에 배포",
    choices: [
      "(A, H) 다음 (A, B, C, D, H)",
      "(A, B, C, H) 다음 (A, B, C, D, H)",
      "(A, H) 다음 (A, B, C, D)",
      "(A, B, C, H) 다음 (A, B, C, D)"
    ],
    answer: 3,
    explain: "hotfix는 A에서 갈라져 나와서 만드는 중인 B와 C가 들어 있지 않아요. 그런데 H를 main에 합치지 않아서, 4번에서 main을 배포하면 고친 오류가 다시 나타나요. 2번 뒤에 hotfix를 main에도 합쳐 두어야 해요."
  },
  {
    id: "info-processing-industrial-083", certId: "info-processing-industrial", day: 28, subject: "프로그래밍언어 활용", status: "확인 완료",
    question: "다음 파이썬 코드의 출력 결과는? (\\d는 숫자 하나, +는 1개 이상, {3,}은 3개 이상을 뜻하고, 괄호로 묶은 부분만 꺼낸다)",
    code: "import re\nlog = \"\"\"id=17 time=120ms\nid=5 time=90ms\nid=8 time=1500ms\"\"\"\ntimes = [int(t) for t in re.findall(r\"time=(\\d+)ms\", log)]\nslow = re.findall(r\"id=(\\d+) time=\\d{3,}ms\", log)\nprint(max(times), slow)",
    choices: [
      "1500 ['17', '8']",
      "90 ['17', '8']",
      "1500 ['120', '1500']",
      "1500 ['8']"
    ],
    answer: 1,
    explain: "시간은 int로 바꿨으므로 수로 견주어 1500이 가장 커요. 두 번째 식은 시간이 세 자리 이상인 줄을 찾되 괄호로 묶은 id만 꺼내서 17과 8이 나와요. 글자로 견주면 90이 가장 크게 나와요."
  },
  {
    id: "info-processing-industrial-084", certId: "info-processing-industrial", day: 28, subject: "데이터베이스 활용", status: "확인 완료",
    question: "한 고객에게 주문이 2건(각각 2,000원), 문의가 3건 있다. 고객, 주문, 문의 세 표를 한 번에 이어 주문 금액 합계와 문의 수를 구했더니 12,000원과 6건이 나왔다. 알맞게 고치는 방법은?",
    code: null,
    choices: [
      "주문과 문의를 고객별로 따로 집계한 뒤 고객 표에 잇는다",
      "두 조인을 모두 LEFT JOIN으로 바꾼다",
      "문의번호가 NULL이 아닌 행만 남긴다",
      "SUM(DISTINCT 금액), COUNT(DISTINCT 문의번호)로 바꾼다"
    ],
    answer: 1,
    explain: "주문 2건과 문의 3건이 모두 짝지어져 6행이 돼요. 먼저 고객마다 한 행으로 집계하면 겹치지 않아 4,000원과 3건이 나와요. DISTINCT는 금액이 같은 두 주문을 하나로 보아 2,000원이 돼요."
  },
  {
    id: "info-processing-industrial-085", certId: "info-processing-industrial", day: 29, subject: "정보시스템 기반 기술", status: "확인 완료",
    question: "서비스는 웹 서버 2대와 DB 서버 1대로 되어 있다. 웹 서버는 한 대만 살아 있어도 되고, DB 서버는 꼭 살아 있어야 한다. 살아 있을 확률이 웹 서버는 각각 90%, DB 서버는 95%이고 고장은 서로 상관없이 난다. 서비스를 쓸 수 있을 확률은?",
    code: null,
    choices: [
      "약 77%",
      "약 86%",
      "약 99%",
      "약 94%"
    ],
    answer: 4,
    explain: "웹 서버가 둘 다 멈출 확률은 0.1 × 0.1 = 0.01이라 한 대라도 살아 있을 확률은 0.99예요. DB도 살아 있어야 하므로 0.99 × 0.95 = 0.9405예요. 웹만 늘려서는 DB의 95%를 넘을 수 없어요."
  },
  {
    id: "info-processing-industrial-086", certId: "info-processing-industrial", day: 29, subject: "프로그래밍언어 활용", status: "확인 완료",
    question: "heapq는 가장 작은 것부터 꺼낸다. 수가 같으면 이름을 가나다순으로 견준다. 다음 파이썬 코드의 출력 결과는?",
    code: "import heapq\nq = []\ndone = []\nheapq.heappush(q, (3, \"보고서\"))\nheapq.heappush(q, (1, \"장애\"))\nheapq.heappush(q, (2, \"문의\"))\ndone.append(heapq.heappop(q)[1])\nheapq.heappush(q, (2, \"가입\"))\ndone.append(heapq.heappop(q)[1])\ndone.append(heapq.heappop(q)[1])\nprint(*done)",
    choices: [
      "장애 가입 문의",
      "장애 문의 보고서",
      "보고서 장애 문의",
      "장애 문의 가입"
    ],
    answer: 1,
    explain: "처음에는 1인 장애가 나와요. 그 뒤 2가 둘이 되는데 먼저 넣은 것과 상관없이 가나다순으로 앞인 가입이 먼저 나와요. 넣은 순서를 지키려면 (급한 정도, 넣은 번호, 이름)처럼 번호를 함께 넣어요."
  },
  {
    id: "info-processing-industrial-087", certId: "info-processing-industrial", day: 29, subject: "데이터베이스 활용", status: "확인 완료",
    question: "회의실은 정시부터 한 시간씩만 예약한다. 프로그램에서 빈 시간인지 확인하고 저장하는데도 거의 동시에 온 두 예약이 겹쳐 저장됐다. 한 사람이 같은 때에 다른 방을 잡는 것은 괜찮다. 데이터베이스에서 겹치는 예약만 막는 방법은?",
    code: "예약(예약번호, 방, 날짜, 시작시각, 예약자)",
    choices: [
      "(날짜, 시작시각)에 UNIQUE 제약을 건다",
      "(예약번호, 방, 날짜, 시작시각)에 UNIQUE 제약을 건다",
      "(방, 날짜, 시작시각)에 UNIQUE 제약을 건다",
      "(방, 날짜)에 UNIQUE 제약을 건다"
    ],
    answer: 3,
    explain: "UNIQUE는 적은 열의 값이 모두 같은 행을 두 번 저장하지 못하게 해요. 방과 날짜만 묶으면 하루에 한 번밖에 못 쓰고, 날짜와 시각만 묶으면 다른 방도 못 써요. 예약번호는 늘 다르므로 함께 묶으면 아무것도 막지 못해요."
  },
  {
    id: "info-processing-industrial-088", certId: "info-processing-industrial", day: 30, subject: "정보시스템 기반 기술", status: "확인 완료",
    question: "주문 모듈은 결제 모듈에 '3초까지 기다려 달라'고 요청하려 했다. 각 모듈은 따로 시험했을 때 통과했지만 이으면 늘 실패한다. 기록을 보고 고칠 방법은?",
    code: "[결제] 10:00:00.000  요청 받음 timeout=3\n[결제] 10:00:00.003  시간 초과로 중단\n[카드사] 10:00:00.610  승인 응답 보냄",
    choices: [
      "결제 모듈이 시간 초과 때 한 번 더 요청하게 한다",
      "주문 모듈이 timeout을 3000으로 보내게 한다",
      "주문 모듈이 timeout을 30으로 보내게 한다",
      "카드사에 응답 시간을 절반으로 줄여 달라고 한다"
    ],
    answer: 2,
    explain: "요청을 받고 0.003초 만에 중단했으므로 결제 모듈은 3을 1000분의 3초로 알아들었어요. 3초는 3000이에요. 이런 어긋남은 두 모듈을 이어 시험할 때 드러나므로 단위를 규격에 적어 두어야 해요."
  },
  {
    id: "info-processing-industrial-089", certId: "info-processing-industrial", day: 30, subject: "프로그래밍언어 활용", status: "확인 완료",
    question: "두 명단에 모두 있는 사람을 찾는 두 코드이다. 리스트의 in은 하나씩 견주고, 집합의 in은 사람 수와 상관없이 거의 한 번에 찾는다. 겹치는 사람이 거의 없을 때, 두 명단이 모두 1,000명에서 10,000명으로 늘면 일의 양은 각각 약 몇 배가 되는가?",
    code: "가)\nboth = [x for x in list_a if x in list_b]\n\n나)\nset_b = set(list_b)\nboth = [x for x in list_a if x in set_b]",
    choices: [
      "가 100배, 나 10배",
      "가 10배, 나 10배",
      "가 20배, 나 10배",
      "가 100배, 나 그대로"
    ],
    answer: 1,
    explain: "가 코드는 한 사람마다 다른 명단을 거의 끝까지 보므로 1,000 × 1,000에서 10,000 × 10,000으로 100배가 돼요. 나 코드는 집합을 만들 때 한 번, 찾을 때 한 번씩 훑어 사람 수만큼만 늘어서 10배예요."
  },
  {
    id: "info-processing-industrial-090", certId: "info-processing-industrial", day: 30, subject: "데이터베이스 활용", status: "확인 완료",
    question: "가입이 계속 들어오는 회원 표에 비울 수 없는 '등급' 열을 더하려고 한다. 등급은 회원마다 산 금액으로 계산해 넣는다. 지금 프로그램은 등급을 저장하지 않는다. 가입 오류 없이 마치는 순서는?",
    code: "ㄱ. 등급 열에 NOT NULL 제약을 건다\nㄴ. NULL을 허용하는 등급 열을 더한다\nㄷ. 이미 가입한 회원의 빈 등급을 채운다\nㄹ. 가입할 때 등급도 저장하도록 프로그램을 바꾼다",
    choices: [
      "ㄴ → ㄱ → ㄷ → ㄹ",
      "ㄴ → ㄹ → ㄷ → ㄱ",
      "ㄴ → ㄷ → ㄱ → ㄹ",
      "ㄹ → ㄴ → ㄷ → ㄱ"
    ],
    answer: 2,
    explain: "열이 먼저 있어야 프로그램이 등급을 저장할 수 있어요. 새 회원의 등급이 저장되기 시작한 뒤에 옛 빈칸을 채우면 빈칸이 더 생기지 않아요. 프로그램을 바꾸기 전에 NOT NULL을 걸면 새 가입이 오류로 막혀요."
  }
];
