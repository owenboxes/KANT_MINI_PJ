// 1~10일 차 (난이도 하). 직접 만든 문제예요. 칸 설명은 index.js에 있어요.
// 검증(정답을 가리고 풀기, 해설 확인)을 통과하면 status를 "확인 완료"로 바꿔요.
export default [
  {
    id: "computer-system-engineer-001", certId: "computer-system-engineer", day: 1, subject: "운영체제 및 시스템 소프트웨어", status: "확인 완료",
    question: "남은 시간이 가장 짧은 작업에 CPU를 넘기는 SRT(선점형) 스케줄링이다. P2가 끝나는 시각은?",
    code: "작업 | 도착 | 실행 시간\nP1 | 0 | 8\nP2 | 1 | 4\nP3 | 2 | 2",
    choices: [
      "5",
      "6",
      "7",
      "14"
    ],
    answer: 3,
    explain: "P2는 1~2에 1만큼 실행된 뒤, 더 짧은 P3(2)에게 2~4를 내주고 4~7에 남은 3을 끝내요. 도중에 빼앗지 않고 계속 실행한다고 보면 5라는 틀린 답이 나와요."
  },
  {
    id: "computer-system-engineer-002", certId: "computer-system-engineer", day: 1, subject: "컴퓨터 구조", status: "확인 완료",
    question: "부호 있는 8비트 정수를 2의 보수로 저장하는 컴퓨터에서 112 + 48을 계산해 8비트에 담으면 어떤 값이 되는가?",
    code: null,
    choices: [
      "-96",
      "-32",
      "127",
      "160"
    ],
    answer: 1,
    explain: "160은 8비트로 1010 0000인데 맨 앞 비트가 1이라 음수로 읽혀 160 - 256 = -96이 돼요. 저장할 수 있는 범위(-128~127)를 넘은 오버플로이고, 저절로 127에서 멈추지는 않아요."
  },
  {
    id: "computer-system-engineer-003", certId: "computer-system-engineer", day: 1, subject: "디지털 회로 및 데이터 통신", status: "확인 완료",
    question: "아래 진리표의 출력 F를 가장 간단히 나타낸 식은?",
    code: "A B | F\n0 0 | 0\n0 1 | 1\n1 0 | 1\n1 1 | 1",
    choices: [
      "A · B",
      "A' · B",
      "A ⊕ B",
      "A + B"
    ],
    answer: 4,
    explain: "A와 B 중 하나라도 1이면 F가 1이므로 OR(A + B)예요. XOR(A ⊕ B)은 둘 다 1일 때 0이 되는 점이 달라요. 간단한 식일수록 필요한 게이트 수가 줄어요."
  },
  {
    id: "computer-system-engineer-004", certId: "computer-system-engineer", day: 2, subject: "컴퓨터 프로그래밍", status: "확인 완료",
    question: "장치 제어용 8비트 값에서 3번 비트를 켜고 0번 비트를 끄는 C 코드이다. 출력 결과는? (맨 오른쪽이 0번 비트)",
    code: "unsigned char r = 0x15;\nr |= (1u << 3);\nr &= ~(1u << 0);\nprintf(\"%02X\", r);",
    choices: [
      "1D",
      "1C",
      "0C",
      "17"
    ],
    answer: 2,
    explain: "0x15는 0001 0101이고 3번을 켜면 0001 1101, 0번을 끄면 0001 1100이라 1C예요. |=는 켜기, &= ~는 끄기로 다른 비트는 건드리지 않아요."
  },
  {
    id: "computer-system-engineer-005", certId: "computer-system-engineer", day: 2, subject: "운영체제 및 시스템 소프트웨어", status: "확인 완료",
    question: "페이지 크기가 4KB인 시스템에서 논리 주소 0x2A3C의 물리 주소는?",
    code: "페이지 번호 | 프레임 번호\n0 | 5\n1 | 3\n2 | 7\n3 | 1",
    choices: [
      "0x1A3C",
      "0x7000",
      "0x2A37",
      "0x7A3C"
    ],
    answer: 4,
    explain: "4KB는 2의 12제곱이라 뒤의 16진수 세 자리 A3C가 페이지 안의 위치이고 앞의 2가 페이지 번호예요. 2번 페이지는 7번 프레임에 있고 페이지 안의 위치는 그대로예요."
  },
  {
    id: "computer-system-engineer-006", certId: "computer-system-engineer", day: 2, subject: "컴퓨터 구조", status: "확인 완료",
    question: "캐시를 읽는 데 2ns, 캐시에 없을 때 메인 메모리에서 가져오는 데 40ns가 더 걸린다. 캐시 적중률이 95%이면 평균 접근 시간은?",
    code: null,
    choices: [
      "2ns",
      "3.9ns",
      "4ns",
      "21ns"
    ],
    answer: 3,
    explain: "모든 접근이 먼저 캐시를 보므로 2ns는 항상 들고, 5%만 40ns가 더 들어요. 2 + 0.05 × 40 = 4ns예요. 2ns를 적중한 95%에만 곱하면 3.9가 되어 조건과 맞지 않아요."
  },
  {
    id: "computer-system-engineer-007", certId: "computer-system-engineer", day: 3, subject: "디지털 회로 및 데이터 통신", status: "확인 완료",
    question: "선택선 S1 = A, S0 = B인 4×1 멀티플렉서의 입력에 I0 = 0, I1 = 1, I2 = 1, I3 = 0을 연결했다. 출력과 같은 게이트는?",
    code: null,
    choices: [
      "XNOR",
      "NAND",
      "OR",
      "XOR"
    ],
    answer: 4,
    explain: "AB가 00, 01, 10, 11일 때 차례로 0, 1, 1, 0이 나와 두 값이 다를 때만 1인 XOR이에요. 이렇게 진리표 값을 입력에 연결하면 멀티플렉서로 여러 논리 함수를 만들 수 있어요."
  },
  {
    id: "computer-system-engineer-008", certId: "computer-system-engineer", day: 3, subject: "컴퓨터 프로그래밍", status: "확인 완료",
    question: "다음 파이썬 코드의 출력 결과는?",
    code: "x = 0\nfor v in [7, 3, 5, 3, 7]:\n    x ^= v\nprint(x)",
    choices: [
      "0",
      "5",
      "7",
      "25"
    ],
    answer: 2,
    explain: "^는 비트별 XOR이고, 같은 수를 두 번 XOR하면 0이 되어 사라져요. 7과 3은 두 번씩 나와 없어지고 한 번만 나온 5가 남아요."
  },
  {
    id: "computer-system-engineer-009", certId: "computer-system-engineer", day: 3, subject: "운영체제 및 시스템 소프트웨어", status: "확인 완료",
    question: "C 파일을 각각 컴파일하는 것은 모두 성공했는데 실행 파일을 만들 때 아래 오류가 났다. 가장 알맞은 원인은?",
    code: "undefined reference to 'read_sensor'",
    choices: [
      "실행 파일을 메모리에 올릴 공간이 모자랐다",
      "함수를 부를 때 0으로 나누는 계산이 일어났다",
      "함수를 부르는 문장의 끝에 세미콜론을 빠뜨렸다",
      "함수의 본문이 든 목적 파일이나 라이브러리를 연결하지 않았다"
    ],
    answer: 4,
    explain: "선언만 있으면 컴파일은 되지만, 링커가 여러 목적 파일을 합칠 때 실제 함수를 찾지 못하면 이 오류가 나요. 세미콜론 같은 문법 오류는 그 전 단계인 컴파일에서 걸려요."
  },
  {
    id: "computer-system-engineer-010", certId: "computer-system-engineer", day: 4, subject: "컴퓨터 구조", status: "확인 완료",
    question: "IEEE 754 단정도(부호 1비트, 지수 8비트, 가수 23비트, 지수 바이어스 127) 값이 아래와 같다. 십진수로 얼마인가?",
    code: "1 | 10000010 | 10010000000000000000000",
    choices: [
      "-12.5",
      "-6.25",
      "-4.5",
      "12.5"
    ],
    answer: 1,
    explain: "부호 1은 음수, 지수는 130 - 127 = 3, 가수는 숨은 1을 붙인 1.1001이에요. 1.1001을 왼쪽으로 3칸 옮기면 1100.1 = 12.5이므로 -12.5예요. 숨은 1을 빠뜨리면 4.5가 돼요."
  },
  {
    id: "computer-system-engineer-011", certId: "computer-system-engineer", day: 4, subject: "디지털 회로 및 데이터 통신", status: "확인 완료",
    question: "8MHz 클록을 T 플립플롭(T = 1) 3개를 이어 붙인 회로에 넣었다. 마지막 플립플롭의 출력 주파수는?",
    code: null,
    choices: [
      "1MHz",
      "2MHz",
      "4MHz",
      "24MHz"
    ],
    answer: 1,
    explain: "T가 1이면 클록이 두 번 올 때 출력이 한 번 반복되어 주파수가 절반이 돼요. 세 번 거치면 8 ÷ 2 ÷ 2 ÷ 2 = 1MHz예요."
  },
  {
    id: "computer-system-engineer-012", certId: "computer-system-engineer", day: 4, subject: "컴퓨터 프로그래밍", status: "확인 완료",
    question: "다음 C 코드의 출력 결과는?",
    code: "struct node { int v; struct node *next; };\nstruct node c = {30, NULL};\nstruct node b = {20, &c};\nstruct node a = {10, &b};\na.next = b.next;\nb.next = &a;\nprintf(\"%d %d\", a.next->v, b.next->v);",
    choices: [
      "20 10",
      "30 10",
      "30 30",
      "20 30"
    ],
    answer: 2,
    explain: "처음은 a → b → c예요. a가 c를 바로 가리키게 한 뒤 b가 a를 가리키게 했으므로 b → a → c가 되고, a의 다음은 30, b의 다음은 10이에요."
  },
  {
    id: "computer-system-engineer-013", certId: "computer-system-engineer", day: 5, subject: "운영체제 및 시스템 소프트웨어", status: "확인 완료",
    question: "초깃값이 2인 세마포어 S에 P(대기) 연산이 5번, V(신호) 연산이 2번 실행되었다. 값이 음수가 될 수 있고 그 절댓값이 기다리는 프로세스 수인 방식일 때, 지금 기다리는 프로세스는 몇 개인가?",
    code: null,
    choices: [
      "0개",
      "1개",
      "2개",
      "3개"
    ],
    answer: 2,
    explain: "P는 1을 빼고 V는 1을 더하므로 2 - 5 + 2 = -1, 기다리는 프로세스는 1개예요. V 두 번이 기다리던 세 개 중 둘을 깨운 셈이에요."
  },
  {
    id: "computer-system-engineer-014", certId: "computer-system-engineer", day: 5, subject: "컴퓨터 구조", status: "확인 완료",
    question: "32비트 주소를 쓰는 컴퓨터에 크기 16KB, 블록 64바이트인 직접 사상 캐시가 있다. 주소를 태그 / 인덱스 / 블록 안 위치로 나누면 각각 몇 비트인가? (바이트마다 주소가 있다)",
    code: null,
    choices: [
      "18 / 8 / 6",
      "20 / 6 / 6",
      "16 / 10 / 6",
      "18 / 6 / 8"
    ],
    answer: 1,
    explain: "블록 64바이트를 가리키는 데 6비트, 16KB ÷ 64 = 256개 줄을 고르는 데 8비트가 필요하고 나머지 18비트가 태그예요. 태그는 그 줄에 든 것이 찾는 블록이 맞는지 확인하는 데 써요."
  },
  {
    id: "computer-system-engineer-015", certId: "computer-system-engineer", day: 5, subject: "디지털 회로 및 데이터 통신", status: "확인 완료",
    question: "잡음이 없는 대역폭 4kHz 채널에서 신호 하나가 16가지 상태를 가질 때, 나이퀴스트 공식(2 × 대역폭 × log₂ 상태 수)에 따른 최대 전송 속도는?",
    code: null,
    choices: [
      "8kbps",
      "16kbps",
      "32kbps",
      "128kbps"
    ],
    answer: 3,
    explain: "상태가 16가지면 신호 하나에 4비트를 실으므로 2 × 4,000 × 4 = 32,000bps예요. 16을 그대로 곱하면 128kbps로 잘못 계산하게 돼요."
  },
  {
    id: "computer-system-engineer-016", certId: "computer-system-engineer", day: 6, subject: "컴퓨터 프로그래밍", status: "확인 완료",
    question: "크기 7인 해시 표에 키 % 7의 위치부터 넣고, 자리가 차 있으면 바로 다음 칸을 찾는다(선형 탐사). 10, 3, 17을 이 순서로 넣으면 17은 몇 번 칸에 들어가는가?",
    code: null,
    choices: [
      "3번",
      "4번",
      "5번",
      "6번"
    ],
    answer: 3,
    explain: "세 수 모두 7로 나눈 나머지가 3이에요. 10이 3번, 3이 4번을 차지해서 17은 5번으로 가요. 이렇게 한곳에 몰리면 찾는 시간이 길어져서 표의 크기와 해시 함수를 잘 골라야 해요."
  },
  {
    id: "computer-system-engineer-017", certId: "computer-system-engineer", day: 6, subject: "운영체제 및 시스템 소프트웨어", status: "확인 완료",
    question: "디스크 헤드가 50번 트랙에 있고 요청이 40, 90, 55, 10 순서로 들어와 있다. 가장 가까운 트랙부터 처리하는 SSTF 방식의 총 이동 거리는? (새 요청은 없음)",
    code: null,
    choices: [
      "80",
      "120",
      "130",
      "140"
    ],
    answer: 3,
    explain: "50 → 55 → 40 → 10 → 90으로 5 + 15 + 30 + 80 = 130이에요. 들어온 순서대로면 140이고, 위쪽을 먼저 훑고 돌아오면 120이라서 SSTF가 늘 가장 짧은 것은 아니에요."
  },
  {
    id: "computer-system-engineer-018", certId: "computer-system-engineer", day: 6, subject: "컴퓨터 구조", status: "확인 완료",
    question: "5단계 파이프라인에서 명령어 100개를 실행한다. 이 중 20번은 앞 명령의 결과를 기다리느라 1사이클씩 멈춘다. 전체 사이클 수는? (다른 지연은 없음)",
    code: null,
    choices: [
      "104",
      "120",
      "124",
      "520"
    ],
    answer: 3,
    explain: "첫 명령이 5사이클, 그다음부터 하나에 1사이클씩 99사이클이라 104이고, 멈춘 20사이클을 더하면 124예요. 파이프라인이 없다면 100 × 5 = 500사이클이 걸려요."
  },
  {
    id: "computer-system-engineer-019", certId: "computer-system-engineer", day: 7, subject: "디지털 회로 및 데이터 통신", status: "확인 완료",
    question: "Go-Back-N 방식으로 0~6번 프레임을 보냈는데 3번만 사라졌고 4, 5, 6번은 잘 도착했다. 다시 보내야 하는 프레임은?",
    code: null,
    choices: [
      "0번부터 6번까지",
      "3, 4, 5, 6번",
      "4, 5, 6번",
      "3번"
    ],
    answer: 2,
    explain: "Go-Back-N의 받는 쪽은 순서가 어긋난 프레임을 버리므로 잃어버린 3번부터 모두 다시 보내요. 3번만 보내면 되는 것은 뒤의 프레임을 보관해 두는 선택적 재전송 방식이에요."
  },
  {
    id: "computer-system-engineer-020", certId: "computer-system-engineer", day: 7, subject: "컴퓨터 프로그래밍", status: "확인 완료",
    question: "원소가 5개인 int 배열을 넘겼는데 다음 C 함수의 n이 5가 아니다. 원인은?",
    code: "int sum(int arr[]) {\n  int n = sizeof(arr) / sizeof(arr[0]);\n  /* ... */\n}",
    choices: [
      "sizeof는 함수 안에서 항상 0을 돌려준다",
      "arr[0]을 읽기 전에 배열이 이미 해제되었다",
      "배열의 값을 모두 복사하느라 크기가 두 배로 늘어난다",
      "매개변수 arr은 포인터라 sizeof가 포인터의 크기를 준다"
    ],
    answer: 4,
    explain: "배열을 함수에 넘기면 첫 원소의 주소만 전달돼요. 그래서 원소 수는 호출하는 쪽에서 구해 sum(arr, n)처럼 따로 넘겨야 해요."
  },
  {
    id: "computer-system-engineer-021", certId: "computer-system-engineer", day: 7, subject: "운영체제 및 시스템 소프트웨어", status: "확인 완료",
    question: "어셈블러가 아래 프로그램을 한 번만 읽고 번역하기 어려운 이유는?",
    code: "      JMP  DONE\n      ADD  R1, R2\nDONE: HLT",
    choices: [
      "JMP를 만났을 때 DONE의 주소를 아직 모르기 때문",
      "JMP를 만나면 어셈블러가 DONE으로 건너뛰기 때문",
      "HLT를 만나기 전에는 레지스터를 쓸 수 없기 때문",
      "ADD의 계산 결과가 나와야 HLT를 번역할 수 있기 때문"
    ],
    answer: 1,
    explain: "뒤에 나올 이름을 먼저 쓰는 것을 전방 참조라고 해요. 2패스 어셈블러는 첫 번째에 이름과 주소를 표로 모으고 두 번째에 기계어로 바꿔요. 번역하는 동안에는 명령을 실행하지 않아요."
  },
  {
    id: "computer-system-engineer-022", certId: "computer-system-engineer", day: 8, subject: "컴퓨터 구조", status: "확인 완료",
    question: "디스크에서 큰 파일을 메모리로 옮길 때 CPU가 바이트마다 복사하느라 다른 일을 못 한다. CPU는 시작을 지시하고 끝났다는 알림만 받게 하는 방식은?",
    code: null,
    choices: [
      "폴링(상태를 되풀이해 확인)",
      "DMA(직접 메모리 접근)",
      "바이트마다 인터럽트를 거는 입출력",
      "메모리 맵 입출력(주소로 장치 접근)"
    ],
    answer: 2,
    explain: "DMA 제어기가 장치와 메모리 사이의 복사를 맡고 끝나면 인터럽트를 한 번 걸어요. 바이트마다 인터럽트를 걸면 기다리지는 않아도 복사할 때마다 CPU가 일을 멈춰야 해요."
  },
  {
    id: "computer-system-engineer-023", certId: "computer-system-engineer", day: 8, subject: "디지털 회로 및 데이터 통신", status: "확인 완료",
    question: "데이터 1101에 생성 다항식 1011(x³ + x + 1)로 만든 CRC 3비트를 붙여 보낸다. 보내는 비트열은?",
    code: null,
    choices: [
      "1101001",
      "1101010",
      "1101000",
      "1101011"
    ],
    answer: 1,
    explain: "데이터 뒤에 0을 세 개 붙인 1101000을 1011로 XOR 나눗셈하면 나머지가 001이라 이를 붙여요. 받는 쪽은 전체를 1011로 나눠 나머지가 0인지 확인해요."
  },
  {
    id: "computer-system-engineer-024", certId: "computer-system-engineer", day: 8, subject: "컴퓨터 프로그래밍", status: "확인 완료",
    question: "함수가 몇 번 불리는지 세는 코드이다. 출력 결과는?",
    code: "calls = 0\ndef f(n):\n    global calls\n    calls += 1\n    return n if n < 2 else f(n - 1) + f(n - 2)\n\nf(5)\nprint(calls)",
    choices: [
      "5",
      "8",
      "9",
      "15"
    ],
    answer: 4,
    explain: "같은 값을 여러 번 다시 계산해서 f(5) 하나에 15번이나 불려요. 5는 f(5)의 결과값이지 호출 횟수가 아니고, 구한 값을 저장해 두면(동적 계획법) 호출이 크게 줄어요."
  },
  {
    id: "computer-system-engineer-025", certId: "computer-system-engineer", day: 9, subject: "운영체제 및 시스템 소프트웨어", status: "확인 완료",
    question: "같은 자원 10개 중 8개를 나눠 준 상태이다. 은행원 알고리즘을 쓸 때, 지금 자원 1개를 더 달라는 요청을 들어줘도 안전한 프로세스는?",
    code: "프로세스 | 최대 필요 | 현재 할당\nP1 | 7 | 3\nP2 | 4 | 2\nP3 | 9 | 3\n남은 자원: 2",
    choices: [
      "P1, P2, P3",
      "P2만",
      "P1과 P2",
      "P3만"
    ],
    answer: 2,
    explain: "P2에 주면 P2는 1개만 더 필요하고 1개가 남아 있어, P2가 끝난 뒤 P1, P3도 차례로 끝낼 수 있어요. P1이나 P3에 주면 남은 1개로는 아무도 끝낼 수 없어 불안전해요."
  },
  {
    id: "computer-system-engineer-026", certId: "computer-system-engineer", day: 9, subject: "컴퓨터 프로그래밍", status: "확인 완료",
    question: "연결 리스트를 모두 해제하려는 다음 C 코드의 문제와 해결 방법은?",
    code: "for (p = head; p != NULL; p = p->next)\n    free(p);",
    choices: [
      "p가 NULL이 되면 오류가 나므로 조건을 p->next로 바꾼다",
      "마지막 노드가 해제되지 않으므로 반복을 한 번 더 한다",
      "free는 head에만 쓸 수 있으므로 반복문을 없앤다",
      "해제한 p를 다시 읽으므로 next를 먼저 다른 변수에 저장한다"
    ],
    answer: 4,
    explain: "free(p) 뒤에는 p가 가리키던 메모리를 쓰면 안 되는데 p = p->next에서 읽고 있어요. head만 해제하면 나머지 노드가 메모리에 그대로 남는 누수가 생겨요."
  },
  {
    id: "computer-system-engineer-027", certId: "computer-system-engineer", day: 9, subject: "컴퓨터 구조", status: "확인 완료",
    question: "프로그램 실행 시간의 40%를 차지하는 부분만 4배 빠르게 만들었다. 전체는 약 몇 배 빨라지는가?",
    code: null,
    choices: [
      "1.43배",
      "1.6배",
      "2.5배",
      "4배"
    ],
    answer: 1,
    explain: "바뀌지 않는 0.6과 줄어든 0.4 ÷ 4 = 0.1을 더하면 새 시간은 0.7이고, 1 ÷ 0.7은 약 1.43이에요(암달의 법칙). 일부만 빠르게 하면 나머지 60%가 한계를 정해요."
  },
  {
    id: "computer-system-engineer-028", certId: "computer-system-engineer", day: 10, subject: "디지털 회로 및 데이터 통신", status: "확인 완료",
    question: "짝수 패리티를 쓰는 7비트 해밍 부호를 받았는데 한 비트가 틀렸다. 틀린 위치는?",
    code: "위치:  1  2  3  4  5  6  7\n값:    0  1  1  0  1  1  1\n(1, 2, 4번이 패리티. 1번은 1·3·5·7, 2번은 2·3·6·7, 4번은 4·5·6·7을 검사)",
    choices: [
      "1번",
      "4번",
      "5번",
      "7번"
    ],
    answer: 3,
    explain: "1의 수가 1·3·5·7에서 3개, 2·3·6·7에서 4개, 4·5·6·7에서 3개예요. 홀수가 된 검사 1과 4를 더하면 5번 위치가 틀린 것이고, 이 비트를 뒤집으면 고칠 수 있어요."
  },
  {
    id: "computer-system-engineer-029", certId: "computer-system-engineer", day: 10, subject: "운영체제 및 시스템 소프트웨어", status: "확인 완료",
    question: "크기가 정해진 버퍼에 자료를 넣는 생산자 코드이다. 버퍼가 가득 찼을 때 생산자와 소비자가 모두 멈출 수 있다. 고치는 방법은?",
    code: "wait(mutex);     // 버퍼를 혼자 쓰기\nwait(empty);     // 빈칸이 생길 때까지 기다리기\n넣기();\nsignal(mutex);\nsignal(full);\n\n// 소비자는 wait(full); wait(mutex); 꺼내기(); signal(mutex); signal(empty);",
    choices: [
      "생산자의 wait(empty)를 wait(mutex)보다 먼저 한다",
      "mutex의 초깃값을 1에서 0으로 바꾼다",
      "소비자의 wait(full)을 지워 바로 꺼내게 한다",
      "생산자의 signal(full)을 signal(mutex)보다 먼저 한다"
    ],
    answer: 1,
    explain: "생산자가 mutex를 쥔 채 빈칸을 기다리면 소비자가 mutex를 얻지 못해 자료를 꺼낼 수 없어요. 자리가 있는지 먼저 확인한 뒤 mutex를 잡아야 하고, signal의 순서는 멈춤의 원인이 아니에요."
  },
  {
    id: "computer-system-engineer-030", certId: "computer-system-engineer", day: 10, subject: "컴퓨터 프로그래밍", status: "확인 완료",
    question: "다음 코드에서 n을 두 배로 늘리면 출력값은 어떻게 변하는가?",
    code: "n = 1024\ncount = 0\ni = 1\nwhile i < n:\n    for j in range(n):\n        count += 1\n    i *= 2\nprint(count)",
    choices: [
      "1만 늘어난다",
      "두 배보다 조금 더 커진다",
      "네 배가 된다",
      "정확히 두 배가 된다"
    ],
    answer: 2,
    explain: "바깥은 i가 두 배씩 커져 log₂ n번, 안쪽은 n번이라 모두 n log₂ n번이에요. 1024일 때 10,240번, 2048일 때 22,528번으로 약 2.2배예요. 반복문이 두 개라고 늘 n²이어서 네 배가 되는 것은 아니에요."
  }
];
