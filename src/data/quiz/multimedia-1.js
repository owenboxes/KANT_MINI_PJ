// 1~10일 차 (난이도 하). 직접 만든 문제예요. 칸 설명은 index.js에 있어요.
// 검증(정답을 가리고 풀기, 해설 확인)을 통과하면 status를 "확인 완료"로 바꿔요.
export default [
  {
    id: "multimedia-001", certId: "multimedia", day: 1, subject: "멀티미디어개론", status: "확인 완료",
    question: "가구 회사가 휴대전화 카메라로 비춘 내 방 화면 위에 소파 모델을 실제 크기로 겹쳐 보여 주는 앱을 만들려고 합니다. 이 서비스에 가장 가까운 기술은 무엇인가요?",
    code: null,
    choices: [
      "가상현실(VR)",
      "홀로그램",
      "360도 영상",
      "증강현실(AR)"
    ],
    answer: 4,
    explain: "증강현실은 실제 장면 위에 가상의 물체를 겹쳐 보여 줘요. 가상현실은 실제 방을 가리고 전체를 가상 공간으로 바꾸는 것이라, 내 방에 놓인 모습을 확인하려는 목적에는 덜 맞아요. 360도 영상은 미리 찍어 둔 장면을 둘러보는 거예요."
  },
  {
    id: "multimedia-002", certId: "multimedia", day: 1, subject: "멀티미디어 저작", status: "확인 완료",
    question: "다음 표에서 SQL을 실행하면 몇 행이 나오나요?",
    code: "[videos]                 [authors]\nid  title   author_id    id  name\n1   여름    10           10  가람\n2   바다    20           20  나루\n3   산책    10           30  다온\n\nSELECT v.title, a.name\nFROM videos v\nINNER JOIN authors a ON v.author_id = a.id\nWHERE a.name = '가람';",
    choices: [
      "2행",
      "1행",
      "3행",
      "4행"
    ],
    answer: 1,
    explain: "안쪽 조인은 두 표에서 번호가 맞는 줄만 이어요. 이어진 3행 가운데 이름이 가람인 것은 여름과 산책 2행이에요. 다온은 만든 영상이 없어서 조인 결과에 나오지 않아요."
  },
  {
    id: "multimedia-003", certId: "multimedia", day: 1, subject: "멀티미디어 제작 기술", status: "확인 완료",
    question: "영상과 소리를 합한 평균 전송률이 8Mbps(1초에 800만 비트)인 10분짜리 영상의 파일 크기는 약 얼마인가요? 1MB는 100만 바이트로 계산합니다.",
    code: null,
    choices: [
      "80MB",
      "600MB",
      "4,800MB",
      "6,000MB"
    ],
    answer: 2,
    explain: "8Mbps는 1초에 1MB(8비트가 1바이트)이고 10분은 600초라 약 600MB예요. 비트를 바이트로 바꾸지 않고 8×600으로 계산하면 4,800이라는 여덟 배 큰 값이 나와요."
  },
  {
    id: "multimedia-004", certId: "multimedia", day: 2, subject: "멀티미디어 기획 및 디자인", status: "확인 완료",
    question: "웹 안전 색상 216가지는 빨강, 초록, 파랑 값을 각각 00, 33, 66, 99, CC, FF 가운데서만 골라 만듭니다. 다음 가운데 웹 안전 색상인 것은 무엇인가요?",
    code: null,
    choices: [
      "#3399CC",
      "#3398CC",
      "#3090C0",
      "#808080"
    ],
    answer: 1,
    explain: "두 자리씩 나누어 33, 99, CC가 모두 여섯 값 안에 있는지 보면 돼요. #808080은 흔히 쓰는 회색이지만 80이 여섯 값에 없어서 웹 안전 색상이 아니에요."
  },
  {
    id: "multimedia-005", certId: "multimedia", day: 2, subject: "멀티미디어 제작 기술", status: "확인 완료",
    question: "소리를 48kHz(1초에 48,000번)로 샘플링할 때 이론적으로 담을 수 있는 가장 높은 소리의 한계는 약 얼마인가요?",
    code: null,
    choices: [
      "12kHz",
      "24kHz",
      "48kHz",
      "96kHz"
    ],
    answer: 2,
    explain: "소리를 되살리려면 한 번의 진동마다 두 번 넘게 재야 해서, 한계는 샘플링 주파수의 절반이에요. 이보다 높은 소리가 들어오면 엉뚱한 낮은 소리로 바뀌는 에일리어싱이 생기므로 미리 걸러 내요."
  },
  {
    id: "multimedia-006", certId: "multimedia", day: 2, subject: "멀티미디어개론", status: "확인 완료",
    question: "외부 촬영팀이 영상 파일을 회사 서버로 올리는데, 지금 쓰는 FTP는 비밀번호와 파일 내용이 암호화되지 않습니다. 파일 전송 기능은 그대로 두고 이 문제를 고치려면 무엇으로 바꿔야 하나요?",
    code: null,
    choices: [
      "SFTP",
      "TFTP",
      "익명(Anonymous) FTP",
      "수동 모드(Passive) FTP"
    ],
    answer: 1,
    explain: "SFTP는 SSH로 만든 암호화된 통로로 로그인 정보와 파일을 모두 보내요. TFTP는 기능을 줄인 간단한 전송 방식이라 로그인도 암호화도 없어요. 수동 모드는 연결을 맺는 방향만 바꿀 뿐 내용은 여전히 읽을 수 있는 상태로 오가요."
  },
  {
    id: "multimedia-007", certId: "multimedia", day: 3, subject: "멀티미디어 저작", status: "확인 완료",
    question: "영상 플레이어에서 사용자가 켜고 끌 수 있는 한국어 자막을 붙이려고 합니다. 빈칸에 넣을 태그는 무엇인가요?",
    code: "<video controls>\n  <source src=\"tour.mp4\" type=\"video/mp4\">\n  <____ kind=\"subtitles\" src=\"tour_ko.vtt\" srclang=\"ko\" label=\"한국어\">\n</video>",
    choices: [
      "caption",
      "source",
      "figcaption",
      "track"
    ],
    answer: 4,
    explain: "track은 video나 audio에 시간에 맞춘 자막 파일을 붙이는 요소예요. source는 영상 파일의 후보를 적는 곳이고, caption은 표의 제목에, figcaption은 그림 묶음의 설명에 써요."
  },
  {
    id: "multimedia-008", certId: "multimedia", day: 3, subject: "멀티미디어개론", status: "확인 완료",
    question: "편집실 컴퓨터에서 영상 사이트가 이름(도메인)으로는 열리지 않지만, 그 서버의 IP 주소로는 정상으로 통신됩니다. 다른 컴퓨터에서는 이름으로도 잘 열립니다. 가장 먼저 의심할 것은 무엇인가요?",
    code: null,
    choices: [
      "이 컴퓨터의 DNS 설정",
      "이 컴퓨터의 랜선 연결",
      "영상 서버의 전원",
      "이 컴퓨터의 IP 주소 충돌"
    ],
    answer: 1,
    explain: "IP 주소로 통신이 되니 케이블, 주소, 서버는 살아 있어요. 이름을 IP 주소로 바꿔 주는 DNS만 실패한 상황이에요. OSI 7계층으로 보면 아래쪽 계층은 정상이고 응용 계층의 서비스를 살펴야 해요."
  },
  {
    id: "multimedia-009", certId: "multimedia", day: 3, subject: "멀티미디어 기획 및 디자인", status: "확인 완료",
    question: "홍보 영상 제작 일정이 아래와 같습니다. 사람이 넉넉해 함께 할 수 있는 일은 동시에 한다면, 전체는 최소 며칠이 걸리나요?",
    code: "작업       기간    먼저 끝나야 할 작업\n대본       3일     없음\n촬영       5일     대본\n음악 제작  2일     대본\n편집       4일     촬영, 음악 제작",
    choices: [
      "9일",
      "12일",
      "14일",
      "7일"
    ],
    answer: 2,
    explain: "촬영과 음악 제작은 동시에 하므로 더 오래 걸리는 촬영 5일이 일정을 정해요. 3+5+4 = 12일이에요. 음악 제작은 3일까지 늦어져도 전체 일정이 밀리지 않아요. 모두 더한 14일은 한 가지씩 차례로 할 때예요."
  },
  {
    id: "multimedia-010", certId: "multimedia", day: 4, subject: "멀티미디어 제작 기술", status: "확인 완료",
    question: "짙은 색 옷을 입은 사람을 어두운 벽 앞에서 찍었더니 머리와 어깨가 벽에 묻혀 보입니다. 얼굴의 밝기는 알맞습니다. 사람과 배경을 나누어 보이게 하려면 어떤 조명을 더해야 하나요?",
    code: null,
    choices: [
      "키 라이트(주광)",
      "필 라이트(보조광)",
      "아이 라이트(눈빛 조명)",
      "백 라이트(역광)"
    ],
    answer: 4,
    explain: "백 라이트는 사람 뒤쪽에서 비춰 머리와 어깨 가장자리에 밝은 선을 만들어 배경과 떼어 놓아요. 키 라이트와 필 라이트를 더하면 이미 알맞은 얼굴의 밝기만 바뀌어요. 아이 라이트는 눈동자에 작은 빛을 넣는 조명이에요."
  },
  {
    id: "multimedia-011", certId: "multimedia", day: 4, subject: "멀티미디어 기획 및 디자인", status: "확인 완료",
    question: "오스트발트 색체계는 모든 색을 흰색량 + 검정량 + 순색량 = 100으로 나타냅니다. 어떤 색의 흰색량이 20, 검정량이 45일 때 순색량은 얼마이고, 여기서 검정량만 순색량으로 10 옮기면 어떻게 보이나요?",
    code: null,
    choices: [
      "순색량 25, 더 탁하고 어두워진다",
      "순색량 35, 더 탁하고 어두워진다",
      "순색량 35, 더 선명해진다",
      "순색량 65, 더 선명해진다"
    ],
    answer: 3,
    explain: "100에서 20과 45를 빼면 순색량은 35예요. 검정이 줄고 순색이 늘면 색기가 강해져 더 선명해 보여요. 65는 흰색과 검정을 더한 값이라 순색량과 혼동하기 쉬워요."
  },
  {
    id: "multimedia-012", certId: "multimedia", day: 4, subject: "멀티미디어 저작", status: "확인 완료",
    question: "아래 표에 SQL을 실행했을 때 나오는 결과는 무엇인가요?",
    code: "[plays]\ngenre   minutes\n음악    30\n음악    50\n교육    90\n교육    10\n여행    40\n\nSELECT genre, SUM(minutes) AS total\nFROM plays\nWHERE minutes >= 30\nGROUP BY genre\nHAVING SUM(minutes) >= 80\nORDER BY total DESC;",
    choices: [
      "교육 90, 음악 80",
      "교육 100, 음악 80",
      "교육 90, 음악 80, 여행 40",
      "교육 90"
    ],
    answer: 1,
    explain: "WHERE가 먼저 30분보다 짧은 교육 10분을 빼고, 남은 줄을 묶어 합을 구해요. 그 뒤 HAVING이 합이 80 이상인 묶음만 남겨 교육 90과 음악 80이 나와요. 10분을 빼지 않으면 교육이 100으로 틀리게 돼요."
  },
  {
    id: "multimedia-013", certId: "multimedia", day: 5, subject: "멀티미디어개론", status: "확인 완료",
    question: "아는 작가의 단편 소설을 바탕으로 웹툰을 만들어 공개하려고 합니다. 소설의 저작권은 작가에게 있고 보호 기간도 남아 있습니다. 알맞은 판단은 무엇인가요?",
    code: null,
    choices: [
      "그림을 직접 그리므로 허락이 필요 없고, 웹툰은 따로 저작물로 보호된다",
      "원작 작가의 허락을 받아야 하고, 완성된 웹툰은 저작물로 보호되지 않는다",
      "원작 작가의 허락을 받아야 하고, 완성된 웹툰은 따로 저작물로 보호된다",
      "출처를 적으면 허락이 필요 없고, 웹툰의 권리는 원작 작가가 모두 가진다"
    ],
    answer: 3,
    explain: "원작을 바꾸어 새로 만든 것을 2차적저작물이라고 하고, 이를 만들 권리는 원작자에게 있어요. 허락을 받아 만든 웹툰은 독자적인 저작물로 보호돼요. 출처 표시만으로 허락을 대신할 수는 없어요."
  },
  {
    id: "multimedia-014", certId: "multimedia", day: 5, subject: "멀티미디어 제작 기술", status: "확인 완료",
    question: "샘플링 주파수 48kHz, 16비트, 스테레오(2채널)로 압축하지 않고 10초를 녹음했습니다. 소리 데이터의 크기는 몇 바이트인가요?",
    code: null,
    choices: [
      "480,000바이트",
      "960,000바이트",
      "1,920,000바이트",
      "15,360,000바이트"
    ],
    answer: 3,
    explain: "48,000번 × 2바이트(16비트) × 2채널 × 10초 = 1,920,000바이트예요. 960,000은 채널을 하나로만 센 값이고, 15,360,000은 바이트로 바꾸지 않은 비트 수예요."
  },
  {
    id: "multimedia-015", certId: "multimedia", day: 5, subject: "멀티미디어 저작", status: "확인 완료",
    question: "다음 JavaScript가 출력하는 값은 무엇인가요?",
    code: "const seconds = [5, 40, 100, 9];\nseconds.sort();\nconsole.log(seconds.join(\", \"));",
    choices: [
      "5, 9, 40, 100",
      "100, 40, 5, 9",
      "100, 40, 9, 5",
      "5, 40, 100, 9"
    ],
    answer: 2,
    explain: "비교 함수를 주지 않은 sort는 값을 문자열로 바꿔 앞 글자부터 비교해요. 그래서 1, 4, 5, 9로 시작하는 순서가 돼요. 숫자 크기대로 늘어놓으려면 sort((a, b) => a - b)처럼 비교 함수를 줘야 해요."
  },
  {
    id: "multimedia-016", certId: "multimedia", day: 6, subject: "멀티미디어 기획 및 디자인", status: "확인 완료",
    question: "영상 올리기를 누르면 처리에 40초쯤 걸리는데, 화면에 아무 변화가 없어 사용자들이 단추를 여러 번 누릅니다. 처리 시간은 줄일 수 없을 때 상호작용 설계로 가장 알맞은 해결은 무엇인가요?",
    code: null,
    choices: [
      "단추를 더 크게 하고 눈에 띄는 색으로 바꾼다",
      "누를 때마다 짧은 소리를 내고 계속 누를 수 있게 둔다",
      "단추를 잠그고 진행률과 남은 단계를 보여 준다",
      "처리가 끝났을 때 완료 알림을 크게 띄운다"
    ],
    answer: 3,
    explain: "사용자는 자기 행동이 받아들여졌는지 알 수 없을 때 다시 눌러요. 지금 상태를 바로 보여 주고 중복 입력을 막으면 불안과 오류가 함께 줄어요. 끝난 뒤의 알림은 기다리는 40초 동안에는 아무 도움이 되지 않아요."
  },
  {
    id: "multimedia-017", certId: "multimedia", day: 6, subject: "멀티미디어개론", status: "확인 완료",
    question: "같은 영상을 여러 화질로 짧게 나누어 두고, 시청자의 상황에 따라 다음 조각부터 다른 화질로 바꾸어 보내는 OTT 서비스가 있습니다. 이 방식의 가장 큰 목적은 무엇인가요?",
    code: null,
    choices: [
      "시청자 모두가 같은 장면을 같은 시각에 보게 하는 것",
      "서버에 저장하는 영상 파일의 전체 용량을 줄이는 것",
      "영상을 내려받은 뒤에만 재생하게 해서 불법 복제를 막는 것",
      "인터넷 속도가 변해도 재생이 멈추는 일을 줄이는 것"
    ],
    answer: 4,
    explain: "이 방식을 적응형 스트리밍이라고 해요. 네트워크 상황에 맞춰 화질을 바꿔 멈춤을 줄여요. 같은 영상을 여러 화질로 만들어 두므로 서버의 저장 용량은 오히려 늘어나요."
  },
  {
    id: "multimedia-018", certId: "multimedia", day: 6, subject: "멀티미디어 제작 기술", status: "확인 완료",
    question: "강의 영상에서 원하는 곳으로 건너뛸 때마다 화면이 뜨는 데 오래 걸립니다. 전체 화면 정보를 담은 I 프레임(키 프레임)이 10초마다 하나씩 있었습니다. 간격을 2초로 줄이면 같은 화질에서 어떤 변화가 예상되나요?",
    code: null,
    choices: [
      "건너뛰기가 빨라지고 파일은 작아지기 쉽다",
      "건너뛰기가 빨라지고 파일은 커지기 쉽다",
      "건너뛰기가 느려지고 파일은 커지기 쉽다",
      "건너뛰기가 느려지고 파일은 작아지기 쉽다"
    ],
    answer: 2,
    explain: "P와 B 프레임은 다른 프레임과의 차이만 담아서, 재생을 시작하려면 앞의 I 프레임부터 풀어야 해요. I 프레임이 촘촘하면 풀 양이 줄어 빨라지지만, 한 장을 통째로 담으므로 용량은 늘어나요."
  },
  {
    id: "multimedia-019", certId: "multimedia", day: 7, subject: "멀티미디어 저작", status: "확인 완료",
    question: "아래 두 표에서 외래 키 검사가 켜져 있습니다. 표에 적힌 자료가 이미 들어 있을 때 실패하는 명령은 무엇인가요?",
    code: "CREATE TABLE album (id INTEGER PRIMARY KEY, title TEXT);\nCREATE TABLE photo (\n  id INTEGER PRIMARY KEY,\n  album_id INTEGER NOT NULL REFERENCES album(id)\n);\n-- album : (1, '제주'), (2, '부산')\n-- photo : (100, 1), (101, 1)",
    choices: [
      "DELETE FROM album WHERE id = 1;",
      "DELETE FROM album WHERE id = 2;",
      "INSERT INTO photo VALUES (102, 2);",
      "INSERT INTO album VALUES (3, '강릉');"
    ],
    answer: 1,
    explain: "1번 앨범은 사진 두 장이 가리키고 있어 지우면 주인 없는 사진이 생기므로 막혀요. 2번 앨범을 가리키는 사진은 없어서 지울 수 있어요. 새 사진을 2번 앨범에 넣는 것도 앨범이 있으니 괜찮아요."
  },
  {
    id: "multimedia-020", certId: "multimedia", day: 7, subject: "멀티미디어 기획 및 디자인", status: "확인 완료",
    question: "색상을 0°~360°의 원으로 나타낸 색상환에서 기준색이 40°입니다. 보색의 양옆 30°에 있는 두 색을 함께 쓰는 분열보색 배색을 하려면 어떤 색상을 골라야 하나요?",
    code: null,
    choices: [
      "10°와 70°",
      "160°와 280°",
      "190°와 250°",
      "130°와 310°"
    ],
    answer: 3,
    explain: "보색은 40+180 = 220°이고, 그 양옆 30°는 190°와 250°예요. 보색의 대비는 살리면서 조금 부드럽게 쓰는 배색이에요. 160°와 280°는 120°씩 떨어진 삼각 배색이에요."
  },
  {
    id: "multimedia-021", certId: "multimedia", day: 7, subject: "멀티미디어 제작 기술", status: "확인 완료",
    question: "키 프레임 애니메이션에서 공의 가로 위치가 10번 프레임에 100픽셀, 30번 프레임에 500픽셀입니다. 두 키 프레임 사이를 일정한 속도(선형)로 채우면 15번 프레임의 위치는 얼마인가요?",
    code: null,
    choices: [
      "150픽셀",
      "200픽셀",
      "250픽셀",
      "300픽셀"
    ],
    answer: 2,
    explain: "20프레임 동안 400픽셀을 움직이니 한 프레임에 20픽셀이에요. 10번에서 5프레임이 지났으므로 100+20×5 = 200이에요. 출발점 10번을 빼지 않고 15프레임으로 계산하면 엉뚱한 값이 나와요."
  },
  {
    id: "multimedia-022", certId: "multimedia", day: 8, subject: "멀티미디어개론", status: "확인 완료",
    question: "영상 편집 중 컴퓨터가 자주 멈춥니다. 멈출 때 잰 값이 아래와 같다면 어떤 부품을 가장 먼저 바꾸거나 늘려야 하나요?",
    code: "CPU 사용률                 28%\n그래픽 처리장치 사용률     31%\n메모리(RAM)                15.7GB / 16GB\nSSD에 만든 가상 메모리     12GB 사용 중\nSSD가 읽고 쓰는 시간       100%  (편집 프로그램을 끄면 3%)\nSSD에 저장된 양            380GB / 1TB",
    choices: [
      "코어가 더 많은 CPU",
      "더 빠른 그래픽 처리장치",
      "용량이 더 큰 메모리(RAM)",
      "용량이 더 큰 SSD"
    ],
    answer: 3,
    explain: "메모리가 거의 가득 차서, 넘친 12GB를 훨씬 느린 SSD에 옮겨 놓고 쓰고 있어요. 이것이 가상 메모리예요. SSD가 100%로 바쁜 것은 그 결과이고 저장할 자리는 절반 넘게 남아 있어, 큰 SSD로 바꿔도 메모리 부족은 그대로예요."
  },
  {
    id: "multimedia-023", certId: "multimedia", day: 8, subject: "멀티미디어 저작", status: "확인 완료",
    question: "다음 CSS에서 a1과 b1이 화면에서 겹칩니다. 어느 것이 위에 보이나요?",
    code: "#a  { position: relative; z-index: 1; }\n#b  { position: relative; z-index: 2; }\n#a1 { position: absolute; z-index: 999; }\n#b1 { position: absolute; z-index: 5; }\n\n<div id=\"a\"><div id=\"a1\"></div></div>\n<div id=\"b\"><div id=\"b1\"></div></div>",
    choices: [
      "a1이 위에 보인다",
      "문서에서 먼저 나온 쪽이 위에 보인다",
      "둘 다 absolute라서 순서가 정해지지 않는다",
      "b1이 위에 보인다"
    ],
    answer: 4,
    explain: "a와 b가 각각 쌓임 맥락(겹치는 순서를 따로 정하는 묶음)을 만들어요. a1의 999는 a 안에서만 뜻이 있어서, 바깥에서는 a의 1과 b의 2를 비교해 b 묶음 전체가 위로 와요."
  },
  {
    id: "multimedia-024", certId: "multimedia", day: 8, subject: "멀티미디어 기획 및 디자인", status: "확인 완료",
    question: "전시관 안내 화면에서 혼잡도를 빨강과 초록의 같은 크기 동그라미로만 나타냈습니다. 두 색을 구별하기 어려운 관람객도 쓸 수 있게 고치는 가장 확실한 방법은 무엇인가요?",
    code: null,
    choices: [
      "빨강과 초록의 채도를 둘 다 가장 높게 올린다",
      "색과 함께 \"여유\", \"혼잡\" 글자와 서로 다른 모양을 쓴다",
      "동그라미의 크기를 둘 다 똑같이 두 배로 키운다",
      "화면 아래에 \"빨강은 혼잡, 초록은 여유\"라는 설명을 적는다"
    ],
    answer: 2,
    explain: "색 말고도 글자와 모양으로 같은 정보를 주면 색을 구별하지 못해도 뜻을 알 수 있어요. 색 설명을 적어도 어느 동그라미가 빨강인지 알아볼 수 없으면 도움이 되지 않아요."
  },
  {
    id: "multimedia-025", certId: "multimedia", day: 9, subject: "멀티미디어 제작 기술", status: "확인 완료",
    question: "확장자가 mp4인 두 영상을 같은 재생기로 열었습니다. 하나는 잘 나오는데 다른 하나는 소리만 나오고 화면이 나오지 않습니다. 파일은 깨지지 않았습니다. 가장 가능성이 큰 원인은 무엇인가요?",
    code: null,
    choices: [
      "재생기가 두 번째 영상의 컨테이너 형식을 지원하지 않는다",
      "재생기가 두 번째 영상의 오디오 코덱을 지원하지 않는다",
      "재생기가 두 번째 영상의 비디오 코덱을 지원하지 않는다",
      "두 번째 영상의 화면 비율이 재생기 창의 비율과 다르다"
    ],
    answer: 3,
    explain: "mp4는 영상과 소리를 담는 상자인 컨테이너이고, 안의 영상을 압축하는 방식인 코덱은 서로 다를 수 있어요. 소리가 나왔으니 상자는 열렸고 오디오 코덱도 지원된 거예요. 화면 비율이 다르면 검은 여백이 생길 뿐 화면은 나와요."
  },
  {
    id: "multimedia-026", certId: "multimedia", day: 9, subject: "멀티미디어개론", status: "확인 완료",
    question: "설치 파일과 그 파일의 해시값(내용으로 계산한 짧은 값)을 같은 내려받기 페이지에 올려 두었습니다. 공격자가 이 페이지를 마음대로 고칠 수 있게 되었을 때, 사용자가 바뀐 파일을 알아챌 가능성이 가장 높은 방법은 무엇인가요?",
    code: null,
    choices: [
      "운영체제가 확인하는 개발사의 전자서명을 검사한다",
      "같은 페이지에 적힌 해시값과 파일의 해시값을 비교한다",
      "같은 페이지에 적힌 파일 크기와 받은 파일의 크기를 비교한다",
      "같은 페이지에서 파일을 한 번 더 받아 두 파일을 비교한다"
    ],
    answer: 1,
    explain: "공격자는 파일을 바꾸면서 페이지의 해시값과 크기도 함께 고칠 수 있어요. 전자서명은 개발사만 가진 비밀 키가 있어야 만들 수 있어 페이지를 고친 것만으로는 흉내 내기 어려워요."
  },
  {
    id: "multimedia-027", certId: "multimedia", day: 9, subject: "멀티미디어 저작", status: "확인 완료",
    question: "아래 표에서 SQL의 결과는 무엇인가요?",
    code: "[review]\nid   score\n1    4\n2    NULL\n3    5\n4    0\n\nSELECT COUNT(*) AS a, COUNT(score) AS b, AVG(score) AS c\nFROM review;",
    choices: [
      "a 4, b 4, c 2.25",
      "a 3, b 3, c 3",
      "a 4, b 2, c 4.5",
      "a 4, b 3, c 3"
    ],
    answer: 4,
    explain: "COUNT(*)는 모든 줄을 세고 COUNT(score)는 값이 없는 NULL을 빼고 세요. 평균도 NULL을 빼서 (4+5+0)÷3 = 3이에요. 0은 값이 있는 것이라 빼지 않아요. NULL을 0으로 치면 2.25라는 다른 결과가 나와요."
  },
  {
    id: "multimedia-028", certId: "multimedia", day: 10, subject: "멀티미디어 기획 및 디자인", status: "확인 완료",
    question: "신입 직원 교육 영상의 목표가 \"직원들이 가짜 메일에 속지 않게 한다\"로 적혀 있습니다. 영상이 끝난 뒤 이 목표를 이루었는지 가장 잘 잴 수 있게 고친 것은 무엇인가요?",
    code: null,
    choices: [
      "시청 1주 안에 직원의 90%가 진짜와 섞은 메일 10개 중 8개를 바르게 가려낸다",
      "시청 1주 안에 직원의 90%가 가짜 메일 영상을 처음부터 끝까지 두 번 재생한다",
      "시청 1주 안에 직원의 90%가 가짜 메일이 위험하다고 느낀다고 설문에 답한다",
      "시청 1주 안에 직원의 90%가 가짜 메일 영상에 별점 5점 가운데 4점 이상을 준다"
    ],
    answer: 1,
    explain: "목표가 속지 않는 것이므로 실제로 가려내는 행동을 재야 해요. 재생 횟수, 위험하다는 느낌, 별점도 숫자로 잴 수 있지만 가짜 메일을 가려낼 수 있게 되었는지는 알려 주지 않아요."
  },
  {
    id: "multimedia-029", certId: "multimedia", day: 10, subject: "멀티미디어 제작 기술", status: "확인 완료",
    question: "적은 수의 면으로 만든 3D 사과가 각져 보여, 면의 수는 그대로 두고 표면 음영만 부드럽게 이어지는 스무스 셰이딩을 켰습니다. 결과로 맞는 것은 무엇인가요?",
    code: null,
    choices: [
      "표면과 바깥 윤곽선이 모두 완전한 곡선으로 바뀐다",
      "표면은 매끄러워 보이지만 바깥 윤곽선은 여전히 각져 보인다",
      "표면은 각져 보이지만 바깥 윤곽선은 곡선으로 바뀐다",
      "면의 수가 자동으로 늘어 렌더링할 도형이 많아진다"
    ],
    answer: 2,
    explain: "스무스 셰이딩은 면의 방향 값을 부드럽게 이어 빛 계산만 바꾸고 실제 모양은 바꾸지 않아요. 윤곽선까지 둥글게 하려면 면을 잘게 나누어 도형 자체를 늘려야 하고 그만큼 계산이 많아져요."
  },
  {
    id: "multimedia-030", certId: "multimedia", day: 10, subject: "멀티미디어 저작", status: "확인 완료",
    question: "영상 검색창에 적은 글을 그대로 이어 붙여 SQL을 만들고 있습니다. 검색어에 SQL 조각을 적어 다른 자료까지 빼내는 공격을 막는 데 가장 근본이 되는 방법은 무엇인가요?",
    code: "sql = \"SELECT title FROM videos WHERE title = '\" + keyword + \"'\"",
    choices: [
      "검색창에 적을 수 있는 글자 수를 화면에서 30자로 제한한다",
      "검색어의 앞뒤 빈칸을 지운 뒤 지금처럼 이어 붙인다",
      "SQL에는 자리 표시만 두고 검색어는 매개변수로 따로 넘긴다",
      "SELECT 대신 결과가 하나만 나오도록 LIMIT 1을 뒤에 붙인다"
    ],
    answer: 3,
    explain: "매개변수로 넘기면 검색어가 명령이 아니라 값으로만 다루어져 SQL의 뜻이 바뀌지 않아요. 화면의 글자 수 제한은 요청을 직접 보내면 피할 수 있고, LIMIT도 이어 붙인 공격 문장이 무력하게 만들 수 있어요."
  }
];
