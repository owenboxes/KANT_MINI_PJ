// 11~20일 차 (난이도 중). 직접 만든 문제예요. 칸 설명은 index.js에 있어요.
// 검증(정답을 가리고 풀기, 해설 확인)을 통과하면 status를 "확인 완료"로 바꿔요.
export default [
  {
    id: "computer-system-engineer-031", certId: "computer-system-engineer", day: 11, subject: "운영체제 및 시스템 소프트웨어", status: "확인 완료",
    question: "시각 0에 프로세스 P1, P2, P3이 이 순서로 준비 큐에 도착했다. 시간 할당량이 2인 라운드 로빈(RR) 스케줄링으로 실행할 때, P2의 완료 시각과 전체 문맥 교환 횟수(프로세스가 다른 프로세스로 바뀐 횟수)는?",
    code: "프로세스 | 실행 시간\nP1       | 5\nP2       | 3\nP3       | 4",
    choices: [
      "완료 시각 9, 문맥 교환 6회",
      "완료 시각 9, 문맥 교환 7회",
      "완료 시각 11, 문맥 교환 6회",
      "완료 시각 8, 문맥 교환 5회"
    ],
    answer: 1,
    explain: "실행 순서는 P1(0~2) → P2(2~4) → P3(4~6) → P1(6~8) → P2(8~9 완료) → P3(9~11 완료) → P1(11~12 완료)예요. 그래서 P2는 시각 9에 끝나고, 실행 주체가 바뀐 횟수는 모두 6회예요. 총 구간 수인 7을 문맥 교환 횟수로 세지 않도록 주의해요."
  },
  {
    id: "computer-system-engineer-032", certId: "computer-system-engineer", day: 11, subject: "컴퓨터 구조", status: "확인 완료",
    question: "32비트 바이트 주소를 쓰는 컴퓨터에 전체 크기 32KB, 블록 크기 64바이트인 4-way 집합 연관 캐시가 있다. 주소를 태그 / 집합 인덱스 / 블록 오프셋으로 나누면 각각 몇 비트인가?",
    code: null,
    choices: [
      "20 / 6 / 6",
      "19 / 7 / 6",
      "17 / 9 / 6",
      "19 / 6 / 7"
    ],
    answer: 2,
    explain: "블록 64바이트를 가리키는 오프셋은 6비트예요. 전체 블록 수는 32KB ÷ 64B = 512개이고 4개씩 한 집합으로 묶으므로 집합 수는 512 ÷ 4 = 128개(7비트)예요. 나머지 32 - 7 - 6 = 19비트가 태그예요. 17/9/6은 4-way를 나누지 않고 직접 사상처럼 계산한 오답이에요."
  },
  {
    id: "computer-system-engineer-033", certId: "computer-system-engineer", day: 11, subject: "컴퓨터 프로그래밍", status: "확인 완료",
    question: "다음 C 구조체의 sizeof(struct Packet) 값은? (char는 1바이트·1바이트 정렬, int는 4바이트·4바이트 정렬 기준)",
    code: "struct Packet {\n    char type;\n    int length;\n    char flag;\n};",
    choices: [
      "6바이트",
      "8바이트",
      "9바이트",
      "12바이트"
    ],
    answer: 4,
    explain: "type(0번) 뒤에 int 정렬(4의 배수)을 맞추려 3바이트 패딩이 들어가고 length가 4~7번을 차지해요. 이어서 flag가 8번에 놓인 뒤, 구조체 배열에서도 다음 원소의 length가 4의 배수 위치에 오도록 전체 크기를 가장 큰 정렬 단위(4)의 배수로 맞춰 3바이트 끝 패딩이 붙어 12바이트가 돼요."
  },
  {
    id: "computer-system-engineer-034", certId: "computer-system-engineer", day: 12, subject: "디지털 회로 및 데이터 통신", status: "확인 완료",
    question: "3변수 논리 함수 F(A, B, C) = Σm(0, 2, 4, 5, 6)을 카르노 맵으로 가장 간단히 줄인 곱의 합(SOP) 식은? (m(0)은 A'B'C', m(5)는 AB'C이다)",
    code: null,
    choices: [
      "C' + A·B'",
      "C' + A·B",
      "B' + A·C'",
      "C' + A'·B'"
    ],
    answer: 1,
    explain: "최소항 0(000), 2(010), 4(100), 6(110)은 모두 C=0인 네 칸이라 하나로 묶여 C'이 돼요. 남은 5(101)는 이웃한 4(100)와 두 칸으로 묶여 C가 사라지고 A·B'이 되므로 전체 식은 C' + A·B'예요."
  },
  {
    id: "computer-system-engineer-035", certId: "computer-system-engineer", day: 12, subject: "운영체제 및 시스템 소프트웨어", status: "확인 완료",
    question: "32비트 가상 주소를 쓰는 시스템에서 페이지 크기는 4KB이고 페이지 테이블 항목(PTE) 하나는 8바이트이다. 안쪽 페이지 테이블 하나가 정확히 한 페이지(4KB)에 들어가도록 2단계 페이지 테이블을 구성할 때, 가상 주소의 바깥 인덱스 / 안쪽 인덱스 / 오프셋 비트 수는?",
    code: null,
    choices: [
      "10 / 10 / 12",
      "12 / 8 / 12",
      "11 / 9 / 12",
      "11 / 10 / 11"
    ],
    answer: 3,
    explain: "페이지 크기 4KB = 2¹²이므로 오프셋은 12비트예요. 한 페이지(4,096바이트)에 8바이트 항목이 512개(= 2⁹) 들어가므로 안쪽 인덱스는 9비트이고, 남은 32 - 12 - 9 = 11비트가 바깥 인덱스예요. 항목 크기를 4바이트로 착각하면 10/10/12로 틀려요."
  },
  {
    id: "computer-system-engineer-036", certId: "computer-system-engineer", day: 12, subject: "컴퓨터 구조", status: "확인 완료",
    question: "캐시에서 같은 변수를 반복문으로 수만 번 갱신하는 프로그램이 돌고 있다. 메모리 버스 트래픽을 가장 크게 줄이는 캐시 쓰기 정책과, 이 정책에서 캐시 블록을 교체할 때 추가로 확인해야 하는 정보는?",
    code: null,
    choices: [
      "Write-Through — 유효 비트(Valid Bit)",
      "Write-Back — 더티 비트(Dirty Bit)",
      "Write-Through — 더티 비트(Dirty Bit)",
      "Write-Back — 참조 비트(Reference Bit)"
    ],
    answer: 2,
    explain: "Write-Back(나중 쓰기)은 캐시에서만 값을 고치고 블록이 캐시에서 밀려날 때 한 번만 메모리에 반영하므로 반복 수정 시 버스 트래픽이 크게 줄어요. 이때 실제로 수정된 블록만 메모리에 쓰기 위해 더티 비트를 확인해요. Write-Through는 매번 메모리에 바로 써서 트래픽이 커져요."
  },
  {
    id: "computer-system-engineer-037", certId: "computer-system-engineer", day: 13, subject: "컴퓨터 프로그래밍", status: "확인 완료",
    question: "다음 C 코드의 출력 결과는?",
    code: "void swap_ptr(int **a, int **b) {\n    int *tmp = *a;\n    *a = *b;\n    *b = tmp;\n}\nint main(void) {\n    int x = 10, y = 25;\n    int *p = &x, *q = &y;\n    swap_ptr(&p, &q);\n    *p += 5;\n    printf(\"%d %d %d %d\", x, y, *p, *q);\n    return 0;\n}",
    choices: [
      "15 25 15 25",
      "15 25 25 15",
      "30 10 30 10",
      "10 30 30 10"
    ],
    answer: 4,
    explain: "swap_ptr에 포인터 변수 p와 q의 주소를 넘겼으므로 p가 y를, q가 x를 가리키도록 바뀌어요. 그 뒤 *p += 5는 y의 값을 25에서 30으로 올리고 x는 10 그대로예요. 따라서 x, y, *p, *q는 차례로 10, 30, 30, 10이에요."
  },
  {
    id: "computer-system-engineer-038", certId: "computer-system-engineer", day: 13, subject: "디지털 회로 및 데이터 통신", status: "확인 완료",
    question: "전가산기(Full Adder)의 입력 (A, B, Cin)이 (가) (1, 1, 0)일 때와 (나) (1, 1, 1)일 때의 출력 (합 S, 자리올림 Cout)을 차례로 짝지은 것은?",
    code: null,
    choices: [
      "(가) (0, 1), (나) (1, 1)",
      "(가) (1, 1), (나) (0, 1)",
      "(가) (0, 1), (나) (0, 1)",
      "(가) (1, 0), (나) (1, 1)"
    ],
    answer: 1,
    explain: "전가산기는 세 입력 비트의 합을 2진수로 나타내어 아래 자리를 S, 위 자리를 Cout으로 내보내요. 1 + 1 + 0 = 2(10₂)이므로 (0, 1)이고, 1 + 1 + 1 = 3(11₂)이므로 (1, 1)이에요."
  },
  {
    id: "computer-system-engineer-039", certId: "computer-system-engineer", day: 13, subject: "운영체제 및 시스템 소프트웨어", status: "확인 완료",
    question: "서버의 프로그램 20개가 같은 암호화 라이브러리를 정적 링킹으로 쓴다. 라이브러리 코드는 3MB이고, 이를 뺀 프로그램 코드는 하나마다 2MB이다. 모두 동적 링킹으로 바꾸면 디스크에서 줄어드는 양과, 그 뒤 라이브러리의 취약점을 고칠 때 바꿔야 하는 파일 수는? (라이브러리 코드 전체가 들어가고, 다른 크기 차이는 없다고 본다)",
    code: null,
    choices: [
      "57MB, 20개",
      "57MB, 1개",
      "60MB, 1개",
      "43MB, 20개"
    ],
    answer: 2,
    explain: "정적 링킹은 실행 파일마다 라이브러리 코드를 복사해 넣으므로 (2 + 3) × 20 = 100MB예요. 동적 링킹은 라이브러리 파일 하나를 함께 쓰므로 2 × 20 + 3 = 43MB라서 57MB가 줄어요. 취약점도 공유 라이브러리 파일(.so, .dll) 하나만 바꾸고 프로그램을 다시 켜면 반영돼요."
  },
  {
    id: "computer-system-engineer-040", certId: "computer-system-engineer", day: 14, subject: "컴퓨터 구조", status: "확인 완료",
    question: "메모리와 레지스터 상태가 아래와 같다. 피연산자 주소 필드가 100인 직접 주소 지정, 피연산자 주소 필드가 100인 간접 주소 지정, 기준 주소가 200이고 인덱스 레지스터 R1을 쓰는 인덱스 주소 지정으로 각각 읽어 오는 값을 차례로 쓴 것은?",
    code: "메모리 주소 | 저장된 값     레지스터 R1 = 5\n100         | 200\n200         | 350\n205         | 420\n350         | 500",
    choices: [
      "100, 200, 350",
      "200, 500, 420",
      "200, 350, 420",
      "200, 350, 500"
    ],
    answer: 3,
    explain: "직접 주소 지정은 주소 100의 값인 200을 그대로 읽어요. 간접 주소 지정은 주소 100에 든 200을 다시 주소로 삼아 200번지의 값 350을 읽어요. 인덱스 주소 지정은 기준 주소 200에 R1(5)을 더한 205번지의 값 420을 읽어요."
  },
  {
    id: "computer-system-engineer-041", certId: "computer-system-engineer", day: 14, subject: "컴퓨터 프로그래밍", status: "확인 완료",
    question: "크기가 5(0~4번 칸)이고 공백과 포화를 구별하려 1칸을 비워 두는 원형 배열 큐가 있다. 처음에 front = 0, rear = 0에서 시작해 삽입 3번, 삭제 2번, 삽입 2번을 차례로 수행했다(삽입 시 rear = (rear + 1) % 5, 삭제 시 front = (front + 1) % 5). 수행 후 (front, rear, 현재 원소 수)는?",
    code: null,
    choices: [
      "(2, 0, 2)",
      "(2, 4, 3)",
      "(3, 0, 3)",
      "(2, 0, 3)"
    ],
    answer: 4,
    explain: "삽입 3번으로 rear가 3이 되고, 삭제 2번으로 front가 2가 돼요. 이어서 삽입 2번을 하면 rear는 4를 거쳐 (4 + 1) % 5 = 0으로 순환해요. 원소 수는 (rear - front + 5) % 5 = (0 - 2 + 5) % 5 = 3개예요."
  },
  {
    id: "computer-system-engineer-042", certId: "computer-system-engineer", day: 14, subject: "디지털 회로 및 데이터 통신", status: "확인 완료",
    question: "초기 출력 Q = 0인 JK 플립플롭에 클록마다 (J, K) 입력을 (1, 0) → (1, 1) → (0, 0) → (1, 1) → (0, 1) 순서로 넣었다. 각 클록 뒤 출력 Q의 변화를 차례로 쓴 것은?",
    code: null,
    choices: [
      "1 → 0 → 0 → 1 → 0",
      "1 → 1 → 1 → 0 → 0",
      "0 → 1 → 1 → 0 → 1",
      "1 → 0 → 1 → 0 → 0"
    ],
    answer: 1,
    explain: "JK 플립플롭은 (0,0) 유지, (0,1) 리셋(0), (1,0) 셋(1), (1,1) 반전(토글)으로 동작해요. 0에서 시작해 셋(1) → 반전(0) → 유지(0) → 반전(1) → 리셋(0) 순으로 바뀌어요."
  },
  {
    id: "computer-system-engineer-043", certId: "computer-system-engineer", day: 15, subject: "운영체제 및 시스템 소프트웨어", status: "확인 완료",
    question: "트랙 번호가 0~199인 디스크에서 현재 헤드는 50번에 있고 번호가 작아지는 방향(0번 쪽)으로 이동 중이다. 대기 중인 요청이 20, 90, 40, 130, 10일 때, 한쪽 끝(0번 트랙)까지 훑은 뒤 방향을 바꾸는 SCAN 스케줄링의 총 이동 거리는? (새 요청은 없다)",
    code: null,
    choices: [
      "160",
      "170",
      "180",
      "240"
    ],
    answer: 3,
    explain: "헤드는 50 → 40 → 20 → 10을 처리한 뒤 0번 끝까지 갔다가 되돌아와 90 → 130을 처리해요. 총 이동 거리는 (50 - 0) + (130 - 0) = 180이에요. 0번 끝까지 가지 않고 10번에서 바로 꺾는 방식은 LOOK이며 그때는 160이 돼요."
  },
  {
    id: "computer-system-engineer-044", certId: "computer-system-engineer", day: 15, subject: "컴퓨터 구조", status: "확인 완료",
    question: "같은 프로그램(명령어 10억 개)을 두 CPU에서 실행할 때의 조건이 아래와 같다. 어느 CPU가 얼마나 더 빠른가?",
    code: "CPU A | 클록 주파수 4GHz | 평균 CPI 2.0\nCPU B | 클록 주파수 3GHz | 평균 CPI 1.2",
    choices: [
      "CPU A가 0.1초 더 빠르다",
      "CPU B가 0.1초 더 빠르다",
      "CPU B가 0.2초 더 빠르다",
      "두 CPU의 실행 시간이 같다"
    ],
    answer: 2,
    explain: "CPU 실행 시간은 (명령어 수 × CPI) ÷ 클록 주파수예요. CPU A는 20억 ÷ 40억 = 0.5초, CPU B는 12억 ÷ 30억 = 0.4초로 CPU B가 0.1초 더 빨라요. 클록 주파수가 높다고 CPI를 따지지 않으면 실행 시간을 잘못 판단해요."
  },
  {
    id: "computer-system-engineer-045", certId: "computer-system-engineer", day: 15, subject: "컴퓨터 프로그래밍", status: "확인 완료",
    question: "중복 계산을 피하려 딕셔너리 memo를 둔 다음 파이썬 코드의 출력 결과는?",
    code: "calls = 0\nmemo = {}\ndef fib(n):\n    global calls\n    calls += 1\n    if n in memo:\n        return memo[n]\n    if n < 2:\n        return n\n    memo[n] = fib(n - 1) + fib(n - 2)\n    return memo[n]\n\nprint(fib(5), calls)",
    choices: [
      "5 15",
      "5 6",
      "8 9",
      "5 9"
    ],
    answer: 4,
    explain: "fib(5) → fib(4) → fib(3) → fib(2) → fib(1), fib(0)으로 6번 불리고, 2 이상의 결과는 memo에 저장돼요. 그 뒤 fib(3) 안의 fib(1)은 n < 2라서, fib(4) 안의 fib(2)와 fib(5) 안의 fib(3)은 memo에 있어서 바로 값을 돌려줘요. 이 3번도 호출이므로 총 9번이에요. 메모이제이션이 없을 때의 15번보다 크게 줄어요."
  },
  {
    id: "computer-system-engineer-046", certId: "computer-system-engineer", day: 16, subject: "디지털 회로 및 데이터 통신", status: "확인 완료",
    question: "대역폭이 4kHz인 통신 채널의 신호 대 잡음비(SNR, 배수 기준)는 63배이다. 대역폭은 그대로 두고 이론상 최대 전송 속도를 1.5배로 올리려면 SNR은 몇 배여야 하는가? (샤논 공식 C = B × log₂(1 + SNR))",
    code: null,
    choices: [
      "511배",
      "약 95배",
      "126배",
      "255배"
    ],
    answer: 1,
    explain: "지금은 log₂(1 + 63) = 6이라 4,000 × 6 = 24kbps예요. 1.5배인 36kbps가 되려면 log₂(1 + SNR) = 9여야 하므로 SNR은 2⁹ - 1 = 511배예요. 속도는 로그로 늘어서 SNR을 1.5배인 약 95배로 올려도 약 26kbps에 그쳐요."
  },
  {
    id: "computer-system-engineer-047", certId: "computer-system-engineer", day: 16, subject: "운영체제 및 시스템 소프트웨어", status: "확인 완료",
    question: "아래 페이지 참조 열을 선입선출(FIFO) 방식으로 처리할 때, 메모리 프레임을 3개에서 4개로 늘렸더니 페이지 부재 횟수가 어떻게 변하는가? (처음 프레임은 비어 있다)",
    code: "1 → 2 → 3 → 4 → 1 → 2 → 5 → 1 → 2 → 3 → 4 → 5",
    choices: [
      "10번에서 9번으로 줄어든다",
      "9번에서 8번으로 줄어든다",
      "9번에서 10번으로 늘어난다",
      "10번에서 10번으로 변하지 않는다"
    ],
    answer: 3,
    explain: "3프레임에서는 9번 부재가 나지만, 4프레임에서는 5가 들어올 때 가장 먼저 들어온 1이 밀려나 뒤의 1, 2, 3, 4, 5가 연달아 부재를 일으켜 10번으로 늘어나요. 프레임을 늘렸는데 부재가 증가하는 이 현상을 벨라디(Belady) 이상 현상이라고 하며 LRU나 OPT에서는 생기지 않아요."
  },
  {
    id: "computer-system-engineer-048", certId: "computer-system-engineer", day: 16, subject: "컴퓨터 구조", status: "확인 완료",
    question: "CPU 가는 메모리를 LOAD와 STORE로만 읽고 쓰며, 덧셈은 레지스터끼리만 하고, 명령어는 모두 4바이트이다. 메모리에 있는 A와 B를 더해 메모리의 C에 넣는 코드를 가장 짧게 짰다. 이 설계 방식의 이름과 코드의 크기는?",
    code: null,
    choices: [
      "CISC, 12바이트",
      "RISC, 16바이트",
      "CISC, 16바이트",
      "RISC, 12바이트"
    ],
    answer: 2,
    explain: "메모리 접근을 LOAD와 STORE로만 하고 명령어 길이를 똑같이 맞춘 방식은 RISC예요. A 읽기, B 읽기, 더하기, C에 쓰기로 명령어 4개가 필요해 4 × 4 = 16바이트예요. CISC는 메모리 값을 바로 더하는 명령이 있어 명령어 수가 줄지만, 길이가 제각각이라 해독이 복잡해요."
  },
  {
    id: "computer-system-engineer-049", certId: "computer-system-engineer", day: 17, subject: "컴퓨터 프로그래밍", status: "확인 완료",
    question: "비어 있는 이진 탐색 트리(BST)에 값 40, 20, 60, 10, 35, 50, 30을 이 순서대로 삽입했다. 완성된 트리를 전위 순회(루트 → 왼쪽 → 오른쪽)한 결과는?",
    code: null,
    choices: [
      "10, 20, 30, 35, 40, 50, 60",
      "40, 20, 10, 30, 35, 60, 50",
      "10, 30, 35, 20, 50, 60, 40",
      "40, 20, 10, 35, 30, 60, 50"
    ],
    answer: 4,
    explain: "40이 루트이고 왼쪽에 20(왼쪽 10, 오른쪽 35 → 35의 왼쪽 30), 오른쪽에 60(왼쪽 50)이 달려요. 전위 순회는 루트를 먼저 방문하므로 40, 20, 10, 35, 30, 60, 50이에요. 오름차순인 10, 20, 30, 35, 40, 50, 60은 중위 순회 결과예요."
  },
  {
    id: "computer-system-engineer-050", certId: "computer-system-engineer", day: 17, subject: "디지털 회로 및 데이터 통신", status: "확인 완료",
    question: "프레임 순서 번호에 4비트(0~15번)를 사용하는 데이터 링크 프로토콜이다. 이전 프레임과 새 프레임의 순서 번호가 겹쳐 혼동되는 일을 막기 위한 선택적 재전송(Selective Repeat) ARQ의 최대 송신 윈도 크기와, Go-Back-N ARQ의 최대 송신 윈도 크기를 차례로 쓴 것은?",
    code: null,
    choices: [
      "8, 15",
      "15, 16",
      "8, 16",
      "15, 8"
    ],
    answer: 1,
    explain: "순서 번호가 m비트일 때 선택적 재전송은 송신·수신 윈도 크기가 같아 절반인 2^(m-1) = 8까지 쓸 수 있어요. Go-Back-N은 수신 윈도가 1이므로 최대 2^m - 1 = 15까지 쓸 수 있고, 16을 쓰면 전체 확인응답이 유실됐을 때 재전송과 새 프레임의 0번을 구별하지 못해요."
  },
  {
    id: "computer-system-engineer-051", certId: "computer-system-engineer", day: 17, subject: "운영체제 및 시스템 소프트웨어", status: "확인 완료",
    question: "컴파일러가 아래 세 프로그램 오류를 각각 처음 검출하는 프론트엔드 단계를 순서대로 짝지은 것은?",
    code: "사례 (가): 식별자에 허용되지 않는 기호 `price@1`을 변수 이름으로 사용함\n사례 (나): 조건문 `if (x > 0`에서 닫는 괄호 `)`를 빠뜨림\n사례 (다): 선언하지 않은 변수 `total`을 수식에서 사용하거나 정수 변수에 문자열을 대입함",
    choices: [
      "(가) 구문 분석, (나) 어휘 분석, (다) 의미 분석",
      "(가) 어휘 분석, (나) 의미 분석, (다) 구문 분석",
      "(가) 어휘 분석, (나) 구문 분석, (다) 의미 분석",
      "(가) 의미 분석, (나) 구문 분석, (다) 어휘 분석"
    ],
    answer: 3,
    explain: "어휘 분석(스캐너)은 문자를 토큰으로 쪼개며 잘못된 기호 토큰을 잡아요. 구문 분석(파서)은 문법 트리를 만들며 괄호 누락 같은 문법 오류를 잡고, 의미 분석은 심볼 테이블과 자료형 규칙을 대조해 미선언 변수나 형 불일치를 검출해요."
  },
  {
    id: "computer-system-engineer-052", certId: "computer-system-engineer", day: 18, subject: "컴퓨터 구조", status: "확인 완료",
    question: "4비트 2의 보수 덧셈기에서 0110(+6)과 0101(+5)을 더했다. 4비트 결과값, 부호 없는 자리올림 플래그(C), 부호 있는 오버플로 플래그(V)로 알맞은 것은?",
    code: null,
    choices: [
      "결과 1011, C = 1, V = 1",
      "결과 1011, C = 0, V = 1",
      "결과 1011, C = 0, V = 0",
      "결과 0011, C = 1, V = 0"
    ],
    answer: 2,
    explain: "0110 + 0101 = 1011이며 최상위 비트 바깥으로 나가는 자리올림은 없으므로 C = 0이에요. 하지만 양수(+6)와 양수(+5)를 더했는데 부호 비트가 1(음수 -5)로 바뀌어 4비트 부호 있는 범위(-8~+7)를 넘었으므로 오버플로 V = 1이에요."
  },
  {
    id: "computer-system-engineer-053", certId: "computer-system-engineer", day: 18, subject: "컴퓨터 프로그래밍", status: "확인 완료",
    question: "C 언어의 2차원 배열 int a[4][4]는 메모리에 행 우선(row-major) 순서로 연속 저장된다. 캐시 블록 하나에 int 4개(한 행 전체)가 들어가고 캐시가 블록 2개만 담을 수 있을 때, 아래 두 순회 방식의 캐시 미스 횟수를 비교한 것은? (처음 캐시는 비어 있고, 가득 차면 가장 오래 쓰지 않은 블록을 내보낸다)",
    code: "방식 (가): 바깥 루프 i(행), 안쪽 루프 j(열)로 a[i][j]를 모두 읽음\n방식 (나): 바깥 루프 j(열), 안쪽 루프 i(행)로 a[i][j]를 모두 읽음",
    choices: [
      "방식 (가) 4회, 방식 (나) 16회",
      "방식 (가) 16회, 방식 (나) 4회",
      "방식 (가) 4회, 방식 (나) 4회",
      "방식 (가) 8회, 방식 (나) 16회"
    ],
    answer: 1,
    explain: "행 우선 순회인 (가)는 각 행의 첫 원소를 읽을 때 한 행 4개가 한꺼번에 캐시에 올라와 나머지 3개는 모두 적중하므로 4회만 미스가 나요(공간 지역성). 열 우선 순회인 (나)는 행을 0→1→2→3으로 건너뛰며 캐시(2블록)에서 매번 밀려나므로 16번 접근 모두 미스가 나요."
  },
  {
    id: "computer-system-engineer-054", certId: "computer-system-engineer", day: 18, subject: "디지털 회로 및 데이터 통신", status: "확인 완료",
    question: "전송 속도가 20Mbps이고 두 끝단 사이의 왕복 전파 지연 시간(RTT)이 40μs인 CSMA/CD 네트워크가 있다. 송신 측이 프레임을 다 보내기 전에 충돌 신호를 확실히 감지하려면 최소 프레임 크기는 몇 바이트여야 하는가?",
    code: null,
    choices: [
      "50바이트",
      "800바이트",
      "100바이트",
      "200바이트"
    ],
    answer: 3,
    explain: "프레임 전송 시간이 왕복 전파 지연 이상이어야 송신 도중 충돌을 알 수 있어요. 최소 비트 수는 20 × 10⁶ bps × 40 × 10⁻⁶초 = 800비트이고, 8로 나누면 100바이트예요. 800바이트는 비트와 바이트 변환을 빠뜨린 오답이에요."
  },
  {
    id: "computer-system-engineer-055", certId: "computer-system-engineer", day: 19, subject: "운영체제 및 시스템 소프트웨어", status: "확인 완료",
    question: "워킹 셋(Working Set) 윈도 크기 Δ = 4일 때, 두 프로세스 P1, P2의 최근 페이지 참조 열이 아래와 같다. 현재 시스템의 가용 물리 프레임이 모두 6개라면 두 프로세스의 워킹 셋 크기 합과 스래싱 발생 가능성 판단으로 알맞은 것은?",
    code: "P1 참조 열: 1, 2, 1, 3, 2, 4, 2, 3\nP2 참조 열: 5, 6, 7, 8, 5, 6, 9, 7",
    choices: [
      "합 6개 — 가용 프레임과 같아 스래싱이 발생하지 않는다",
      "합 7개 — 가용 프레임을 넘어 스래싱이 발생할 수 있다",
      "합 8개 — 가용 프레임을 넘어 스래싱이 발생할 수 있다",
      "합 5개 — 가용 프레임이 남아 스래싱이 발생하지 않는다"
    ],
    answer: 2,
    explain: "마지막 4번 참조를 집합으로 모으면 P1은 {2, 4, 2, 3} → {2, 3, 4}(3개), P2는 {5, 6, 9, 7}(4개)이에요. 필요한 워킹 셋 합이 7개로 가용 프레임 6개보다 크므로, 두 프로세스를 동시에 돌리면 페이지 교체가 급증하는 스래싱이 생길 수 있어요."
  },
  {
    id: "computer-system-engineer-056", certId: "computer-system-engineer", day: 19, subject: "컴퓨터 구조", status: "확인 완료",
    question: "중첩 인터럽트(우선순위가 높은 인터럽트가 낮은 인터럽트 처리를 선점)를 지원하는 시스템에서 우선순위는 디스크(높음) > 타이머(중간) > 프린터(낮음)이다. 주 프로그램 실행 중 시각 1에 프린터 인터럽트가 발생해 처리하던 도중, 시각 2에 타이머, 시각 3에 디스크 인터럽트가 차례로 들어왔다. 각 인터럽트 서비스 루틴이 모두 완료되는 순서는?",
    code: null,
    choices: [
      "프린터 → 타이머 → 디스크",
      "디스크 → 프린터 → 타이머",
      "타이머 → 디스크 → 프린터",
      "디스크 → 타이머 → 프린터"
    ],
    answer: 4,
    explain: "프린터 처리 중 더 높은 타이머가 선점해 스택에 복귀 주소를 쌓고, 타이머 처리 중 가장 높은 디스크가 다시 선점해요. 따라서 가장 높은 디스크가 먼저 끝난 뒤 중단됐던 타이머, 마지막으로 프린터가 완료되고 주 프로그램으로 돌아가요(후입선출 구조)."
  },
  {
    id: "computer-system-engineer-057", certId: "computer-system-engineer", day: 19, subject: "컴퓨터 프로그래밍", status: "확인 완료",
    question: "IPv4 주소를 32비트 정수로 저장한 뒤 가운데 두 옥텟을 뽑는 다음 파이썬 코드의 출력 결과는?",
    code: "ip = 0xC0A80A19\nb = (ip >> 16) & 0xFF\nc = (ip >> 8) & 0xFF\nprint(b, c)",
    choices: [
      "192 168",
      "168 10",
      "10 25",
      "168 25"
    ],
    answer: 2,
    explain: "16진수 두 자리가 1바이트(8비트)이므로 0xC0(192), 0xA8(168), 0x0A(10), 0x19(25)로 나뉘어요. 오른쪽으로 16비트 밀고 0xFF로 가리면 둘째 바이트 0xA8 = 168, 8비트 밀고 가리면 셋째 바이트 0x0A = 10이 나와요."
  },
  {
    id: "computer-system-engineer-058", certId: "computer-system-engineer", day: 20, subject: "디지털 회로 및 데이터 통신", status: "확인 완료",
    question: "TCP 흐름 제어에서 송신 측의 상태가 아래와 같다. 수신 측 버퍼를 넘치지 않게 하면서 송신 측이 확인응답(ACK)을 더 기다리지 않고 지금 당장 추가로 보낼 수 있는 최대 바이트 수는?",
    code: "확인응답을 받은 마지막 바이트 번호(LastByteAcked) : 1000\n이미 전송한 마지막 바이트 번호(LastByteSent)        : 2200\n수신 측이 광고한 수신 윈도 크기(rwnd)               : 3000바이트",
    choices: [
      "1,200바이트",
      "2,000바이트",
      "1,800바이트",
      "3,000바이트"
    ],
    answer: 3,
    explain: "아직 확인응답을 받지 못한 채 전송 중인 데이터 양은 2,200 - 1,000 = 1,200바이트예요. 수신 측이 받아들일 수 있는 여유 공간이 3,000바이트이므로 지금 추가로 보낼 수 있는 최대 양은 3,000 - 1,200 = 1,800바이트예요."
  },
  {
    id: "computer-system-engineer-059", certId: "computer-system-engineer", day: 20, subject: "운영체제 및 시스템 소프트웨어", status: "확인 완료",
    question: "리눅스에서 원본 파일 report.txt에 대해 하드 링크 hard.txt와 심볼릭 링크 sym.txt를 각각 만든 뒤, 원본 report.txt를 rm으로 삭제했다. 삭제 직후 hard.txt와 sym.txt를 읽으려 할 때의 결과는?",
    code: null,
    choices: [
      "hard.txt는 정상적으로 읽히고, sym.txt는 파일을 찾을 수 없다는 오류가 난다",
      "hard.txt와 sym.txt 모두 정상적으로 읽힌다",
      "hard.txt는 오류가 나고, sym.txt는 원본 데이터를 그대로 읽는다",
      "hard.txt와 sym.txt 모두 원본이 사라져 읽을 수 없다"
    ],
    answer: 1,
    explain: "하드 링크는 원본과 같은 아이노드(inode)를 직접 가리키므로 원본 이름이 지워져도 링크 카운트가 1 남아 데이터를 그대로 읽을 수 있어요. 반면 심볼릭 링크는 report.txt라는 경로 문자열을 가리키는 별도 아이노드이므로 원본이 지워지면 끊어진 링크가 되어 오류가 나요."
  },
  {
    id: "computer-system-engineer-060", certId: "computer-system-engineer", day: 20, subject: "컴퓨터 구조", status: "확인 완료",
    question: "메모리 뱅크가 4개(뱅크 0~3)이고 주소의 하위 2비트로 뱅크를 정하는 하위 비트 인터리빙(bank = addr % 4) 시스템을 사용한다. 배열 원소를 주소 100, 101, 102, 103 순서로 읽을 때와 100, 104, 108, 112 순서로 읽을 때의 뱅크 접근 패턴으로 알맞은 것은?",
    code: null,
    choices: [
      "둘 다 뱅크 0, 1, 2, 3에 고르게 분산되어 병렬 접근이 가능하다",
      "전자는 뱅크 0, 1, 2, 3으로 분산되고, 후자는 모두 뱅크 0에 몰려 충돌이 생긴다",
      "전자는 모두 뱅크 0에 몰리고, 후자는 뱅크 0, 1, 2, 3으로 고르게 분산된다",
      "전자는 뱅크 0과 2만 번갈아 쓰고, 후자는 뱅크 1과 3만 번갈아 쓴다"
    ],
    answer: 2,
    explain: "주소 % 4를 계산하면 100~103은 0, 1, 2, 3으로 서로 다른 4개 뱅크에 분산되어 연속 읽기가 빨라져요. 하지만 간격이 뱅크 수의 배수(4)인 100, 104, 108, 112는 모두 나머지가 0이라 같은 뱅크 0만 연달아 접근해 대기(뱅크 충돌)가 발생해요."
  }
];
