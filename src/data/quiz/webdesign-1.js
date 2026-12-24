// 1~10일 차 (난이도 하). 직접 만든 문제예요. 칸 설명은 index.js에 있어요.
// 검증(정답을 가리고 풀기, 해설 확인)을 통과하면 status를 "확인 완료"로 바꿔요.
export default [
  {
    id: "webdesign-001", certId: "webdesign", day: 1, subject: "웹페이지구현", status: "확인 완료",
    question: "다음 CSS를 적용한 상자가 화면에서 차지하는 테두리까지의 가로 폭은 몇 px인가요?",
    code: ".card {\n  box-sizing: content-box;\n  width: 200px;\n  padding: 20px;\n  border: 5px solid black;\n}",
    choices: [
      "200px",
      "225px",
      "240px",
      "250px"
    ],
    answer: 4,
    explain: "content-box에서는 width가 내용 폭만 뜻해서, 200에 좌우 안쪽 여백 40과 좌우 테두리 10을 더해 250px이에요. 전체 폭을 200px로 맞추고 싶으면 box-sizing을 border-box로 바꾸면 돼요."
  },
  {
    id: "webdesign-002", certId: "webdesign", day: 1, subject: "웹페이지제작", status: "확인 완료",
    question: "화면 색을 #FF0000에서 #FFFF00으로 바꾸었습니다. 빛의 어떤 성분이 더해졌고, 화면에는 어떤 색으로 보이나요?",
    code: null,
    choices: [
      "초록 빛이 더해져 노랑으로 보인다",
      "파랑 빛이 더해져 노랑으로 보인다",
      "초록 빛이 더해져 주황으로 보인다",
      "파랑 빛이 더해져 자주로 보인다"
    ],
    answer: 1,
    explain: "색상 코드는 두 자리씩 빨강, 초록, 파랑의 세기예요. 가운데 초록 값이 00에서 FF로 커져 빨강 빛과 초록 빛이 함께 최대가 되니 노랑이 돼요. 파랑 빛을 더하면 #FF00FF, 즉 자주가 돼요."
  },
  {
    id: "webdesign-003", certId: "webdesign", day: 1, subject: "웹페이지구현", status: "확인 완료",
    question: "누르면 첫 화면으로 가는 회사 로고 이미지가 있습니다. 링크 안에는 이 이미지밖에 없습니다. 화면을 읽어 주는 프로그램을 쓰는 사람에게 가장 알맞은 alt 값은 무엇인가요?",
    code: "<a href=\"/\"><img src=\"logo.png\" alt=\"____\"></a>",
    choices: [
      "logo.png",
      "한빛상점 첫 화면",
      "파란색 동그라미 로고",
      "(빈 값) alt=\"\""
    ],
    answer: 2,
    explain: "링크 안에 이미지만 있으면 alt가 링크 이름 역할을 하므로 \"어디로 가는지\"를 적어야 해요. 빈 값은 꾸밈용 이미지에 쓰는 방법이라, 여기에 쓰면 링크의 목적을 알 수 없게 돼요."
  },
  {
    id: "webdesign-004", certId: "webdesign", day: 2, subject: "웹페이지제작", status: "확인 완료",
    question: "쇼핑몰 할인 배너에 넣을 사진을 찾다가 \"CC BY-NC 4.0\" 표시가 붙은 사진을 발견했습니다. 따로 허락을 받지 않았다면 알맞은 판단은 무엇인가요?",
    code: null,
    choices: [
      "비영리 조건이 있으므로 이 배너에는 쓰지 않는다",
      "촬영자 이름을 밝히면 이 배너에 쓸 수 있다",
      "사진의 색을 바꾸면 이 배너에 쓸 수 있다",
      "회사 이름을 사진에 넣으면 이 배너에 쓸 수 있다"
    ],
    answer: 1,
    explain: "BY는 출처 표시, NC는 영리 목적으로 쓰지 말라는 뜻이에요. 할인 배너는 물건을 팔기 위한 것이라 출처를 밝혀도 NC 조건을 어기게 돼요."
  },
  {
    id: "webdesign-005", certId: "webdesign", day: 2, subject: "웹페이지구현", status: "확인 완료",
    question: "다음 문서에서 문단의 글자색은 무엇인가요?",
    code: "<style>\n  #main p   { color: red; }\n  p.notice  { color: blue; }\n  p         { color: green; }\n</style>\n<div id=\"main\">\n  <p class=\"notice\">휴무 안내</p>\n</div>",
    choices: [
      "파랑",
      "초록",
      "기본색(검정)",
      "빨강"
    ],
    answer: 4,
    explain: "같은 요소에 여러 규칙이 겹치면 선택자의 우선순위가 높은 쪽이 이겨요. 아이디가 들어간 #main p가 클래스를 쓴 p.notice보다 높아요. 나중에 적은 규칙이 이기는 것은 우선순위가 같을 때예요."
  },
  {
    id: "webdesign-006", certId: "webdesign", day: 2, subject: "웹페이지제작", status: "확인 완료",
    question: "색채계획서에 강조색이 먼셀 기호 \"5R 4/14\"로 적혀 있습니다. 바르게 읽은 것은 무엇인가요?",
    code: null,
    choices: [
      "색상은 빨강, 명도는 4, 채도는 14",
      "색상은 빨강, 명도는 14, 채도는 4",
      "색상은 빨강, 명도는 5, 채도는 14",
      "색상은 빨강, 명도는 4, 채도는 5"
    ],
    answer: 1,
    explain: "먼셀 기호는 \"색상 명도/채도\" 순서로 적어요. 그래서 5R이 색상, 빗금 앞의 4가 밝기인 명도, 뒤의 14가 선명함인 채도예요."
  },
  {
    id: "webdesign-007", certId: "webdesign", day: 3, subject: "웹페이지구현", status: "확인 완료",
    question: "아래와 같은 폴더에서 pages 폴더 안의 about.html에 team.jpg를 넣으려고 합니다. src에 적을 상대 경로로 맞는 것은 무엇인가요?",
    code: "site/\n├─ index.html\n├─ images/\n│   └─ team.jpg\n└─ pages/\n    └─ about.html",
    choices: [
      "images/team.jpg",
      "../images/team.jpg",
      "./images/team.jpg",
      "../../images/team.jpg"
    ],
    answer: 2,
    explain: "상대 경로는 지금 문서가 있는 폴더에서 출발해요. pages에서 ..으로 한 단계 올라가 site로 간 뒤 images로 들어가면 돼요. images/team.jpg는 index.html에서 쓸 때 맞는 경로예요."
  },
  {
    id: "webdesign-008", certId: "webdesign", day: 3, subject: "웹페이지제작", status: "확인 완료",
    question: "가입 화면에서 라벨(입력칸의 이름표)과 입력칸의 간격이 위아래 모두 24px로 같습니다. 그래서 사용자가 \"이메일\"이라는 글이 위 칸의 것인지 아래 칸의 것인지 헷갈려 합니다. 라벨이 모두 바로 아래 칸의 이름일 때, 가장 알맞은 해결 방법은 무엇인가요?",
    code: null,
    choices: [
      "라벨과 위아래 칸의 간격을 모두 12px로 바꾼다",
      "라벨과 위 칸은 8px, 아래 칸은 32px 띄운다",
      "라벨과 위 칸은 32px, 아래 칸은 8px 띄운다",
      "간격은 그대로 두고 라벨만 굵은 글씨로 바꾼다"
    ],
    answer: 3,
    explain: "사람은 가까이 있는 것끼리 한 묶음으로 봐요(근접성의 원리). 짝인 아래 칸과는 좁히고 위 칸과는 벌려야 관계가 보여요. 위아래를 똑같이 좁히면 어느 쪽과 짝인지 여전히 알 수 없고, 거꾸로 벌리면 위 칸의 이름처럼 보여요."
  },
  {
    id: "webdesign-009", certId: "webdesign", day: 3, subject: "웹페이지제작", status: "확인 완료",
    question: "첫 회의에서 메뉴 위치와 상품 목록의 배치를 정해야 하는데, 참석자들이 배너 사진과 색 이야기만 하고 있습니다. 배치 논의에 집중시키려면 무엇을 가져가는 것이 가장 좋을까요?",
    code: null,
    choices: [
      "회색 상자와 글자로 영역만 나타낸 와이어프레임",
      "실제 사진과 색을 모두 입힌 완성 시안",
      "색과 질감 자료를 모아 붙인 무드보드",
      "브랜드 색과 로고 사용법을 적은 스타일 가이드"
    ],
    answer: 1,
    explain: "와이어프레임은 색과 사진을 일부러 빼고 구조만 보여 줘서, 무엇을 어디에 둘지 이야기하기 좋아요. 완성 시안은 배치도 보이지만 색과 사진으로 관심이 쏠리는 지금 문제가 그대로 남아요."
  },
  {
    id: "webdesign-010", certId: "webdesign", day: 4, subject: "웹페이지구현", status: "확인 완료",
    question: "다음 CSS에서 이웃한 상자 사이의 간격은 몇 px인가요? (상자는 3개이고 안쪽 여백, 바깥 여백, 테두리는 모두 0입니다.)",
    code: ".row  { display: flex; justify-content: space-between; width: 960px; }\n.item { width: 240px; }",
    choices: [
      "60px",
      "80px",
      "120px",
      "240px"
    ],
    answer: 3,
    explain: "남는 폭은 960 - 240×3 = 240px이고, space-between은 양 끝을 벽에 붙인 채 상자 사이 2곳에 나눠 주므로 120px씩이에요. 양 끝에도 같은 간격을 두는 space-evenly라면 4곳으로 나눠 60px이 돼요."
  },
  {
    id: "webdesign-011", certId: "webdesign", day: 4, subject: "웹페이지제작", status: "확인 완료",
    question: "단색 도형 두 개로 이루어진 로고를 작은 휴대전화 머리글과 큰 전시장 화면에 같은 파일로 쓰려고 합니다. 크게 키워도 가장자리가 흐려지지 않게 하려면 어떤 형식이 가장 알맞나요?",
    code: null,
    choices: [
      "PNG",
      "JPEG",
      "GIF",
      "SVG"
    ],
    answer: 4,
    explain: "SVG는 도형을 점이 아니라 좌표와 명령으로 저장해서 어떤 크기로 그려도 선명해요. PNG도 투명 배경에는 좋지만 정해진 개수의 점으로 저장되므로 원래 크기보다 많이 키우면 흐려져요."
  },
  {
    id: "webdesign-012", certId: "webdesign", day: 4, subject: "웹페이지구현", status: "확인 완료",
    question: "브라우저 창의 폭이 800px일 때 body의 배경색은 무엇인가요?",
    code: "body { background: white; }\n@media (min-width: 600px)  { body { background: yellow; } }\n@media (min-width: 768px)  { body { background: green; } }\n@media (min-width: 1024px) { body { background: blue; } }",
    choices: [
      "노랑",
      "초록",
      "파랑",
      "흰색"
    ],
    answer: 2,
    explain: "800px은 600px 이상과 768px 이상 조건에 모두 맞아요. 우선순위가 같으면 뒤에 적은 규칙이 이기므로 초록이에요. 1024px 이상 조건에는 맞지 않아 파랑은 적용되지 않아요."
  },
  {
    id: "webdesign-013", certId: "webdesign", day: 5, subject: "웹페이지구현", status: "확인 완료",
    question: "\"광고 수신 동의\" 글자를 눌러도 체크 상자가 선택되도록 하려고 합니다. 빈칸에 넣을 값은 무엇인가요?",
    code: "<input type=\"checkbox\" id=\"agree\" name=\"marketing\" value=\"yes\">\n<label for=\"____\">광고 수신 동의</label>",
    choices: [
      "marketing",
      "yes",
      "agree",
      "checkbox"
    ],
    answer: 3,
    explain: "label의 for에는 연결할 입력 요소의 id 값을 적어요. name은 서버로 보낼 때 쓰는 이름이라, 여기에 marketing을 적으면 글자를 눌러도 체크되지 않아요."
  },
  {
    id: "webdesign-014", certId: "webdesign", day: 5, subject: "웹페이지제작", status: "확인 완료",
    question: "흰 배경에 놓인 16px 보통 굵기 안내문의 명암비가 3.5:1로 측정되었습니다. 웹 접근성 지침 WCAG 2.2의 AA 수준 기준으로 알맞은 판단은 무엇인가요?",
    code: null,
    choices: [
      "4.5:1보다 낮으므로 글자색을 더 어둡게 바꾼다",
      "3:1을 넘었으므로 그대로 두어도 된다",
      "배경이 흰색이면 명암비 기준을 따지지 않는다",
      "본문은 7:1을 넘어야 하므로 검정으로만 쓸 수 있다"
    ],
    answer: 1,
    explain: "AA 수준에서 보통 크기 글자는 명암비가 4.5:1 이상이어야 해요. 3:1은 큰 글자에 쓰는 기준이고, 7:1은 더 엄격한 AAA 수준의 기준이에요."
  },
  {
    id: "webdesign-015", certId: "webdesign", day: 5, subject: "웹페이지제작", status: "확인 완료",
    question: "프로토타입으로 다섯 사람에게 \"장바구니에 담긴 상품 지우기\"를 시켰습니다. 네 사람이 지우기 버튼을 찾지 못했고, 다섯 사람 모두 화면 색은 마음에 든다고 했습니다. 먼저 해야 할 일은 무엇인가요?",
    code: null,
    choices: [
      "색 만족도가 높으므로 이 화면을 그대로 확정한다",
      "버튼을 찾은 한 사람의 방법을 설명서로 만들어 붙인다",
      "다섯 사람에게 버튼을 어디에 둘지 투표로 정하게 한다",
      "버튼의 위치와 표시를 고친 뒤 같은 과제로 다시 시험한다"
    ],
    answer: 4,
    explain: "사용성 테스트에서는 \"좋아요\"라는 말보다 과제를 실제로 해냈는지가 중요해요. 많은 사람이 실패한 곳을 고치고 같은 과제로 나아졌는지 확인해야 해요. 색 선호도는 버튼을 못 찾는 문제를 덮어 주지 못해요."
  },
  {
    id: "webdesign-016", certId: "webdesign", day: 6, subject: "웹페이지구현", status: "확인 완료",
    question: "수량 입력칸에 3이 적혀 있습니다. 다음 JavaScript가 출력하는 값은 무엇인가요?",
    code: "// <input id=\"qty\" value=\"3\">\nconst qty = document.querySelector(\"#qty\").value;\nconsole.log(qty + 2);",
    choices: [
      "32",
      "5",
      "3",
      "오류가 난다"
    ],
    answer: 1,
    explain: "입력칸의 value는 숫자처럼 보여도 문자열이에요. 문자열에 +를 쓰면 이어 붙이기가 되어 \"32\"가 돼요. 5를 얻으려면 Number(qty) + 2처럼 숫자로 바꿔야 해요."
  },
  {
    id: "webdesign-017", certId: "webdesign", day: 6, subject: "웹페이지제작", status: "확인 완료",
    question: "똑같은 중간 회색 #808080 버튼을 검은 배경과 흰 배경 위에 하나씩 놓았더니 두 버튼의 밝기가 달라 보였습니다. 바르게 설명한 것은 무엇인가요?",
    code: null,
    choices: [
      "명도 대비 때문에 흰 배경 위의 버튼이 더 밝아 보인다",
      "명도 대비 때문에 검은 배경 위의 버튼이 더 밝아 보인다",
      "색상 대비 때문에 검은 배경 위의 버튼이 붉게 보인다",
      "채도 대비 때문에 흰 배경 위의 버튼이 더 선명해 보인다"
    ],
    answer: 2,
    explain: "같은 색이라도 주변이 어두우면 더 밝게, 밝으면 더 어둡게 느껴지는데 이것이 명도 대비예요. 회색은 채도가 없어서 채도나 색상 차이로 설명할 상황이 아니에요."
  },
  {
    id: "webdesign-018", certId: "webdesign", day: 6, subject: "웹페이지구현", status: "확인 완료",
    question: "\"신상\" 딱지를 상품 카드의 오른쪽 위 구석에 붙이려는데, 딱지가 카드가 아니라 화면의 오른쪽 위로 가 버렸습니다. 바깥 요소에는 position이 하나도 지정되지 않았습니다. 고치는 방법은 무엇인가요?",
    code: ".card  { width: 300px; }\n.badge { position: absolute; top: 0; right: 0; }",
    choices: [
      ".badge를 position: fixed로 바꾼다",
      ".card에 text-align: right를 추가한다",
      ".badge에 z-index: 10을 추가한다",
      ".card에 position: relative를 추가한다"
    ],
    answer: 4,
    explain: "absolute 요소는 position이 기본값(static)이 아닌 가장 가까운 바깥 요소를 기준으로 놓여요. 카드에 relative를 주면 카드가 기준이 돼요. fixed는 보통 화면을 기준으로 놓이므로 같은 문제가 남아요."
  },
  {
    id: "webdesign-019", certId: "webdesign", day: 7, subject: "웹페이지구현", status: "확인 완료",
    question: "메뉴 버튼을 세 번 눌렀을 때 nav 요소의 class 값은 무엇인가요?",
    code: "// 처음 상태: <nav id=\"menu\" class=\"nav\">\nbutton.addEventListener(\"click\", () => {\n  menu.classList.toggle(\"open\");\n});",
    choices: [
      "nav open",
      "nav",
      "open",
      "nav open open open"
    ],
    answer: 1,
    explain: "toggle은 클래스가 없으면 넣고 있으면 빼요. 넣기, 빼기, 넣기 순서로 바뀌므로 세 번 뒤에는 open이 있어요. 원래 있던 nav는 건드리지 않아 그대로 남아요."
  },
  {
    id: "webdesign-020", certId: "webdesign", day: 7, subject: "웹페이지제작", status: "확인 완료",
    question: "파란색이 대표색인 브랜드의 화면에 톤 온 톤 배색을 쓰려고 합니다. 가장 알맞은 색 조합은 무엇인가요?",
    code: null,
    choices: [
      "진한 파랑과 연한 주황",
      "진한 파랑과 연한 파랑",
      "연한 파랑과 연한 연두",
      "선명한 파랑과 선명한 보라"
    ],
    answer: 2,
    explain: "톤 온 톤은 같거나 비슷한 색상 안에서 밝기 차이를 크게 두는 배색이에요. 연한 파랑과 연한 연두는 반대로 톤을 맞추고 색상을 바꾼 톤 인 톤이에요. 진한 파랑과 연한 주황은 밝기는 다르지만 색상이 반대쪽이에요."
  },
  {
    id: "webdesign-021", certId: "webdesign", day: 7, subject: "웹페이지제작", status: "확인 완료",
    question: "도서관 누리집의 글 60개를 실을 메뉴를 처음부터 새로 짭니다. 아직 정한 분류가 없어서, 이용자의 머릿속 분류부터 알아내려고 합니다. 가장 알맞은 조사 방법은 무엇인가요?",
    code: null,
    choices: [
      "정해 둔 메뉴 이름마다 어울리는 글 카드를 넣게 한다",
      "시험용 메뉴를 보여 주고 부탁한 글을 찾아보게 한다",
      "글 카드를 비슷한 것끼리 모아 이름을 붙이게 한다",
      "글 제목마다 얼마나 관심이 가는지 점수를 매기게 한다"
    ],
    answer: 3,
    explain: "이용자가 카드를 모으고 이름까지 붙이게 하는 방법을 개방형 카드 소팅이라고 해요. 메뉴 이름을 주고 나누게 하는 폐쇄형 카드 소팅과, 메뉴에서 글을 찾게 하는 트리 테스트는 이미 만든 분류가 잘 통하는지 볼 때 써요."
  },
  {
    id: "webdesign-022", certId: "webdesign", day: 8, subject: "웹페이지구현", status: "확인 완료",
    question: "다음 두 문단 사이의 세로 간격은 몇 px인가요? 그리고 두 문단을 감싼 상자를 display: flex, flex-direction: column으로 바꾸면 몇 px이 되나요?",
    code: ".first  { margin-bottom: 30px; }\n.second { margin-top: 20px; }",
    choices: [
      "50px, 바꾼 뒤에도 50px",
      "30px, 바꾼 뒤에는 50px",
      "50px, 바꾼 뒤에는 30px",
      "30px, 바꾼 뒤에도 30px"
    ],
    answer: 2,
    explain: "보통 문단처럼 위아래로 쌓인 상자는 마주 보는 세로 여백이 합쳐져 큰 값인 30px만 남아요. 플렉스 상자 안의 항목은 여백이 합쳐지지 않으므로 30과 20을 더한 50px이 돼요."
  },
  {
    id: "webdesign-023", certId: "webdesign", day: 8, subject: "웹페이지제작", status: "확인 완료",
    question: "개발자가 아래 스토리보드를 받고 \"이대로는 상태에 따라 무엇을 보여 줄지 모르겠다\"고 했습니다. 가장 먼저 보완할 내용은 무엇인가요?",
    code: "화면 ID : LOGIN-01\n구성    : 아이디 칸, 비밀번호 칸, 로그인 버튼\n동작    : 로그인 버튼을 누르면 첫 화면으로 이동",
    choices: [
      "프로젝트를 시작하게 된 배경과 시장 조사 결과",
      "로그인 버튼 색의 후보 세 가지와 투표 결과",
      "입력이 틀렸을 때의 안내 문구와 표시 위치",
      "화면을 그린 사람의 이름과 사용한 프로그램"
    ],
    answer: 3,
    explain: "스토리보드에는 성공했을 때뿐 아니라 실패, 빈칸, 기다리는 중 같은 상태별 화면과 동작이 있어야 만들 수 있어요. 시장 조사 결과는 기획서에 필요하지만 이 화면의 상태를 알려 주지는 못해요."
  },
  {
    id: "webdesign-024", certId: "webdesign", day: 8, subject: "웹페이지구현", status: "확인 완료",
    question: "문의 양식에서 이름이 비어 있으면 전송을 막으려고 합니다. 빈칸에 들어갈 코드는 무엇인가요?",
    code: "form.addEventListener(\"submit\", (event) => {\n  if (nameInput.value.trim() === \"\") {\n    ____________________\n    message.textContent = \"이름을 적어 주세요\";\n  }\n});",
    choices: [
      "event.stopPropagation();",
      "nameInput.focus();",
      "form.submit();",
      "event.preventDefault();"
    ],
    answer: 4,
    explain: "submit 이벤트의 기본 동작은 양식 전송이고, preventDefault가 이 기본 동작을 막아요. stopPropagation은 이벤트가 바깥 요소로 퍼지는 것만 막아서 양식은 그대로 전송돼요."
  },
  {
    id: "webdesign-025", certId: "webdesign", day: 9, subject: "웹페이지구현", status: "확인 완료",
    question: "다음 CSS에서 .card의 안쪽 여백은 실제로 몇 px인가요?",
    code: "html  { font-size: 16px; }\n.card { font-size: 1.25rem; padding: 1.5em; }",
    choices: [
      "20px",
      "24px",
      "30px",
      "37.5px"
    ],
    answer: 3,
    explain: "rem은 html의 글자 크기를 기준으로 하므로 .card의 글자는 20px이에요. padding에 쓴 em은 그 요소 자신의 글자 크기를 기준으로 해서 20×1.5 = 30px이에요. em도 16px에 곱하면 24px로 잘못 계산하게 돼요."
  },
  {
    id: "webdesign-026", certId: "webdesign", day: 9, subject: "웹페이지제작", status: "확인 완료",
    question: "버튼 색이 hsl(210, 80%, 50%)입니다. 마우스를 올렸을 때 같은 색상과 선명도를 유지하면서 조금만 더 어둡게 보이게 하려면 어떤 값이 알맞나요?",
    code: null,
    choices: [
      "hsl(210, 80%, 40%)",
      "hsl(210, 80%, 60%)",
      "hsl(210, 40%, 50%)",
      "hsl(170, 80%, 50%)"
    ],
    answer: 1,
    explain: "hsl은 색상, 채도, 밝기 순서예요. 세 번째 값인 밝기만 50%에서 40%로 낮추면 색감은 유지되고 어두워져요. 두 번째 값을 낮추면 어두워지는 것이 아니라 색이 탁해져요."
  },
  {
    id: "webdesign-027", certId: "webdesign", day: 9, subject: "웹페이지제작", status: "확인 완료",
    question: "누리집을 다 만들고 자료를 정리합니다. 사용성 테스트 참여자의 얼굴이 나온 영상은 동의서에 적은 보관 기간이 끝났고 다른 법에 따른 보관 의무도 없습니다. 알맞은 처리는 무엇인가요?",
    code: null,
    choices: [
      "다음 사업에 쓸 수 있도록 영상을 팀 공유 폴더에 보관한다",
      "파일 이름에서 참여자 이름만 지우고 영상을 계속 보관한다",
      "영상을 되살릴 수 없게 지우고, 이름이 없는 결과 보고서는 보관한다",
      "영상과 결과 보고서, 원본 소스를 모두 되살릴 수 없게 지운다"
    ],
    answer: 3,
    explain: "보유 기간이 지나 필요 없어진 개인정보는 지체 없이 파기해야 해요. 파일 이름만 바꿔도 얼굴이 남아 있으면 여전히 개인정보예요. 개인을 알아볼 수 없는 보고서와 소스는 유지보수를 위해 분류해 보관해요."
  },
  {
    id: "webdesign-028", certId: "webdesign", day: 10, subject: "웹페이지구현", status: "확인 완료",
    question: "다음 그리드에서 두 번째 칸의 폭은 몇 px인가요? (칸 안의 내용은 칸보다 작습니다.)",
    code: ".layout {\n  display: grid;\n  width: 900px;\n  grid-template-columns: 200px 1fr 1fr;\n  column-gap: 20px;\n}",
    choices: [
      "300px",
      "330px",
      "340px",
      "350px"
    ],
    answer: 2,
    explain: "칸이 3개면 사이 간격은 2곳이라 40px이에요. 900에서 고정 칸 200과 간격 40을 빼면 660이 남고, 1fr 두 개가 똑같이 나눠 330px씩이에요. 간격을 빼지 않으면 350px로 틀리게 돼요."
  },
  {
    id: "webdesign-029", certId: "webdesign", day: 10, subject: "웹페이지제작", status: "확인 완료",
    question: "사진이 화면에서 CSS 기준 가로 360px로 보입니다. CSS 1px을 기기 화소 3개로 그리는(화소 비율 3) 휴대전화에서 사진을 늘리지 않고 선명하게 보이려면 원본의 가로는 최소 몇 화소여야 하나요?",
    code: null,
    choices: [
      "360화소",
      "720화소",
      "1080화소",
      "3240화소"
    ],
    answer: 3,
    explain: "화소 비율이 3이면 CSS 360px을 실제로는 360×3 = 1080개의 화소로 그려요. 360화소 사진을 쓰면 부족한 점을 늘려 채우므로 흐려 보여요. 가로만 따질 때는 3을 한 번만 곱하면 돼요."
  },
  {
    id: "webdesign-030", certId: "webdesign", day: 10, subject: "웹페이지구현", status: "확인 완료",
    question: "다음 코드가 실행된 뒤 글자색은 무엇인가요?",
    code: "<style>\n  .alert { color: red !important; }\n</style>\n<p id=\"msg\" class=\"alert\">저장하지 못했습니다</p>\n<script>\n  document.querySelector(\"#msg\").style.color = \"blue\";\n</script>",
    choices: [
      "파랑",
      "빨강",
      "보라",
      "기본색(검정)"
    ],
    answer: 2,
    explain: "JavaScript의 style.color는 요소에 직접 쓰는 인라인 스타일을 넣어요. 인라인 스타일은 보통 규칙보다 강하지만 !important가 붙은 규칙은 이기지 못해 빨강으로 남아요. 그래서 !important를 자주 쓰면 나중에 고치기 어려워요."
  }
];
