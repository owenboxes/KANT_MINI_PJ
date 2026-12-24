// 21~30일 차 (난이도 상). 직접 만든 문제예요. 칸 설명은 index.js에 있어요.
// 검증(정답을 가리고 풀기, 해설 확인)을 통과하면 status를 "확인 완료"로 바꿔요.
export default [
  {
    id: "computer-system-engineer-061", certId: "computer-system-engineer", day: 21, subject: "운영체제 및 시스템 소프트웨어", status: "확인 완료",
    question: "2단계 페이지 테이블을 쓰는 가상 메모리 시스템에서 TLB를 먼저 조회한 뒤 메인 메모리에 접근한다(순차 조회, 페이지 부재 없음). 아래 조건일 때 유효 메모리 접근 시간(EAT)은?",
    code: "TLB 조회 시간         : 10ns\n메인 메모리 접근 시간 : 100ns\nTLB 적중률            : 90%",
    choices: [
      "120ns",
      "130ns",
      "140ns",
      "210ns"
    ],
    answer: 2,
    explain: "TLB에 적중하면(90%) TLB(10ns)와 데이터 메모리 1회(100ns)로 110ns가 걸려요. 적중하지 못하면(10%) TLB(10ns) 뒤 바깥 페이지 테이블, 안쪽 페이지 테이블, 데이터까지 메모리를 3회(300ns) 접근해 310ns가 걸려요. 따라서 0.9 × 110 + 0.1 × 310 = 99 + 31 = 130ns예요. 단일 페이지 테이블(메모리 2회)로 계산하면 120ns로 틀려요."
  },
  {
    id: "computer-system-engineer-062", certId: "computer-system-engineer", day: 21, subject: "컴퓨터 구조", status: "확인 완료",
    question: "5단계 파이프라인(IF-ID-EX-MEM-WB)에서 아래 세 명령어를 차례로 실행한다. 레지스터 쓰기는 WB 전반부, 읽기는 ID 후반부에 일어난다. 포워딩(전방 전달)이 없을 때와 있을 때의 총 스톨(지연) 사이클 수를 차례로 쓴 것은?",
    code: "명령어 A: LW  R1, 0(R2)    (메모리에서 읽은 R1 값이 MEM 단계 끝에 준비됨)\n명령어 B: ADD R3, R1, R4   (EX 단계 시작에 R1 필요, R3 결과는 EX 단계 끝에 준비됨)\n명령어 C: SUB R5, R3, R6   (EX 단계 시작에 R3 필요)",
    choices: [
      "포워딩 없음 4사이클, 포워딩 있음 1사이클",
      "포워딩 없음 4사이클, 포워딩 있음 0사이클",
      "포워딩 없음 2사이클, 포워딩 있음 1사이클",
      "포워딩 없음 3사이클, 포워딩 있음 2사이클"
    ],
    answer: 1,
    explain: "포워딩이 없으면 앞 명령의 WB가 끝나는 사이클에 다음 명령의 ID가 겹쳐야 하므로 A→B에서 2사이클, B→C에서 2사이클, 총 4사이클 멈춰요. 포워딩이 있으면 B→C(EX→EX 전달)는 0사이클이지만, LW 뒤 바로 쓰는 A→B(로드-유즈 해저드)는 MEM 뒤에야 값이 나와 1사이클 스톨이 반드시 필요해요."
  },
  {
    id: "computer-system-engineer-063", certId: "computer-system-engineer", day: 21, subject: "컴퓨터 프로그래밍", status: "확인 완료",
    question: "리틀 엔디안(Little-Endian) 방식의 CPU(unsigned int 4바이트)에서 다음 C 코드의 출력 결과는?",
    code: "union Data {\n    unsigned int num;\n    unsigned char bytes[4];\n};\nint main(void) {\n    union Data d;\n    d.num = 0x12345678;\n    printf(\"%02X %02X\", d.bytes[0], d.bytes[2]);\n    return 0;\n}",
    choices: [
      "12 56",
      "78 56",
      "78 34",
      "12 34"
    ],
    answer: 3,
    explain: "공용체(union)의 멤버는 같은 시작 메모리 주소를 공유해요. 리틀 엔디안은 가장 낮은 자리 바이트(0x78)를 가장 낮은 주소에 저장하므로 bytes 배열은 78, 56, 34, 12 순서로 채워져요. 따라서 bytes[0]은 78, bytes[2]는 34예요. 12 56은 빅 엔디안 기준 결과예요."
  },
  {
    id: "computer-system-engineer-064", certId: "computer-system-engineer", day: 22, subject: "디지털 회로 및 데이터 통신", status: "확인 완료",
    question: "4변수 논리 함수 F(A, B, C, D) = Σm(0, 2, 5, 7, 8, 10) + d(13, 15)가 있다(d는 무관 조건 Don't Care). 무관 조건을 활용해 카르노 맵으로 가장 간단히 줄인 식은?",
    code: null,
    choices: [
      "B'·D' + A'·B·D",
      "B'·D' + B·D",
      "A'·D' + B·D",
      "B'·C' + B·D"
    ],
    answer: 2,
    explain: "최소항 0(0000), 2(0010), 8(1000), 10(1010)은 모두 B=0, D=0인 네 칸이라 하나로 묶여 B'·D'이 돼요. 최소항 5(0101), 7(0111)에 무관 조건 13(1101), 15(1111)을 합치면 B=1, D=1인 네 칸이 되어 A와 C가 모두 사라진 B·D로 줄어들어요. 무관 조건을 쓰지 않으면 A'·B·D로 한 문자가 더 남아요."
  },
  {
    id: "computer-system-engineer-065", certId: "computer-system-engineer", day: 22, subject: "운영체제 및 시스템 소프트웨어", status: "확인 완료",
    question: "다단계 피드백 큐(MLFQ)에 우선순위가 높은 큐 Q0(시간 할당량 2)과 낮은 큐 Q1(시간 할당량 4)이 있다. 새 프로세스는 Q0으로 들어오며, Q0에서 할당량을 다 쓰고도 남으면 Q1로 강등된다. Q1 실행 중 Q0에 새 작업이 오면 즉시 선점한다. 아래 두 프로세스의 완료 시각을 차례로 쓴 것은?",
    code: "프로세스 | 도착 시각 | 총 실행 시간\nP1       | 0         | 6\nP2       | 3         | 2",
    choices: [
      "P1 6, P2 8",
      "P1 8, P2 6",
      "P1 7, P2 5",
      "P1 8, P2 5"
    ],
    answer: 4,
    explain: "P1은 0~2 동안 Q0에서 실행한 뒤 남은 4를 가지고 Q1로 강등돼요. Q0이 비어 있어 2~3 동안 Q1에서 1만큼 실행하던 중 시각 3에 P2가 Q0에 도착해 즉시 선점해요. P2가 3~5에 실행을 마쳐 시각 5에 완료되고, 이후 P1이 남은 3을 5~8에 마쳐 시각 8에 완료돼요."
  },
  {
    id: "computer-system-engineer-066", certId: "computer-system-engineer", day: 22, subject: "컴퓨터 구조", status: "확인 완료",
    question: "전체 크기 256바이트, 블록 크기 16바이트인 직접 사상 캐시가 있다(16개 캐시 줄, 처음에는 비어 있음). 바이트 주소 열 (가) 0, 256, 0, 256, 0, 256과 (나) 0, 16, 0, 16, 0, 16을 각각 순서대로 읽을 때 발생하는 캐시 미스 횟수를 차례로 쓴 것은?",
    code: null,
    choices: [
      "(가) 6회, (나) 2회",
      "(가) 2회, (나) 2회",
      "(가) 6회, (나) 6회",
      "(가) 4회, (나) 2회"
    ],
    answer: 1,
    explain: "캐시 줄 번호는 (주소 ÷ 16) % 16이에요. (가)의 0과 256은 캐시 크기(256B)만큼 떨어져 둘 다 0번 줄에 사상되므로 서로 밀어내며 6번 모두 충돌 미스가 나요. (나)의 0과 16은 0번 줄과 1번 줄에 따로 들어가므로 처음 2번만 미스이고 나머지 4번은 모두 적중해요."
  },
  {
    id: "computer-system-engineer-067", certId: "computer-system-engineer", day: 23, subject: "컴퓨터 프로그래밍", status: "확인 완료",
    question: "아래 방향 그래프에서 정점 A부터 다익스트라(Dijkstra) 알고리즘으로 구한 D까지의 최단 거리와, 다익스트라 알고리즘이 음수 가중치 간선에서 실패할 수 있는 까닭으로 알맞은 것은?",
    code: "A → B (비용 2)    A → C (비용 5)\nB → C (비용 1)    B → D (비용 6)\nC → D (비용 2)",
    choices: [
      "최단 거리 5 — 한 번 최단 거리가 확정된 정점을 다시 방문해 갱신하지 않기 때문",
      "최단 거리 8 — 시작 정점에서 나가는 간선의 비용 합이 음수가 될 수 있기 때문",
      "최단 거리 5 — 모든 간선을 정렬하는 단계에서 음수 가중치를 처리할 수 없기 때문",
      "최단 거리 7 — 한 번 최단 거리가 확정된 정점을 다시 방문해 갱신하지 않기 때문"
    ],
    answer: 1,
    explain: "A(0)에서 B(2)를 확정한 뒤 C가 5에서 2 + 1 = 3으로 줄어들고, C(3)를 거쳐 D가 8에서 3 + 2 = 5로 갱신돼요. 다익스트라는 현재 가장 짧은 정점의 거리가 이후 다른 경로로 더 줄어들지 않는다고 전제해 확정하므로, 뒤에 음수 간선이 나오면 이미 확정한 거리가 틀어질 수 있어요."
  },
  {
    id: "computer-system-engineer-068", certId: "computer-system-engineer", day: 23, subject: "디지털 회로 및 데이터 통신", status: "확인 완료",
    question: "두 개의 D 플립플롭으로 만든 동기식 카운터의 다음 상태 식이 D1 = Q1' · Q0, D0 = Q1' · Q0'이다. 초기 상태 (Q1, Q0) = (0, 0)에서 시작할 때 클록마다 변하는 상태 순환과 모듈로(반복 주기)는?",
    code: null,
    choices: [
      "00 → 01 → 10 → 11 → 00 (모듈로 4)",
      "00 → 01 → 11 → 00 (모듈로 3)",
      "00 → 01 → 10 → 00 (모듈로 3)",
      "00 → 10 → 01 → 00 (모듈로 3)"
    ],
    answer: 3,
    explain: "(0,0)에서 D1 = 1·0 = 0, D0 = 1·1 = 1이라 다음은 (0,1)이에요. (0,1)에서 D1 = 1·1 = 1, D0 = 1·0 = 0이라 (1,0)이 되고, (1,0)에서 Q1'=0이므로 D1=0, D0=0이 되어 다시 (0,0)으로 돌아오는 모듈로-3 카운터예요."
  },
  {
    id: "computer-system-engineer-069", certId: "computer-system-engineer", day: 23, subject: "운영체제 및 시스템 소프트웨어", status: "확인 완료",
    question: "유닉스 계열 파일 시스템의 아이노드(inode)에 직접 블록 포인터 12개, 단일 간접 포인터 1개, 이중 간접 포인터 1개가 있다. 디스크 블록 크기가 4KB이고 블록 주소 크기가 4바이트일 때, 이 아이노드로 표현할 수 있는 최대 파일 크기는? (1MB = 1,024KB, 1GB = 1,024MB)",
    code: null,
    choices: [
      "48KB + 4MB + 4GB",
      "48KB + 2MB + 2GB",
      "48KB + 4MB + 16GB",
      "12KB + 1MB + 1GB"
    ],
    answer: 1,
    explain: "한 블록(4,096B)에 들어가는 주소 수는 4,096 ÷ 4 = 1,024개예요. 직접 포인터는 12 × 4KB = 48KB, 단일 간접은 1,024 × 4KB = 4MB, 이중 간접은 1,024 × 1,024 × 4KB = 4GB를 가리키므로 세 영역을 모두 더한 48KB + 4MB + 4GB예요."
  },
  {
    id: "computer-system-engineer-070", certId: "computer-system-engineer", day: 24, subject: "컴퓨터 구조", status: "확인 완료",
    question: "2단계 캐시 시스템의 성능 지표가 아래와 같다. L1에서 미스가 나면 L2를 조회하고, L2에서도 미스가 나면 메인 메모리에서 가져온다. 전체 평균 메모리 접근 시간(AMAT)은?",
    code: "L1 적중 시간 : 1ns   | L1 미스율      : 10%\nL2 적중 시간 : 10ns  | L2 지역 미스율 : 20%\n메인 메모리 접근 시간 : 100ns",
    choices: [
      "2ns",
      "3ns",
      "4ns",
      "13ns"
    ],
    answer: 3,
    explain: "L2의 평균 처리 시간은 10 + 0.2 × 100 = 30ns이고, 이 비용은 L1 미스가 나는 10%에서만 발생해요. 따라서 전체 AMAT는 1 + 0.1 × 30 = 4ns예요. L2 지역 미스율 20%를 전체 접근에 그대로 곱하면 22ns 이상으로 크게 틀려요."
  },
  {
    id: "computer-system-engineer-071", certId: "computer-system-engineer", day: 24, subject: "컴퓨터 프로그래밍", status: "확인 완료",
    question: "다음 C 코드의 출력 결과는?",
    code: "int add3(int x) { return x + 3; }\nint mul2(int x) { return x * 2; }\nint sub1(int x) { return x - 1; }\n\nint main(void) {\n    int (*ops[3])(int) = {add3, mul2, sub1};\n    int seq[4] = {0, 1, 2, 1};\n    int val = 4;\n    for (int i = 0; i < 4; i++) {\n        val = ops[seq[i]](val);\n    }\n    printf(\"%d\", val);\n    return 0;\n}",
    choices: [
      "13",
      "20",
      "28",
      "26"
    ],
    answer: 4,
    explain: "ops는 0번 add3, 1번 mul2, 2번 sub1을 가리키는 함수 포인터 배열이에요. val=4에서 seq 순서대로 add3(4)=7 → mul2(7)=14 → sub1(14)=13 → mul2(13)=26이 실행돼요. 28은 sub1을 빠뜨린 값, 13은 마지막 반복을 놓친 값이에요."
  },
  {
    id: "computer-system-engineer-072", certId: "computer-system-engineer", day: 24, subject: "디지털 회로 및 데이터 통신", status: "확인 완료",
    question: "TCP 혼잡 제어에서 초기 혼잡 윈도 cwnd = 1 MSS, 임계치 ssthresh = 8 MSS로 시작했다. 패킷 손실 없이 5번의 RTT가 지난 직후의 cwnd 값과, 그 시점에 3개의 중복 ACK가 도착해 빠른 회복을 마친 직후의 (새 ssthresh, 새 cwnd)를 차례로 쓴 것은? (빠른 회복 완료 후 cwnd는 새 ssthresh와 같아진다)",
    code: null,
    choices: [
      "10 MSS — (5 MSS, 1 MSS)",
      "10 MSS — (5 MSS, 5 MSS)",
      "32 MSS — (16 MSS, 16 MSS)",
      "10 MSS — (4 MSS, 4 MSS)"
    ],
    answer: 2,
    explain: "느린 시작(Slow Start)으로 1 → 2 → 4 → 8(3 RTT)까지 두 배씩 늘고, 임계치 8에 닿은 뒤 혼잡 회피로 4 RTT에 9, 5 RTT에 10 MSS가 돼요. 3 중복 ACK는 타임아웃보다 가벼운 혼잡 신호라 새 ssthresh를 현재 cwnd의 절반인 5 MSS로 줄이고 cwnd도 1이 아닌 5 MSS에서 이어서 전송해요."
  },
  {
    id: "computer-system-engineer-073", certId: "computer-system-engineer", day: 25, subject: "운영체제 및 시스템 소프트웨어", status: "확인 완료",
    question: "CPU 하나에서 우선순위가 높은 태스크가 낮은 태스크를 즉시 선점한다. 우선순위는 H > M > L이고, H와 L은 실행하는 내내 같은 락이 필요하다. H의 완료 시각은 우선순위 상속을 쓰지 않을 때와 쓸 때 각각 얼마인가?",
    code: "태스크 | 도착 시각 | 실행 시간 | 락\nL      | 0         | 4         | 필요\nH      | 1         | 2         | 필요\nM      | 2         | 5         | 필요 없음",
    choices: [
      "11, 8",
      "11, 6",
      "9, 6",
      "6, 11"
    ],
    answer: 2,
    explain: "상속이 없으면 L이 2까지 실행한 뒤 M이 2~7을 차지하고, L이 7~9에 락을 풀어야 H가 9~11에 끝나요. 낮은 M이 높은 H보다 먼저 도는 이 현상이 우선순위 역전이에요. 상속을 쓰면 L이 H의 우선순위를 잠시 물려받아 M에게 밀리지 않고 4에 끝나, H는 4~6에 끝나요."
  },
  {
    id: "computer-system-engineer-074", certId: "computer-system-engineer", day: 25, subject: "컴퓨터 구조", status: "확인 완료",
    question: "이상적인 기본 CPI가 1.0인 파이프라인 프로세서에서 전체 명령어 중 분기 명령어가 20%를 차지한다. 분기 예측기가 75% 정확도로 맞히고, 예측에 실패할 때마다 파이프라인을 비우느라 4사이클의 손실이 생긴다. 이 프로세서의 실제 유효 CPI는?",
    code: null,
    choices: [
      "1.2",
      "1.6",
      "1.8",
      "2.0"
    ],
    answer: 1,
    explain: "예측 실패율은 1 - 0.75 = 0.25(25%)예요. 명령어 하나당 평균 추가 사이클은 분기 비율 0.2 × 실패율 0.25 × 페널티 4 = 0.2이므로 유효 CPI는 1.0 + 0.2 = 1.2예요. 적중률 0.75를 잘못 곱하면 1.6으로 틀려요."
  },
  {
    id: "computer-system-engineer-075", certId: "computer-system-engineer", day: 25, subject: "컴퓨터 프로그래밍", status: "확인 완료",
    question: "비어 있는 이진 탐색 트리(BST)에 50, 30, 70, 20, 40, 60, 80, 65를 순서대로 넣었다. 이어서 루트 노드 50을 삭제할 때 '오른쪽 서브트리의 최솟값(중위 후속자)'으로 대체하는 규칙을 적용한 직후, 트리의 전위 순회 결과는?",
    code: null,
    choices: [
      "60, 30, 20, 40, 70, 80, 65",
      "40, 30, 20, 70, 60, 65, 80",
      "65, 30, 20, 40, 70, 60, 80",
      "60, 30, 20, 40, 70, 65, 80"
    ],
    answer: 4,
    explain: "50의 오른쪽 서브트리(70-60-65-80)에서 가장 작은 값은 60이에요. 60을 루트 자리로 올리면 원래 60의 오른쪽 자식이었던 65가 70의 왼쪽 자식으로 이어져요. 따라서 전위 순회는 60, 30, 20, 40, 70, 65, 80이에요."
  },
  {
    id: "computer-system-engineer-076", certId: "computer-system-engineer", day: 26, subject: "디지털 회로 및 데이터 통신", status: "확인 완료",
    question: "전송 속도 1Mbps 링크에서 크기 1,000바이트(8,000비트) 프레임을 보낸다. 편도 전파 지연 시간은 16ms이고 ACK 프레임의 전송 시간과 처리 지연은 무시한다. Stop-and-Wait 방식의 링크 이용률과, 슬라이딩 윈도 방식으로 링크 이용률을 100%에 가깝게 채우기 위한 최소 송신 윈도 크기는?",
    code: null,
    choices: [
      "20%, 5프레임",
      "20%, 4프레임",
      "33%, 3프레임",
      "50%, 2프레임"
    ],
    answer: 1,
    explain: "프레임 전송 시간은 8,000비트 ÷ 1,000,000bps = 8ms이고 왕복 전파 지연(RTT)은 2 × 16ms = 32ms예요. Stop-and-Wait는 40ms 중 8ms만 보내므로 이용률이 8 ÷ 40 = 20%예요. 40ms 동안 쉬지 않고 보내려면 40 ÷ 8 = 5프레임 크기의 윈도가 필요해요."
  },
  {
    id: "computer-system-engineer-077", certId: "computer-system-engineer", day: 26, subject: "운영체제 및 시스템 소프트웨어", status: "확인 완료",
    question: "프레임이 3개인 클록(Second-Chance) 페이지 교체 알고리즘에서 현재 원형 버퍼 상태가 아래와 같고 포인터가 0번 칸을 가리킨다. 페이지 D와 페이지 E가 차례로 요청되어 부재가 발생할 때, 교체되어 쫓겨나는 두 페이지를 순서대로 쓴 것은? (새로 올라온 페이지의 참조 비트 R은 1, 교체 뒤 포인터는 다음 칸으로 이동)",
    code: "칸 번호 | 페이지 | 참조 비트(R)\n0번     | A      | 1   ← 현재 포인터\n1번     | B      | 0\n2번     | C      | 1",
    choices: [
      "A, B",
      "B, C",
      "B, A",
      "C, A"
    ],
    answer: 3,
    explain: "D가 오면 0번 A(R=1)의 비트를 0으로 내리고 1번으로 옮겨요. 1번 B(R=0)를 내보내고 D(R=1)를 넣은 뒤 포인터는 2번으로 가요. 이어서 E가 오면 2번 C(R=1)를 0으로 내리고 0번으로 돌아와 아까 0이 된 A를 내보내므로 쫓겨난 순서는 B, A예요."
  },
  {
    id: "computer-system-engineer-078", certId: "computer-system-engineer", day: 26, subject: "컴퓨터 구조", status: "확인 완료",
    question: "MESI 캐시 일관성 프로토콜을 쓰는 듀얼 코어(코어 1, 코어 2)에서 메모리 블록 X가 처음에는 두 코어 캐시에 모두 없다(I, I). 아래 세 연산을 순서대로 수행할 때 매 단계 뒤 (코어 1 상태, 코어 2 상태)의 변화는?",
    code: "단계 A: 코어 1이 X를 읽음\n단계 B: 코어 2가 X를 읽음\n단계 C: 코어 1이 X에 새 값을 씀",
    choices: [
      "(S, I) → (S, S) → (M, S)",
      "(E, I) → (S, S) → (M, I)",
      "(E, I) → (E, S) → (M, I)",
      "(M, I) → (S, S) → (M, I)"
    ],
    answer: 2,
    explain: "코어 1이 혼자 처음 읽으면 다른 캐시에 사본이 없으므로 독점(E) 상태가 돼요. 이어서 코어 2가 읽으면 둘 다 공유(S)로 바뀌고, 마지막에 코어 1이 쓰기를 하면 코어 2의 사본을 무효화(I)시킨 뒤 코어 1만 수정(M) 상태가 돼요."
  },
  {
    id: "computer-system-engineer-079", certId: "computer-system-engineer", day: 27, subject: "컴퓨터 프로그래밍", status: "확인 완료",
    question: "최대 무게 7kg까지 담을 수 있는 배낭에 아래 4개 물건 중 일부를 골라(각 물건은 최대 1개, 쪼갤 수 없음) 가치 합을 최대로 만들려고 한다. 동적 계획법으로 구한 최대 가치는?",
    code: "물건 | 무게 | 가치\nA    | 3kg  | 40\nB    | 4kg  | 50\nC    | 2kg  | 30\nD    | 5kg  | 65",
    choices: [
      "70",
      "90",
      "95",
      "105"
    ],
    answer: 3,
    explain: "무게 합 7kg 이내의 조합을 따지면 C(2kg, 30)와 D(5kg, 65)를 골랐을 때 정확히 7kg에 가치 95로 최대예요. 무게당 가치가 높은 C와 A를 먼저 담는 탐욕법으로 고르면 5kg, 가치 70에서 더 담지 못해 최적해를 놓치고, A+B는 90으로 95보다 작아요."
  },
  {
    id: "computer-system-engineer-080", certId: "computer-system-engineer", day: 27, subject: "디지털 회로 및 데이터 통신", status: "확인 완료",
    question: "Enable(동작 허용) 입력 핀이 있는 2×4 디코더만 여러 개 사용해 4×16 디코더를 계층 구조로 만들려고 한다. 필요한 2×4 디코더의 총 개수와, 4비트 입력 A3 A2 A1 A0 중 상위 2비트 A3 A2의 연결 방법으로 알맞은 것은?",
    code: null,
    choices: [
      "총 4개 — 상위 2비트를 4개 디코더의 Enable 핀에 직접 한 선씩 연결한다",
      "총 5개 — 상위 2비트를 앞단 2×4 디코더 1개에 넣어 그 출력 4개로 뒷단 디코더 4개의 Enable을 제어한다",
      "총 5개 — 하위 2비트를 앞단 2×4 디코더 1개에 넣고 상위 2비트를 뒷단 디코더 4개의 입력에 공통 연결한다",
      "총 8개 — 상위 2비트와 하위 2비트를 각각 4개씩 나누어 직렬로 연결한다"
    ],
    answer: 2,
    explain: "상위 2비트(A3 A2)를 앞단 2×4 디코더 1개에 넣으면 4개 출력 중 하나만 켜져 뒷단 2×4 디코더 4개 가운데 딱 하나만 활성화(Enable)해요. 동시에 하위 2비트(A1 A0)를 뒷단 4개 디코더의 입력에 공통으로 연결하면 총 1 + 4 = 5개로 16개 출력을 만들 수 있어요."
  },
  {
    id: "computer-system-engineer-081", certId: "computer-system-engineer", day: 27, subject: "운영체제 및 시스템 소프트웨어", status: "확인 완료",
    question: "모든 명령어가 4바이트 고정 길이이고 분기 명령어는 다음 명령어 주소(PC)를 기준으로 한 상대 바이트 오프셋을 사용한다. 아래 어셈블리 코드의 BEQ DONE과 BNE LOOP에 기록되는 상대 오프셋(10진수)을 차례로 쓴 것은?",
    code: "0x100: LOOP:  LOAD  R1, A\n0x104:        BEQ   DONE\n0x108:        ADD   R1, R2\n0x10C:        BNE   LOOP\n0x110: DONE:  STORE R1, B",
    choices: [
      "+8, -16",
      "+12, -12",
      "+8, -12",
      "+12, -16"
    ],
    answer: 1,
    explain: "어셈블러 1패스에서 LOOP는 0x100, DONE은 0x110으로 기록돼요. BEQ의 다음 주소는 0x108이라 0x110 - 0x108 = +8이고, BNE의 다음 주소는 0x110이라 0x100 - 0x110 = -16이에요. 분기 명령어 자신의 주소에서 빼면 +12와 -12로 틀려요."
  },
  {
    id: "computer-system-engineer-082", certId: "computer-system-engineer", day: 28, subject: "컴퓨터 구조", status: "확인 완료",
    question: "캐시와 가상 메모리를 함께 쓰는 시스템의 조건이 아래와 같다. 전체 평균 접근 시간을 30ns 이하로 유지하려면 페이지 폴트는 많아도 접근 몇 번에 1번꼴이어야 하는가?",
    code: "캐시에 있을 때(90%)     : 10ns\n캐시에 없을 때(10%)     : 모두 합쳐 110ns\n페이지 폴트가 날 때     : 위 시간에 100μs가 더 걸림",
    choices: [
      "100번에 1번",
      "1,000번에 1번",
      "10,000번에 1번",
      "100,000번에 1번"
    ],
    answer: 3,
    explain: "폴트가 없을 때의 평균은 0.9 × 10 + 0.1 × 110 = 20ns라서 폴트에 쓸 수 있는 여유는 10ns예요. 100μs는 100,000ns이므로 확률 × 100,000 ≤ 10, 곧 10,000번에 1번 이하여야 해요. 1,000번에 1번만 나도 평균이 120ns로 뛰어요."
  },
  {
    id: "computer-system-engineer-083", certId: "computer-system-engineer", day: 28, subject: "컴퓨터 프로그래밍", status: "확인 완료",
    question: "크기 7인 선형 탐사 해시 표(h(k) = k % 7)에 키 10, 17, 24를 순서대로 넣어 각각 3번, 4번, 5번 칸에 저장했다. 그 뒤 17을 두 가지 방법으로 지웠다. (가)에서 24를 찾은 결과와, (나)에서 새 키 31이 들어가는 칸은?",
    code: "(가) 4번 칸을 처음과 같은 빈 칸으로 되돌린다\n(나) 4번 칸에 삭제 표시를 남긴다. 새 키는 표에 같은 키가 없으면\n     탐색하며 처음 만난 삭제 표시 칸에 넣는다",
    choices: [
      "(가) 찾는다, (나) 6번",
      "(가) 못 찾는다, (나) 4번",
      "(가) 못 찾는다, (나) 6번",
      "(가) 찾는다, (나) 4번"
    ],
    answer: 2,
    explain: "선형 탐사는 빈 칸을 만나면 '그 키가 표에 없다'고 판단하고 멈춰요. (가)에서 24(h=3)를 찾으면 3번(10) → 4번(빈 칸)에서 끊겨 5번의 24를 못 찾아요. (나)의 삭제 표시(Tombstone)는 탐색이 지나가게 해 주므로 31(h=3)은 6번까지 보고 같은 키가 없음을 확인한 뒤, 처음 만난 삭제 표시인 4번에 들어가요."
  },
  {
    id: "computer-system-engineer-084", certId: "computer-system-engineer", day: 28, subject: "디지털 회로 및 데이터 통신", status: "확인 완료",
    question: "IPv4 헤더 20바이트와 데이터 3,000바이트로 이루어진 총 3,020바이트 패킷이 MTU 1,500바이트인 링크를 지나며 3개의 조각으로 단편화되었다. 마지막 3번째 조각의 (전체 길이, MF 플래그, Fragment Offset) 값은? (Fragment Offset은 8바이트 단위)",
    code: null,
    choices: [
      "(60바이트, 0, 370)",
      "(60바이트, 1, 370)",
      "(40바이트, 0, 370)",
      "(60바이트, 0, 2960)"
    ],
    answer: 1,
    explain: "MTU 1,500B에서 헤더 20B를 뺀 최대 데이터는 1,480B(8의 배수)예요. 1·2번째 조각이 각각 1,480B씩(합 2,960B) 실어 가고, 마지막 3번째 조각은 남은 데이터 40B에 새 IP 헤더 20B를 더해 전체 길이 60B, 마지막 조각이므로 MF = 0, 오프셋은 2,960 ÷ 8 = 370이에요."
  },
  {
    id: "computer-system-engineer-085", certId: "computer-system-engineer", day: 29, subject: "운영체제 및 시스템 소프트웨어", status: "확인 완료",
    question: "세그멘테이션과 페이징을 결합한 시스템에서 페이지 크기가 1,024바이트이다. 세그먼트 1의 길이 한계(Limit)는 3,000바이트이고, 세그먼트 1의 페이지 테이블은 페이지 0 → 프레임 4, 페이지 1 → 프레임 7, 페이지 2 → 프레임 6이다. 논리 주소 (세그먼트 1, 오프셋 2,200)의 변환 결과는?",
    code: null,
    choices: [
      "세그먼트 한계 초과 오류(Trap)",
      "물리 주소 2,200",
      "물리 주소 6,296",
      "물리 주소 7,320"
    ],
    answer: 3,
    explain: "먼저 오프셋 2,200이 세그먼트 한계 3,000보다 작아 유효해요. 이어서 페이지 번호는 2,200 ÷ 1,024 = 2, 페이지 안 오프셋은 2,200 % 1,024 = 152예요. 2번 페이지가 6번 프레임에 있으므로 물리 주소는 6 × 1,024 + 152 = 6,296이에요."
  },
  {
    id: "computer-system-engineer-086", certId: "computer-system-engineer", day: 29, subject: "컴퓨터 구조", status: "확인 완료",
    question: "IEEE 754 단정도 부동소수점(float32, 가수 23비트 + 숨은 비트 1비트 = 유효 비트 24비트)으로 아래 두 식을 계산한다. 덧셈 한 번마다 결과를 단정도로 반올림하고, 두 수의 한가운데이면 가수의 마지막 비트가 0인 쪽을 고른다. (가)와 (나)의 결과는? (2²⁴ = 16,777,216)",
    code: "(가)  (2²⁴ + 1) + 1\n(나)  2²⁴ + (1 + 1)",
    choices: [
      "(가) 16,777,218, (나) 16,777,218",
      "(가) 16,777,216, (나) 16,777,218",
      "(가) 16,777,217, (나) 16,777,218",
      "(가) 16,777,216, (나) 16,777,216"
    ],
    answer: 2,
    explain: "유효 비트가 24개라 2²⁴부터는 2 간격으로만 나타낼 수 있어요. 2²⁴ + 1은 한가운데라 마지막 비트가 0인 2²⁴으로 돌아가고, 다시 1을 더해도 같아요. 1 + 1을 먼저 하면 2가 되어 16,777,218이 정확히 나와요. 그래서 작은 값끼리 먼저 더하거나 배정도(float64)를 써요."
  },
  {
    id: "computer-system-engineer-087", certId: "computer-system-engineer", day: 29, subject: "컴퓨터 프로그래밍", status: "확인 완료",
    question: "양수 배열에서 연속 부분 배열의 합이 target 이상이 되는 가장 짧은 길이를 구하는 다음 파이썬 코드의 출력 결과는?",
    code: "nums = [2, 3, 1, 2, 4, 3, 5]\ntarget = 11\nleft = total = 0\nbest = 999\nfor right, v in enumerate(nums):\n    total += v\n    while total >= target:\n        best = min(best, right - left + 1)\n        total -= nums[left]\n        left += 1\nprint(best)",
    choices: [
      "2",
      "4",
      "5",
      "3"
    ],
    answer: 4,
    explain: "합이 11 이상인 연속 구간을 찾으면 [2, 3, 1, 2, 4](합 12, 길이 5), [3, 1, 2, 4, 3](합 13, 길이 5)을 거쳐 마지막 원소 5가 들어올 때 [4, 3, 5](합 12, 길이 3)가 가장 짧아요. 끝의 두 수 [3, 5]는 합이 8이라 11에 못 미쳐요."
  },
  {
    id: "computer-system-engineer-088", certId: "computer-system-engineer", day: 30, subject: "디지털 회로 및 데이터 통신", status: "확인 완료",
    question: "1비트 전가산기 하나에서 입력 자리올림(Cin)이 출력 자리올림(Cout)으로 전달되는 지연 시간이 4ns이다. 이를 16개 직렬로 이은 16비트 리플 캐리 가산기(RCA)를, 4비트 캐리 룩어헤드(CLA) 블록 4개를 직렬로 이은 것으로 바꾸려고 한다. CLA 블록 하나는 들어온 자리올림을 5ns 만에 다음 블록으로 넘긴다. 가장 아래 자리의 올림이 맨 끝까지 전달되는 최악 지연은 얼마나 줄어드는가?",
    code: null,
    choices: [
      "44ns",
      "59ns",
      "48ns",
      "11ns"
    ],
    answer: 1,
    explain: "리플 캐리는 올림이 16비트를 차례로 지나므로 16 × 4 = 64ns예요. CLA 블록은 생성(G)과 전파(P) 신호로 4비트의 올림을 한꺼번에 계산하지만, 블록 사이는 차례로 지나므로 4 × 5 = 20ns예요. 그래서 64 - 20 = 44ns가 줄어요. 블록 하나만 세면 59ns로 틀려요."
  },
  {
    id: "computer-system-engineer-089", certId: "computer-system-engineer", day: 30, subject: "컴퓨터 프로그래밍", status: "확인 완료",
    question: "초깃값이 0인 공유 변수 count에 대해 두 스레드 T1과 T2가 락 없이 각각 count = count + 1을 5번씩 실행한다(각 증가는 읽기 → +1 → 쓰기 세 단계로 나뉜다). 두 스레드가 모두 끝난 뒤 count로 나올 수 있는 최솟값과, 이를 항상 10으로 보장하는 방법으로 알맞은 것은?",
    code: null,
    choices: [
      "최솟값 5 — 증가 연산을 뮤텍스 락이나 원자적 연산(atomic)으로 보호한다",
      "최솟값 2 — 증가 연산을 뮤텍스 락이나 원자적 연산(atomic)으로 보호한다",
      "최솟값 1 — 두 스레드의 실행 우선순위를 서로 다르게 설정한다",
      "최솟값 5 — 두 스레드의 실행 우선순위를 서로 다르게 설정한다"
    ],
    answer: 2,
    explain: "T1이 0을 읽고 멈춘 사이 T2가 4번 증가시켜 4를 만든 뒤 T1이 1을 덮어쓰고, 다시 T2가 1을 읽고 멈춘 사이 T1이 나머지 4번을 마친 뒤 T2가 마지막으로 2를 덮어쓰면 최솟값 2까지 내려갈 수 있어요. 읽기-수정-쓰기 전체를 임계 구역으로 묶거나 원자적 연산을 써야 항상 10이 보장돼요."
  },
  {
    id: "computer-system-engineer-090", certId: "computer-system-engineer", day: 30, subject: "디지털 회로 및 데이터 통신", status: "확인 완료",
    question: "어떤 오류 제어 부호의 유효 부호어 집합이 {000000, 001111, 110011, 111100}이다. 이 부호의 최소 해밍 거리 d_min을 바탕으로, 반드시 보장할 수 있는 최대 오류 검출 비트 수와 최대 오류 정정 비트 수를 차례로 쓴 것은? (고치지 않고 검출만 할 때와, 정정을 할 때를 따로 본다)",
    code: null,
    choices: [
      "검출 4비트, 정정 2비트",
      "검출 2비트, 정정 1비트",
      "검출 3비트, 정정 2비트",
      "검출 3비트, 정정 1비트"
    ],
    answer: 4,
    explain: "어느 두 부호어를 골라 비교해도 서로 다른 비트 수가 모두 4개이므로 최소 해밍 거리 d_min = 4예요. 오류 검출 능력은 d_min - 1 = 3비트까지, 오류 정정 능력은 ⌊(d_min - 1) / 2⌋ = 1비트까지 보장돼요. 2비트 오류가 나면 두 유효 부호어로부터 거리가 2로 같아져 어느 쪽으로 고칠지 정할 수 없어요."
  }
];
