// 1~10일 차 (난이도 하). 직접 만든 문제예요. 칸 설명은 index.js에 있어요.
// 검증(정답을 가리고 풀기, 해설 확인)을 통과하면 status를 "확인 완료"로 바꿔요.
export default [
  {
    id: "info-processing-engineer-001", certId: "info-processing-engineer", day: 1, subject: "소프트웨어설계", status: "확인 완료",
    question: "온라인 서점의 요구사항 중 비기능 요구사항은?",
    code: null,
    choices: [
      "접속자가 1,000명일 때도 검색 결과를 2초 안에 보여 준다",
      "회원은 책 제목과 지은이로 책을 검색할 수 있다",
      "관리자는 품절된 책을 목록에서 숨길 수 있다",
      "주문이 끝나면 회원에게 확인 메일을 보낸다"
    ],
    answer: 1,
    explain: "비기능 요구사항은 속도, 안정성, 보안처럼 '얼마나 잘' 해야 하는지를 정해요. 검색, 메일 발송, 숨기기는 시스템이 '무엇을' 하는지 정하는 기능 요구사항이에요."
  },
  {
    id: "info-processing-engineer-002", certId: "info-processing-engineer", day: 1, subject: "소프트웨어개발", status: "확인 완료",
    question: "다음 후위 표기식을 스택으로 계산한 결과는?",
    code: "6 2 3 + * 4 -",
    choices: [
      "-26",
      "11",
      "14",
      "26"
    ],
    answer: 4,
    explain: "숫자는 쌓고, 연산자를 만나면 위의 두 수를 꺼내 계산해요. 2 + 3 = 5, 6 * 5 = 30, 30 - 4 = 26이고, 뺄셈은 먼저 넣은 수에서 나중에 넣은 수를 빼야 해요."
  },
  {
    id: "info-processing-engineer-003", certId: "info-processing-engineer", day: 1, subject: "데이터베이스구축", status: "확인 완료",
    question: "기본키가 사원번호인 아래 표에서 부서이름은 부서번호만 알면 정해진다. 이 표를 제3정규형으로 만드는 방법은?",
    code: "사원번호 | 이름 | 부서번호 | 부서이름\n1 | 민수 | 10 | 영업\n2 | 지영 | 10 | 영업\n3 | 현우 | 20 | 총무",
    choices: [
      "부서번호와 부서이름을 부서 표로 나눈다",
      "사원번호와 부서번호를 묶어 기본키로 한다",
      "사원번호와 부서이름을 새 표로 나눈다",
      "이름과 부서번호를 사원 표에서 지운다"
    ],
    answer: 1,
    explain: "사원번호 → 부서번호 → 부서이름처럼 건너서 정해지는 이행 종속을 없애야 해요. 사원번호와 부서이름을 함께 빼면 부서이름이 여전히 사원 수만큼 반복돼요."
  },
  {
    id: "info-processing-engineer-004", certId: "info-processing-engineer", day: 2, subject: "프로그래밍언어활용", status: "확인 완료",
    question: "다음 C 코드의 출력 결과는?",
    code: "const char *s = \"ENGINE\";\nprintf(\"%c %s\", *(s + 2), s + 3);",
    choices: [
      "N GINE",
      "G ENGINE",
      "G I",
      "G INE"
    ],
    answer: 4,
    explain: "s + 2는 세 번째 글자의 주소라 *(s + 2)는 G예요. %s는 받은 주소부터 글자가 끝날 때까지 출력하므로 s + 3부터 INE가 나와요."
  },
  {
    id: "info-processing-engineer-005", certId: "info-processing-engineer", day: 2, subject: "정보시스템구축관리", status: "확인 완료",
    question: "회원 비밀번호를 저장하는 방식으로 가장 안전한 것은?",
    code: null,
    choices: [
      "솔트 없이 SHA-256으로 한 번 해시한다",
      "회원마다 다른 솔트를 넣어 Argon2id로 해시한다",
      "모든 회원에게 같은 솔트를 넣어 MD5로 해시한다",
      "AES로 암호화하고 키를 같은 서버에 둔다"
    ],
    answer: 2,
    explain: "일부러 느리게 만든 비밀번호용 해시에 회원마다 다른 솔트(덧붙이는 임의의 값)를 쓰면 표가 새어도 대입하기 어려워요. SHA-256은 안전한 해시지만 너무 빨라서 비밀번호를 하나씩 넣어 보는 공격에 약해요."
  },
  {
    id: "info-processing-engineer-006", certId: "info-processing-engineer", day: 2, subject: "소프트웨어설계", status: "확인 완료",
    question: "주문상세는 반드시 하나의 주문에만 속하고, 주문을 지우면 주문상세도 함께 사라진다. UML 클래스 다이어그램에서 이 관계를 가장 정확히 나타내는 것은?",
    code: null,
    choices: [
      "집합(aggregation, 속이 빈 마름모)",
      "의존(dependency, 점선 화살표)",
      "합성(composition, 속이 찬 마름모)",
      "일반화(generalization, 속이 빈 삼각형)"
    ],
    answer: 3,
    explain: "부분이 전체와 생명을 함께하면 합성이에요. 집합도 전체와 부분의 관계지만, 동아리와 학생처럼 전체가 없어져도 부분은 남을 때 써요."
  },
  {
    id: "info-processing-engineer-007", certId: "info-processing-engineer", day: 3, subject: "소프트웨어개발", status: "확인 완료",
    question: "정렬된 배열에서 25를 이진 탐색으로 찾는다. 가운데 위치를 (시작 + 끝) // 2로 구할 때 차례로 비교하는 값은?",
    code: "위치: 0  1  2   3   4   5   6\n값:   3  8  12  19  25  31  44",
    choices: [
      "25",
      "19, 25",
      "3, 8, 12, 19, 25",
      "19, 31, 25"
    ],
    answer: 4,
    explain: "위치 3의 19보다 크므로 4~6을 보고, 그 가운데인 위치 5의 31보다 작으므로 위치 4의 25를 찾아요. 매번 남은 절반의 가운데를 보므로 19 다음에 바로 옆의 25로 가지 않아요."
  },
  {
    id: "info-processing-engineer-008", certId: "info-processing-engineer", day: 3, subject: "데이터베이스구축", status: "확인 완료",
    question: "릴레이션 R(A, B, C, D)에 함수 종속 A → B, B → C만 있다. R의 후보키는?",
    code: null,
    choices: [
      "{A, D}",
      "{B, D}",
      "{A}",
      "{A, B, D}"
    ],
    answer: 1,
    explain: "A로 B와 C까지 알 수 있지만 D는 어디서도 정해지지 않으므로 D가 꼭 들어가야 해요. {A, B, D}도 모든 값을 정하지만 B가 없어도 되므로 가장 작은 키인 후보키가 아니에요."
  },
  {
    id: "info-processing-engineer-009", certId: "info-processing-engineer", day: 3, subject: "프로그래밍언어활용", status: "확인 완료",
    question: "파일 권한을 비트로 다루는 다음 파이썬 코드의 출력 결과는?",
    code: "READ, WRITE, EXEC = 4, 2, 1\nperm = READ | EXEC\nperm |= WRITE\nperm &= ~EXEC\nprint(perm, bool(perm & WRITE))",
    choices: [
      "7 True",
      "6 True",
      "4 False",
      "6 False"
    ],
    answer: 2,
    explain: "|는 비트를 켜고 & ~는 그 비트만 꺼요. 5에 쓰기를 켜면 7, 실행을 끄면 6이고, 6 & 2는 0이 아니므로 쓰기 권한이 있어요."
  },
  {
    id: "info-processing-engineer-010", certId: "info-processing-engineer", day: 4, subject: "정보시스템구축관리", status: "확인 완료",
    question: "아래 로그인 코드는 입력값으로 SQL을 바꿔치기하는 공격(SQL 삽입)에 약하다. 가장 근본적인 해결 방법은?",
    code: "sql = \"SELECT * FROM users WHERE id = '\" + id + \"'\"\ndb.execute(sql)",
    choices: [
      "SQL의 값 자리를 ?로 두고 입력값은 따로 전달한다",
      "로그인 화면의 입력칸 길이를 20자로 제한한다",
      "오류가 나도 자세한 SQL 메시지를 보여 주지 않는다",
      "입력값에서 SELECT라는 단어만 찾아 지운다"
    ],
    answer: 1,
    explain: "값을 따로 전달하면(매개변수화) 입력에 따옴표가 있어도 SQL 문법이 아니라 그냥 글자로 다뤄요. 단어 지우기나 메시지 숨기기는 도움이 될 수 있지만 다른 모양의 입력으로 피해 갈 수 있어요."
  },
  {
    id: "info-processing-engineer-011", certId: "info-processing-engineer", day: 4, subject: "소프트웨어설계", status: "확인 완료",
    question: "할인 계산법이 '정액, 정률, 할인 없음'으로 나뉘고 앞으로도 늘어난다. 주문 클래스를 고치지 않고, 실행 중에 계산법 객체를 바꿔 끼우려면 어떤 디자인 패턴이 알맞은가?",
    code: null,
    choices: [
      "어댑터(Adapter)",
      "전략(Strategy)",
      "퍼사드(Facade)",
      "싱글턴(Singleton)"
    ],
    answer: 2,
    explain: "전략 패턴은 같은 목적의 계산법을 각각 객체로 만들어 바꿔 끼워요. 어댑터는 서로 맞지 않는 인터페이스를 연결할 때 쓰므로 목적이 달라요."
  },
  {
    id: "info-processing-engineer-012", certId: "info-processing-engineer", day: 4, subject: "소프트웨어개발", status: "확인 완료",
    question: "어떤 이진 트리의 전위 순회와 중위 순회 결과가 아래와 같다. 후위 순회 결과는?",
    code: "전위: A B D E C F\n중위: D B E A F C",
    choices: [
      "D B E F C A",
      "E D B F C A",
      "D E B F C A",
      "D E B C F A"
    ],
    answer: 3,
    explain: "전위의 첫 글자 A가 뿌리이고, 중위에서 A의 왼쪽 D B E와 오른쪽 F C가 두 부분 트리예요. 후위는 왼쪽, 오른쪽, 뿌리 순서라 D E B, F C, A가 되고 F는 C의 왼쪽 자식이라 C보다 먼저 나와요."
  },
  {
    id: "info-processing-engineer-013", certId: "info-processing-engineer", day: 5, subject: "데이터베이스구축", status: "확인 완료",
    question: "주문한 적이 없는 고객을 찾으려고 다음 SQL을 썼다. 결과는?",
    code: "[고객]\n번호 | 이름\n1 | 민수\n2 | 지영\n3 | 현우\n\n[주문]\n주문번호 | 고객번호\n11 | 1\n12 | NULL\n\nSELECT 이름 FROM 고객\nWHERE 번호 NOT IN (SELECT 고객번호 FROM 주문);",
    choices: [
      "민수, 지영, 현우가 나온다",
      "지영, 현우가 나온다",
      "민수가 나온다",
      "아무 행도 나오지 않는다"
    ],
    answer: 4,
    explain: "목록에 NULL이 있으면 '2가 NULL과 다른가'를 알 수 없어서 NOT IN이 참이 되지 못해요. 안쪽에 고객번호 IS NOT NULL을 넣거나 NOT EXISTS를 쓰면 지영과 현우가 나와요."
  },
  {
    id: "info-processing-engineer-014", certId: "info-processing-engineer", day: 5, subject: "프로그래밍언어활용", status: "확인 완료",
    question: "다음 Java 코드의 출력 결과는?",
    code: "public class Main {\n  static void f(Object o) { System.out.print(\"O\"); }\n  static void f(String s) { System.out.print(\"S\"); }\n  public static void main(String[] args) {\n    Object x = \"hi\";\n    f(x);\n    f(\"hi\");\n  }\n}",
    choices: [
      "SS",
      "OO",
      "OS",
      "SO"
    ],
    answer: 3,
    explain: "이름이 같은 메서드(오버로딩) 중 무엇을 부를지는 컴파일할 때 변수의 자료형으로 정해요. x에 글자가 들어 있어도 자료형이 Object라서 첫 호출은 O예요. 실행할 때 정하는 오버라이딩과 구별해야 해요."
  },
  {
    id: "info-processing-engineer-015", certId: "info-processing-engineer", day: 5, subject: "정보시스템구축관리", status: "확인 완료",
    question: "개발에 24인월이 필요하다. 4명은 모든 시간을, 2명은 시간의 절반을 쓴다면 걸리는 기간은? (사람이 늘어 생기는 손실은 없다고 본다)",
    code: null,
    choices: [
      "4개월",
      "4.8개월",
      "5.2개월",
      "6개월"
    ],
    answer: 2,
    explain: "인월은 한 사람이 한 달 동안 하는 일의 양이에요. 실제 일하는 양은 4명 + 0.5 × 2명 = 5명이므로 24 ÷ 5 = 4.8개월이고, 6명으로 나누면 절반만 일하는 것을 빠뜨리게 돼요."
  },
  {
    id: "info-processing-engineer-016", certId: "info-processing-engineer", day: 6, subject: "소프트웨어설계", status: "확인 완료",
    question: "아래 함수는 부르는 쪽이 type으로 안쪽 동작을 정한다. 모듈 사이의 결합도를 낮추는 방법으로 가장 알맞은 것은?",
    code: "def print_doc(order, type):\n    if type == 1:\n        ...  # 영수증 출력\n    else:\n        ...  # 거래 명세서 출력",
    choices: [
      "type의 종류를 늘려 출력 함수를 모두 합친다",
      "type을 전역 변수로 옮겨 어디서나 읽게 한다",
      "type의 값 1을 글자 \"receipt\"로 바꾼다",
      "영수증 출력과 명세서 출력을 각각의 함수로 나눈다"
    ],
    answer: 4,
    explain: "안쪽 흐름을 정하는 값을 넘기는 것은 제어 결합이라, 함수를 나누면 필요한 데이터만 넘기게 돼요. 전역 변수로 옮기면 더 강한 공통 결합이 되고, 이름만 바꾸면 결합의 종류는 그대로예요."
  },
  {
    id: "info-processing-engineer-017", certId: "info-processing-engineer", day: 6, subject: "소프트웨어개발", status: "확인 완료",
    question: "다음 코드의 순환 복잡도(McCabe)는?",
    code: "def ship(orders):\n    count = 0\n    for o in orders:\n        if o == \"취소\":\n            continue\n        elif o == \"대기\":\n            count += 1\n        else:\n            while count > 10:\n                count -= 10\n    return count",
    choices: [
      "3",
      "4",
      "5",
      "6"
    ],
    answer: 3,
    explain: "순환 복잡도는 갈라지는 곳의 수에 1을 더해요. for, if, elif, while 네 곳이므로 5이고, 이 값은 기본 경로를 모두 지나는 데 필요한 테스트 수의 기준이 돼요. else는 새로 갈라지는 조건이 아니라 세지 않아요."
  },
  {
    id: "info-processing-engineer-018", certId: "info-processing-engineer", day: 6, subject: "데이터베이스구축", status: "확인 완료",
    question: "트랜잭션 T1이 같은 상품의 가격을 두 번 읽는 사이에 T2가 가격을 바꾸고 커밋해서 두 값이 달랐다. SQL 표준 기준으로 이 현상을 막는 가장 낮은 격리 수준은?",
    code: null,
    choices: [
      "READ COMMITTED",
      "REPEATABLE READ",
      "SERIALIZABLE",
      "READ UNCOMMITTED"
    ],
    answer: 2,
    explain: "같은 행을 다시 읽었을 때 값이 바뀌는 반복 불가능한 읽기는 REPEATABLE READ부터 막아요. READ COMMITTED는 커밋된 값만 읽게 할 뿐이라, 중간에 커밋된 새 값을 읽는 것은 막지 못해요."
  },
  {
    id: "info-processing-engineer-019", certId: "info-processing-engineer", day: 7, subject: "프로그래밍언어활용", status: "확인 완료",
    question: "다음 파이썬 코드의 출력 결과는?",
    code: "class Cart:\n    items = []\n    def __init__(self, owner):\n        self.owner = owner\n    def add(self, x):\n        self.items.append(x)\n\na = Cart(\"민수\")\nb = Cart(\"지영\")\na.add(\"책\")\nb.add(\"펜\")\nprint(a.items)",
    choices: [
      "['책', '펜']",
      "[]",
      "['펜']",
      "['책']"
    ],
    answer: 1,
    explain: "items가 클래스 안에 바로 있어서 모든 객체가 리스트 하나를 함께 써요. 장바구니를 따로 가지려면 __init__ 안에서 self.items = []로 만들어야 해요."
  },
  {
    id: "info-processing-engineer-020", certId: "info-processing-engineer", day: 7, subject: "정보시스템구축관리", status: "확인 완료",
    question: "아래 일정에서 작업 E만 3일 늦어지면 전체 기간은 며칠 늘어나는가?",
    code: "작업 | 기간 | 먼저 끝나야 할 작업\nA | 3일 | 없음\nB | 5일 | A\nC | 2일 | A\nD | 4일 | B, C\nE | 6일 | C\nF | 1일 | D, E",
    choices: [
      "0일",
      "1일",
      "2일",
      "3일"
    ],
    answer: 3,
    explain: "처음 가장 긴 길은 A-B-D-F 13일이고 E가 있는 A-C-E-F는 12일이라 여유가 1일 있어요. E가 3일 늦으면 이 길이 15일이 되어 전체는 2일 늘어나요."
  },
  {
    id: "info-processing-engineer-021", certId: "info-processing-engineer", day: 7, subject: "소프트웨어설계", status: "확인 완료",
    question: "재고가 바뀌면 화면, 통계, 알림 메일이 각각 반응해야 한다. 반응할 대상이 늘어도 재고 클래스를 고치지 않으려고 할 때 가장 알맞은 설계는?",
    code: null,
    choices: [
      "재고 클래스가 각 대상의 메서드를 이름으로 직접 부른다",
      "대상들이 재고에 등록하고 재고는 등록된 대상에게 알린다",
      "대상마다 재고 클래스의 복사본을 두고 따로 갱신한다",
      "각 대상이 재고 클래스를 상속해 값을 바꾼다"
    ],
    answer: 2,
    explain: "옵서버(Observer) 패턴이에요. 재고는 '알림을 받는 대상'이라는 약속만 알면 되어서 새 대상이 생겨도 등록만 하면 돼요. 직접 부르면 대상이 늘 때마다 재고 코드를 고쳐야 해요."
  },
  {
    id: "info-processing-engineer-022", certId: "info-processing-engineer", day: 8, subject: "소프트웨어개발", status: "확인 완료",
    question: "조건문 if (재고있음 and 로그인함)을 테스트 2개로 시험한다. 각 조건이 참과 거짓을 한 번씩 갖고, 조건문 전체도 참과 거짓을 한 번씩 갖는 묶음은? (두 조건은 항상 모두 계산한다고 본다)",
    code: null,
    choices: [
      "(거짓, 참), (거짓, 거짓)",
      "(참, 참), (참, 거짓)",
      "(참, 참), (거짓, 거짓)",
      "(참, 거짓), (거짓, 참)"
    ],
    answer: 3,
    explain: "(참, 거짓)과 (거짓, 참)은 각 조건은 다 채우지만 전체 결과가 둘 다 거짓이라 참일 때의 코드를 시험하지 못해요. 그래서 조건 커버리지만으로는 분기 커버리지가 보장되지 않아요."
  },
  {
    id: "info-processing-engineer-023", certId: "info-processing-engineer", day: 8, subject: "데이터베이스구축", status: "확인 완료",
    question: "학생은 과목마다 교수 한 명에게 배우고, 교수는 한 과목만 가르친다. 표 (학생, 과목, 교수)에 대한 판단으로 옳은 것은?",
    code: "(학생, 과목) → 교수\n교수 → 과목",
    choices: [
      "제2정규형을 만족하지 못한다",
      "제2정규형이지만 제3정규형은 아니다",
      "BCNF까지 만족한다",
      "제3정규형이지만 BCNF는 아니다"
    ],
    answer: 4,
    explain: "교수가 과목을 정하는데 교수는 후보키가 아니라서 BCNF를 어겨요. 하지만 과목은 후보키 (학생, 과목)에 들어 있는 속성이라 제3정규형은 지킨 것으로 봐요."
  },
  {
    id: "info-processing-engineer-024", certId: "info-processing-engineer", day: 8, subject: "프로그래밍언어활용", status: "확인 완료",
    question: "HRN 스케줄링은 (대기 시간 + 실행 시간) ÷ 실행 시간이 가장 큰 작업을 먼저 고른다. 다음에 실행할 작업은?",
    code: "작업 | 대기 시간 | 실행 시간\nA | 20 | 10\nB | 9 | 3\nC | 2 | 2\nD | 24 | 12",
    choices: [
      "B",
      "D",
      "C",
      "A"
    ],
    answer: 1,
    explain: "A는 3, B는 4, C는 2, D는 3이라 B예요. 실행 시간이 가장 짧은 C나 가장 오래 기다린 D가 아니라 둘을 함께 따지므로, 긴 작업이 끝없이 밀리는 일을 줄여요."
  },
  {
    id: "info-processing-engineer-025", certId: "info-processing-engineer", day: 9, subject: "정보시스템구축관리", status: "확인 완료",
    question: "로그인한 회원이 주소의 번호를 바꿔 /orders/1023을 /orders/1024로 열었더니 남의 주문이 보였다. 가장 알맞은 수정은?",
    code: null,
    choices: [
      "주문 번호를 다음 번호를 짐작하기 어려운 긴 글자로만 바꾼다",
      "서버에서 주문의 주인이 로그인한 회원인지 매번 확인한다",
      "모든 주소를 HTTPS로 바꿔 주문 번호를 암호화한다",
      "화면에서 다른 회원의 주문 링크를 보이지 않게 한다"
    ],
    answer: 2,
    explain: "로그인 확인(인증)만 하고 그 자료를 볼 권한(인가)을 확인하지 않은 문제예요. 번호를 어렵게 바꾸면 짐작은 힘들어져도, 주소를 알게 된 사람은 여전히 볼 수 있어요."
  },
  {
    id: "info-processing-engineer-026", certId: "info-processing-engineer", day: 9, subject: "소프트웨어설계", status: "확인 완료",
    question: "주문할 때 메일 서버의 응답을 기다리느라, 메일 서버가 멈추면 주문도 실패한다. 메일은 몇 분 늦어도 되지만 빠지면 안 된다. 가장 알맞은 구조는?",
    code: null,
    choices: [
      "메일 발송 코드를 주문과 같은 트랜잭션 안에 넣는다",
      "메일 발송이 실패하면 기록하지 않고 주문만 끝낸다",
      "메일 서버의 응답을 기다리는 제한 시간을 더 길게 늘린다",
      "메일 보낼 일을 메시지 큐에 저장해 두고 따로 꺼내 보낸다"
    ],
    answer: 4,
    explain: "큐에 남겨 두면(비동기 처리) 메일 서버가 멈춰도 주문은 끝나고, 살아난 뒤 다시 보낼 수 있어요. 실패를 기록하지 않으면 주문은 되지만 메일이 빠져서 조건에 맞지 않아요."
  },
  {
    id: "info-processing-engineer-027", certId: "info-processing-engineer", day: 9, subject: "소프트웨어개발", status: "확인 완료",
    question: "웹 서비스의 부하 테스트 결과이다. 처리량이 더 늘지 않는 원인으로 가장 먼저 의심할 것은?",
    code: "동시 사용자 | 초당 처리 | 평균 응답 | 웹 서버 CPU | DB 연결(사용/한도)\n100 | 95건 | 0.4초 | 19% | 20/50\n200 | 190건 | 0.4초 | 38% | 40/50\n400 | 240건 | 1.0초 | 48% | 50/50\n800 | 241건 | 2.7초 | 48% | 50/50",
    choices: [
      "DB 연결이 한도에 닿아 요청들이 기다린다",
      "웹 서버의 CPU가 부족해 계산이 밀린다",
      "부하가 아직 작아 최대 처리량에 이르지 않았다",
      "사용자가 적을 때부터 SQL이 느려 응답이 늦다"
    ],
    answer: 1,
    explain: "사용자 400명부터 DB 연결이 50개 모두 쓰이면서 처리량은 멈추고 응답 시간만 늘었어요. CPU는 절반도 쓰지 않았고 사용자가 적을 때는 응답도 0.4초로 빨랐으므로, 연결 한도와 연결을 오래 잡는 작업부터 살펴봐야 해요."
  },
  {
    id: "info-processing-engineer-028", certId: "info-processing-engineer", day: 10, subject: "데이터베이스구축", status: "확인 완료",
    question: "변경 내용을 커밋 전에도 디스크에 쓸 수 있는(즉시 갱신) 데이터베이스가 아래 순서 뒤에 멈췄다. 복구할 때 할 일은?",
    code: "T1 시작 → T1 커밋 → 체크포인트 → T2 시작 → T3 시작 → T2 커밋 → 시스템 멈춤",
    choices: [
      "T2와 T3을 모두 취소(UNDO)한다",
      "T1과 T2는 다시 실행(REDO), T3은 그대로 둔다",
      "T2는 다시 실행(REDO), T3은 취소(UNDO)한다",
      "T2는 취소(UNDO), T3은 다시 실행(REDO)한다"
    ],
    answer: 3,
    explain: "커밋했는데 디스크에 다 쓰였는지 모르는 T2는 로그로 다시 하고, 커밋하지 못한 T3의 흔적은 지워요. T1은 체크포인트 때 이미 디스크에 저장되어 할 일이 없어요."
  },
  {
    id: "info-processing-engineer-029", certId: "info-processing-engineer", day: 10, subject: "프로그래밍언어활용", status: "확인 완료",
    question: "서버의 주소가 172.16.45.130/20이다. 이 서버가 속한 네트워크 주소는?",
    code: null,
    choices: [
      "172.16.32.0",
      "172.16.40.0",
      "172.16.0.0",
      "172.16.45.0"
    ],
    answer: 1,
    explain: "/20은 세 번째 칸의 앞 4비트까지가 네트워크라서 16씩 묶여요. 45는 32~47 묶음에 있으므로 172.16.32.0이고, 172.16.45.0은 /24로 잘못 보았을 때의 답이에요."
  },
  {
    id: "info-processing-engineer-030", certId: "info-processing-engineer", day: 10, subject: "정보시스템구축관리", status: "확인 완료",
    question: "목표는 복구 시간(RTO) 4시간, 잃어도 되는 자료(RPO) 1시간분이다. 아래 사고를 바르게 평가한 것은?",
    code: "00:00  하루 한 번 전체 백업\n15:00  장애 발생 (자료 손상, 다른 사본 없음)\n18:00  00:00 백업으로 서비스 복구 완료",
    choices: [
      "RTO는 지키지 못했고 RPO는 지켰다",
      "RTO는 지켰고 RPO는 지키지 못했다",
      "RTO와 RPO를 둘 다 지키지 못했다",
      "RTO와 RPO를 둘 다 지켰다"
    ],
    answer: 2,
    explain: "멈춘 시간은 3시간이라 RTO 4시간 안이에요. 하지만 0시부터 15시까지의 자료를 잃어 RPO 1시간을 넘었으므로, 변경 로그를 자주 백업하거나 실시간으로 복제해야 해요."
  }
];
