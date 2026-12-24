// 21~30일 차 (난이도 상). 직접 만든 문제예요. 칸 설명은 index.js에 있어요.
// 검증(정답을 가리고 풀기, 해설 확인)을 통과하면 status를 "확인 완료"로 바꿔요.
export default [
  {
    id: "webdesign-061", certId: "webdesign", day: 21, subject: "웹페이지구현", status: "확인 완료",
    question: "폭이 960px인 목록에 카드 세 장을 한 줄로 놓으려 했는데, 두 장만 놓이고 한 장은 아래로 내려갑니다. 카드의 width를 어떻게 바꾸어야 세 장이 한 줄에 놓이나요?",
    code: ".list { display: flex; flex-wrap: wrap; width: 960px; }\n.card {\n  box-sizing: border-box;\n  width: calc(100% / 3);\n  padding: 15px;\n  margin-right: 20px;\n}",
    choices: [
      "calc((100% - 60px) / 3)",
      "calc((100% - 20px) / 3)",
      "calc((100% - 30px) / 3)",
      "calc(100% / 3 - 15px)"
    ],
    answer: 1,
    explain: "카드 하나가 320px에 바깥 여백 20px을 더해 340px이라, 셋이면 1,020px이 돼요. 여백 20px 세 개, 60px을 먼저 빼고 나누면 300 + 20 = 320px씩 딱 맞아요. 안쪽 여백 15px은 border-box라서 이미 width에 들어 있어요."
  },
  {
    id: "webdesign-062", certId: "webdesign", day: 21, subject: "웹페이지제작", status: "확인 완료",
    question: "쇼핑몰을 3일 뒤에 열기로 했고, 고칠 수 있는 사람은 한 명입니다. 이용자 10명에게 물건을 사 보게 한 결과가 아래와 같습니다. 문을 열기 전에 고칠 두 가지로 가장 알맞은 것은 무엇인가요?",
    code: "문제                         | 겪은 사람 | 그 뒤의 행동                   | 고칠 시간\n결제 버튼이 안 눌린다        | 3명       | 여러 번 누르다가 창을 닫았다   | 2일\n배송비가 늦게 보인다         | 5명       | 금액을 보고 창을 닫았다        | 4일\n쿠폰 넣을 칸을 못 찾는다     | 7명       | 3분쯤 헤매다가 샀다            | 1일\n로고 색이 마음에 안 든다     | 8명       | 의견만 말하고 바로 샀다        | 1일",
    choices: [
      "배송비 안내와 쿠폰 칸",
      "쿠폰 칸과 로고 색",
      "결제 버튼과 쿠폰 칸",
      "결제 버튼과 로고 색"
    ],
    answer: 3,
    explain: "문제의 크기는 겪은 사람 수만이 아니라 일을 끝내지 못하게 했는지로도 따져요. 구매가 끊긴 것은 결제 버튼과 배송비인데, 배송비는 4일이 걸려 3일 안에 끝낼 수 없어요. 결제 버튼에 2일을 쓰고, 남은 1일은 취향인 로고보다 실제로 헤매게 한 쿠폰 칸에 써요."
  },
  {
    id: "webdesign-063", certId: "webdesign", day: 21, subject: "웹페이지구현", status: "확인 완료",
    question: "다음 코드를 실행하면 출력되는 글자의 순서는 무엇인가요?",
    code: "let msg = \"처음\";\n\nsetTimeout(() => {\n  console.log(msg);\n}, 0);\n\nmsg = \"나중\";\nconsole.log(\"끝\");",
    choices: [
      "처음 → 끝",
      "끝 → 처음",
      "나중 → 끝",
      "끝 → 나중"
    ],
    answer: 4,
    explain: "기다리는 시간이 0이어도 setTimeout에 맡긴 일은 지금 코드가 모두 끝난 뒤에 실행돼요. 그래서 \"끝\"이 먼저 나와요. 그때 msg를 읽으면 이미 \"나중\"으로 바뀌어 있어요. 맡길 때의 값 \"처음\"을 기억해 두는 것이 아니에요."
  },
  {
    id: "webdesign-064", certId: "webdesign", day: 22, subject: "웹페이지제작", status: "확인 완료",
    question: "흰 바탕에 아래 세 가지 글자를 넣습니다. WCAG 2.2의 AA 명암비 기준을 지키면서 저마다 가장 밝은 회색을 쓰려면, 작은 제목, 소개 글, 안내문의 색을 차례로 쓴 것은 무엇인가요?",
    code: "작은 제목 : 20px, 굵게\n소개 글   : 20px, 보통 굵기\n안내문    : 14px, 굵게\n\n회색      | 흰 바탕과의 명암비\n#999999   | 2.85 : 1\n#8C8C8C   | 3.36 : 1\n#737373   | 4.74 : 1\n#4D4D4D   | 8.45 : 1",
    choices: [
      "#8C8C8C, #8C8C8C, #737373",
      "#8C8C8C, #737373, #737373",
      "#737373, #737373, #4D4D4D",
      "#8C8C8C, #737373, #8C8C8C"
    ],
    answer: 2,
    explain: "AA에서 큰 글자는 3:1, 나머지는 4.5:1 이상이어야 해요. 큰 글자는 보통 굵기면 24px, 굵으면 약 18.7px부터예요. 그래서 굵은 20px 제목만 큰 글자이고, 보통 굵기의 20px 소개 글과 14px 안내문은 4.5:1을 넘는 #737373이 필요해요."
  },
  {
    id: "webdesign-065", certId: "webdesign", day: 22, subject: "웹페이지구현", status: "확인 완료",
    question: "창의 폭이 1,200px이고, 화면의 점 하나를 가로 2개의 화소로 그리는 노트북입니다. 사진을 또렷하게 보이는 데 필요한 가로 화소 수와, 그것을 채우는 가장 작은 파일은 무엇인가요?",
    code: "<img src=\"s.jpg\" alt=\"강변 풍경\"\n  srcset=\"s.jpg 480w, m.jpg 960w, l.jpg 1440w, xl.jpg 2400w\"\n  sizes=\"(max-width: 600px) 100vw, 50vw\">",
    choices: [
      "2,400화소, xl.jpg",
      "600화소, m.jpg",
      "1,200화소, m.jpg",
      "1,200화소, l.jpg"
    ],
    answer: 4,
    explain: "창이 600px보다 넓으니 사진은 50vw, 곧 600px 폭으로 보여요. 화소가 두 배라 600 × 2 = 1,200화소가 필요하고, 960으로는 모자라니 1440짜리 l.jpg를 골라요. 2,400은 100vw로 잘못 읽은 값이에요."
  },
  {
    id: "webdesign-066", certId: "webdesign", day: 22, subject: "웹페이지제작", status: "확인 완료",
    question: "카페 광고에 사진을 넣습니다. 사진 위에 글자를 얹고 색도 바꿉니다. 출처는 광고 아래에 적을 수 있지만, 따로 허락을 받을 시간은 없습니다. 쓸 수 있는 사진은 무엇인가요?",
    code: "사진 | 찍힌 것                     | 붙은 표시\n가   | 얼굴이 또렷한 손님          | CC BY (찍힌 사람의 동의는 없음)\n나   | 창가의 커피잔               | CC BY-NC\n다   | 나무 탁자와 커피콩          | CC BY\n라   | 비 오는 골목                | CC BY-ND",
    choices: [
      "가",
      "나",
      "다",
      "라"
    ],
    answer: 3,
    explain: "광고라서 비영리만 허락하는 NC는 안 되고, 색을 바꿔 새로 만들 것이라 변경을 막는 ND도 안 돼요. 가는 사진의 저작권 표시는 괜찮지만 찍힌 사람의 얼굴에 대한 권리는 따로라서 동의가 필요해요."
  },
  {
    id: "webdesign-067", certId: "webdesign", day: 23, subject: "웹페이지구현", status: "확인 완료",
    question: "창의 폭이 500px인데도 메뉴가 숨지 않습니다. 알맞은 수정은 무엇인가요?",
    code: "<style>\n  #header .menu { display: flex; }\n\n  @media (max-width: 600px) {\n    .menu { display: none; }\n  }\n</style>\n<div id=\"header\">\n  <nav class=\"menu\">...</nav>\n</div>",
    choices: [
      "미디어 쿼리의 600px을 500px로 바꾼다",
      "미디어 쿼리 안의 .menu를 #header .menu로 바꾼다",
      "미디어 쿼리를 style의 맨 위로 옮긴다",
      "미디어 쿼리 안의 .menu를 nav.menu로 바꾼다"
    ],
    answer: 2,
    explain: "500px은 조건에 맞지만, 미디어 쿼리에 넣었다고 선택자가 더 세지지는 않아요. id가 든 #header .menu가 이겨서 flex가 남아요. 같은 선택자로 맞추면 나중에 적은 쪽이 이겨요. nav.menu는 태그 하나만 더해져 id를 이기지 못해요."
  },
  {
    id: "webdesign-068", certId: "webdesign", day: 23, subject: "웹페이지제작", status: "확인 완료",
    question: "연한 파랑 바탕의 안내 화면입니다. 본문은 바탕과 밝기 차이가 커서 잘 읽혀야 하고, [신청] 버튼은 먼셀 색상환에서 바탕색과 마주 보는 색을 맑고 선명하게 써야 합니다. 알맞은 배색은 무엇인가요?",
    code: "배색 | 바탕색   | 본문 글자색 | 버튼색\n가   | 5B 9/2   | 5R 5/14     | 5YR 7/12\n나   | 5B 9/2   | 5B 2/4      | 5YR 7/12\n다   | 5B 9/2   | 5B 2/4      | 5R 5/14\n라   | 5B 9/2   | 5B 2/4      | 5YR 7/4",
    choices: [
      "가",
      "나",
      "다",
      "라"
    ],
    answer: 2,
    explain: "먼셀 기호에서 빗금 앞은 명도, 뒤는 채도예요. 나는 바탕과 글자의 명도가 9와 2로 크게 다르고, 버튼은 파랑(B)의 보색인 주황(YR)이면서 채도도 높아요. 가의 빨간 글자는 선명해도 명도가 5라 차이가 작고, 다의 빨강은 보색이 아니며, 라의 주황은 채도가 낮아 흐려요."
  },
  {
    id: "webdesign-069", certId: "webdesign", day: 23, subject: "웹페이지구현", status: "확인 완료",
    question: "물건값에서 10%를 깎은 뒤의 금액이 30,000원 이상이면 배송비가 없고, 아니면 3,000원입니다. 물건값이 얼마여도 규칙대로 계산되게 하려면 밑줄 친 조건을 무엇으로 바꾸어야 하나요?",
    code: "function order(total) {\n  const pay = total * 0.9;\n  const ship = total >= 30000 ? 0 : 3000;\n  //           ______________\n  return pay + ship;\n}\nconsole.log(order(32000));   // 31800이어야 하는데 28800이 나옴",
    choices: [
      "pay + 3000 >= 30000",
      "pay >= 30000",
      "total > 30000",
      "total >= 33000"
    ],
    answer: 2,
    explain: "32,000원은 깎으면 28,800원이라 배송비가 붙어야 하는데, 코드는 깎기 전 금액을 비교해요. 깎은 뒤의 pay를 비교하면 돼요. 33000으로 바꾸면 이 예는 맞지만, 33,000원을 깎은 29,700원에서 다시 틀려요."
  },
  {
    id: "webdesign-070", certId: "webdesign", day: 24, subject: "웹페이지제작", status: "확인 완료",
    question: "주문 과정의 단계마다 남은 사람 수입니다. 바로 앞 단계에 있던 사람 가운데 떠난 비율이 가장 높은 곳은 어디인가요?",
    code: "장바구니     2,000명\n배송지 입력  1,200명\n결제 수단      900명\n주문 완료      360명",
    choices: [
      "결제 수단에서 주문 완료로 갈 때, 60%",
      "장바구니에서 배송지 입력으로 갈 때, 40%",
      "결제 수단에서 주문 완료로 갈 때, 40%",
      "배송지 입력에서 결제 수단으로 갈 때, 75%"
    ],
    answer: 1,
    explain: "결제 수단 900명 중 540명이 떠나 540 ÷ 900 = 60%예요. 장바구니에서는 800명으로 가장 많이 떠났지만 2,000명 가운데 40%예요. 360 ÷ 900 = 40%와 900 ÷ 1,200 = 75%는 떠난 비율이 아니라 남은 비율이에요."
  },
  {
    id: "webdesign-071", certId: "webdesign", day: 24, subject: "웹페이지구현", status: "확인 완료",
    question: "펼친 메뉴가 아래에 있는 배너 뒤로 들어가 보이지 않습니다. 메뉴가 배너 위에 보이게 하는 수정은 무엇인가요?",
    code: "<style>\n  .header { position: relative; z-index: 1; }\n  .menu   { position: absolute; z-index: 999; }\n  .banner { position: relative; z-index: 2; }\n</style>\n<div class=\"header\">\n  <ul class=\"menu\">...</ul>\n</div>\n<div class=\"banner\">...</div>",
    choices: [
      ".menu의 z-index를 9999로 바꾼다",
      ".menu의 position을 fixed로 바꾼다",
      ".banner의 z-index를 1로 바꾼다",
      ".header의 z-index를 3으로 바꾼다"
    ],
    answer: 4,
    explain: "메뉴는 header 안에 묶여 있어서, 밖의 배너와는 header의 순서 1로 겨뤄요. 그래서 메뉴의 숫자를 아무리 키워도 소용없고 header를 올려야 해요. 배너를 1로 낮추면 숫자가 같아져서 나중에 적은 배너가 그대로 위에 와요."
  },
  {
    id: "webdesign-072", certId: "webdesign", day: 24, subject: "웹페이지제작", status: "확인 완료",
    question: "페이지는 사진 4.8MB와 나머지 파일 1.2MB로 되어 있습니다. 1초에 8메가비트를 받는 통신망에서 3초 안에 모두 받게 하려면 어떤 방법을 골라야 하나요? (1바이트는 8비트이고, 다른 지연은 없다고 봅니다)",
    code: null,
    choices: [
      "사진의 용량만 2분의 1로 줄인다",
      "모든 파일의 용량을 3분의 2로 줄인다",
      "사진의 용량만 4분의 1로 줄인다",
      "나머지 파일의 용량만 4분의 1로 줄인다"
    ],
    answer: 3,
    explain: "8메가비트는 1메가바이트라 1초에 1MB를 받아요. 3초 안에 받으려면 모두 3MB 이하여야 해요. 사진을 4분의 1로 줄이면 1.2 + 1.2 = 2.4MB예요. 사진을 절반으로 줄이면 3.6MB, 모두 3분의 2로 줄이면 4MB라 모자라요."
  },
  {
    id: "webdesign-073", certId: "webdesign", day: 25, subject: "웹페이지구현", status: "확인 완료",
    question: "아래 칸에 값을 직접 입력하고 [확인]을 눌렀습니다. 오류 없이 전송되는 값은 무엇인가요?",
    code: "<form>\n  <input name=\"nick\" required minlength=\"4\" maxlength=\"8\"\n         pattern=\"[a-z0-9]+\">\n  <button>확인</button>\n</form>",
    choices: [
      "Book7",
      "7books",
      "b7k",
      "my book"
    ],
    answer: 2,
    explain: "7books는 6글자이고 영어 소문자와 숫자만 있어서 모두 통과해요. pattern은 값 전체가 맞아야 하므로 대문자 B나 빈칸이 하나만 있어도 막혀요. b7k는 글자 종류는 맞지만 3글자라 minlength에 걸려요."
  },
  {
    id: "webdesign-074", certId: "webdesign", day: 25, subject: "웹페이지제작", status: "확인 완료",
    question: "도움말 글 240편을 나눌 메뉴 구조를 고릅니다. 첫 화면에서 세 번 이하로 눌러 모든 글에 도착해야 하고, 한 화면에 고를 것이 10개를 넘지 않아야 합니다. 알맞은 것은 무엇인가요?",
    code: "구조 | 화면마다 고를 것의 수\n가   | 큰 분류 12개 → 글 20편\n나   | 큰 분류 6개 → 작은 분류 5개 → 글 8편\n다   | 큰 분류 5개 → 작은 분류 4개 → 글 10편\n라   | 큰 분류 4개 → 중간 분류 4개 → 작은 분류 3개 → 글 5편",
    choices: [
      "가",
      "나",
      "다",
      "라"
    ],
    answer: 2,
    explain: "나는 6 × 5 × 8 = 240편을 모두 담고, 세 번 누르며, 가장 많은 화면도 8개예요. 가는 한 화면에 20개가 나오고, 라는 네 번 눌러야 해요. 다는 조건을 지키는 듯하지만 5 × 4 × 10 = 200편이라 40편이 들어갈 자리가 없어요."
  },
  {
    id: "webdesign-075", certId: "webdesign", day: 25, subject: "웹페이지구현", status: "확인 완료",
    question: "마우스 없이 키보드만 쓰는 사람이 아래 [저장]을 쓸 수 없습니다. 다른 스크립트를 더하지 않고, Tab 키로 옮겨 가서 Enter 키로 누를 수 있게 하는 코드는 무엇인가요?",
    code: "<div class=\"btn\" onclick=\"save()\">저장</div>",
    choices: [
      "<div class=\"btn\" tabindex=\"0\" onclick=\"save()\">저장</div>",
      "<div class=\"btn\" role=\"button\" onclick=\"save()\">저장</div>",
      "<a class=\"btn\" title=\"저장\" onclick=\"save()\">저장</a>",
      "<button class=\"btn\" onclick=\"save()\">저장</button>"
    ],
    answer: 4,
    explain: "button은 Tab으로 옮겨 가고 Enter로 누르는 기능을 처음부터 갖고 있어요. div에 tabindex를 주면 옮겨 갈 수는 있어도 Enter로는 눌리지 않아요. role은 버튼이라고 알려 줄 뿐이고, href가 없는 a는 Tab으로 갈 수 없어요."
  },
  {
    id: "webdesign-076", certId: "webdesign", day: 26, subject: "웹페이지구현", status: "확인 완료",
    question: "제목의 글자 크기를 아래처럼 정했습니다. 1rem은 16px입니다. 창의 폭이 300px, 1000px, 1600px일 때 글자 크기는 차례로 얼마인가요?",
    code: "h1 { font-size: clamp(1rem, 0.5rem + 2vw, 2rem); }",
    choices: [
      "14px, 28px, 40px",
      "16px, 28px, 32px",
      "16px, 28px, 40px",
      "14px, 28px, 32px"
    ],
    answer: 2,
    explain: "가운데 식은 8px + 폭의 2%라서 차례로 14px, 28px, 40px이에요. clamp는 이 값이 1rem(16px)보다 작으면 16px로, 2rem(32px)보다 크면 32px로 묶어요. 그래서 양쪽 끝만 바뀌어요."
  },
  {
    id: "webdesign-077", certId: "webdesign", day: 26, subject: "웹페이지제작", status: "확인 완료",
    question: "종이 봉투와 비닐 스티커에 같은 파랑을 인쇄했습니다. 가게의 형광등 아래에서는 같아 보였는데 햇빛 아래에서는 달라 보입니다. 현상의 이름과 대처로 알맞은 것은 무엇인가요?",
    code: null,
    choices: [
      "조건등색이므로, 형광등과 햇빛 아래에서 모두 견주며 색을 고친다",
      "조건등색이므로, 형광등 아래에서만 더 꼼꼼히 견주며 색을 고친다",
      "색의 항상성이므로, 두 색을 그대로 두고 눈이 익숙해지기를 기다린다",
      "색의 항상성이므로, 형광등과 햇빛 아래에서 모두 견주며 색을 고친다"
    ],
    answer: 1,
    explain: "재료마다 빛을 반사하는 성질이 달라서, 한 조명에서만 같아 보이는 것을 조건등색(메타메리즘)이라고 해요. 그래서 실제로 볼 조명마다 견주어야 해요. 색의 항상성은 조명이 바뀌어도 한 물건을 같은 색으로 느끼는 것이라 반대쪽 이야기예요."
  },
  {
    id: "webdesign-078", certId: "webdesign", day: 26, subject: "웹페이지구현", status: "확인 완료",
    question: "[삭제]를 한 번 눌렀을 때 출력되는 글자를 순서대로 적은 것은 무엇인가요?",
    code: "<div id=\"page\">\n  <div id=\"card\">\n    <button id=\"del\">삭제</button>\n  </div>\n</div>\n\n<script>\n  page.addEventListener(\"click\", () => console.log(\"페이지\"));\n  card.addEventListener(\"click\", (e) => {\n    e.stopPropagation();\n    console.log(\"카드\");\n  });\n  del.addEventListener(\"click\", () => console.log(\"버튼\"));\n</script>",
    choices: [
      "카드",
      "버튼, 카드, 페이지",
      "카드, 버튼",
      "버튼, 카드"
    ],
    answer: 4,
    explain: "클릭은 누른 버튼에서 시작해 바깥으로 전달돼요. 그래서 코드를 적은 순서와 상관없이 버튼, 카드 순서로 나와요. 카드에서 stopPropagation을 부르면 그다음인 페이지로는 가지 않아요. 카드에 걸린 자기 코드는 끝까지 실행돼요."
  },
  {
    id: "webdesign-079", certId: "webdesign", day: 27, subject: "웹페이지제작", status: "확인 완료",
    question: "기기에서 \"움직임 줄이기\"를 켠 사람에게 보여 줄 화면을 스토리보드에 적었습니다. 뜻이 전해지지 않아 고쳐야 할 장면과 고칠 방법은 무엇인가요?",
    code: "장면 | 보통 화면                     | 움직임 줄이기를 켠 화면\n가   | 메뉴가 옆에서 밀려 나온다     | 메뉴가 제자리에 바로 보인다\n나   | 완료 표시가 멀리서 날아온다   | 완료 표시와 글자가 바로 보인다\n다   | 틀린 입력칸이 좌우로 흔들린다 | 아무 변화도 없다\n라   | 배경의 구름이 계속 흐른다     | 멈춘 구름 그림이 보인다",
    choices: [
      "가: 메뉴를 더 빠르게 밀려 나오게 한다",
      "나: 완료 글자를 지우고 표시만 남긴다",
      "다: 틀린 칸 아래에 까닭을 글자로 보여 준다",
      "라: 구름을 아주 느리게라도 흐르게 한다"
    ],
    answer: 3,
    explain: "움직임을 줄일 때는 움직임이 전하던 뜻을 다른 방법으로 남겨야 해요. 다는 흔들림을 없애면서 \"틀렸다\"는 알림까지 사라졌어요. 라의 구름은 꾸밈이라 멈춰도 잃는 정보가 없고, 다시 흐르게 하면 설정을 어기게 돼요."
  },
  {
    id: "webdesign-080", certId: "webdesign", day: 27, subject: "웹페이지구현", status: "확인 완료",
    question: "다음 코드에서 \"안\"과 \"밖\"의 글자색은 각각 무엇인가요?",
    code: "<style>\n  :root  { --main: blue; }\n  .card  { --main: green; --point: orange; }\n  .text  { color: var(--point, var(--main)); }\n</style>\n<div class=\"card\">\n  <p class=\"text\">안</p>\n</div>\n<p class=\"text\">밖</p>",
    choices: [
      "안은 blue, 밖은 orange",
      "안은 orange, 밖은 green",
      "안은 orange, 밖은 blue",
      "안은 green, 밖은 blue"
    ],
    answer: 3,
    explain: "안의 문단은 부모인 card에서 --point를 물려받아 orange가 돼요. 밖의 문단에는 --point가 없어서 쉼표 뒤의 --main을 쓰는데, :root의 blue를 물려받아요. card에서 바꾼 green은 card 안쪽에만 전해져요."
  },
  {
    id: "webdesign-081", certId: "webdesign", day: 27, subject: "웹페이지제작", status: "확인 완료",
    question: "숙소 예약 화면의 예약 완료와 만족도를 함께 높이려고 합니다. 20명이 세 시안을 모두 써 본 결과가 아래와 같을 때, 다음에 할 일로 가장 알맞은 것은 무엇인가요?",
    code: "시안 | 날짜 칸           | 사진   | 가장 좋다고 고른 사람 | 예약을 끝낸 사람\n가   | 아래쪽, 옅은 색   | 크다   | 10명                  | 9명\n나   | 맨 위, 옅은 색    | 작다   | 2명                   | 17명\n다   | 아래쪽, 진한 색   | 크다   | 8명                   | 10명",
    choices: [
      "나의 날짜 칸 자리와 가의 큰 사진을 합쳐, 더 좋아하는지만 묻는다",
      "다의 날짜 칸을 더 진하게 칠해, 예약을 끝내는지 다시 시험한다",
      "나의 날짜 칸을 다처럼 진하게 칠해, 더 좋아하는지만 묻는다",
      "나의 날짜 칸 자리와 가의 큰 사진을 합쳐, 예약을 끝내는지 다시 시험한다"
    ],
    answer: 4,
    explain: "가와 다를 견주면 날짜 칸을 진하게 해도 예약은 1명만 늘었어요. 많이 끝낸 나의 자리와, 사람들이 좋아한 큰 사진을 합쳐 볼 만해요. 다만 나는 자리와 사진 크기가 함께 달라서 어느 쪽 덕분인지 아직 몰라요. 합친 시안에서도 예약을 잘 끝내는지 꼭 다시 봐야 해요."
  },
  {
    id: "webdesign-082", certId: "webdesign", day: 28, subject: "웹페이지구현", status: "확인 완료",
    question: "목록에서 2를 모두 지우려고 만든 코드입니다. 실제로 출력되는 것은 무엇인가요?",
    code: "const list = [1, 2, 2, 3];\n\nfor (let i = 0; i < list.length; i++) {\n  if (list[i] === 2) {\n    list.splice(i, 1);   // i번 자리의 값 1개를 지움\n  }\n}\nconsole.log(list);",
    choices: [
      "[1, 2, 2, 3]",
      "[1, 3]",
      "[1, 2]",
      "[1, 2, 3]"
    ],
    answer: 4,
    explain: "i가 1일 때 첫 번째 2를 지우면 뒤의 값이 한 칸씩 당겨져 둘째 2가 1번 자리로 와요. 그런데 i는 2로 넘어가서 그 2를 건너뛰어요. 모두 지우려면 뒤에서부터 돌거나 filter로 2가 아닌 값만 모으면 돼요."
  },
  {
    id: "webdesign-083", certId: "webdesign", day: 28, subject: "웹페이지제작", status: "확인 완료",
    question: "아직 실물이 없는 새 의자를 누리집 배너로 알립니다. 다음 달에는 같은 의자를 다른 방향에서 본 그림이 세 장 더 필요하고, 할인 문구는 매주 바뀝니다. 일을 가장 적게 되풀이하는 방법은 무엇인가요?",
    code: null,
    choices: [
      "의자는 3D로 만들어 그림으로 뽑고, 문구는 2D 문서에 따로 얹는다",
      "의자와 문구를 모두 3D 장면에 넣고, 매주 한 장의 그림으로 뽑는다",
      "의자와 문구를 모두 2D로 그리고, 한 레이어로 합쳐 저장한다",
      "의자는 2D로 방향마다 새로 그리고, 문구는 3D 글자로 만들어 붙인다"
    ],
    answer: 1,
    explain: "3D로 한 번 만들면 보는 방향만 바꾸어 여러 장을 뽑을 수 있어요. 자주 바뀌는 문구는 2D에서 글자 레이어로 두어야 금방 고칠 수 있어요. 문구까지 3D 장면에 넣으면 글자만 바뀌어도 매주 그림을 다시 뽑아야 해요."
  },
  {
    id: "webdesign-084", certId: "webdesign", day: 28, subject: "웹페이지구현", status: "확인 완료",
    question: "서버에 없는 파일을 요청해서 404 응답이 돌아왔습니다. 화면에 출력되는 것은 무엇인가요?",
    code: "fetch(\"/none.json\")\n  .then(res => {\n    console.log(\"도착\");\n    if (!res.ok) throw new Error(\"파일 없음\");\n    return res.json();\n  })\n  .then(() => console.log(\"성공\"))\n  .catch(() => console.log(\"실패\"));",
    choices: [
      "도착, 성공",
      "실패",
      "도착, 성공, 실패",
      "도착, 실패"
    ],
    answer: 4,
    explain: "404도 서버의 답이 돌아온 것이라 첫 then이 실행되어 \"도착\"이 나와요. 그다음 res.ok가 거짓이라 오류를 던지고, \"성공\"을 건너뛰어 catch로 가요. \"실패\"만 나오는 것은 인터넷이 끊겨 답을 아예 못 받았을 때예요."
  },
  {
    id: "webdesign-085", certId: "webdesign", day: 29, subject: "웹페이지제작", status: "확인 완료",
    question: "색채계획서에 실수가 하나 있습니다. HSL은 \"색상 각도, 채도, 명도\" 순서이고 색상은 0도 빨강, 120도 초록, 240도 파랑입니다. 고쳐야 할 곳은 어디인가요?",
    code: "색 이름      | HEX     | HSL\n연한 분홍    | #FFD6E0 | 345도, 100%, 92%\n선명한 주황  | #0080FF | 30도, 100%, 50%\n어두운 남색  | #1A2A5C | 225도, 56%, 23%\n선명한 초록  | #00B33C | 140도, 100%, 35%",
    choices: [
      "주황의 HEX를 #FF8000으로 고친다",
      "주황의 HSL을 210도로 고친다",
      "분홍의 HEX를 #E0D6FF로 고친다",
      "남색의 HSL을 45도로 고친다"
    ],
    answer: 1,
    explain: "주황은 빨강이 가장 세고 파랑이 없어야 하는데, #0080FF는 빨강이 00, 파랑이 FF라 파란색이에요. 이름과 HSL의 30도는 서로 맞으니 HEX만 고치면 돼요. HSL을 210도로 바꾸면 값끼리는 맞아도 이름과 어긋나요."
  },
  {
    id: "webdesign-086", certId: "webdesign", day: 29, subject: "웹페이지구현", status: "확인 완료",
    question: "main 영역의 가로 폭과 menu 영역의 세로 높이는 얼마인가요?",
    code: ".page {\n  display: grid;\n  width: 720px;\n  gap: 10px;\n  grid-template-columns: 100px 1fr 1fr;\n  grid-template-rows: 50px 200px 80px;\n  grid-template-areas:\n    \"head head head\"\n    \"menu main main\"\n    \"menu foot foot\";\n}",
    choices: [
      "폭 600px, 높이 280px",
      "폭 610px, 높이 290px",
      "폭 610px, 높이 280px",
      "폭 600px, 높이 290px"
    ],
    answer: 2,
    explain: "세로줄 세 개 사이에 간격이 두 번 있으니 1fr은 (720 − 100 − 20) ÷ 2 = 300px이에요. main은 두 칸과 그 사이 간격을 합쳐 300 + 10 + 300 = 610px, menu는 200 + 10 + 80 = 290px이에요. 합친 영역에는 사이 간격도 들어가요."
  },
  {
    id: "webdesign-087", certId: "webdesign", day: 29, subject: "웹페이지제작", status: "확인 완료",
    question: "누리집 머리글에 회사 로고를 넣습니다. 휴대전화 머리글은 높이 56px에 짙은 남색 바탕이고, 컴퓨터 머리글은 높이 80px에 흰 바탕입니다. 아래 안내서를 지키면서 두 곳에서 모두 잘 보이는 방법은 무엇인가요?",
    code: "가로 로고   가로와 세로의 비율 4:1, 폭 120px 이상\n심벌        로고에서 그림만 뗀 정사각형, 한 변 24px 이상\n빈 공간     로고와 심벌 모두 사방에 자기 높이의 절반 이상\n파일        남색, 흰색 두 가지",
    choices: [
      "휴대전화는 흰 로고 120×30px, 컴퓨터는 남색 로고 160×40px",
      "휴대전화는 흰 로고 112×28px, 컴퓨터는 남색 로고 160×40px",
      "휴대전화는 흰 심벌 28×28px, 컴퓨터는 남색 로고 160×40px",
      "휴대전화는 남색 심벌 28×28px, 컴퓨터는 남색 로고 160×40px"
    ],
    answer: 3,
    explain: "위아래에 높이의 절반씩 비우면 머리글은 로고 높이의 두 배가 필요해요. 휴대전화에는 28px까지만 들어가는데 이때 가로 로고의 폭은 112px이라 너무 작아서 심벌을 써야 해요. 120×30px은 60px이 필요해 넘쳐요. 짙은 남색 바탕에서는 흰색이라야 알아볼 수 있어요."
  },
  {
    id: "webdesign-088", certId: "webdesign", day: 30, subject: "웹페이지구현", status: "확인 완료",
    question: "버튼을 눌러도 메뉴가 보이지 않습니다. 개발자 도구를 보니 누를 때마다 nav에 open이 붙었다 떨어졌다 합니다. 고칠 곳은 어디인가요?",
    code: "<button id=\"btn\">메뉴</button>\n<nav class=\"menu\"><a href=\"/a\">소개</a></nav>\n\n<style>\n  .menu       { display: none; }\n  .menu .open { display: block; }\n</style>\n<script>\n  const nav = document.querySelector(\".menu\");\n  btn.addEventListener(\"click\", () => nav.classList.toggle(\"open\"));\n</script>",
    choices: [
      ".menu .open을 .menu.open으로 붙여 쓴다",
      ".menu 규칙을 .menu .open 규칙 아래로 옮긴다",
      "toggle(\"open\")을 toggle(\".open\")으로 바꾼다",
      "querySelector(\".menu\")를 querySelector(\"menu\")로 바꾼다"
    ],
    answer: 1,
    explain: "open이 붙었다 떨어지니 JavaScript는 잘 움직이고, 원인은 CSS예요. 빈칸이 있는 .menu .open은 menu \"안에 있는\" open을 뜻해요. nav는 두 class를 함께 가지므로 붙여 써야 해요. toggle에는 점 없이 class 이름만 적어요."
  },
  {
    id: "webdesign-089", certId: "webdesign", day: 30, subject: "웹페이지제작", status: "확인 완료",
    question: "2026년 6월 30일에 끝난 행사의 자료를 2027년 2월 1일에 정리합니다. 아래 규칙을 지킨 것은 무엇인가요?",
    code: "자료            | 회사의 규칙                       | 지금 있는 곳\n신청자 연락처   | 행사 뒤 6개월까지만 보관          | 업무 폴더, 백업 저장소\n제작 계약서     | 행사 뒤 5년 동안 보관             | 업무 폴더\n디자인 원본     | 다음 행사를 위해 계속 보관        | 업무 폴더",
    choices: [
      "연락처를 업무 폴더에서만 지우고, 계약서와 원본은 남긴다",
      "연락처에서 이름만 지우고, 계약서와 원본은 남긴다",
      "연락처를 두 곳에서 모두 지우고, 계약서와 원본은 남긴다",
      "연락처와 계약서를 두 곳에서 모두 지우고, 원본만 남긴다"
    ],
    answer: 3,
    explain: "6개월은 2026년 12월 30일에 끝났으니 연락처는 백업까지 지워야 해요. 백업에 남아 있으면 지운 것이 아니에요. 이름만 지워도 전화번호로 누구인지 알 수 있어요. 계약서는 5년이 지나지 않아서 아직 남겨야 해요."
  },
  {
    id: "webdesign-090", certId: "webdesign", day: 30, subject: "웹페이지제작", status: "확인 완료",
    question: "\"휴대전화 신청 완료율을 20%에서 30%로 올린다\"가 이번 개편의 목표였습니다. 최종 보고서에 적을 결론으로 알맞은 것은 무엇인가요?",
    code: "        | 휴대전화 방문자 | 신청 완료\n개편 전 | 2,000명         | 400명\n개편 후 | 2,500명         | 700명",
    choices: [
      "완료율이 28%로 올랐지만 목표보다 2%포인트 낮다",
      "방문자가 25% 늘었지만 목표보다 5%포인트 낮다",
      "신청 완료가 75% 늘어서 목표인 30%를 크게 넘었다",
      "완료율이 35%로 올라서 목표보다 5%포인트 높다"
    ],
    answer: 1,
    explain: "개편 뒤 완료율은 700 ÷ 2,500 = 28%라서 20%보다는 올랐지만 30%에는 못 미쳐요. 신청 수가 400명에서 700명으로 75% 늘어난 것은 맞지만, 목표로 정한 것은 신청 수가 아니라 완료율이에요. 35%는 700을 개편 전 방문자로 나눈 값이에요."
  }
];
