// 1~10일 차 (난이도 하). 직접 만든 문제예요. 칸 설명은 index.js에 있어요.
// 검증(정답을 가리고 풀기, 해설 확인)을 통과하면 status를 "확인 완료"로 바꿔요.
export default [
  {
    id: "telecom-craftsman-001", certId: "telecom-craftsman", day: 1, subject: "정보통신일반", status: "확인 완료",
    question: "최고 주파수가 10kHz인 소리를 디지털로 바꾸려고 합니다. 원래 소리를 되살릴 수 있는 가장 적은 횟수로 표본을 뜨고, 표본 하나를 16비트로 나타낸다면 1초에 만들어지는 데이터는?",
    code: null,
    choices: [
      "20kbps",
      "160kbps",
      "320kbps",
      "640kbps"
    ],
    answer: 3,
    explain: "표본은 최고 주파수의 2배인 1초에 20,000번 이상 떠야 하고(샤논의 표본화 정리), 여기에 16비트를 곱하면 320,000bps예요. 160kbps는 2배를 하지 않아 원래 소리를 되살리지 못하는 값이에요."
  },
  {
    id: "telecom-craftsman-002", certId: "telecom-craftsman", day: 1, subject: "컴퓨터시스템", status: "확인 완료",
    question: "통신 장비의 설정 값이 2진수 10110110으로 표시됩니다. 설정 화면에는 16진수로 넣어야 합니다. 알맞은 값은?",
    code: null,
    choices: [
      "B6",
      "BC",
      "6B",
      "A6"
    ],
    answer: 1,
    explain: "오른쪽부터 네 자리씩 끊으면 1011과 0110이고, 1011은 11이라서 B, 0110은 6이에요. 그래서 B6이에요. 6B는 두 묶음의 순서를 거꾸로 쓴 값이에요."
  },
  {
    id: "telecom-craftsman-003", certId: "telecom-craftsman", day: 1, subject: "통신시스템 구축·운용", status: "확인 완료",
    question: "땅속에 묻은 12km 광케이블이 어디선가 끊어졌습니다. 한쪽 끝에서만 빛을 보내 끊어진 곳까지의 거리를 알아내려면 어떤 장비가 알맞을까요?",
    code: null,
    choices: [
      "광 파워 미터",
      "광섬유 융착 접속기",
      "OTDR",
      "스펙트럼 분석기"
    ],
    answer: 3,
    explain: "OTDR(광섬유 시간 영역 반사 측정기)은 빛을 짧게 쏜 뒤 되돌아오는 빛의 시간과 세기로 끊어진 거리와 손실을 알려 줘요. 광 파워 미터는 반대쪽 끝에 도착한 빛의 세기를 재므로, 어디가 끊어졌는지는 알 수 없어요."
  },
  {
    id: "telecom-craftsman-004", certId: "telecom-craftsman", day: 2, subject: "정보설비기준", status: "확인 완료",
    question: "A사는 사옥의 통신 공사를 B사에 맡겼고, B사는 공사의 일부를 C사에 다시 맡겼습니다. 「정보통신공사업법」에서 말하는 이 공사의 '발주자'는?",
    code: null,
    choices: [
      "A사",
      "A사와 B사",
      "C사",
      "B사"
    ],
    answer: 1,
    explain: "발주자는 공사를 공사업자에게 도급하는 자이고, 도급받은 공사를 하도급하는 수급인은 제외한다고 법에 적혀 있어요. 그래서 B사는 C사에 일을 맡겼어도 발주자가 아니라 수급인이고, C사는 하수급인이에요."
  },
  {
    id: "telecom-craftsman-005", certId: "telecom-craftsman", day: 2, subject: "정보통신일반", status: "확인 완료",
    question: "증폭기에 2mW를 넣었더니 200mW가 나왔습니다. 전력 이득은 몇 dB(데시벨)일까요?",
    code: null,
    choices: [
      "10dB",
      "20dB",
      "40dB",
      "100dB"
    ],
    answer: 2,
    explain: "전력 이득은 10×log₁₀(출력÷입력)이라 10×log₁₀(100) = 20dB예요. 40dB는 전압에 쓰는 20을 곱한 값이고, 100dB는 배수를 그대로 쓴 값이에요. 전력이 10배가 될 때마다 10dB씩 늘어난다고 기억하면 쉬워요."
  },
  {
    id: "telecom-craftsman-006", certId: "telecom-craftsman", day: 2, subject: "컴퓨터시스템", status: "확인 완료",
    question: "8비트로 -20을 '2의 보수' 방식으로 나타내면?",
    code: null,
    choices: [
      "00010100",
      "10010100",
      "11101011",
      "11101100"
    ],
    answer: 4,
    explain: "20은 00010100이고, 0과 1을 모두 뒤집으면 11101011, 여기에 1을 더하면 11101100이에요. 1을 더하지 않은 11101011은 1의 보수이고, 10010100은 맨 앞에 부호만 붙인 방식이에요."
  },
  {
    id: "telecom-craftsman-007", certId: "telecom-craftsman", day: 3, subject: "통신시스템 구축·운용", status: "확인 완료",
    question: "통신사 국사에서 나온 광섬유 한 가닥을 여러 집이 나눠 쓰는데, 중간의 나누는 장치에는 전원이 필요 없습니다. 이 방식과 그 장치는?",
    code: null,
    choices: [
      "PON — 광 스플리터",
      "PON — 이더넷 스위치",
      "HFC — 동축 증폭기",
      "AON — 이더넷 스위치"
    ],
    answer: 1,
    explain: "PON(수동 광 통신망)은 전원이 필요 없는 스플리터로 빛을 나누어 여러 집에 보내므로 중간 관리가 쉬워요. AON은 중간에 스위치처럼 전원을 쓰는 장비가 있어요. HFC는 광케이블과 동축 케이블을 섞어 쓰는 방식이에요."
  },
  {
    id: "telecom-craftsman-008", certId: "telecom-craftsman", day: 3, subject: "정보설비기준", status: "확인 완료",
    question: "통신실의 교환설비 접지를 재니 접지저항이 14Ω(옴)이었습니다. 교환설비처럼 특별한 예외가 없는 통신 시설의 현행 기술기준으로 볼 때 맞는 판단은?",
    code: null,
    choices: [
      "접지저항에는 정해진 기준이 없다",
      "10Ω 이상이 기준이라 그대로 써도 된다",
      "100Ω 이하가 기준이라 그대로 써도 된다",
      "10Ω 이하가 기준이라 접지를 보강해야 한다"
    ],
    answer: 4,
    explain: "통신 시설의 접지저항은 10Ω 이하가 기본이에요. 저항이 작을수록 벼락 같은 큰 전류가 땅으로 잘 빠져요. 100Ω 이하는 '100회선 이하의 주배선반' 등 고시에 따로 적힌 예외에만 쓸 수 있어요."
  },
  {
    id: "telecom-craftsman-009", certId: "telecom-craftsman", day: 3, subject: "정보통신일반", status: "확인 완료",
    question: "여러 방송국의 신호가 섞여 들어옵니다. 이 가운데 원하는 방송국의 주파수 범위만 남기고, 그보다 낮거나 높은 주파수는 모두 막으려면 어떤 필터를 써야 할까요?",
    code: null,
    choices: [
      "고역 통과 필터(HPF)",
      "대역 통과 필터(BPF)",
      "대역 저지 필터(BRF)",
      "저역 통과 필터(LPF)"
    ],
    answer: 2,
    explain: "BPF는 정한 범위만 통과시키므로 여러 신호에서 하나를 고를 때 써요. 이름이 비슷한 BRF는 정한 범위만 막고 나머지를 통과시켜서 정반대예요. LPF와 HPF는 한쪽 끝만 막아요."
  },
  {
    id: "telecom-craftsman-010", certId: "telecom-craftsman", day: 4, subject: "컴퓨터시스템", status: "확인 완료",
    question: "출입문은 '카드가 맞고(A) 비밀번호도 맞을 때(B)', 또는 '안에서 비상 단추를 누를 때(C)' 열립니다. 맞으면 1, 아니면 0입니다. 이 동작을 나타낸 논리식은?",
    code: null,
    choices: [
      "A + B + C",
      "(A + B)·C",
      "A·B·C",
      "A·B + C"
    ],
    answer: 4,
    explain: "'그리고'는 AND(곱), '또는'은 OR(더하기)로 나타내요. 카드와 비밀번호가 모두 맞아야 하니 A·B이고, 비상 단추는 혼자서도 열려야 하니 + C예요. A·B·C로 하면 비상시에도 카드와 비밀번호가 필요해져요."
  },
  {
    id: "telecom-craftsman-011", certId: "telecom-craftsman", day: 4, subject: "통신시스템 구축·운용", status: "확인 완료",
    question: "광케이블 5km 구간의 손실을 계산합니다. 조건이 아래와 같을 때 전체 손실은?",
    code: "광섬유 손실       : 1km마다 0.25dB\n융착 접속 4곳     : 한 곳마다 0.05dB\n커넥터 접속 2곳   : 한 곳마다 0.3dB",
    choices: [
      "0.6dB",
      "1.25dB",
      "1.45dB",
      "2.05dB"
    ],
    answer: 4,
    explain: "광섬유 5×0.25 = 1.25, 융착 4×0.05 = 0.2, 커넥터 2×0.3 = 0.6을 더하면 2.05dB예요. dB로 나타낸 손실은 더하면 돼요. 1.45dB는 손실이 큰 커넥터를 빼먹은 값이에요."
  },
  {
    id: "telecom-craftsman-012", certId: "telecom-craftsman", day: 4, subject: "정보설비기준", status: "확인 완료",
    question: "도로 위를 가로질러 통신 케이블을 공중에 설치했습니다. 노면에서 케이블까지의 높이를 재니 4.2m였고, 차가 다니는 차도 위입니다. 현행 기술기준으로 맞는 판단은?",
    code: null,
    choices: [
      "4.5m 이상이어야 하므로 높여야 한다",
      "3m 이상이면 되므로 그대로 둔다",
      "4m 이상이면 되므로 그대로 둔다",
      "6.5m 이상이어야 하므로 높여야 한다"
    ],
    answer: 1,
    explain: "도로 위의 공중 통신선은 노면에서 4.5m 이상이 기준이에요. 3m 이상은 보도와 차도가 나뉜 도로의 보도 위에서, 교통에 지장이 없고 어쩔 수 없을 때만 허용돼요. 6.5m 이상은 철도를 가로지를 때의 기준이에요."
  },
  {
    id: "telecom-craftsman-013", certId: "telecom-craftsman", day: 5, subject: "정보통신일반", status: "확인 완료",
    question: "전송로의 잡음 때문에 신호의 세기(진폭)가 심하게 흔들립니다. 주파수와 위상은 거의 그대로입니다. 이때 0과 1을 가장 잘못 알아보기 쉬운 디지털 변조 방식은?",
    code: null,
    choices: [
      "FSK",
      "QPSK",
      "ASK",
      "BPSK"
    ],
    answer: 3,
    explain: "ASK는 신호의 세기로 0과 1을 나타내므로 세기가 흔들리면 바로 헷갈려요. FSK는 주파수로, BPSK와 QPSK는 위상으로 나타내므로 세기만 바뀌는 잡음에는 더 잘 견뎌요."
  },
  {
    id: "telecom-craftsman-014", certId: "telecom-craftsman", day: 5, subject: "컴퓨터시스템", status: "확인 완료",
    question: "논리식 F = A·B + A·B' + A'·B 를 가장 간단히 하면? (A'은 A의 반대)",
    code: null,
    choices: [
      "A",
      "A' + B'",
      "A·B",
      "A + B"
    ],
    answer: 4,
    explain: "A·B + A·B'은 B와 상관없이 A가 되고, A + A'·B는 A + B와 같아요. 표로 확인하면 A와 B가 모두 0일 때만 결과가 0이에요. 간단히 하면 회로에 드는 부품이 줄어요."
  },
  {
    id: "telecom-craftsman-015", certId: "telecom-craftsman", day: 5, subject: "통신시스템 구축·운용", status: "확인 완료",
    question: "지구에서 약 36,000km 위에 있는 정지 위성을 거쳐 음성을 보냅니다. 보내는 곳에서 위성을 거쳐 받는 곳까지 전파가 가는 데 걸리는 시간은 약 얼마일까요? (전파 속도 30만 km/s, 두 곳 모두 위성 바로 아래에 가깝다고 봅니다)",
    code: null,
    choices: [
      "0.024초",
      "0.12초",
      "0.24초",
      "0.48초"
    ],
    answer: 3,
    explain: "올라가고 내려오는 거리가 72,000km이므로 72,000÷300,000 = 0.24초예요. 0.12초는 올라가는 길만 계산한 값이고, 0.48초는 상대의 대답까지 돌아오는 시간이에요. 그래서 위성 전화는 대답이 늦게 들려요."
  },
  {
    id: "telecom-craftsman-016", certId: "telecom-craftsman", day: 6, subject: "정보설비기준", status: "확인 완료",
    question: "집 안에 가스 감지기를 답니다. 홈네트워크 설비의 현행 기술기준에 맞는 위치는?",
    code: null,
    choices: [
      "LNG는 천장 쪽, LPG는 바닥 쪽",
      "LNG와 LPG 모두 천장 쪽",
      "LNG는 바닥 쪽, LPG는 천장 쪽",
      "LNG와 LPG 모두 바닥 쪽"
    ],
    answer: 1,
    explain: "LNG(도시가스에 많이 씀)는 공기보다 가벼워 위로 모이고, LPG는 공기보다 무거워 아래로 가라앉아요. 그래서 가스 종류에 따라 다는 높이가 달라야 빨리 알아챌 수 있어요."
  },
  {
    id: "telecom-craftsman-017", certId: "telecom-craftsman", day: 6, subject: "정보통신일반", status: "확인 완료",
    question: "0이 아주 길게 이어지는 데이터를 보내면 신호가 한동안 바뀌지 않아, 받는 쪽이 비트의 경계를 놓칩니다. 비트마다 한가운데에서 신호가 꼭 바뀌게 해서 이를 막는 라인 코드(전송용 신호 모양)는?",
    code: null,
    choices: [
      "단극성 RZ 방식",
      "맨체스터 방식",
      "단극성 NRZ 방식",
      "극성 NRZ 방식"
    ],
    answer: 2,
    explain: "맨체스터 방식은 0이든 1이든 비트 가운데에서 신호가 바뀌어 받는 쪽이 박자를 맞추기 쉬워요. 단극성 RZ는 1일 때만 신호가 돌아오므로 0이 이어지면 변화가 없어요. 대신 맨체스터는 대역폭을 더 넓게 써요."
  },
  {
    id: "telecom-craftsman-018", certId: "telecom-craftsman", day: 6, subject: "컴퓨터시스템", status: "확인 완료",
    question: "처음 값이 Q = 0인 JK 플립플롭(1비트를 기억하는 회로)에 J = 1, K = 1을 계속 넣어 두었습니다. 클록 신호가 세 번 들어온 뒤 Q는?",
    code: null,
    choices: [
      "0이 된다",
      "처음 값 그대로 바뀌지 않는다",
      "1이 된다",
      "정해지지 않는다"
    ],
    answer: 3,
    explain: "J와 K가 모두 1이면 클록이 올 때마다 값이 반대로 바뀌어요. 0 → 1 → 0 → 1이므로 세 번 뒤에는 1이에요. 값이 정해지지 않는 것은 SR 플립플롭에 S와 R을 모두 1로 넣었을 때의 문제예요."
  },
  {
    id: "telecom-craftsman-019", certId: "telecom-craftsman", day: 7, subject: "통신시스템 구축·운용", status: "확인 완료",
    question: "휴대전화로 통화하며 차로 이동하는데, 연결된 기지국이 바뀌어도 통화가 끊기지 않습니다. 이 기능은?",
    code: null,
    choices: [
      "핸드오버",
      "페이징",
      "다이버시티",
      "로밍"
    ],
    answer: 1,
    explain: "핸드오버(핸드오프)는 이동하는 동안 통화나 데이터를 옆 기지국으로 넘겨주는 기능이에요. 로밍은 내가 가입하지 않은 다른 통신사의 망(예: 외국)을 빌려 쓰는 것이라 서로 달라요."
  },
  {
    id: "telecom-craftsman-020", certId: "telecom-craftsman", day: 7, subject: "정보설비기준", status: "확인 완료",
    question: "세대 안의 조명, 가스 차단기 등을 유무선으로 연결하고, 세대 안의 망과 단지의 망을 서로 이어 줄 장치가 필요합니다. 현행 고시의 홈네트워크장비 가운데 알맞은 것은?",
    code: null,
    choices: [
      "단지네트워크장비",
      "홈게이트웨이",
      "원격검침시스템",
      "단지서버"
    ],
    answer: 2,
    explain: "홈게이트웨이는 세대 안에 두고 안쪽 기기와 바깥 망을 이어 주는 문 역할을 해요. 단지서버는 단지 전체의 설비와 데이터를 총괄 관리하고, 단지네트워크장비는 방화벽이나 스위치처럼 단지망을 이루는 장비예요."
  },
  {
    id: "telecom-craftsman-021", certId: "telecom-craftsman", day: 7, subject: "정보통신일반", status: "확인 완료",
    question: "무전기에서는 말하는 단추를 누르는 동안 상대의 말을 들을 수 없고, 손을 떼야 들립니다. 이 통신 방식은?",
    code: null,
    choices: [
      "단방향 통신",
      "전이중 통신",
      "반이중 통신",
      "비동기 통신"
    ],
    answer: 3,
    explain: "양쪽 모두 보내고 받을 수 있지만 동시에는 못 하는 것이 반이중이에요. 전화처럼 동시에 되면 전이중, 라디오 방송처럼 한쪽으로만 가면 단방향이에요. 비동기는 방향이 아니라 박자를 맞추는 방법의 이름이에요."
  },
  {
    id: "telecom-craftsman-022", certId: "telecom-craftsman", day: 8, subject: "컴퓨터시스템", status: "확인 완료",
    question: "문서 프로그램을 더블 클릭해 열었습니다. SSD에 저장된 프로그램이 실행되기까지 데이터가 가는 순서로 맞는 것은?",
    code: null,
    choices: [
      "SSD → 캐시 → 주기억장치(RAM) → CPU",
      "주기억장치(RAM) → SSD → 캐시 → CPU",
      "SSD → CPU → 주기억장치(RAM) → 캐시",
      "SSD → 주기억장치(RAM) → 캐시 → CPU"
    ],
    answer: 4,
    explain: "CPU는 SSD에 있는 프로그램을 바로 실행하지 못하므로 먼저 RAM으로 가져와요. 그 가운데 자주 쓰는 것은 더 빠른 캐시에 잠시 두고 써요. 그래서 RAM이 부족하면 프로그램이 느려져요."
  },
  {
    id: "telecom-craftsman-023", certId: "telecom-craftsman", day: 8, subject: "통신시스템 구축·운용", status: "확인 완료",
    question: "센서 12대에 줄 네트워크를 만듭니다. 게이트웨이까지 합쳐 주소 13개가 필요하고, 남는 주소를 가장 적게 하려고 합니다. 알맞은 서브넷 마스크는?",
    code: null,
    choices: [
      "255.255.255.192",
      "255.255.255.224",
      "255.255.255.240",
      "255.255.255.248"
    ],
    answer: 3,
    explain: "255.255.255.240은 주소 16개 가운데 네트워크 주소와 브로드캐스트 주소를 뺀 14개를 쓸 수 있어 13개가 들어가요. 248은 6개뿐이라 모자라고, 224는 30개라 들어가지만 남는 주소가 많아요."
  },
  {
    id: "telecom-craftsman-024", certId: "telecom-craftsman", day: 8, subject: "정보설비기준", status: "확인 완료",
    question: "정보통신공사업 등록을 하지 않은 사람이 맡아도 되는 '경미한 공사'는? (시행령 제4조 제1항 제2호~제4호만으로 판단합니다)",
    code: null,
    choices: [
      "건축물에 구내통신선로 4회선을 설치하는 공사",
      "라우터를 늘리면서 LAN 4회선을 더하는 공사",
      "건축물에 구내통신선로 20회선을 설치하는 공사",
      "연면적 3,000㎡ 건물에 CCTV를 설치하는 공사"
    ],
    answer: 1,
    explain: "구내통신선로는 5회선 이하일 때 경미한 공사예요. LAN을 5회선 이하로 늘리는 것도 해당하지만 라우터나 허브를 함께 늘리면 빠지고, CCTV는 연면적 1,000㎡ 이하 건물일 때만 해당해요."
  },
  {
    id: "telecom-craftsman-025", certId: "telecom-craftsman", day: 9, subject: "정보통신일반", status: "확인 완료",
    question: "큰 모터가 많은 공장에서 케이블 한 가닥으로 카메라에 전원(PoE)과 영상을 함께 보내려고 합니다. 모터에서 나오는 전기 잡음 때문에 영상이 자주 끊깁니다. 가장 알맞은 선택은?",
    code: null,
    choices: [
      "광케이블을 카메라까지 넣는다",
      "UTP 케이블을 쓰고 선 한 쌍을 접지한다",
      "STP 케이블을 쓰고 겉의 금속 막은 연결하지 않는다",
      "STP 케이블을 쓰고 겉의 금속 막을 접지한다"
    ],
    answer: 4,
    explain: "STP는 선을 감싼 금속 막이 바깥 잡음을 막아 주고, 접지를 해야 막은 잡음이 땅으로 빠져요. 광케이블은 전기 잡음에 가장 강하지만 빛만 보내므로 카메라에 전원을 줄 수 없어요. UTP에는 막아 줄 금속 막이 없어요."
  },
  {
    id: "telecom-craftsman-026", certId: "telecom-craftsman", day: 9, subject: "컴퓨터시스템", status: "확인 완료",
    question: "ASCII 코드에서 대문자 A는 65입니다. 문자 D를 7비트 2진수로 나타내면?",
    code: null,
    choices: [
      "1000011",
      "1000100",
      "1000101",
      "1100100"
    ],
    answer: 2,
    explain: "A가 65이면 B 66, C 67, D 68이고 68 = 64 + 4이므로 1000100이에요. 1100100은 100으로 소문자 d예요. 대문자와 소문자는 32만큼 차이가 나요."
  },
  {
    id: "telecom-craftsman-027", certId: "telecom-craftsman", day: 9, subject: "통신시스템 구축·운용", status: "확인 완료",
    question: "R1에 접속해 PC-B가 있는 네트워크로 가는 정적 경로를 하나 넣으려고 합니다. 목적지 네트워크와 다음 라우터 주소로 맞는 것은?",
    code: "[10.0.0.0/24] ─ R1 (172.16.0.1) ── (172.16.0.2) R2 ─ [10.0.1.0/24]\n   PC-A                                              PC-B",
    choices: [
      "목적지 172.16.0.2, 다음 주소 10.0.1.0",
      "목적지 10.0.1.0/24, 다음 주소 172.16.0.1",
      "목적지 10.0.1.0/24, 다음 주소 172.16.0.2",
      "목적지 10.0.0.0/24, 다음 주소 172.16.0.2"
    ],
    answer: 3,
    explain: "정적 경로에는 '가려는 네트워크'와 '그쪽으로 가는 바로 다음 라우터의 주소'를 적어요. R1에서 다음 라우터는 R2이므로 172.16.0.2예요. 답장이 돌아오려면 R2에도 10.0.0.0/24로 가는 경로가 있어야 해요."
  },
  {
    id: "telecom-craftsman-028", certId: "telecom-craftsman", day: 10, subject: "정보설비기준", status: "확인 완료",
    question: "벼락이 치는 날마다 옥외에서 들어온 동선(구리) 통신선에 연결된 장비가 고장 납니다. 현행 기술기준에 따라 이런 이상 전압이 들어올 우려가 있는 설비에 해야 할 조치는?",
    code: null,
    choices: [
      "장비에 무정전 전원 장치(UPS)를 단다",
      "보호기를 설치하고 접지한다",
      "보호기만 설치하고 접지는 하지 않는다",
      "통신선에 플라스틱 관을 씌우고 장비를 접지한다"
    ],
    answer: 2,
    explain: "보호기는 갑자기 큰 전압이나 전류가 들어올 때 땅으로 흘려 보내거나 막아 장비를 지켜요. 땅으로 빠질 길이 필요하므로 접지도 함께 해요. UPS는 전원 쪽을 지킬 뿐이라 통신선으로 들어오는 벼락은 막지 못해요."
  },
  {
    id: "telecom-craftsman-029", certId: "telecom-craftsman", day: 10, subject: "정보통신일반", status: "확인 완료",
    question: "100MHz 전파를 받는 반파장 다이폴 안테나(길이가 파장의 절반인 안테나)를 만들려고 합니다. 이론상 길이는? (전파 속도는 3×10⁸ m/s)",
    code: null,
    choices: [
      "0.75m",
      "1.5m",
      "3m",
      "6m"
    ],
    answer: 2,
    explain: "파장은 속도÷주파수이므로 3×10⁸ ÷ 10⁸ = 3m이고, 그 절반인 1.5m예요. 3m는 파장 전체의 길이예요. 주파수가 높아지면 파장이 짧아져서 안테나도 작아져요."
  },
  {
    id: "telecom-craftsman-030", certId: "telecom-craftsman", day: 10, subject: "통신시스템 구축·운용", status: "확인 완료",
    question: "광케이블을 새로 정리한 뒤 받는 쪽 빛의 세기가 아래처럼 약해졌습니다. 단자함 안에서 케이블이 지름 2cm로 여러 번 감겨 있습니다. 끊어지거나 눌린 곳은 없고 커넥터도 깨끗합니다. 원인을 없애는 조치로 가장 알맞은 것은?",
    code: "정리 전 수신 세기 : -12dBm\n정리 후 수신 세기 : -19dBm",
    choices: [
      "더 크고 완만한 원으로 다시 감는다",
      "감은 크기는 그대로 두고 감은 횟수만 줄인다",
      "같은 크기로 겹치지 않게 펴서 다시 감는다",
      "남는 길이가 없게 팽팽하게 당겨 묶는다"
    ],
    answer: 1,
    explain: "광섬유를 너무 급하게 구부리면 빛이 밖으로 새어 손실이 커져요. 여기서는 7dB나 줄었어요. 제조사가 정한 굽힘 반경보다 크게 감아야 하고, 횟수만 줄이면 급하게 굽은 곳이 남아요. 팽팽하게 당기면 꺾이거나 힘을 받아 손실이 더 커질 수 있어요."
  }
];
