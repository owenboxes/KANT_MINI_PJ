// 11~20일 차 (난이도 중). 직접 만든 문제예요. 칸 설명은 index.js에 있어요.
// 사람이 문제·정답·해설을 읽고 맞으면 status를 "확인 완료"로 바꿔요.
export default [
  {
    id: "info-processing-engineer-031", certId: "info-processing-engineer", day: 11, subject: "소프트웨어설계", status: "확인 중",
    question: "온라인 쇼핑몰의 유스케이스 다이어그램을 그린다. '상품 주문'을 할 때는 언제나 '결제 처리'가 함께 실행되어야 하고, '할인 쿠폰 적용'은 고객이 쿠폰을 선택했을 때만 '상품 주문'에 덧붙여 실행된다. 두 관계를 UML 화살표 방향과 종류로 바르게 짝지은 것은?",
    code: null,
    choices: [
      "상품 주문 → 결제 처리 (extend), 할인 쿠폰 적용 → 상품 주문 (include)",
      "결제 처리 → 상품 주문 (include), 상품 주문 → 할인 쿠폰 적용 (extend)",
      "상품 주문 → 결제 처리 (include), 할인 쿠폰 적용 → 상품 주문 (extend)",
      "결제 처리 → 상품 주문 (extend), 상품 주문 → 할인 쿠폰 적용 (include)"
    ],
    answer: 3,
    explain: "반드시 함께 실행되는 필수 기능은 기준 유스케이스에서 대상 쪽으로 include 화살표를 그려요. 조건부로 덧붙는 기능은 덧붙이는 쪽에서 기준 유스케이스 쪽으로 extend 화살표를 그리므로 방향이 반대예요."
  },
  {
    id: "info-processing-engineer-032", certId: "info-processing-engineer", day: 11, subject: "소프트웨어개발", status: "확인 중",
    question: "아래 인접 리스트로 표현된 무방향 그래프에서 정점 1부터 너비 우선 탐색(BFS)을 한다. 이웃 정점이 여러 개면 번호가 작은 정점부터 큐에 넣을 때 방문 순서는?",
    code: "1: 3, 4\n2: 4, 5\n3: 1, 5\n4: 1, 2\n5: 2, 3, 6\n6: 5",
    choices: [
      "1 → 3 → 4 → 2 → 5 → 6",
      "1 → 3 → 4 → 5 → 2 → 6",
      "1 → 3 → 5 → 2 → 4 → 6",
      "1 → 4 → 3 → 2 → 5 → 6"
    ],
    answer: 2,
    explain: "1에서 3과 4를 큐에 넣은 뒤, 먼저 꺼낸 3의 이웃인 5를 넣고 이어서 4의 이웃인 2를 넣어요. 그다음 5에서 6을 넣으므로 1 → 3 → 4 → 5 → 2 → 6 순서예요. 1 → 3 → 5 → 2 → 4 → 6은 깊이 우선 탐색(DFS) 순서예요."
  },
  {
    id: "info-processing-engineer-033", certId: "info-processing-engineer", day: 11, subject: "데이터베이스구축", status: "확인 중",
    question: "아래 주문 릴레이션에 관계대수 식 π_고객(σ_{금액 >= 15}(주문))을 적용했을 때 결과 릴레이션의 행(튜플) 수는? (관계대수의 결과는 집합이므로 중복 행을 제거한다)",
    code: "주문번호 | 고객 | 상품   | 금액\n1        | 민수 | 노트북 | 120\n2        | 지영 | 마우스 | 5\n3        | 민수 | 키보드 | 15\n4        | 현우 | 모니터 | 35\n5        | 지영 | 키보드 | 15\n6        | 민수 | 모니터 | 35\n7        | 서연 | 마우스 | 5",
    choices: [
      "3개",
      "2개",
      "4개",
      "5개"
    ],
    answer: 1,
    explain: "선택 연산(σ)으로 금액이 15 이상인 1, 3, 4, 5, 6번 행 5개를 먼저 골라요. 이어서 고객 열만 뽑는 사영 연산(π)은 중복을 없애므로 민수, 현우, 지영 3개만 남아요. 5개는 중복을 남겼을 때, 2개는 15를 빼고 초과로 보았을 때의 오답이에요."
  },
  {
    id: "info-processing-engineer-034", certId: "info-processing-engineer", day: 12, subject: "프로그래밍언어활용", status: "확인 중",
    question: "다음 C 코드의 출력 결과는?",
    code: "int step(int x) {\n    static int acc = 2;\n    int temp = 1;\n    acc += x;\n    temp += x;\n    return acc + temp;\n}\n\nint main(void) {\n    int a = step(3);\n    int b = step(2);\n    printf(\"%d %d\", a, b);\n    return 0;\n}",
    choices: [
      "9 7",
      "5 7",
      "9 13",
      "9 10"
    ],
    answer: 4,
    explain: "static 지역 변수 acc는 처음 한 번만 2로 초기화되고 함수가 끝나도 값이 유지돼요. 첫 호출에서 acc는 5, temp는 4라 9를 돌려주고, 둘째 호출에서 acc는 7, temp는 다시 1부터 시작해 3이라 10이 돼요. 9 7은 acc도 매번 초기화된다고 착각한 값이에요."
  },
  {
    id: "info-processing-engineer-035", certId: "info-processing-engineer", day: 12, subject: "정보시스템구축관리", status: "확인 중",
    question: "사내 게시판에 글을 올리면 다른 직원이 글을 읽을 때 본문이 그대로 렌더링된다. 누군가 글 본문에 <script> 태그를 넣어 다른 직원의 세션 쿠키를 탈취하는 공격이 발견되었다. 본문 영역에서 이 문제를 막는 가장 근본적인 방법은?",
    code: null,
    choices: [
      "저장 전에 본문에서 script 단어만 한 번 찾아 빈 글자로 치환한다",
      "게시글 조회 쿼리에 SQL 매개변수화를 적용해 입력값을 분리한다",
      "출력할 때 <, >, &, \" 같은 특수 문자를 엔티티로 변환한다",
      "게시판 전체를 HTTPS로 전환해 브라우저와 서버 통신을 암호화한다"
    ],
    answer: 3,
    explain: "크로스 사이트 스크립팅(XSS)은 사용자 입력이 브라우저에서 HTML이나 스크립트 코드로 해석될 때 생겨요. 출력 위치에 맞게 특수 문자를 엔티티로 바꾸는 출력 인코딩을 하면 태그가 그냥 글자로 보여요. 특정 단어만 지우면 대소문자나 다른 이벤트 속성으로 쉽게 우회돼요."
  },
  {
    id: "info-processing-engineer-036", certId: "info-processing-engineer", day: 12, subject: "소프트웨어설계", status: "확인 중",
    question: "세 모듈을 응집도가 높은 것부터 차례로 늘어놓은 것은?",
    code: "(가) start()     : 설정 파일을 읽고, 로그 파일을 열고, 임시 폴더를 비운다\n(나) run(code)   : code가 1이면 세금 계산, 2면 메일 전송, 3이면 파일 압축을 한다\n(다) bill(order) : 주문의 합계를 구하고, 그 합계로 세금을 구하고,\n                   그 세금을 더해 청구 금액을 구한다",
    choices: [
      "(다) → (가) → (나)",
      "(다) → (나) → (가)",
      "(가) → (다) → (나)",
      "(나) → (가) → (다)"
    ],
    answer: 1,
    explain: "(다)는 앞 단계의 결과를 다음 단계가 받아 쓰는 순차적 응집도, (가)는 프로그램을 켤 때 함께 한다는 이유로 모은 시간적 응집도, (나)는 넘겨받은 값으로 하나를 골라 하는 논리적 응집도예요. 묶인 일들이 자료로 이어질수록 응집도가 높아서 순차적, 시간적, 논리적 순서예요. (가)와 (나)는 둘 다 서로 관련이 적지만, (가)는 적어도 같은 때에 모두 실행돼요."
  },
  {
    id: "info-processing-engineer-037", certId: "info-processing-engineer", day: 13, subject: "소프트웨어개발", status: "확인 중",
    question: "배열 [6, 9, 3, 5, 1]을 오름차순 삽입 정렬한다. 두 번째 원소부터 차례로 앞쪽 정렬 구간에 끼워 넣을 때, 네 번째 원소(값 5)까지 삽입을 마친 직후의 배열 상태는?",
    code: null,
    choices: [
      "[1, 3, 5, 9, 6]",
      "[3, 5, 6, 9, 1]",
      "[3, 6, 5, 9, 1]",
      "[3, 1, 5, 6, 9]"
    ],
    answer: 2,
    explain: "1단계(9 삽입)는 [6, 9, 3, 5, 1], 2단계(3 삽입)는 [3, 6, 9, 5, 1], 3단계(5 삽입)는 6과 9를 한 칸씩 밀어 [3, 5, 6, 9, 1]이 돼요. [1, 3, 5, 9, 6]은 선택 정렬 3단계 결과이고, 삽입 정렬에서는 아직 다섯 번째 원소 1을 건드리지 않아요."
  },
  {
    id: "info-processing-engineer-038", certId: "info-processing-engineer", day: 13, subject: "데이터베이스구축", status: "확인 중",
    question: "대학 학사 시스템에서 학생 한 명은 여러 강좌를 들을 수 있고, 강좌 하나에도 학생 여러 명이 등록한다. 학생이 강좌마다 받는 '성적'과 '수강신청일'을 저장하려고 할 때 가장 알맞은 논리 모델 설계는?",
    code: null,
    choices: [
      "학생 표에 강좌번호, 성적, 수강신청일 열을 추가한다",
      "강좌 표에 학번, 성적, 수강신청일 열을 추가한다",
      "수강 교차 표를 만들고 (학번, 강좌번호)와 함께 성적, 수강신청일을 둔다",
      "학생 표와 강좌 표 양쪽에 모두 성적과 수강신청일 열을 나누어 둔다"
    ],
    answer: 3,
    explain: "다대다(N:M) 관계는 관계형 표에 바로 표현할 수 없으므로 중간에 교차(연결) 엔터티인 수강 표를 두어 두 개의 일대다 관계로 풀어요. 성적과 수강신청일은 학생과 강좌의 조합마다 정해지므로 수강 표에 두어야 중복과 이상 현상이 생기지 않아요."
  },
  {
    id: "info-processing-engineer-039", certId: "info-processing-engineer", day: 13, subject: "프로그래밍언어활용", status: "확인 중",
    question: "다음 파이썬 코드의 출력 결과는?",
    code: "def add_tag(tag, tags=[]):\n    tags.append(tag)\n    return tags\n\na = add_tag(\"보안\")\nb = add_tag(\"설계\", [])\nc = add_tag(\"네트워크\")\nprint(len(a), len(b), len(c))",
    choices: [
      "1 1 1",
      "1 1 2",
      "3 3 3",
      "2 1 2"
    ],
    answer: 4,
    explain: "파이썬에서 기본 인수 리스트는 함수가 정의될 때 딱 한 번 만들어져 호출마다 공유돼요. 그래서 a와 c는 같은 리스트에 차례로 추가되어 길이가 둘 다 2가 되고, 새 리스트를 직접 넘긴 b만 길이가 1이에요. 이를 피하려면 기본값을 None으로 두고 함수 안에서 새 리스트를 만들어야 해요."
  },
  {
    id: "info-processing-engineer-040", certId: "info-processing-engineer", day: 14, subject: "정보시스템구축관리", status: "확인 중",
    question: "은행에 로그인한 사용자가 다른 창에서 악성 사이트를 열었다. 그 페이지에 숨어 있던 입력 양식이 은행 서버로 비밀번호 변경 요청을 저절로 보냈고, 브라우저가 은행의 세션 쿠키를 함께 보내 비밀번호가 바뀌었다. 이 공격을 막는 방법은?",
    code: null,
    choices: [
      "은행이 화면마다 넣어 준 예측하기 어려운 값을 변경 요청에서 대조한다",
      "세션 쿠키에 HttpOnly를 붙여 스크립트가 쿠키를 읽지 못하게 한다",
      "은행의 모든 화면과 요청을 HTTPS로만 주고받아 쿠키를 암호화한다",
      "로그인에 성공할 때마다 세션 번호를 새로 만들어 쿠키로 내려 준다"
    ],
    answer: 1,
    explain: "크로스 사이트 요청 위조(CSRF)는 쿠키를 훔치지 않고, 브라우저가 쿠키를 저절로 붙이는 점을 이용해요. 악성 사이트는 은행 화면에만 들어 있는 값(CSRF 토큰)을 알 수 없으니, 그 값을 대조하면 가짜 요청을 거절할 수 있어요. HttpOnly와 HTTPS는 쿠키를 훔쳐 가는 것을 막을 뿐, 쿠키가 함께 가는 것은 그대로예요."
  },
  {
    id: "info-processing-engineer-041", certId: "info-processing-engineer", day: 14, subject: "소프트웨어설계", status: "확인 중",
    question: "시험을 마친 아래 pay 함수에 결제 수단이 계속 늘어날 예정이다. 개방-폐쇄 원칙(OCP)에 맞게 바꾼 설계는?",
    code: "def pay(method, amount):\n    if method == \"card\":\n        ...  # 카드 결제\n    elif method == \"bank\":\n        ...  # 계좌 이체",
    choices: [
      "수단마다 함수를 따로 만들고, pay의 조건문이 알맞은 함수를 부른다",
      "pay는 넘겨받은 객체의 charge()만 부르고, 수단마다 클래스를 만든다",
      "pay를 부모 클래스로 옮기고, 수단마다 부모의 조건문에 갈래를 더한다",
      "글자 비교를 match 문으로 바꾸고, 수단마다 갈래를 하나씩 더한다"
    ],
    answer: 2,
    explain: "개방-폐쇄 원칙은 새 기능은 더할 수 있되 이미 있는 코드는 고치지 않게 하라는 뜻이에요. pay가 charge()만 부르면 새 수단은 클래스 하나를 더하는 것으로 끝나고 pay는 그대로예요. 함수를 따로 나누어도 조건문이 남아 있으면, 수단이 늘 때마다 pay를 고치고 다시 시험해야 해요."
  },
  {
    id: "info-processing-engineer-042", certId: "info-processing-engineer", day: 14, subject: "소프트웨어개발", status: "확인 중",
    question: "크기가 7(0번~6번 칸)인 빈 해시 테이블에 해시 함수 h(k) = k % 7을 사용한다. 충돌이 나면 바로 다음 칸으로 한 칸씩 옮겨 빈 칸을 찾는 선형 조사(끝에 닿으면 0번으로 순환)로 키 10, 17, 24, 11, 18을 차례로 넣을 때, 11과 18이 저장되는 칸 번호는?",
    code: null,
    choices: [
      "4번, 5번",
      "5번, 6번",
      "6번, 0번",
      "6번, 4번"
    ],
    answer: 3,
    explain: "10(3), 17(3→4), 24(3→4→5)가 차례로 3, 4, 5번 칸을 채워요. 이어서 11은 해시 값이 4이지만 4와 5가 차 있어서 6번 칸에 들어가고, 18도 해시 값이 4이지만 4, 5, 6이 모두 차 있어서 0번 칸으로 돌아가 저장돼요."
  },
  {
    id: "info-processing-engineer-043", certId: "info-processing-engineer", day: 15, subject: "데이터베이스구축", status: "확인 중",
    question: "직원 표에 (부서, 입사일) 순서로 B-트리 복합 인덱스 하나만 만들어 두었다. PostgreSQL 같은 관계형 데이터베이스에서 이 인덱스의 탐색 범위를 가장 효과적으로 줄일 수 있는 WHERE 조건은?",
    code: null,
    choices: [
      "WHERE 입사일 >= '2025-01-01'",
      "WHERE 부서 = '개발' AND 입사일 >= '2025-01-01'",
      "WHERE 부서 = '개발' OR 입사일 >= '2025-01-01'",
      "WHERE 입사일 BETWEEN '2025-01-01' AND '2025-12-31'"
    ],
    answer: 2,
    explain: "복합 B-트리 인덱스는 앞쪽 열(선두 열)인 부서로 먼저 정렬된 뒤 그 안에서 입사일로 정렬되어 있어요. 그래서 부서가 같음 조건으로 고정되고 입사일이 범위 조건일 때 필요한 구간만 빠르게 좁혀 읽어요. 선두 열이 빠진 입사일 단독 조건이나 OR 조건은 인덱스 범위를 크게 줄이기 어려워요."
  },
  {
    id: "info-processing-engineer-044", certId: "info-processing-engineer", day: 15, subject: "프로그래밍언어활용", status: "확인 중",
    question: "메모리에 페이지 프레임이 3개 있고 처음에는 비어 있다. 가장 오랫동안 사용하지 않은 페이지를 내보내는 LRU 방식으로 아래 순서대로 페이지를 참조할 때, 페이지 부재는 모두 몇 번 발생하는가?",
    code: "1 → 2 → 3 → 1 → 4 → 1 → 2 → 5",
    choices: [
      "6번",
      "5번",
      "7번",
      "8번"
    ],
    answer: 1,
    explain: "1, 2, 3에서 3번 부재가 나고 네 번째 1은 적중해 최근 사용으로 갱신돼요. 4가 올 때 가장 오래 안 쓴 2가 빠지고(4번), 여섯 번째 1은 적중해요. 이어서 2가 올 때 3이 빠지고(5번), 5가 올 때 4가 빠져(6번) 총 6번이에요. 먼저 들어온 1을 내보내는 FIFO로 계산하면 7번으로 틀려요."
  },
  {
    id: "info-processing-engineer-045", certId: "info-processing-engineer", day: 15, subject: "정보시스템구축관리", status: "확인 중",
    question: "갑이 중요한 계약서에 전자서명을 붙여 을에게 보냈다. 을은 받은 문서가 중간에 바뀌지 않았고 실제로 갑이 보낸 것이 맞는지 검증하려고 한다. 전자서명을 만들고 검증할 때 쓰는 키와, 이 과정이 보장하는 성질로 알맞은 것은?",
    code: null,
    choices: [
      "갑의 공개키로 서명하고 갑의 개인키로 검증 — 기밀성과 가용성",
      "을의 공개키로 서명하고 을의 개인키로 검증 — 기밀성과 무결성",
      "을의 개인키로 서명하고 갑의 공개키로 검증 — 가용성과 부인 방지",
      "갑의 개인키로 서명하고 갑의 공개키로 검증 — 무결성과 부인 방지"
    ],
    answer: 4,
    explain: "전자서명은 문서의 해시 값을 송신자(갑)만 가진 개인키로 암호화해 붙이고, 수신자(을)가 갑의 공개키로 풀어 해시를 대조해요. 갑의 공개키로 풀렸다는 것은 갑의 개인키로 만들었음을 뜻하므로 위변조 여부(무결성)와 보낸 사실의 부인 방지가 보장돼요. 문서 내용을 감추는 기밀성은 수신자 공개키나 대칭키 암호화로 따로 처리해요."
  },
  {
    id: "info-processing-engineer-046", certId: "info-processing-engineer", day: 16, subject: "소프트웨어설계", status: "확인 중",
    question: "모바일 앱이 주문 서버로 API 요청을 보냈는데 응답을 받기 직전 네트워크가 끊겼다. 앱이 같은 요청을 자동으로 한 번 더 보냈을 때, HTTP 표준(RFC 9110)의 멱등성 기준상 서버에 같은 작업이 중복 반영될 위험이 가장 큰 메서드는?",
    code: null,
    choices: [
      "GET",
      "PUT",
      "POST",
      "DELETE"
    ],
    answer: 3,
    explain: "멱등성은 같은 요청을 여러 번 보내도 한 번 보낸 것과 서버의 의도된 상태가 같음을 뜻해요. RFC 9110에서 GET, PUT, DELETE는 멱등 메서드로 정의되지만, 새 자원을 생성하는 POST는 멱등하지 않아 재전송 시 주문이 두 번 생길 수 있어요. 그래서 POST 재시도에는 멱등성 키 같은 중복 방지 장치를 따로 둬요."
  },
  {
    id: "info-processing-engineer-047", certId: "info-processing-engineer", day: 16, subject: "소프트웨어개발", status: "확인 중",
    question: "모듈의 호출 관계가 아래와 같고 지금은 '할인' 모듈만 완성되었다. 할인 모듈을 통합 테스트하려고 할 때 만들어야 하는 스텁(Stub)과 드라이버(Driver)의 수는?",
    code: "주문 ─┬─ 할인 ─┬─ 쿠폰\n      │        └─ 회원 등급\n      └─ 배송비",
    choices: [
      "스텁 1개, 드라이버 2개",
      "스텁 2개, 드라이버 1개",
      "스텁 3개, 드라이버 1개",
      "스텁 2개, 드라이버 0개"
    ],
    answer: 2,
    explain: "할인 모듈이 부르는 쿠폰과 회원 등급은 아직 없으니, 정해 둔 값을 돌려주는 스텁이 2개 필요해요. 할인을 부르는 주문도 아직 없으니, 대신 불러 줄 드라이버가 1개 필요해요. 배송비는 할인 모듈과 직접 주고받는 것이 없어서 이 시험에는 만들지 않아도 돼요."
  },
  {
    id: "info-processing-engineer-048", certId: "info-processing-engineer", day: 16, subject: "데이터베이스구축", status: "확인 중",
    question: "아래 점수 표에 다음 SQL을 실행했을 때, '서연' 행의 (r1, r2, r3) 값은?",
    code: "[점수]\n이름 | 점수\n민수 | 95\n지영 | 90\n현우 | 90\n서연 | 85\n유진 | 80\n\nSELECT 이름,\n       RANK() OVER (ORDER BY 점수 DESC) AS r1,\n       DENSE_RANK() OVER (ORDER BY 점수 DESC) AS r2,\n       ROW_NUMBER() OVER (ORDER BY 점수 DESC, 이름 ASC) AS r3\nFROM 점수;",
    choices: [
      "(4, 3, 4)",
      "(3, 3, 4)",
      "(4, 4, 4)",
      "(3, 4, 4)"
    ],
    answer: 1,
    explain: "지영과 현우가 90점으로 공동 2위예요. RANK는 동점 수만큼 다음 순위를 건너뛰어 서연이 4위이고, DENSE_RANK는 건너뛰지 않아 3위예요. ROW_NUMBER는 동점이어도 행마다 고유 번호를 매기므로 네 번째 행인 서연이 4예요."
  },
  {
    id: "info-processing-engineer-049", certId: "info-processing-engineer", day: 17, subject: "프로그래밍언어활용", status: "확인 중",
    question: "다음 Java 코드의 출력 결과는?",
    code: "class Parent {\n    int calc(int n) { return n + 10; }\n    int run(int n) { return calc(n) * 2; }\n}\nclass Child extends Parent {\n    @Override\n    int calc(int n) { return n + 3; }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Parent p = new Child();\n        System.out.print(p.run(5));\n    }\n}",
    choices: [
      "8",
      "13",
      "30",
      "16"
    ],
    answer: 4,
    explain: "변수 p의 자료형은 Parent이지만 실제 생성된 객체는 Child예요. p.run(5)는 부모의 run을 실행하고, 그 안에서 호출한 calc(5)는 실행 시점의 실제 객체인 Child의 오버라이딩 메서드로 연결되어 5 + 3 = 8을 돌려줘요. 따라서 8 × 2 = 16이고, 30은 컴파일 시점 자료형인 Parent의 calc를 썼다고 착각한 값이에요."
  },
  {
    id: "info-processing-engineer-050", certId: "info-processing-engineer", day: 17, subject: "정보시스템구축관리", status: "확인 중",
    question: "작업 A가 끝난 뒤 작업 B를 이어서 진행한다. PERT 기법으로 각 작업의 기대 기간을 (낙관치 + 4 × 기대치 + 비관치) ÷ 6으로 계산할 때, 두 작업을 모두 마치는 데 걸리는 총 기대 기간은?",
    code: "작업 | 낙관치 | 기대치 | 비관치\nA    | 4일    | 6일    | 14일\nB    | 3일    | 8일    | 19일",
    choices: [
      "14일",
      "16일",
      "17일",
      "18일"
    ],
    answer: 2,
    explain: "A의 기대 기간은 (4 + 24 + 14) ÷ 6 = 7일이고, B의 기대 기간은 (3 + 32 + 19) ÷ 6 = 9일이에요. 두 작업이 차례로 이어지므로 총 16일이에요. 세 값을 똑같은 비중으로 평균 내면 18일, 기대치만 더하면 14일로 틀려요."
  },
  {
    id: "info-processing-engineer-051", certId: "info-processing-engineer", day: 17, subject: "소프트웨어설계", status: "확인 중",
    question: "상황 (가)와 (나)에 가장 알맞은 구조 디자인 패턴을 차례로 짝지은 것은?",
    code: "(가) 주문 화면이 재고, 결제, 배송, 포인트 네 하위 시스템을 직접 순서대로 부르니 코드가 복잡해졌다. 단순한 창구 클래스 하나만 부르도록 감싸고 싶다.\n(나) 외부 회사가 만든 배송 라이브러리의 메서드 이름과 매개변수가 우리 시스템 인터페이스와 달라 그대로 쓸 수 없다. 중간 변환 클래스를 두고 싶다.",
    choices: [
      "(가) 어댑터(Adapter), (나) 퍼사드(Facade)",
      "(가) 퍼사드(Facade), (나) 어댑터(Adapter)",
      "(가) 데코레이터(Decorator), (나) 프록시(Proxy)",
      "(가) 브리지(Bridge), (나) 컴포지트(Composite)"
    ],
    answer: 2,
    explain: "퍼사드는 복잡한 여러 하위 시스템 앞에 단순한 통합 창구를 세워 호출 측 부담을 줄여요. 어댑터는 기존 클래스의 코드를 고치지 않고 서로 맞지 않는 인터페이스를 변환해 연결할 때 써요."
  },
  {
    id: "info-processing-engineer-052", certId: "info-processing-engineer", day: 18, subject: "소프트웨어개발", status: "확인 중",
    question: "할인 규칙은 '10,000원 미만 0%, 10,000원 이상 50,000원 미만 5%, 50,000원 이상 10%'이다. 아래 코드의 경계 오류를 반드시 드러낼 수 있는 시험 값 묶음은? (금액은 1원 단위 정수)",
    code: "def discount(amount):\n    if amount > 50000:\n        return 10\n    if amount >= 10000:\n        return 5\n    return 0",
    choices: [
      "5,000원, 25,000원, 75,000원",
      "9,999원, 10,000원, 49,999원, 50,001원",
      "9,999원, 10,000원, 49,999원, 50,000원",
      "10,001원, 30,000원, 49,999원, 60,000원"
    ],
    answer: 3,
    explain: "코드에서 50,000원 이상을 >로 잘못 써서 정확히 50,000원일 때 10%가 아니라 5%가 나와요. 각 구간의 양 끝 경계값인 9,999원, 10,000원, 49,999원, 50,000원을 포함해야 이 오류를 바로 잡을 수 있어요. 50,001원은 10%가 나와 오류가 숨어요."
  },
  {
    id: "info-processing-engineer-053", certId: "info-processing-engineer", day: 18, subject: "데이터베이스구축", status: "확인 중",
    question: "데이터 X에 대해 트랜잭션들이 아래 순서로 잠금을 요청한다. 잠금은 트랜잭션이 커밋될 때까지 유지된다. 대기 상태에 빠지는 트랜잭션을 모두 고른 것은? (S는 공유 잠금, X는 배타 잠금)",
    code: "시각 1: T1이 데이터 X에 공유 잠금(S) 획득\n시각 2: T2가 데이터 X에 공유 잠금(S) 요청\n시각 3: T3이 데이터 X에 배타 잠금(X) 요청\n시각 4: T1, T2 모두 아직 커밋하지 않음",
    choices: [
      "T3",
      "T2, T3",
      "T1, T3",
      "대기하는 트랜잭션 없음"
    ],
    answer: 1,
    explain: "공유 잠금(S)은 읽기용이라 다른 트랜잭션의 공유 잠금과 함께 잡을 수 있어 T2는 바로 획득해요. 배타 잠금(X)은 쓰기용이라 공유 잠금이 하나라도 걸려 있으면 충돌하므로 T3은 T1과 T2가 끝날 때까지 기다려야 해요."
  },
  {
    id: "info-processing-engineer-054", certId: "info-processing-engineer", day: 18, subject: "프로그래밍언어활용", status: "확인 중",
    question: "메모리에 빈 구역이 순서대로 150KB, 400KB, 220KB, 500KB, 260KB 남아 있다. 크기 200KB인 새 프로세스를 배치할 때, 최초 적합(First Fit), 최적 적합(Best Fit), 최악 적합(Worst Fit)이 고르는 구역을 차례로 쓴 것은?",
    code: null,
    choices: [
      "150KB, 220KB, 500KB",
      "400KB, 260KB, 500KB",
      "400KB, 500KB, 220KB",
      "400KB, 220KB, 500KB"
    ],
    answer: 4,
    explain: "200KB 이상인 구역만 쓸 수 있으므로 150KB는 건너뛰어요. 최초 적합은 처음 만나는 400KB, 최적 적합은 남는 조각이 가장 작은 220KB, 최악 적합은 가장 큰 구역인 500KB를 골라요."
  },
  {
    id: "info-processing-engineer-055", certId: "info-processing-engineer", day: 19, subject: "정보시스템구축관리", status: "확인 중",
    question: "같은 2TB 디스크 4대로 RAID 5 저장 장치를 구성했다. 실제로 데이터를 저장할 수 있는 총 가용 용량과, 데이터 손실 없이 동시에 버틸 수 있는 최대 고장 디스크 수는?",
    code: null,
    choices: [
      "8TB, 0대",
      "4TB, 2대",
      "6TB, 1대",
      "4TB, 1대"
    ],
    answer: 3,
    explain: "RAID 5는 패리티(복구용 오류 정보)를 디스크들에 나누어 저장하며 전체에서 디스크 1대 분량의 공간을 패리티로 써요. 그래서 가용 용량은 (4 - 1) × 2TB = 6TB이고 디스크 1대가 고장 나도 복구할 수 있어요. 8TB·0대는 RAID 0, 4TB·2대는 RAID 6의 특징이에요."
  },
  {
    id: "info-processing-engineer-056", certId: "info-processing-engineer", day: 19, subject: "소프트웨어설계", status: "확인 중",
    question: "대용량 텍스트 로그를 매일 수집해 '압축 해제 → 개인정보 마스킹 → 형식 변환 → 집계 저장' 네 단계를 차례로 거쳐 처리한다. 각 단계는 이전 단계의 출력을 입력으로 받아 독립적으로 동작하며, 나중에 새 변환 단계를 중간에 끼워 넣기도 쉬워야 한다. 가장 알맞은 아키텍처 패턴은?",
    code: null,
    choices: [
      "파이프-필터(Pipe-Filter) 패턴",
      "브로커(Broker) 패턴",
      "모델-뷰-컨트롤러(MVC) 패턴",
      "피어 투 피어(P2P) 패턴"
    ],
    answer: 1,
    explain: "파이프-필터 패턴은 독립된 처리기(필터)들을 데이터 통로(파이프)로 이어 스트림 데이터를 단계별로 변환해요. 필터끼리 내부 구현을 몰라도 되므로 단계를 추가하거나 순서를 바꾸기 쉬워요. MVC는 사용자 화면과 데이터·제어를 나누는 대화형 앱에 더 알맞아요."
  },
  {
    id: "info-processing-engineer-057", certId: "info-processing-engineer", day: 19, subject: "소프트웨어개발", status: "확인 중",
    question: "배열로 표현한 최대 힙 [90, 75, 80, 50, 60, 70, 30](인덱스 1부터 시작)에서 루트 노드 90을 삭제하고, 마지막 원소를 루트로 올린 뒤 최대 힙 성질을 복구한 결과 배열은?",
    code: null,
    choices: [
      "[80, 75, 30, 50, 60, 70]",
      "[75, 60, 80, 50, 30, 70]",
      "[80, 75, 70, 50, 60, 30]",
      "[75, 80, 50, 60, 70, 30]"
    ],
    answer: 3,
    explain: "마지막 원소 30을 루트로 올린 뒤 두 자식 75와 80 중 더 큰 80과 자리를 바꿔 [80, 75, 30, 50, 60, 70]이 돼요. 내려온 30(3번 자리)은 자신의 왼쪽 자식 70(6번 자리)보다 작으므로 한 번 더 바꿔 [80, 75, 70, 50, 60, 30]으로 끝나요. 한 단계만 바꾸고 멈추면 힙 조건이 깨져요."
  },
  {
    id: "info-processing-engineer-058", certId: "info-processing-engineer", day: 20, subject: "데이터베이스구축", status: "확인 중",
    question: "정규화되지 않은 아래 수강 표에서 '김철수 학생이 유일하게 신청했던 AI개론 강좌의 수강을 취소해 해당 행을 지웠더니, AI개론의 강의실 정보까지 DB에서 함께 사라졌다.' 이 문제에 해당하는 이상 현상과 이를 해결하는 표 분리 방법으로 알맞은 것은?",
    code: "수강(학번, 학생명, 강좌코드, 강좌명, 강의실)",
    choices: [
      "갱신 이상 — 학생 표, 강좌 표, 수강 표로 분리한다",
      "삭제 이상 — 학생 표, 강좌 표, 수강 표로 분리한다",
      "삽입 이상 — 수강 표의 기본키에 강의실 열을 추가한다",
      "삭제 이상 — 수강 표의 기본키에 강의실 열을 추가한다"
    ],
    answer: 2,
    explain: "한 행을 지울 때 의도하지 않은 다른 개체(강좌와 강의실) 정보까지 함께 사라지는 현상이 삭제 이상이에요. 학생, 강좌, 수강으로 표를 나누어 두면 수강 내역을 지워도 강좌 표의 강의실 정보는 그대로 남아요. 기본키에 강의실을 추가해도 수강 행이 지워지면 강좌 정보가 사라지는 문제는 해결되지 않아요."
  },
  {
    id: "info-processing-engineer-059", certId: "info-processing-engineer", day: 20, subject: "프로그래밍언어활용", status: "확인 중",
    question: "한 사무실의 단일 서브넷에 PC 61대와 라우터 인터페이스 2개(총 63개의 호스트 IP 주소)를 배정하려고 한다. 네트워크 주소와 브로드캐스트 주소를 제외하고 남는 IP 주소가 가장 적도록 고른 서브넷 마스크는?",
    code: null,
    choices: [
      "255.255.255.128 (/25)",
      "255.255.255.192 (/26)",
      "255.255.255.224 (/27)",
      "255.255.255.0 (/24)"
    ],
    answer: 1,
    explain: "/26은 전체 64개 주소 중 네트워크와 브로드캐스트 2개를 빼면 62개만 쓸 수 있어 63개에 1개가 부족해요. 따라서 128 - 2 = 126개를 쓸 수 있는 /25(255.255.255.128)가 조건을 만족하면서 낭비가 가장 적어요. /24는 254개로 낭비가 더 커요."
  },
  {
    id: "info-processing-engineer-060", certId: "info-processing-engineer", day: 20, subject: "정보시스템구축관리", status: "확인 중",
    question: "역할 기반 접근 통제(RBAC)를 쓰는 회사에서 영업팀장 지영이 재무팀의 팀원으로 옮긴다. 지영에게 재무팀 일에 필요한 권한만 남기는 방법은?",
    code: "역할   | 권한\n영업   | 고객 조회, 주문 등록\n팀장   | 휴가 승인\n재무   | 환불 승인\n\n지영의 역할: 영업, 팀장\n지영에게 직접 붙인 권한: 할인율 변경 (영업 일을 하려고 받음)",
    choices: [
      "영업 역할을 빼고, 재무 역할을 더한다",
      "영업과 팀장 역할을 빼고, 재무 역할을 더한다",
      "영업 역할의 권한을 모두 지우고, 재무 역할을 더한다",
      "두 역할과 할인율 변경을 빼고, 재무 역할을 더한다"
    ],
    answer: 4,
    explain: "역할을 빼면 그 역할에 묶인 권한이 한꺼번에 없어져요. 하지만 할인율 변경은 역할이 아니라 지영에게 직접 붙어 있어서 따로 빼야 해요. 영업 역할의 권한 자체를 지우면 남아 있는 영업팀 직원들까지 일을 못 하게 돼요. 그래서 권한은 되도록 역할에만 묶어 두는 것이 좋아요."
  }
];
