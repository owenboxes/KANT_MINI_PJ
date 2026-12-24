// 21~30일 차 (난이도 상). 직접 만든 문제예요. 칸 설명은 index.js에 있어요.
// 검증(정답을 가리고 풀기, 해설 확인)을 통과하면 status를 "확인 완료"로 바꿔요.
export default [
  {
    id: "info-processing-engineer-061", certId: "info-processing-engineer", day: 21, subject: "소프트웨어설계", status: "확인 완료",
    question: "아래 코드에서 test_rect(Rect(1, 1))은 20을 돌려주지만 test_rect(Square(1, 1))은 25를 돌려준다. 이 문제의 원인과 가장 알맞은 설계 개선은?",
    code: "class Rect:\n    def __init__(self, w, h):\n        self.w, self.h = w, h\n    def set_w(self, w): self.w = w\n    def set_h(self, h): self.h = h\n    def area(self): return self.w * self.h\n\nclass Square(Rect):\n    def set_w(self, w): self.w = self.h = w\n    def set_h(self, h): self.w = self.h = h\n\ndef test_rect(r):\n    r.set_w(4)\n    r.set_h(5)\n    return r.area()",
    choices: [
      "단일 책임 원칙(SRP) 위반 — area 메서드를 별도 계산 클래스로 분리한다",
      "리스코프 치환 원칙(LSP) 위반 — 상속을 끊고 공통 도형 인터페이스로 분리한다",
      "인터페이스 분리 원칙(ISP) 위반 — set_w와 set_h를 하나의 메서드로 합친다",
      "개방-폐쇄 원칙(OCP) 위반 — test_rect 안에서 Square인지 검사하는 분기를 넣는다"
    ],
    answer: 2,
    explain: "자식 클래스 Square가 부모 Rect의 '너비와 높이가 독립적으로 바뀐다'는 약속을 깨뜨려, 부모 자리에 자식을 넣었을 때 호출 측이 기대한 결과(20)가 나오지 않아요. 이는 리스코프 치환 원칙 위반이므로 상속 대신 공통 도형 인터페이스를 각자 구현하게 나누어야 해요. 호출 함수에 타입 분기를 넣으면 오히려 개방-폐쇄 원칙도 깨져요."
  },
  {
    id: "info-processing-engineer-062", certId: "info-processing-engineer", day: 21, subject: "소프트웨어개발", status: "확인 완료",
    question: "정점이 A, B, C, D, E 다섯 개인 무방향 그래프의 간선 비용이 아래와 같다. 크루스칼(Kruskal) 알고리즘으로 최소 신장 트리(MST)를 구했을 때 총 비용은?",
    code: "A-B: 4   A-C: 2   B-C: 1   B-D: 5\nC-D: 8   C-E: 10  D-E: 3",
    choices: [
      "10",
      "14",
      "15",
      "11"
    ],
    answer: 4,
    explain: "비용이 작은 간선부터 고르면 B-C(1), A-C(2), D-E(3)를 차례로 선택해요. 다음으로 작은 A-B(4)는 이미 A-C-B로 이어져 사이클이 생기므로 건너뛰고, B-D(5)를 고르면 5개 정점이 모두 연결되어 총 1 + 2 + 3 + 5 = 11이에요. 10은 사이클 검사를 빼먹고 A-B를 넣은 오답이에요."
  },
  {
    id: "info-processing-engineer-063", certId: "info-processing-engineer", day: 21, subject: "데이터베이스구축", status: "확인 완료",
    question: "릴레이션 R(A, B, C, D)에 함수 종속 A → B와 B → C만 성립한다. R을 두 개의 릴레이션으로 나누었을 때, 다시 자연 조인해도 가짜 튜플이 생기지 않는 무손실 조인 분해는?",
    code: null,
    choices: [
      "R1(A, B, D), R2(B, C)",
      "R1(A, C, D), R2(B, C)",
      "R1(A, B), R2(C, D)",
      "R1(B, C, D), R2(A, C)"
    ],
    answer: 1,
    explain: "두 릴레이션의 공통 속성이 한쪽 릴레이션의 모든 속성을 결정하면 무손실 조인이 보장돼요. R1(A, B, D)와 R2(B, C)는 공통 속성 B가 B → C를 결정해 R2의 키가 되므로 무손실이에요. 나머지 분해는 공통 속성이 C이거나 공집합이라 어느 쪽 키도 되지 못해 조인 시 가짜 행이 생길 수 있어요."
  },
  {
    id: "info-processing-engineer-064", certId: "info-processing-engineer", day: 22, subject: "프로그래밍언어활용", status: "확인 완료",
    question: "다음 C 코드의 출력 결과는?",
    code: "struct Item {\n    int id;\n    int price;\n};\nint main(void) {\n    struct Item list[3] = {{1, 100}, {2, 200}, {3, 500}};\n    struct Item *p = list;\n    p++;\n    p->price += (p - 1)->price;\n    (p + 1)->price -= p->price;\n    printf(\"%d %d\", list[1].price, list[2].price);\n    return 0;\n}",
    choices: [
      "300 300",
      "200 300",
      "300 200",
      "300 400"
    ],
    answer: 3,
    explain: "p++로 p는 list[1]을 가리켜요. p->price에 (p - 1)->price인 100을 더하면 list[1].price가 300으로 바뀌고, 이어서 (p + 1)->price(list[2].price)에서 바뀐 p->price(300)를 빼므로 500 - 300 = 200이 돼요. 300 300은 list[1].price가 바뀌기 전 값인 200을 뺐을 때의 오답이에요."
  },
  {
    id: "info-processing-engineer-065", certId: "info-processing-engineer", day: 22, subject: "정보시스템구축관리", status: "확인 완료",
    question: "프로젝트 4개월 차의 획득가치관리(EVM) 지표가 아래와 같다. 원가성과지수(CPI)와 일정성과지수(SPI)를 계산하고 프로젝트 상태를 바르게 진단한 것은?",
    code: "계획가치(PV) : 5,000만 원\n획득가치(EV) : 6,000만 원\n실제비용(AC) : 7,500만 원",
    choices: [
      "CPI = 1.2, SPI = 0.8 — 예산은 절감되었고 일정은 계획보다 지연되었다",
      "CPI = 0.8, SPI = 1.2 — 예산은 초과되었고 일정은 계획보다 앞서 있다",
      "CPI = 0.8, SPI = 1.2 — 예산은 절감되었고 일정은 계획보다 지연되었다",
      "CPI = 1.25, SPI = 0.83 — 예산은 초과되었고 일정은 계획보다 앞서 있다"
    ],
    answer: 2,
    explain: "CPI = EV ÷ AC = 6,000 ÷ 7,500 = 0.8로 1보다 작아 계획보다 돈을 더 쓴 예산 초과 상태예요. SPI = EV ÷ PV = 6,000 ÷ 5,000 = 1.2로 1보다 커서 계획보다 일을 더 끝낸 일정 앞섬 상태예요. 두 지수 모두 분자가 EV이며 1보다 크면 양호하고 1보다 작으면 부진해요."
  },
  {
    id: "info-processing-engineer-066", certId: "info-processing-engineer", day: 22, subject: "소프트웨어설계", status: "확인 완료",
    question: "암호화한 자료는 거의 줄어들지 않으므로 압축을 먼저 한 뒤 암호화해야 한다. 데코레이터 패턴으로 만든 아래 코드의 출력과, 알맞은 처리는?",
    code: "class File:\n    def write(self, d): print(d)\n\nclass Compress:\n    def __init__(self, inner): self.inner = inner\n    def write(self, d): self.inner.write(\"압축(\" + d + \")\")\n\nclass Encrypt:\n    def __init__(self, inner): self.inner = inner\n    def write(self, d): self.inner.write(\"암호(\" + d + \")\")\n\nout = Encrypt(Compress(File()))\nout.write(\"글\")",
    choices: [
      "암호(압축(글)) — 지금 코드를 그대로 쓴다",
      "암호(압축(글)) — Compress(Encrypt(File()))로 바꾼다",
      "압축(암호(글)) — Compress(Encrypt(File()))로 바꾼다",
      "압축(암호(글)) — 지금 코드를 그대로 쓴다"
    ],
    answer: 3,
    explain: "write를 부르면 가장 바깥의 Encrypt가 먼저 암호화하고, 그 결과를 안쪽의 Compress에 넘겨요. 그래서 압축(암호(글))이 되어 암호화를 먼저 한 셈이에요. 데코레이터는 바깥쪽부터 일하므로 Compress를 바깥에 두어야 암호(압축(글))이 나와요. 코드에 적힌 모양만 보고 안쪽이 먼저라고 생각하기 쉬워요."
  },
  {
    id: "info-processing-engineer-067", certId: "info-processing-engineer", day: 23, subject: "소프트웨어개발", status: "확인 완료",
    question: "아래는 빌드 작업의 선후 관계를 나타낸 방향 그래프이다(A → B는 A가 끝나야 B를 시작함을 뜻한다). 순환 의존 때문에 전체 작업을 순서대로 실행(위상 정렬)할 수 없다. 간선 딱 하나만 제거해 모든 작업의 실행 순서를 정할 수 있게 하려면 어느 간선을 제거해야 하는가?",
    code: "A → B   B → C   C → D\nD → B   C → E   E → B",
    choices: [
      "B → C",
      "D → B",
      "E → B",
      "A → B"
    ],
    answer: 1,
    explain: "그래프에 B → C → D → B와 B → C → E → B 두 개의 사이클이 겹쳐 있어요. D → B만 지우면 E를 거치는 사이클이 남고, E → B만 지우면 D를 거치는 사이클이 남아요. 두 사이클이 공통으로 지나는 B → C를 제거해야 사이클이 모두 사라져 위상 정렬이 가능해져요."
  },
  {
    id: "info-processing-engineer-068", certId: "info-processing-engineer", day: 23, subject: "데이터베이스구축", status: "확인 완료",
    question: "세 업무마다 필요한 만큼만 격리 수준을 높이려고 한다. SQL 표준 기준으로 가장 낮은 격리 수준을 (가), (나), (다) 차례로 고른 것은?",
    code: "(가) 재고 알림: 다른 트랜잭션이 취소할지도 모르는 값만 읽지 않으면 된다\n(나) 가격 확인: 한 상품의 가격을 두 번 읽는 동안 값이 같아야 한다.\n               그사이에 새 상품이 늘어나는 것은 괜찮다\n(다) 매출 마감: '오늘 주문'의 건수를 세고 합계를 다시 구하는 동안\n               새 주문이 끼어들지 않아야 한다",
    choices: [
      "READ UNCOMMITTED, READ COMMITTED, REPEATABLE READ",
      "READ COMMITTED, REPEATABLE READ, REPEATABLE READ",
      "READ COMMITTED, SERIALIZABLE, SERIALIZABLE",
      "READ COMMITTED, REPEATABLE READ, SERIALIZABLE"
    ],
    answer: 4,
    explain: "(가)는 커밋하지 않은 값을 읽는 오손 읽기만 막으면 되고, (나)는 같은 행의 값이 바뀌는 반복 불가능한 읽기까지 막아야 해요. (다)는 조건에 맞는 새 행이 나타나는 유령 읽기도 막아야 하는데, 표준에서 REPEATABLE READ는 이것을 허용할 수 있어 SERIALIZABLE이 필요해요. 모두 가장 높게 두면 안전하지만 기다리거나 다시 하는 일이 늘어요."
  },
  {
    id: "info-processing-engineer-069", certId: "info-processing-engineer", day: 23, subject: "프로그래밍언어활용", status: "확인 완료",
    question: "자원 종류 A, B를 쓰는 세 프로세스의 현재 할당량과 최대 요구량이 아래와 같다. 현재 남은 가용 자원이 (A=2, B=1)일 때, 은행원 알고리즘으로 판정한 안전 순서(Safe Sequence)는?",
    code: "프로세스 | 할당(A, B) | 최대 요구(A, B)\nP1       | (2, 1)     | (6, 4)\nP2       | (1, 2)     | (3, 3)\nP3       | (3, 0)     | (4, 3)",
    choices: [
      "P2 → P1 → P3",
      "P2 → P3 → P1",
      "P3 → P2 → P1",
      "P1 → P2 → P3"
    ],
    answer: 2,
    explain: "각 프로세스의 추가 필요량(최대 - 할당)은 P1 (4, 3), P2 (2, 1), P3 (1, 3)이에요. 현재 가용 자원 (2, 1)로 바로 마칠 수 있는 것은 P2뿐이고, P2가 끝나면 가용 자원이 (3, 3)으로 늘어나요. 이어서 P3(필요 1, 3)가 끝난 뒤 가용 자원이 (6, 3)이 되어야 마지막으로 P1(필요 4, 3)이 실행될 수 있어요."
  },
  {
    id: "info-processing-engineer-070", certId: "info-processing-engineer", day: 24, subject: "정보시스템구축관리", status: "확인 완료",
    question: "갑이 500MB 크기의 기밀 설계 도면을 을에게 전송한다. 공개키 암호화는 속도가 너무 느리고, 대칭키 암호화는 키를 안전하게 전달하기 어렵다. 두 방식의 장점을 결합한 하이브리드 암호화 절차로 알맞은 것은?",
    code: null,
    choices: [
      "갑이 을의 공개키로 도면을 암호화하고, 그 결과를 대칭키로 한 번 더 암호화한다",
      "갑이 임의의 대칭키로 도면을 암호화하고, 그 대칭키를 갑의 개인키로 암호화해 함께 보낸다",
      "갑이 임의의 대칭키로 도면을 암호화하고, 그 대칭키를 을의 공개키로 암호화해 함께 보낸다",
      "갑이 을의 개인키로 도면을 암호화하고, 그 대칭키를 갑의 공개키로 암호화해 함께 보낸다"
    ],
    answer: 3,
    explain: "대용량 본문은 처리 속도가 빠른 임의의 대칭키(세션키)로 암호화하고, 크기가 작은 대칭키만 수신자(을)의 공개키로 감싸 보내면 을만 자신의 개인키로 대칭키를 풀어 도면을 복호화할 수 있어요. 대칭키를 갑의 개인키로 암호화하면 갑의 공개키를 가진 누구나 대칭키를 풀 수 있어 기밀성이 깨져요."
  },
  {
    id: "info-processing-engineer-071", certId: "info-processing-engineer", day: 24, subject: "소프트웨어설계", status: "확인 완료",
    question: "주문 API가 요청을 받으면 아래 5단계를 거친다. 현재는 5단계를 모두 동기 호출로 차례대로 실행한다. 인증이 끝난 뒤 2~4단계를 비동기 병렬 호출로 동시에 시작해 세 응답이 모두 도착하면 5단계를 실행하도록 바꿀 때, 변경 후 전체 응답 시간과 줄어든 시간은? (호출 준비 시간은 무시한다)",
    code: "1. 인증 확인      : 50ms  (가장 먼저 완료되어야 함)\n2. 재고 조회      : 120ms (인증 뒤 실행, 3·4와 독립)\n3. 쿠폰 조회      : 90ms  (인증 뒤 실행, 2·4와 독립)\n4. 배송비 계산    : 70ms  (인증 뒤 실행, 2·3과 독립)\n5. 최종 금액 합산 : 30ms  (2·3·4가 모두 끝나야 실행)",
    choices: [
      "200ms, 160ms 단축",
      "150ms, 210ms 단축",
      "120ms, 240ms 단축",
      "240ms, 120ms 단축"
    ],
    answer: 1,
    explain: "기존 동기 방식은 50 + 120 + 90 + 70 + 30 = 360ms가 걸려요. 2~4단계를 동시에 실행하면 세 응답이 모두 올 때까지 가장 오래 걸리는 재고 조회(120ms)만큼 기다리므로, 변경 후에는 50 + 120 + 30 = 200ms가 되어 160ms 줄어들어요. 가장 짧은 70ms를 기준으로 잡으면 아직 도착하지 않은 재고·쿠폰 결과가 빠져요."
  },
  {
    id: "info-processing-engineer-072", certId: "info-processing-engineer", day: 24, subject: "소프트웨어개발", status: "확인 완료",
    question: "아래 결정 테이블은 세 조건의 모든 조합(8가지)을 빠짐없이 다루도록 설계했다(-는 Y·N 모두 포함). 검토 결과 규칙이 하나 빠져 있다. 누락된 조건 조합은?",
    code: "규칙 | VIP(C1) | 5만원이상(C2) | 첫구매(C3) | 혜택\nR1   | Y       | Y             | -          | 20% 할인\nR2   | Y       | N             | Y          | 15% 할인\nR3   | N       | Y             | Y          | 15% 할인\nR4   | N       | -             | N          | 할인 없음\nR5   | N       | N             | Y          | 5% 할인",
    choices: [
      "VIP=Y, 5만 원 이상=Y, 첫 구매=N",
      "VIP=N, 5만 원 이상=Y, 첫 구매=N",
      "VIP=N, 5만 원 이상=N, 첫 구매=Y",
      "VIP=Y, 5만 원 이상=N, 첫 구매=N"
    ],
    answer: 4,
    explain: "각 규칙이 덮는 조합 수는 R1 2개, R2 1개, R3 1개, R4 2개, R5 1개로 모두 겹치지 않게 7가지예요. VIP=Y이면서 5만 원 이상=N인 경우는 첫 구매=Y(R2)만 있고 첫 구매=N인 조합이 비어 있어요. 결정 테이블에서 -의 개수를 세어 2의 거듭제곱으로 합산하면 빠진 조합을 빨리 찾을 수 있어요."
  },
  {
    id: "info-processing-engineer-073", certId: "info-processing-engineer", day: 25, subject: "데이터베이스구축", status: "확인 완료",
    question: "세 트랜잭션 T1, T2, T3이 데이터 X, Y, Z를 아래 순서대로 실행하는 스케줄이 있다. 우선순위 그래프(충돌 간선)로 판정한 결과로 알맞은 것은?",
    code: "순서 1: T1 READ(X)\n순서 2: T2 READ(X)\n순서 3: T2 WRITE(Y)\n순서 4: T3 READ(Y)\n순서 5: T3 WRITE(Z)\n순서 6: T1 WRITE(X)\n순서 7: T1 READ(Z)",
    choices: [
      "충돌 직렬 가능하며, 동등한 직렬 순서는 T1 → T2 → T3이다",
      "충돌 직렬 가능하며, 동등한 직렬 순서는 T2 → T1 → T3이다",
      "충돌 직렬 가능하며, 동등한 직렬 순서는 T2 → T3 → T1이다",
      "T1과 T2 사이에 사이클이 생겨 충돌 직렬 불가능하다"
    ],
    answer: 3,
    explain: "같은 데이터에 대한 연산 중 하나 이상이 WRITE일 때만 충돌 간선을 그려요. X에서 T2:READ → T1:WRITE(T2 → T1), Y에서 T2:WRITE → T3:READ(T2 → T3), Z에서 T3:WRITE → T1:READ(T3 → T1) 간선이 생겨 사이클이 없고 직렬 순서는 T2 → T3 → T1이에요. 순서 1과 순서 2의 READ끼리는 충돌하지 않으므로 T1 → T2 간선은 생기지 않아요."
  },
  {
    id: "info-processing-engineer-074", certId: "info-processing-engineer", day: 25, subject: "프로그래밍언어활용", status: "확인 완료",
    question: "라우터의 라우팅 테이블이 아래와 같을 때, 목적지 IP가 10.20.45.10인 패킷이 전달되는 다음 홉은?",
    code: "목적지 네트워크 | 다음 홉\n10.20.0.0/16    | R1\n10.20.32.0/19   | R2\n10.20.40.0/21   | R3\n10.20.48.0/22   | R4",
    choices: [
      "R1",
      "R3",
      "R2",
      "R4"
    ],
    answer: 2,
    explain: "라우터는 목적지 IP가 속하는 경로 중 프리픽스 길이가 가장 긴 경로를 고르는 최장 일치(Longest Prefix Match) 규칙을 써요. 10.20.45.10은 /16(0~255), /19(32~63), /21(40~47)에 모두 맞고, /22(48~51)에는 속하지 않아요. 따라서 맞는 경로 중 가장 긴 /21인 R3으로 가요."
  },
  {
    id: "info-processing-engineer-075", certId: "info-processing-engineer", day: 25, subject: "정보시스템구축관리", status: "확인 완료",
    question: "웹 서버 2대는 한 대만 살아 있어도 되고, 뒤에 이어진 DB 서버 1대는 꼭 살아 있어야 서비스가 된다. 서버 한 대를 더 살 수 있을 때, 전체 가용성이 더 높아지는 선택과 그때의 값은? (서버는 서로 영향 없이 고장 난다)",
    code: "웹 서버 한 대의 가용성: 0.9\nDB 서버 한 대의 가용성: 0.95  (2대로 늘리면 한 대만 살아 있어도 됨)",
    choices: [
      "DB 서버를 더한다, 약 0.988",
      "DB 서버를 더한다, 약 0.941",
      "웹 서버를 더한다, 약 0.999",
      "웹 서버를 더한다, 약 0.949"
    ],
    answer: 1,
    explain: "지금은 웹 1-0.1×0.1=0.99에 DB 0.95를 곱한 0.9405예요. DB를 2대로 하면 1-0.05×0.05=0.9975라 0.99×0.9975=약 0.988이 되고, 웹을 3대로 하면 0.999×0.95=약 0.949에 그쳐요. 한 대의 가용성은 웹이 더 낮지만, 이미 두 대인 웹보다 한 대뿐인 DB가 전체를 더 붙잡고 있어요."
  },
  {
    id: "info-processing-engineer-076", certId: "info-processing-engineer", day: 26, subject: "소프트웨어설계", status: "확인 완료",
    question: "주문 모듈의 OrderService가 DB 모듈의 MySqlOrderRepo를 직접 만들어 쓴다. DB 모듈이 없어도 주문 모듈을 빌드하고 시험할 수 있도록 의존 역전 원칙(DIP)을 적용하려고 한다. 저장소 인터페이스 OrderRepo를 둘 곳과 MySqlOrderRepo 객체를 만들 곳은?",
    code: "main 모듈 : 프로그램을 시작하는 코드 (주문 모듈과 DB 모듈을 모두 안다)\n주문 모듈 : OrderService\nDB 모듈   : MySqlOrderRepo",
    choices: [
      "인터페이스는 DB 모듈에 두고, 객체는 main 모듈에서 만든다",
      "인터페이스는 DB 모듈에 두고, 객체는 OrderService에서 만든다",
      "인터페이스는 주문 모듈에 두고, 객체는 OrderService에서 만든다",
      "인터페이스는 주문 모듈에 두고, 객체는 main 모듈에서 만든다"
    ],
    answer: 4,
    explain: "인터페이스를 주문 모듈에 두면 DB 모듈이 주문 모듈의 약속을 따르게 되어 의존하는 방향이 뒤집혀요. 객체는 main에서 만들어 넘겨주어야 OrderService에 MySqlOrderRepo라는 이름이 남지 않아요. 인터페이스를 DB 모듈에 두면, 객체를 밖에서 받더라도 주문 모듈을 빌드할 때 여전히 DB 모듈이 필요해요."
  },
  {
    id: "info-processing-engineer-077", certId: "info-processing-engineer", day: 26, subject: "소프트웨어개발", status: "확인 완료",
    question: "아래 퀵 정렬 분할 함수의 출력 결과와, 항상 마지막 원소를 피벗으로 고르는 이 방식에서 시간 복잡도가 O(n²)으로 가장 나빠지는 입력은?",
    code: "def partition(a, lo, hi):\n    pivot = a[hi]\n    i = lo\n    for j in range(lo, hi):\n        if a[j] <= pivot:\n            a[i], a[j] = a[j], a[i]\n            i += 1\n    a[i], a[hi] = a[hi], a[i]\n    return i\n\narr = [7, 2, 9, 4, 6, 5]\nidx = partition(arr, 0, len(arr) - 1)\nprint(idx, arr)",
    choices: [
      "2 [2, 4, 5, 9, 7, 6] — 이미 오름차순으로 정렬된 배열",
      "2 [2, 4, 5, 7, 6, 9] — 무작위로 고르게 섞인 배열",
      "2 [2, 4, 5, 7, 6, 9] — 이미 오름차순으로 정렬된 배열",
      "3 [2, 4, 7, 5, 6, 9] — 무작위로 고르게 섞인 배열"
    ],
    answer: 3,
    explain: "피벗 5 이하인 2와 4가 앞의 0·1번 자리로 옮겨지며 [2, 4, 9, 7, 6, 5]가 되고, 마지막에 a[2](9)와 피벗 5를 바꿔 [2, 4, 5, 7, 6, 9]와 위치 2가 나와요. 배열이 이미 정렬되어 있으면 마지막 원소가 매번 최댓값이라 한쪽이 0개, 다른 쪽이 n-1개로 쏠려 분할되어 O(n²)이 돼요."
  },
  {
    id: "info-processing-engineer-078", certId: "info-processing-engineer", day: 26, subject: "데이터베이스구축", status: "확인 완료",
    question: "아래 급여 표에 다음 SQL을 실행했을 때 출력되는 값은?",
    code: "[급여]\n이름 | 부서 | 월급\n민수 | 개발 | 520\n지영 | 개발 | 480\n현우 | 개발 | 600\n서연 | 영업 | 410\n유진 | 영업 | 450\n도윤 | 인사 | 390\n\nSELECT SUM(월급)\nFROM (\n    SELECT 부서, 월급,\n           ROW_NUMBER() OVER (PARTITION BY 부서 ORDER BY 월급 DESC) AS rn\n    FROM 급여\n) t\nWHERE rn = 2;",
    choices: [
      "930",
      "1440",
      "1320",
      "520"
    ],
    answer: 1,
    explain: "PARTITION BY 부서로 부서마다 월급이 높은 순으로 번호를 매기면 개발은 현우(1)·민수(2)·지영(3), 영업은 유진(1)·서연(2), 인사는 도윤(1)이에요. rn = 2에 해당하는 민수(520)와 서연(410)만 남아 합계는 930이에요. 인사 부서는 1명뿐이라 2위가 없고, 520은 PARTITION BY를 무시하고 전체 2위만 고른 오답이에요."
  },
  {
    id: "info-processing-engineer-079", certId: "info-processing-engineer", day: 27, subject: "프로그래밍언어활용", status: "확인 완료",
    question: "다음 Java 코드의 출력 결과는? (IllegalArgumentException은 RuntimeException의 하위 클래스이고, ArithmeticException과는 형제 관계이다)",
    code: "public class Main {\n    static int run(int x) {\n        try {\n            System.out.print(\"A\");\n            if (x == 0) throw new IllegalArgumentException();\n            System.out.print(\"B\");\n            return 1;\n        } catch (ArithmeticException e) {\n            System.out.print(\"C\");\n            return 2;\n        } catch (RuntimeException e) {\n            System.out.print(\"D\");\n            return 3;\n        } finally {\n            System.out.print(\"E\");\n        }\n    }\n    public static void main(String[] args) {\n        System.out.print(run(0));\n    }\n}",
    choices: [
      "AD3",
      "AD3E",
      "ACE3",
      "ADE3"
    ],
    answer: 4,
    explain: "A를 출력한 뒤 IllegalArgumentException이 발생해 B는 건너뛰고, 형제 예외인 ArithmeticException 대신 상위 클래스인 RuntimeException catch 블록에 들어가 D를 출력해요. return 3으로 호출자에게 돌아가기 직전에 finally 블록이 반드시 실행되어 E가 먼저 출력되고, 마지막에 main이 반환값 3을 출력해 ADE3이 돼요."
  },
  {
    id: "info-processing-engineer-080", certId: "info-processing-engineer", day: 27, subject: "정보시스템구축관리", status: "확인 완료",
    question: "서버 10대가 요청을 똑같이 나누어 받는다. 아래 조건을 모두 지키는 배포 방법은? (서버는 새 버전으로 바꾸는 동안 요청을 받지 못한다)",
    code: "서버 한 대가 처리하는 양: 1초에 100건\n가장 바쁠 때 들어오는 양: 1초에 850건\n배포에 쓸 수 있는 서버 : 지금 있는 10대뿐\n새 버전은 먼저 전체 요청의 15% 이하에만 내보내고, 30분 동안 오류를 본다",
    choices: [
      "블루-그린: 새 버전 서버 10대를 따로 켜고 한꺼번에 넘긴다",
      "롤링: 2대씩 새 버전으로 바꾸며 쉬지 않고 끝까지 이어 간다",
      "카나리: 1대를 바꾸어 30분 동안 보고, 나머지도 1대씩 바꾼다",
      "카나리: 3대를 바꾸어 30분 동안 보고, 나머지도 3대씩 바꾼다"
    ],
    answer: 3,
    explain: "1대를 바꾸는 동안 남은 9대가 900건을 처리해 850건을 견디고, 바꾼 뒤에는 요청의 10%만 새 버전으로 가요. 2대나 3대를 한꺼번에 빼면 800건이나 700건밖에 못 받아요. 블루-그린은 되돌리기는 빠르지만 새 서버 10대가 더 있어야 해요."
  },
  {
    id: "info-processing-engineer-081", certId: "info-processing-engineer", day: 27, subject: "소프트웨어설계", status: "확인 완료",
    question: "주문 상태 전이 규칙은 '대기 →(결제)→ 결제완료 →(출고)→ 배송중 →(도착)→ 배송완료'이며, '취소' 이벤트는 오직 '대기' 상태에서만 '취소됨'으로 전이할 수 있다. 아래 코드가 규칙과 다르게 허용해 버리는 (현재 상태, 이벤트) 쌍은?",
    code: "def transit(state, event):\n    if event == \"결제\" and state == \"대기\":\n        return \"결제완료\"\n    if event == \"취소\" and state != \"배송중\":\n        return \"취소됨\"\n    if event == \"출고\" and state == \"결제완료\":\n        return \"배송중\"\n    if event == \"도착\" and state == \"배송중\":\n        return \"배송완료\"\n    return \"오류\"",
    choices: [
      "(배송완료, 취소)",
      "(배송중, 취소)",
      "(배송완료, 도착)",
      "(결제완료, 도착)"
    ],
    answer: 1,
    explain: "취소 조건을 state == \"대기\"가 아니라 state != \"배송중\"으로 넓게 써서, 이미 끝난 '배송완료' 상태에서 취소 이벤트가 와도 오류가 아니라 '취소됨'으로 바뀌어 버려요. 허용할 상태만 명시하는 화이트리스트 방식으로 써야 누락된 상태 전이 오류를 막을 수 있어요."
  },
  {
    id: "info-processing-engineer-082", certId: "info-processing-engineer", day: 28, subject: "소프트웨어개발", status: "확인 완료",
    question: "조건문 if (A and B) or C에 대해 수정 조건/결정 커버리지(MC/DC: 각 개별 조건이 다른 조건은 그대로인 채 단독으로 전체 결과를 참·거짓으로 바꾸는 쌍이 존재)를 만족시키려 한다. 아래 세 시험 케이스에 하나만 더 추가해 MC/DC를 완성하는 조합은?",
    code: "T1: (A=참,  B=참,  C=거짓) → 전체 참\nT2: (A=거짓, B=참,  C=거짓) → 전체 거짓\nT3: (A=참,  B=거짓, C=거짓) → 전체 거짓",
    choices: [
      "(A=참, B=참, C=참)",
      "(A=참, B=거짓, C=참)",
      "(A=거짓, B=거짓, C=거짓)",
      "(A=거짓, B=거짓, C=참)"
    ],
    answer: 2,
    explain: "T1과 T2가 A의 독립 영향을, T1과 T3가 B의 독립 영향을 이미 검증했으므로 이제 C만 단독으로 결과를 바꾸는 쌍이 필요해요. (참, 거짓, 참)은 T3(참, 거짓, 거짓)와 C만 다르면서 전체 결과가 거짓에서 참으로 바뀌어 MC/DC가 완성돼요. (거짓, 거짓, 참)은 기존 세 케이스 모두와 조건이 2개 이상 달라 쌍을 이루지 못해요."
  },
  {
    id: "info-processing-engineer-083", certId: "info-processing-engineer", day: 28, subject: "데이터베이스구축", status: "확인 완료",
    question: "주문 표의 주문일시 열에는 '2026-03-31 14:30:00' 형식의 문자열이 들어 있고, 주문일시에 단일 B-트리 인덱스가 있다. 2026년 3월 주문을 모두 빠짐없이 찾으면서 인덱스의 범위 탐색을 그대로 활용할 수 있는 WHERE 조건은?",
    code: "기존 쿼리(전체 스캔 발생):\nSELECT * FROM 주문 WHERE SUBSTR(주문일시, 1, 7) = '2026-03';",
    choices: [
      "WHERE 주문일시 LIKE '%2026-03%'",
      "WHERE strftime('%Y-%m', 주문일시) = '2026-03'",
      "WHERE 주문일시 BETWEEN '2026-03-01' AND '2026-03-31'",
      "WHERE 주문일시 >= '2026-03-01' AND 주문일시 < '2026-04-01'"
    ],
    answer: 4,
    explain: "인덱스 열을 가공하지 않고 범위 조건으로 써야 B-트리 인덱스 범위 탐색을 타요. >= '2026-03-01' AND < '2026-04-01'은 인덱스를 쓰면서도 3월 31일 시분초 데이터까지 모두 포함해요. BETWEEN '2026-03-01' AND '2026-03-31'은 '2026-03-31 14:30:00'이 문자열 비교상 '2026-03-31'보다 커서 3월 31일 주문이 빠져요."
  },
  {
    id: "info-processing-engineer-084", certId: "info-processing-engineer", day: 28, subject: "프로그래밍언어활용", status: "확인 완료",
    question: "가상 메모리 시스템에서 TLB를 먼저 조회한 뒤 메인 메모리에 접근한다. 페이지 테이블은 메인 메모리에 한 단계로 놓여 있고 페이지 부재는 없다고 할 때, 아래 조건에서의 유효 메모리 접근 시간(EAT)은?",
    code: "TLB 조회 시간       : 10ns\n메인 메모리 접근 시간 : 100ns\nTLB 적중률          : 80%",
    choices: [
      "130ns",
      "110ns",
      "190ns",
      "120ns"
    ],
    answer: 1,
    explain: "TLB는 최근에 쓴 주소 변환 결과를 담아 둔 캐시예요. 적중하면(80%) 조회 10ns에 자료를 읽는 100ns를 더해 110ns이고, 적중하지 못하면(20%) 페이지 테이블과 자료를 읽느라 메모리에 두 번 가서 210ns예요. 그래서 0.8×110+0.2×210=130ns예요. 적중하지 못했을 때 페이지 테이블을 읽는 시간을 빠뜨리면 110ns로 잘못 구해요."
  },
  {
    id: "info-processing-engineer-085", certId: "info-processing-engineer", day: 29, subject: "정보시스템구축관리", status: "확인 완료",
    question: "아래 방화벽 정책은 위에서부터 처음 일치하는 규칙 하나만 적용한다(DMZ 대역 10.10.1.0/24에 웹 서버 10.10.1.10, 내부망 대역 10.20.2.0/24에 DB 서버 10.20.2.20과 관리자 PC 10.20.2.50이 있다). 패킷 (가)와 (나)의 처리 결과와, 관리자 PC의 SSH 접속을 허용하기 위한 수정으로 알맞은 것은?",
    code: "규칙 A | 출발지 10.10.1.0/24 | 목적지 10.20.2.20   | TCP 5432 | 허용\n규칙 B | 출발지 0.0.0.0/0    | 목적지 10.10.1.0/24 | TCP 443  | 허용\n규칙 C | 출발지 0.0.0.0/0    | 목적지 10.10.1.10   | TCP 22   | 차단\n규칙 D | 출발지 10.20.2.50   | 목적지 10.10.1.10   | TCP 22   | 허용\n규칙 E | 출발지 0.0.0.0/0    | 목적지 0.0.0.0/0    | 전체     | 차단\n\n패킷 (가): 10.10.1.10 → 10.20.2.20 (TCP 5432)\n패킷 (나): 10.20.2.50 → 10.10.1.10 (TCP 22)",
    choices: [
      "(가) 허용, (나) 허용 — 현재 순서로도 의도대로 동작한다",
      "(가) 차단, (나) 차단 — 규칙 A를 규칙 E보다 아래로 옮긴다",
      "(가) 허용, (나) 차단 — 규칙 D를 규칙 C보다 위로 옮긴다",
      "(가) 허용, (나) 차단 — 규칙 C의 목적지를 10.10.1.0/24로 넓힌다"
    ],
    answer: 3,
    explain: "패킷 (가)는 출발지 10.10.1.10이 10.10.1.0/24에 속해 규칙 A로 허용돼요. 패킷 (나)는 출발지 10.20.2.50이 0.0.0.0/0에 포함되므로 규칙 D에 닿기 전 규칙 C에서 먼저 차단돼요(규칙 가림 현상). 더 구체적인 허용 규칙 D를 넓은 차단 규칙 C보다 위로 올려야 관리자 PC만 SSH 접속할 수 있어요."
  },
  {
    id: "info-processing-engineer-086", certId: "info-processing-engineer", day: 29, subject: "소프트웨어설계", status: "확인 완료",
    question: "사내 시스템 10개가 서로 양방향으로 데이터를 주고받아야 한다. 점대점(Point-to-Point) 방식과 허브 앤 스포크(Hub & Spoke) 방식의 연결 수(양방향 1개 기준) 및 구조적 위험을 바르게 비교한 것은?",
    code: null,
    choices: [
      "점대점 90개, 허브 앤 스포크 10개 — 개별 시스템 하나의 장애가 전체를 멈춘다",
      "점대점 45개, 허브 앤 스포크 10개 — 중앙 허브가 단일 장애점이 될 수 있다",
      "점대점 45개, 허브 앤 스포크 20개 — 중앙 허브가 단일 장애점이 될 수 있다",
      "점대점 10개, 허브 앤 스포크 45개 — 새 시스템 추가 시 모든 시스템을 고쳐야 한다"
    ],
    answer: 2,
    explain: "시스템 n개를 점대점으로 모두 이으면 양방향 기준 n(n - 1) ÷ 2 = 10 × 9 ÷ 2 = 45개 연결이 필요해 시스템이 늘수록 복잡도가 급증해요. 허브 앤 스포크는 중앙 허브에 각 시스템을 하나씩만 이어 10개로 줄어들지만, 중앙 허브가 멈추면 전체 연동이 중단되는 단일 장애점 위험이 생겨요."
  },
  {
    id: "info-processing-engineer-087", certId: "info-processing-engineer", day: 29, subject: "소프트웨어개발", status: "확인 완료",
    question: "점수 오름차순으로 정렬하되 동점자는 입력 순서(지영→서연, 민수→현우)를 유지하는 안정 병합 정렬을 구현하려 한다. 아래 merge 함수로 두 정렬된 절반을 합칠 때의 결과와 수정 방법으로 알맞은 것은?",
    code: "def merge(left, right):\n    res = []\n    i = j = 0\n    while i < len(left) and j < len(right):\n        if left[i][0] < right[j][0]:\n            res.append(left[i]); i += 1\n        else:\n            res.append(right[j]); j += 1\n    return res + left[i:] + right[j:]\n\nprint(merge([(70, \"지영\"), (80, \"민수\")], [(70, \"서연\"), (80, \"현우\")]))",
    choices: [
      "지영·서연·민수·현우 순으로 안정 정렬이 정상 동작하므로 수정이 필요 없다",
      "서연·지영·현우·민수 순으로 뒤바뀌므로, 비교 조건을 <=로 고쳐야 한다",
      "지영·민수·서연·현우 순으로 합쳐지므로, while 조건을 or로 고쳐야 한다",
      "서연·지영·민수·현우 순으로 일부만 뒤바뀌므로, right를 먼저 순회해야 한다"
    ],
    answer: 2,
    explain: "두 값이 같을 때 < 조건이 거짓이 되어 else로 빠지면서 오른쪽 배열의 원소(서연, 현우)가 왼쪽 원소(지영, 민수)보다 먼저 담겨요. 그래서 동점자의 원래 순서가 모두 뒤집혀 안정성이 깨져요. 비교를 <=로 고쳐야 같을 때 왼쪽 원소를 먼저 꺼내 입력 순서를 지킬 수 있어요."
  },
  {
    id: "info-processing-engineer-088", certId: "info-processing-engineer", day: 30, subject: "데이터베이스구축", status: "확인 완료",
    question: "로그가 아래와 같이 남은 뒤 시스템이 멈췄고, 디스크에는 A=150, B=80이 들어 있었다. 이 데이터베이스가 쓰는 갱신 방식과, 회복을 마친 뒤의 A와 B는?",
    code: "<체크포인트>\n<T2 시작>\n<T2, A, 150, 120>    ← 트랜잭션, 항목, 이전 값, 새 값\n<T3 시작>\n<T3, B, 50, 80>\n<T2 커밋>\n시스템 멈춤",
    choices: [
      "지연 갱신, A=120, B=50",
      "지연 갱신, A=150, B=50",
      "즉시 갱신, A=120, B=80",
      "즉시 갱신, A=120, B=50"
    ],
    answer: 4,
    explain: "커밋하지 않은 T3의 새 값 80이 이미 디스크에 있으니, 커밋 전에도 디스크에 쓸 수 있는 즉시 갱신이에요. 회복할 때 커밋한 T2는 다시 실행(REDO)해 A를 120으로, 커밋하지 못한 T3은 취소(UNDO)해 B를 50으로 되돌려요. 지연 갱신이라면 B는 멈춘 순간에도 50이어서 되돌릴 것이 없어요."
  },
  {
    id: "info-processing-engineer-089", certId: "info-processing-engineer", day: 30, subject: "프로그래밍언어활용", status: "확인 완료",
    question: "다음 파이썬 코드의 출력 결과는?",
    code: "funcs = [lambda x: x + i for i in range(3)]\na = [f(10) for f in funcs]\n\nfixed = [lambda x, i=i: x + i for i in range(3)]\nb = [f(10) for f in fixed]\n\nprint(a, b)",
    choices: [
      "[10, 11, 12] [10, 11, 12]",
      "[13, 13, 13] [10, 11, 12]",
      "[12, 12, 12] [10, 11, 12]",
      "[12, 12, 12] [12, 12, 12]"
    ],
    answer: 3,
    explain: "파이썬 클로저는 변수의 값이 아니라 변수 자체를 나중에 호출할 때 찾아 읽는 지연 바인딩으로 동작해요. 반복이 끝난 뒤 i는 마지막 값인 2를 가리키므로 funcs의 함수 셋은 모두 10 + 2 = 12를 돌려줘요. fixed처럼 기본 인수 i=i를 쓰면 함수가 만들어지는 순간의 0, 1, 2 값이 각각 고정돼요."
  },
  {
    id: "info-processing-engineer-090", certId: "info-processing-engineer", day: 30, subject: "정보시스템구축관리", status: "확인 완료",
    question: "내려받기 기능이 /srv/files 폴더 안의 파일만 열도록 아래처럼 검사한다. 그런데도 이 폴더 밖의 파일이 열릴 수 있는 name은? (심볼릭 링크는 없고, realpath는 ..을 풀어 실제 경로로 바꾼다)",
    code: "base = \"/srv/files\"\npath = os.path.realpath(os.path.join(base, name))\nif path.startswith(base):\n    return open(path)\nreturn \"거절\"",
    choices: [
      "../files_old/a.txt",
      "../../etc/passwd",
      "/etc/passwd",
      "img/../a.txt"
    ],
    answer: 1,
    explain: "../files_old/a.txt는 /srv/files_old/a.txt가 되는데, 글자만 보면 /srv/files로 시작해서 검사를 통과해요. ../../etc/passwd와 /etc/passwd는 둘 다 /etc/passwd가 되어 거절되고, img/../a.txt는 폴더 안의 파일이에요. 기준을 /srv/files/처럼 끝에 빗금을 붙여 견주어야 이름이 비슷한 다른 폴더까지 막을 수 있어요."
  }
];
