// 11~20일 차 (난이도 중). 직접 만든 문제예요. 칸 설명은 index.js에 있어요.
// 검증(정답을 가리고 풀기, 해설 확인)을 통과하면 status를 "확인 완료"로 바꿔요.
export default [
  {
    id: "webdesign-031", certId: "webdesign", day: 11, subject: "웹페이지구현", status: "확인 완료",
    question: "폭이 600px인 줄에 상자 세 개가 있습니다. 여백과 테두리가 없을 때 b 상자의 폭은 몇 px인가요?",
    code: ".row { display: flex; width: 600px; }\n.a { flex-basis: 100px; flex-grow: 1; }\n.b { flex-basis: 100px; flex-grow: 3; }\n.c { flex-basis: 200px; flex-grow: 0; }",
    choices: [
      "150px",
      "250px",
      "300px",
      "450px"
    ],
    answer: 2,
    explain: "처음 폭의 합이 400px이라 남은 폭은 200px이에요. 이것을 1:3으로 나누어 b에 150px을 더하니 100 + 150 = 250px이에요. 150px은 더해지는 양일 뿐이고, 처음 폭을 빠뜨린 값이에요."
  },
  {
    id: "webdesign-032", certId: "webdesign", day: 11, subject: "웹페이지제작", status: "확인 완료",
    question: "회사에서 OFL 1.1(SIL 오픈 글꼴 사용 허락)로 공개된 글꼴을 쓰려고 합니다. 글꼴을 만든 사람에게 따로 묻지 않고 할 수 있는 일을 모두 고른 것은 무엇인가요?",
    code: "ㄱ. 이 글꼴로 회사 로고를 만들어 파는 물건에 찍는다\nㄴ. 저작권 표시와 허락 문서를 함께 서버에 올려 웹 글꼴로 쓴다\nㄷ. 글꼴 파일 하나만 내려받게 하고 돈을 받는다\nㄹ. 글자 모양을 고친 글꼴을 \"다시 나눠 주기 금지\"로 내놓는다",
    choices: [
      "ㄴ",
      "ㄱ, ㄴ",
      "ㄱ, ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄹ"
    ],
    answer: 2,
    explain: "OFL 글꼴은 로고나 상품처럼 돈을 버는 일에도 쓸 수 있고, 저작권 표시와 허락 문서를 함께 두면 서버에 올려도 돼요. 하지만 글꼴 파일만 따로 팔 수는 없어요. 고친 글꼴도 똑같이 OFL로 내놓아야 하므로 나눠 주기를 막을 수 없어요."
  },
  {
    id: "webdesign-033", certId: "webdesign", day: 11, subject: "웹페이지구현", status: "확인 완료",
    question: "아래 화면에서 아무것도 바꾸지 않고 [가입]을 눌렀습니다. 체크 상자는 비어 있습니다. 주소 뒤에 붙어 전송되는 값은 무엇인가요?",
    code: "<form action=\"/join\" method=\"get\">\n  <input name=\"user\" value=\"mina\">\n  <input id=\"city\" value=\"busan\">\n  <input type=\"checkbox\" name=\"news\" value=\"yes\">\n  <button>가입</button>\n</form>",
    choices: [
      "?user=mina&city=busan&news=yes",
      "?user=mina&city=busan",
      "?user=mina&news=yes",
      "?user=mina"
    ],
    answer: 4,
    explain: "폼은 name이 있는 칸의 값만 보내요. city 칸은 id만 있고 name이 없어서 빠져요. 체크 상자는 name이 있어도 선택하지 않으면 보내지 않으니 user만 남아요."
  },
  {
    id: "webdesign-034", certId: "webdesign", day: 12, subject: "웹페이지제작", status: "확인 완료",
    question: "도서관 앱의 화면을 설계할 때 쓸 가상의 이용자(퍼소나)를 두 명 만들려고 합니다. 조사한 여섯 사람을 어떻게 묶는 것이 가장 알맞은가요?",
    code: "사람 | 나이 | 성별 | 앱을 쓰는 때와 기기  | 앱에서 하는 일\n가   | 28   | 여   | 퇴근길, 휴대전화     | 책을 찾아 예약\n나   | 31   | 남   | 주말 낮, 컴퓨터      | 어린이 행사 신청\n다   | 45   | 여   | 퇴근길, 휴대전화     | 책을 찾아 예약\n라   | 29   | 남   | 퇴근길, 휴대전화     | 책을 찾아 예약\n마   | 47   | 여   | 주말 낮, 컴퓨터      | 어린이 행사 신청\n바   | 44   | 남   | 주말 낮, 컴퓨터      | 어린이 행사 신청",
    choices: [
      "(가, 나, 라)와 (다, 마, 바)",
      "(가, 다, 라)와 (나, 마, 바)",
      "(가, 다, 마)와 (나, 라, 바)",
      "(가, 나, 다)와 (라, 마, 바)"
    ],
    answer: 2,
    explain: "퍼소나는 앱을 쓰는 목적과 행동이 비슷한 사람끼리 묶어서 만들어요. 그래야 \"퇴근길에 빨리 예약하기\"와 \"컴퓨터로 행사 신청하기\"처럼 화면에 필요한 것이 드러나요. 나이나 성별로 묶으면 목적이 다른 사람이 한 퍼소나에 섞여요."
  },
  {
    id: "webdesign-035", certId: "webdesign", day: 12, subject: "웹페이지구현", status: "확인 완료",
    question: "창의 폭이 500px일 때 메뉴 글자가 14px이 되기를 바랐는데 18px로 나옵니다. 알맞은 수정은 무엇인가요?",
    code: ".menu { font-size: 20px; }\n\n@media (max-width: 600px) {\n  .menu { font-size: 14px; }\n}\n@media (max-width: 900px) {\n  .menu { font-size: 18px; }\n}",
    choices: [
      "900px 규칙을 600px 규칙보다 위로 옮긴다",
      "맨 위의 기본 규칙을 맨 아래로 옮긴다",
      "두 규칙의 폭을 모두 500px로 바꾼다",
      "600px 규칙을 min-width: 600px로 바꾼다"
    ],
    answer: 1,
    explain: "500px은 두 조건에 모두 맞고 선택자도 같으니, 나중에 적은 18px이 이겨요. 넓은 폭 규칙을 먼저, 좁은 폭 규칙을 나중에 적으면 14px이 돼요. 기본 규칙을 맨 아래로 옮기면 20px이 모두 덮어써요."
  },
  {
    id: "webdesign-036", certId: "webdesign", day: 12, subject: "웹페이지제작", status: "확인 완료",
    question: "신청을 끝까지 마치는 사람을 늘리려고 두 시안을 10명씩 시험했습니다. 시간은 신청을 끝낸 사람만 쟀습니다. 알맞은 판단은 무엇인가요?",
    code: "시안 | 신청을 끝낸 사람 | 끝내는 데 걸린 평균 시간\n가   | 10명 중 9명      | 62초\n나   | 10명 중 5명      | 40초",
    choices: [
      "시안 나를 고른다. 끝낸 사람의 시간은 실패까지 담고 있다",
      "시안 나를 고른다. 시간이 짧으니 포기한 사람도 적다",
      "시안 가를 고른다. 나의 시간에는 포기한 5명이 빠져 있다",
      "시안 가를 고른다. 오래 걸릴수록 신청을 끝내기 쉽다"
    ],
    answer: 3,
    explain: "목표가 \"끝까지 마치기\"이므로 성공한 사람 수를 먼저 봐야 해요. 나의 40초는 끝낸 5명만의 기록이라, 막혀서 포기한 5명의 어려움은 보이지 않아요. 짧은 평균 시간만 보면 거꾸로 고르게 돼요."
  },
  {
    id: "webdesign-037", certId: "webdesign", day: 13, subject: "웹페이지구현", status: "확인 완료",
    question: "다음 코드를 실행하면 무엇이 출력되나요?",
    code: "const prices = [3000, 12000, 8000, 15000];\nconst sale = prices\n  .filter(p => p >= 8000)\n  .map(p => p - 1000);\nconsole.log(sale.length, sale[1]);",
    choices: [
      "2 14000",
      "3 11000",
      "3 7000",
      "4 11000"
    ],
    answer: 3,
    explain: "filter가 8000 이상인 12000, 8000, 15000만 남기고, map이 하나씩 1000을 빼서 11000, 7000, 14000이 돼요. 순번은 0부터 세므로 sale[1]은 두 번째 값인 7000이에요. 8000은 \"이상\"이라 빠지지 않아요."
  },
  {
    id: "webdesign-038", certId: "webdesign", day: 13, subject: "웹페이지제작", status: "확인 완료",
    question: "메뉴 이름만 보여 주고 \"환불을 신청할 곳을 찾아보세요\"라고 했습니다. 지금 환불 신청은 [고객센터] 안에만 있습니다. 결과를 보고 고칠 점으로 가장 알맞은 것은 무엇인가요?",
    code: "처음 누른 메뉴 | 사람 수(20명)\n주문 내역      | 14명\n고객센터       | 4명\n이벤트         | 2명",
    choices: [
      "환불 신청을 이벤트 메뉴 안으로 옮긴다",
      "주문 내역을 메뉴의 맨 끝으로 옮긴다",
      "고객센터의 글자색을 더 진하게 바꾼다",
      "주문 내역에서도 환불 신청으로 갈 수 있게 한다"
    ],
    answer: 4,
    explain: "14명이 주문 내역에 환불이 있을 거라고 생각했으니, 그 자리에 길을 만들어 주는 것이 맞아요. 이 조사는 이름과 분류만 보여 주므로, 글자색을 바꿔서 풀릴 문제인지는 알 수 없어요."
  },
  {
    id: "webdesign-039", certId: "webdesign", day: 13, subject: "웹페이지구현", status: "확인 완료",
    question: "가로 1200px, 세로 800px인 사진을 아래 상자에 넣었습니다. 화면에서 사진이 잘리는 모습으로 알맞은 것은 무엇인가요?",
    code: "img {\n  width: 300px;\n  height: 300px;\n  object-fit: cover;\n}",
    choices: [
      "왼쪽과 오른쪽이 75px씩 잘린다",
      "왼쪽과 오른쪽이 150px씩 잘린다",
      "위와 아래가 100px씩 잘린다",
      "위와 아래가 50px씩 잘린다"
    ],
    answer: 1,
    explain: "cover는 비율을 지키며 상자를 빈틈없이 채워요. 세로 800을 300에 맞추면 가로는 450이 되어 150px이 넘치고, 가운데에 놓이니 양쪽에서 75px씩 잘려요. 가로를 300에 맞추면 세로가 200이라 상자가 비어요."
  },
  {
    id: "webdesign-040", certId: "webdesign", day: 14, subject: "웹페이지제작", status: "확인 완료",
    question: "손톱만 한 색 조각을 보고 밝은 노랑을 골라 웹페이지 전체 배경에 칠했더니, 고를 때보다 훨씬 튀어 보였습니다. 까닭과 다음에 할 일로 알맞은 것은 무엇인가요?",
    code: null,
    choices: [
      "넓으면 더 밝고 선명해 보이므로, 넓게 칠해 보고 고른다",
      "넓으면 더 어둡고 탁해 보이므로, 넓게 칠해 보고 고른다",
      "넓으면 더 밝고 선명해 보이므로, 채도를 더 높여 고른다",
      "넓으면 더 어둡고 탁해 보이므로, 채도를 더 높여 고른다"
    ],
    answer: 1,
    explain: "밝은 색은 면적이 커질수록 더 밝고 선명하게 느껴져요. 이것을 면적 효과라고 해요. 그래서 실제로 쓸 크기에 가깝게 칠해 보고 정해야 해요. 채도를 더 높이면 더 튀어 보여요."
  },
  {
    id: "webdesign-041", certId: "webdesign", day: 14, subject: "웹페이지구현", status: "확인 완료",
    question: "화면 폭이 390px인 휴대전화로 열었더니 메뉴가 숨지 않고, 컴퓨터 화면을 줄인 것처럼 작게 보입니다. head에 넣어야 할 줄은 무엇인가요?",
    code: "<head>\n  <title>동네 책방</title>\n  <style>\n    @media (max-width: 600px) {\n      .menu { display: none; }\n    }\n  </style>\n</head>",
    choices: [
      "<meta name=\"description\" content=\"width=390\">",
      "<meta name=\"viewport\" content=\"width=device-width\">",
      "<meta http-equiv=\"refresh\" content=\"390\">",
      "<meta name=\"viewport\" content=\"width=980\">"
    ],
    answer: 2,
    explain: "이 줄이 없으면 휴대전화는 보통 980px쯤 되는 넓은 화면이라고 여기고 그린 뒤 줄여서 보여 줘요. 그래서 600px 이하 조건에 맞지 않아요. width=980은 넓게 그리라는 뜻이라 문제가 그대로 남아요."
  },
  {
    id: "webdesign-042", certId: "webdesign", day: 14, subject: "웹페이지제작", status: "확인 완료",
    question: "크기가 16×16px인 삭제 버튼이 촘촘히 붙어 있어 옆 버튼이 자꾸 눌립니다. 버튼마다 누를 수 있는 넓이를 24×24px로 만드는 방법은 무엇인가요? (버튼 크기 16px은 안쪽 여백과 테두리를 뺀 값입니다)",
    code: null,
    choices: [
      "버튼의 네 방향에 안쪽 여백(padding)을 4px씩 준다",
      "버튼의 네 방향에 바깥 여백(margin)을 8px씩 준다",
      "버튼의 네 방향에 안쪽 여백(padding)을 8px씩 준다",
      "버튼의 네 방향에 바깥 여백(margin)을 4px씩 준다"
    ],
    answer: 1,
    explain: "안쪽 여백은 버튼에 들어가 눌리는 넓이가 되므로 16 + 4 + 4 = 24px이에요. 바깥 여백은 버튼 사이만 벌릴 뿐, 누를 수 있는 넓이는 16px 그대로예요. 안쪽 여백이 8px이면 32px이 돼요."
  },
  {
    id: "webdesign-043", certId: "webdesign", day: 15, subject: "웹페이지구현", status: "확인 완료",
    question: "할 일을 누르면 줄이 그어지는 목록입니다. 처음부터 있던 항목은 되는데, 나중에 추가한 항목은 눌러도 반응이 없습니다. 알맞은 수정은 무엇인가요?",
    code: "document.querySelectorAll(\"#list li\").forEach(li => {\n  li.addEventListener(\"click\", () => li.classList.toggle(\"done\"));\n});",
    choices: [
      "click 대신 change 이벤트를 li마다 건다",
      "#list에 클릭 이벤트를 걸고, 눌린 li를 찾아 처리한다",
      "새 항목을 추가할 때 목록의 맨 앞에 넣는다",
      "querySelectorAll 대신 querySelector로 li를 찾는다"
    ],
    answer: 2,
    explain: "이 코드는 실행된 순간에 있던 li에만 이벤트를 걸어요. 클릭은 부모인 #list까지 전달되므로, 부모에 한 번 걸어 두면 나중에 생긴 li도 처리할 수 있어요. 새 항목을 맨 앞에 넣어도 이벤트가 없는 것은 같아요."
  },
  {
    id: "webdesign-044", certId: "webdesign", day: 15, subject: "웹페이지제작", status: "확인 완료",
    question: "\"CC BY-SA 4.0\" 표시가 붙은 그림의 색과 글자를 바꾸어 행사 포스터를 만들고 누리집에 올리려고 합니다. 지켜야 할 것은 무엇인가요?",
    code: null,
    choices: [
      "원작자와 바꾼 사실을 밝히고, 포스터도 같은 조건으로 올린다",
      "원작자는 적지 않고, 포스터를 같은 조건으로 올린다",
      "원작자와 바꾼 사실을 밝히고, 포스터는 복제를 금지해 올린다",
      "원작자는 적지 않고, 무료 행사일 때만 포스터를 올린다"
    ],
    answer: 1,
    explain: "BY는 출처를 밝히라는 뜻이고, SA는 고친 저작물도 같은 조건으로 나누라는 뜻이에요. 그래서 포스터의 복제를 막으면 SA를 어기게 돼요. 이 표시에는 비영리 조건(NC)이 없어서 무료 행사일 필요는 없어요."
  },
  {
    id: "webdesign-045", certId: "webdesign", day: 15, subject: "웹페이지제작", status: "확인 완료",
    question: "두 가지 실험에서 겹친 부분의 색은 각각 무엇에 가깝나요?",
    code: "가: 흰 조명 앞에 시안 필터와 노랑 필터를 겹쳐 댄다\n나: 흰 벽에 초록 조명과 파랑 조명을 겹쳐 비춘다",
    choices: [
      "가는 파랑, 나는 시안",
      "가는 초록, 나는 노랑",
      "가는 초록, 나는 시안",
      "가는 파랑, 나는 노랑"
    ],
    answer: 3,
    explain: "필터는 빛을 덜어 내요. 시안은 빨강 빛을, 노랑은 파랑 빛을 막으니 초록 빛만 남아요. 조명은 빛을 더하므로 초록과 파랑이 합쳐져 더 밝은 시안이 돼요. 노랑은 빨강과 초록 조명을 겹칠 때 나와요."
  },
  {
    id: "webdesign-046", certId: "webdesign", day: 16, subject: "웹페이지구현", status: "확인 완료",
    question: "다음 코드에서 \"빨간 글자\"와 \"굵은 글자\"가 되는 문단은 각각 무엇인가요?",
    code: "<style>\n  p:nth-child(2)   { color: red; }\n  p:nth-of-type(2) { font-weight: bold; }\n</style>\n<div>\n  <h2>소식</h2>\n  <p>가</p>\n  <p>나</p>\n  <p>다</p>\n</div>",
    choices: [
      "빨간 글자는 가, 굵은 글자는 다",
      "빨간 글자는 가, 굵은 글자는 나",
      "빨간 글자는 나, 굵은 글자는 나",
      "빨간 글자는 나, 굵은 글자는 다"
    ],
    answer: 2,
    explain: "nth-child(2)는 h2까지 함께 세어 두 번째 자식인 가를 골라요. nth-of-type(2)는 p끼리만 세므로 두 번째 p인 나를 골라요. 제목이 앞에 끼면 두 선택자의 결과가 달라져요."
  },
  {
    id: "webdesign-047", certId: "webdesign", day: 16, subject: "웹페이지구현", status: "확인 완료",
    question: "어두운 화면 설정을 저장합니다. true를 저장했을 때만 dark 표시를 붙이려면 빈칸에 무엇을 넣어야 하나요?",
    code: "localStorage.setItem(\"dark\", isDark);  // isDark는 true 또는 false\n\nconst saved = localStorage.getItem(\"dark\");\nif (____) {\n  document.body.classList.add(\"dark\");\n}",
    choices: [
      "saved === true",
      "saved !== null",
      "saved !== false",
      "saved === \"true\""
    ],
    answer: 4,
    explain: "localStorage는 값을 문자열로 저장해서, 꺼낸 값은 \"true\" 또는 \"false\"라는 글자예요. 그래서 글자 \"true\"와 비교해야 해요. true와 ===로 비교하면 자료형이 달라 언제나 거짓이 돼요."
  },
  {
    id: "webdesign-048", certId: "webdesign", day: 16, subject: "웹페이지제작", status: "확인 완료",
    question: "병원 누리집은 컴퓨터에서 두 열로 보이고, 휴대전화에서는 왼쪽 열이 모두 나온 다음 그 아래에 오른쪽 열이 이어집니다. 휴대전화 첫 화면에는 위의 두 칸만, 컴퓨터 첫 화면에는 두 열의 맨 위 칸만 보입니다. 두 기기 모두 가장 많이 찾는 두 가지가 첫 화면에 보이는 배치는 무엇인가요?",
    code: "들어온 까닭     | 휴대전화 | 컴퓨터\n의료진 소개     | 12%      | 45%\n진료 시간       | 50%      | 30%\n전화·길 찾기    | 33%      | 15%\n병원 소식       | 5%       | 10%",
    choices: [
      "왼쪽: 의료진 소개, 진료 시간 / 오른쪽: 전화·길 찾기, 병원 소식",
      "왼쪽: 진료 시간, 의료진 소개 / 오른쪽: 전화·길 찾기, 병원 소식",
      "왼쪽: 진료 시간, 전화·길 찾기 / 오른쪽: 의료진 소개, 병원 소식",
      "왼쪽: 진료 시간, 전화·길 찾기 / 오른쪽: 병원 소식, 의료진 소개"
    ],
    answer: 3,
    explain: "휴대전화는 왼쪽 열의 두 칸이 먼저 보이므로 거기에 진료 시간과 전화·길 찾기가 있어야 해요. 컴퓨터는 두 열의 맨 위 칸이 보이므로 오른쪽 맨 위에는 의료진 소개가 와야 해요. 열이 아래로 쌓이는 순서까지 생각해야 두 화면이 모두 맞아요."
  },
  {
    id: "webdesign-049", certId: "webdesign", day: 17, subject: "웹페이지구현", status: "확인 완료",
    question: "상자가 아래 애니메이션으로 움직입니다. 시작한 지 3초가 되는 순간 상자는 처음 자리에서 몇 px 옮겨져 있나요?",
    code: ".box { animation: move 4s linear; }\n\n@keyframes move {\n  0%   { transform: translateX(0); }\n  50%  { transform: translateX(200px); }\n  100% { transform: translateX(300px); }\n}",
    choices: [
      "200px",
      "225px",
      "250px",
      "300px"
    ],
    answer: 3,
    explain: "3초는 4초의 75%라서 50%와 100% 사이의 한가운데예요. 이 구간은 200px에서 300px로 일정하게 움직이니 250px이에요. 225px은 중간의 50% 지점을 무시하고 300px의 75%를 구한 값이에요."
  },
  {
    id: "webdesign-050", certId: "webdesign", day: 17, subject: "웹페이지제작", status: "확인 완료",
    question: "화면을 가득 채운 빨간 안내를 한참 읽은 뒤 흰 본문으로 넘어가면 얼룩이 보인다는 의견이 있습니다. 어떤 색 얼룩이며, 줄이려면 어떻게 해야 하나요?",
    code: null,
    choices: [
      "청록색 얼룩이므로, 빨간 면의 채도를 높인다",
      "붉은색 얼룩이므로, 빨간 면의 채도를 높인다",
      "붉은색 얼룩이므로, 빨간 면의 넓이를 줄인다",
      "청록색 얼룩이므로, 빨간 면의 넓이를 줄인다"
    ],
    answer: 4,
    explain: "빨강을 오래 보면 눈이 빨강에 지쳐서, 흰 바탕에 반대 색인 청록이 잠깐 남아 보여요. 이것을 보색 잔상이라고 해요. 자극을 줄여야 하므로 빨간 면을 줄이는 것이 맞고, 채도를 높이면 잔상이 더 뚜렷해져요."
  },
  {
    id: "webdesign-051", certId: "webdesign", day: 17, subject: "웹페이지구현", status: "확인 완료",
    question: "시간표를 화면 낭독기로 들을 때 \"국어\" 칸에서 \"월\"과 \"1교시\"를 함께 알려 주려고 합니다. 두 빈칸에 똑같이 들어갈 태그의 앞부분은 무엇인가요?",
    code: "<tr> <td></td> <th scope=\"col\">월</th> <th scope=\"col\">화</th> </tr>\n<tr> ____1교시</th> <td>국어</td> <td>수학</td> </tr>\n<tr> ____2교시</th> <td>과학</td> <td>음악</td> </tr>",
    choices: [
      "<th scope=\"col\">",
      "<th scope=\"row\">",
      "<th colspan=\"2\">",
      "<th class=\"row\">"
    ],
    answer: 2,
    explain: "1교시는 오른쪽으로 이어지는 한 줄의 제목이므로 scope=\"row\"를 적어요. scope=\"col\"은 아래로 이어지는 세로줄의 제목이라는 뜻이에요. class는 이름표일 뿐이라 어느 방향의 제목인지 알려 주지 못해요."
  },
  {
    id: "webdesign-052", certId: "webdesign", day: 18, subject: "웹페이지제작", status: "확인 완료",
    question: "지점 12곳의 이번 달 매출이 많은 순서와 차이를 한눈에 보여 주려고 합니다. 지금은 12가지 색으로 나눈 원그래프입니다. 알맞은 수정은 무엇인가요?",
    code: null,
    choices: [
      "매출이 큰 지점부터 늘어놓은 가로 막대그래프로 바꾼다",
      "지점 이름의 가나다순으로 점을 이은 꺾은선그래프로 바꾼다",
      "가운데를 비우고 색을 그대로 둔 도넛 모양 그래프로 바꾼다",
      "12곳의 매출을 막대 하나에 차례로 쌓은 그래프로 바꾼다"
    ],
    answer: 1,
    explain: "막대의 길이는 같은 줄에서 시작해 차이를 바로 비교할 수 있고, 큰 순서로 놓으면 순위도 보여요. 도넛 그래프는 조각이 12개면 각도 차이를 알아보기 어려워요. 꺾은선은 시간처럼 이어지는 자료에 알맞아요."
  },
  {
    id: "webdesign-053", certId: "webdesign", day: 18, subject: "웹페이지구현", status: "확인 완료",
    question: "페이지를 열면 \"null의 addEventListener를 읽을 수 없다\"는 오류가 납니다. 항상 오류가 나지 않게 하는 수정은 무엇인가요?",
    code: "<head>\n  <title>메뉴</title>\n  <script src=\"menu.js\"></script>\n</head>\n<body>\n  <button id=\"open\">열기</button>\n</body>\n\n// menu.js\ndocument.querySelector(\"#open\").addEventListener(\"click\", openMenu);\nfunction openMenu() { alert(\"열림\"); }",
    choices: [
      "script 태그를 title 위로 옮긴다",
      "openMenu 함수를 파일의 맨 위로 옮긴다",
      "버튼의 id를 class로 바꾼다",
      "script 태그에 defer를 적는다"
    ],
    answer: 4,
    explain: "head의 스크립트가 먼저 실행되어 아직 버튼이 없으니 null이 돼요. defer를 적으면 문서를 모두 읽은 뒤에 실행돼서 버튼을 찾아요. openMenu처럼 선언한 함수는 어디에 두어도 미리 쓸 수 있어서 원인이 아니에요."
  },
  {
    id: "webdesign-054", certId: "webdesign", day: 18, subject: "웹페이지제작", status: "확인 완료",
    question: "신발 사진에서 배경을 지우고, 흐릿하게 비치는 그림자는 남겼습니다. 색이 다양한 사진이며 파일 용량도 가장 작게 하려고 합니다. 알맞은 형식은 무엇인가요?",
    code: null,
    choices: [
      "WebP",
      "GIF",
      "JPEG",
      "PNG"
    ],
    answer: 1,
    explain: "WebP는 사진을 작게 줄이면서 반투명도 담을 수 있어요. JPEG는 투명한 부분을 담지 못하고, GIF는 색이 256가지이며 반투명을 나타낼 수 없어요. PNG는 반투명이 되지만 사진에서는 용량이 훨씬 커져요."
  },
  {
    id: "webdesign-055", certId: "webdesign", day: 19, subject: "웹페이지구현", status: "확인 완료",
    question: "화면 위에 높이 60px인 머리글이 늘 붙어 있습니다. [가격] 링크를 누르면 가격 제목이 머리글 뒤에 가려집니다. 제목이 머리글 바로 아래에 멈추게 하는 수정은 무엇인가요?",
    code: "<style>\n  header { position: fixed; top: 0; width: 100%; height: 60px; }\n</style>\n<a href=\"#price\">가격</a>\n...\n<h2 id=\"price\">가격</h2>",
    choices: [
      "h2 { font-size: 60px; }",
      "html { scroll-behavior: smooth; }",
      "header { top: 60px; }",
      "html { scroll-padding-top: 60px; }"
    ],
    answer: 4,
    explain: "scroll-padding-top은 링크로 이동할 때 위쪽 60px을 비워 두고 멈추게 해요. scroll-behavior는 부드럽게 움직이게 할 뿐, 멈추는 자리는 같아요. 머리글을 60px 내리면 제목이 머리글 위쪽에 멈춰서 바로 아래가 되지 않아요."
  },
  {
    id: "webdesign-056", certId: "webdesign", day: 19, subject: "웹페이지제작", status: "확인 완료",
    question: "색을 재는 기계로 목표 색과 만든 색을 쟀습니다. L*은 밝기, a*는 클수록 빨강, b*는 클수록 노랑 쪽입니다. 목표에 맞추려면 어떻게 고쳐야 하나요?",
    code: "        | L* | a* | b*\n목표 색 | 60 | 20 | 30\n만든 색 | 65 | 20 | 38",
    choices: [
      "더 어둡게 하고 붉은 기를 줄인다",
      "더 밝게 하고 붉은 기를 줄인다",
      "더 어둡게 하고 노란 기를 줄인다",
      "더 밝게 하고 노란 기를 줄인다"
    ],
    answer: 3,
    explain: "만든 색은 L*이 5만큼 커서 너무 밝고, b*가 8만큼 커서 너무 노래요. a*는 20으로 같으니 붉은 기는 건드리지 않아요. 목표에서 만든 색을 뺀 방향으로 움직인다고 생각하면 쉬워요."
  },
  {
    id: "webdesign-057", certId: "webdesign", day: 19, subject: "웹페이지구현", status: "확인 완료",
    question: "방문자가 쓴 댓글 text를 목록에 넣습니다. 누군가 <img src=x onerror=...> 같은 태그를 적어도 실행되지 않고 글자 그대로 보이게 하려면 무엇을 써야 하나요?",
    code: "const li = document.createElement(\"li\");\n____\nlist.append(li);",
    choices: [
      "li.innerHTML = \"<p>\" + text + \"</p>\";",
      "li.innerHTML = text;",
      "li.innerHTML = text.trim();",
      "li.textContent = text;"
    ],
    answer: 4,
    explain: "textContent는 넣은 값을 글자로만 다뤄서 태그가 만들어지지 않아요. innerHTML은 글 속의 태그를 진짜 태그로 읽어 남의 코드가 실행될 수 있어요. trim은 앞뒤 빈칸만 지우고, p로 감싸도 안쪽 태그는 그대로 살아나요."
  },
  {
    id: "webdesign-058", certId: "webdesign", day: 20, subject: "웹페이지제작", status: "확인 완료",
    question: "두 시안을 나누어 보여 준 결과입니다. \"방문자 가운데 신청을 끝낸 비율\"을 바르게 비교한 것은 무엇인가요?",
    code: "시안 | 방문자  | 신청 시작 | 신청 완료\n가   | 1,200명 | 300명     | 48명\n나   | 800명   | 100명     | 40명",
    choices: [
      "가는 16%, 나는 40%로 나가 높다",
      "가는 4%, 나는 5%로 나가 높다",
      "가는 6%, 나는 5%로 가가 높다",
      "가는 25%, 나는 12.5%로 가가 높다"
    ],
    answer: 2,
    explain: "가는 48 ÷ 1,200 = 4%, 나는 40 ÷ 800 = 5%예요. 완료한 사람 수는 가가 많지만 방문자가 다르니 비율로 비교해야 해요. 16%와 40%는 방문자가 아니라 신청을 시작한 사람으로 나눈 값이에요."
  },
  {
    id: "webdesign-059", certId: "webdesign", day: 20, subject: "웹페이지구현", status: "확인 완료",
    question: "폭이 920px인 상자에 카드 10장을 넣었습니다. 한 줄에 놓이는 카드 수와 카드 한 장의 폭은 얼마인가요?",
    code: ".list {\n  display: grid;\n  width: 920px;\n  gap: 20px;\n  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));\n}",
    choices: [
      "4장, 215px",
      "5장, 184px",
      "5장, 168px",
      "4장, 180px"
    ],
    answer: 1,
    explain: "5장이면 180×5에 간격 20×4를 더해 980px이라 들어가지 않아요. 그래서 4장이 놓이고, 간격 60px을 뺀 860px을 넷으로 나누어 215px이 돼요. 최소 폭은 180px이지만 1fr이 남은 폭까지 채워요."
  },
  {
    id: "webdesign-060", certId: "webdesign", day: 20, subject: "웹페이지제작", status: "확인 완료",
    question: "행사 배너를 만든 사람이 떠난 뒤, 내년에 다른 사람이 글자와 사진을 바꾸어 다시 쓰려고 합니다. 남겨 둘 자료 묶음으로 가장 알맞은 것은 무엇인가요?",
    code: null,
    choices: [
      "레이어를 합친 PNG, 화면을 찍은 그림, 배너를 올린 날짜",
      "레이어를 합친 PNG, 쓴 글꼴 이름, 사진의 출처와 사용 기간",
      "레이어가 나뉜 원본, 쓴 글꼴 이름, 사진의 출처와 사용 기간",
      "레이어가 나뉜 원본, 배너의 방문자 수, 사진을 고른 날짜"
    ],
    answer: 3,
    explain: "글자와 사진을 바꾸려면 레이어가 나뉜 원본이 있어야 하고, 같은 글꼴과 사진 사용 조건도 알아야 해요. PNG로 합친 그림은 보기에는 같지만 글자만 골라 고칠 수 없어요."
  }
];
