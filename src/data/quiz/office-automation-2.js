// 11~20일 차 (난이도 중). 직접 만든 문제예요. 칸 설명은 index.js에 있어요.
// 검증(정답을 가리고 풀기, 해설 확인)을 통과하면 status를 "확인 완료"로 바꿔요.
export default [
  {
    id: "office-automation-031", certId: "office-automation", day: 11, subject: "사무자동화시스템", status: "확인 완료",
    question: "정가와 할인율로 할인 뒤 금액표를 만든다. B2에 수식 하나를 넣고 오른쪽과 아래로 채워 D4까지 완성하려면? (Excel 기준)",
    code: "    A       B      C      D\n1   정가    10%    20%    30%\n2   1000\n3   2000\n4   3000",
    choices: [
      "=$A$2*(1-$B$1)",
      "=$A2*(1-B$1)",
      "=A$2*(1-$B1)",
      "=A2*(1-B1)"
    ],
    answer: 2,
    explain: "정가는 늘 A열이라 열을, 할인율은 늘 1행이라 행을 고정해요. $는 바로 뒤에 있는 글자나 번호를 고정하므로 $A2, B$1이에요."
  },
  {
    id: "office-automation-032", certId: "office-automation", day: 11, subject: "프로그래밍일반", status: "확인 완료",
    question: "글자를 입력하고 되돌리는 다음 파이썬 코드의 출력 결과는? (\"<\"는 되돌리기를 뜻한다)",
    code: "history = []\ntext = \"\"\nfor key in [\"가\", \"나\", \"다\", \"<\", \"라\", \"<\", \"<\"]:\n    if key == \"<\":\n        text = history.pop()\n    else:\n        history.append(text)\n        text += key\nprint(text, len(history))",
    choices: [
      "가 1",
      "가나 1",
      "가나 2",
      "가 2"
    ],
    answer: 1,
    explain: "입력하기 전의 글을 차례로 쌓고, 되돌릴 때 맨 위의 것을 꺼내요. 가나다에서 되돌려 가나, 라를 넣어 가나라, 두 번 되돌려 가나를 거쳐 가가 돼요. 빈 글 하나가 스택에 남아요."
  },
  {
    id: "office-automation-033", certId: "office-automation", day: 11, subject: "네트워크 일반", status: "확인 완료",
    question: "사무실의 모든 PC에서 인터넷이 갑자기 안 된다. ping(응답이 오는지 확인하는 명령) 결과가 아래와 같을 때 가장 먼저 의심할 곳은? (평소에는 셋 다 응답했다)",
    code: "옆 자리 PC                        응답 있음\n사무실 공유기 192.168.0.1         응답 있음\n인터넷의 공개 서버 IP 주소        응답 없음",
    choices: [
      "이름을 주소로 바꾸는 DNS 서버",
      "내 PC의 IP 주소와 서브넷 마스크",
      "공유기와 인터넷 업체 사이의 회선",
      "내 PC와 스위치 사이의 케이블"
    ],
    answer: 3,
    explain: "공유기까지는 잘 가므로 사무실 안의 케이블과 주소는 정상이에요. 이름이 아니라 IP 주소로 확인했는데도 안 되므로 DNS보다 공유기 바깥쪽부터 봐야 해요."
  },
  {
    id: "office-automation-034", certId: "office-automation", day: 12, subject: "사무자동화시스템", status: "확인 완료",
    question: "아래 표에서 다음 수식의 결과는? \"볼펜*\"는 볼펜으로 시작하는 글자를 뜻한다. (Excel 기준)",
    code: "    A           B      C             D\n1   날짜        부서   품목          금액\n2   2026-03-02  영업   볼펜(빨강)    3000\n3   2026-03-20  영업   볼펜(검정)    5000\n4   2026-03-25  개발   볼펜(검정)    2000\n5   2026-04-01  영업   볼펜(빨강)    4000\n6   2026-03-28  영업   노트          6000\n\n=SUMIFS(D2:D6, B2:B6, \"영업\", C2:C6, \"볼펜*\",\n        A2:A6, \"<\" & DATE(2026,4,1))",
    choices: [
      "10000",
      "14000",
      "8000",
      "12000"
    ],
    answer: 3,
    explain: "세 조건에 모두 맞는 줄만 더해요. 영업이면서 볼펜으로 시작하고 4월 1일보다 앞인 것은 2행과 3행이라 3000 + 5000 = 8000이에요."
  },
  {
    id: "office-automation-035", certId: "office-automation", day: 12, subject: "프로그래밍일반", status: "확인 완료",
    question: "다음 파이썬 코드의 출력 결과는? (lstrip(\"0\")은 왼쪽에 붙은 0을 지운다)",
    code: "code = \"2026-영업-0317\"\nyear = code[2:4]\nno = code[-4:]\nprint(year + no.lstrip(\"0\"))",
    choices: [
      "26317",
      "343",
      "260317",
      "2026317"
    ],
    answer: 1,
    explain: "[2:4]는 2번과 3번 자리인 26, [-4:]는 뒤에서 네 글자인 0317이에요. 둘 다 글자라서 +는 더하지 않고 이어 붙여요."
  },
  {
    id: "office-automation-036", certId: "office-automation", day: 12, subject: "네트워크 일반", status: "확인 완료",
    question: "가끔 프린터로 인쇄가 안 된다. 그때마다 새로 접속한 노트북이 프린터와 같은 주소를 쓰고 있었다. 프린터에 새로 정해 줄 주소로 알맞은 것은?",
    code: "프린터               : 192.168.0.50 (손으로 정함)\n서브넷 마스크        : 255.255.255.0\n공유기               : 192.168.0.1\n자동으로 주는 주소   : 192.168.0.2 ~ 192.168.0.100",
    choices: [
      "192.168.0.100",
      "192.168.0.200",
      "192.168.1.50",
      "192.168.0.255"
    ],
    answer: 2,
    explain: "손으로 정하는 주소는 자동으로 주는 범위 밖에서 골라야 겹치지 않아요. 192.168.0.100은 범위의 끝이라 또 겹칠 수 있고, 192.168.1.50은 다른 네트워크예요. 192.168.0.255는 모두에게 보낼 때 쓰는 주소라 기기에 줄 수 없어요."
  },
  {
    id: "office-automation-037", certId: "office-automation", day: 13, subject: "사무자동화시스템", status: "확인 완료",
    question: "B열에 '영업'이 셋 보이는데 =COUNTIF(B2:B5,\"영업\")의 결과는 2이다. LEN(글자 수를 세는 함수)으로 확인한 결과가 아래와 같을 때 알맞은 조치는? (Excel 기준)",
    code: "셀   보이는 글자   LEN 결과\nB2   영업          2\nB3   영업          3\nB4   영업          2\nB5   개발          2",
    choices: [
      "TRIM으로 앞뒤 빈칸을 지운 값으로 바꾼다",
      "셀의 표시 형식을 모두 '텍스트'로 바꾼다",
      "글자가 다 보이도록 B열의 너비를 넓힌다",
      "COUNTIF를 숫자만 세는 COUNT로 바꾼다"
    ],
    answer: 1,
    explain: "B3은 글자 수가 3이라 눈에 안 보이는 빈칸이 하나 붙어 있어요. 컴퓨터는 '영업'과 '영업 '을 다른 글자로 봐요. TRIM은 앞뒤 빈칸을 지우고 사이의 빈칸은 한 칸으로 줄여요."
  },
  {
    id: "office-automation-038", certId: "office-automation", day: 13, subject: "프로그래밍일반", status: "확인 완료",
    question: "매달 300원을 모으고 석 달마다 200원을 쓴다. 다음 파이썬 코드의 출력 결과는?",
    code: "money = 1000\nmonth = 0\nwhile money < 2000:\n    money += 300\n    month += 1\n    if month % 3 == 0:\n        money -= 200\nprint(month, money)",
    choices: [
      "4 1800",
      "3 1700",
      "5 2300",
      "4 2000"
    ],
    answer: 4,
    explain: "1300, 1600, 석 달째에 1900에서 200을 써 1700, 넷째 달에 2000이 돼요. 2000은 2000보다 작지 않으므로 거기서 멈춰요."
  },
  {
    id: "office-automation-039", certId: "office-automation", day: 13, subject: "네트워크 일반", status: "확인 완료",
    question: "화면에 작은 그림 40개가 있다. 요청을 보내 첫 답이 오기까지 50ms(1000분의 50초)가 걸리고, 그림 하나를 받는 데는 10ms가 더 걸린다. 지금은 하나를 다 받은 뒤 다음 그림을 요청한다. 40개를 한 파일로 묶어 한 번에 요청하면 걸리는 시간은? (묶어도 전체 크기는 같다)",
    code: null,
    choices: [
      "0.06초",
      "0.45초",
      "0.4초",
      "2.4초"
    ],
    answer: 2,
    explain: "묶으면 기다리는 50ms는 한 번이면 되고, 받는 시간은 40 × 10 = 400ms 그대로라 450ms예요. 따로 받으면 40 × (50 + 10) = 2400ms로 2.4초가 걸려요."
  },
  {
    id: "office-automation-040", certId: "office-automation", day: 14, subject: "사무자동화시스템", status: "확인 완료",
    question: "단가 1,000원, 수량 10개인 견적서를 두 사람이 고쳤다. 영업팀이 먼저 단가를 1,200원으로, 개발팀이 나중에 수량을 20개로 고쳤다. 아래 두 방법에서 마지막에 남는 견적서를 차례로 쓴 것은?",
    code: "가) 처음 파일을 메일로 각자 받아서 고치고,\n    나중에 저장한 사람의 파일만 남긴다\n나) 한곳에 둔 파일 하나를 열어 함께 고친다",
    choices: [
      "1,000원 20개, 1,200원 20개",
      "1,200원 20개, 1,000원 20개",
      "1,200원 20개, 1,200원 20개",
      "1,000원 20개, 1,000원 20개"
    ],
    answer: 1,
    explain: "가에서 개발팀의 사본은 처음 파일이라 단가가 아직 1,000원이에요. 이 사본만 남기면 영업팀이 고친 단가가 빠져요. 나는 파일이 하나라서 두 사람의 변경이 모두 모여요."
  },
  {
    id: "office-automation-041", certId: "office-automation", day: 14, subject: "프로그래밍일반", status: "확인 완료",
    question: "다음 C 코드의 출력 결과는?",
    code: "int day = 2, fee = 0;\nswitch (day) {\n    case 1: fee += 100;\n    case 2: fee += 200;\n    case 3: fee += 300; break;\n    default: fee += 1000;\n}\nprintf(\"%d\", fee);",
    choices: [
      "1500",
      "500",
      "600",
      "200"
    ],
    answer: 2,
    explain: "2에 맞는 곳부터 시작해 break를 만날 때까지 아래로 이어서 실행돼요. 200을 더한 뒤 300까지 더하고 break에서 끝나 500이에요."
  },
  {
    id: "office-automation-042", certId: "office-automation", day: 14, subject: "네트워크 일반", status: "확인 완료",
    question: "사내 사이트가 https://로는 열리는데 http://로는 열리지 않는다. 방화벽은 443 포트만 열어 두었다. 직원이 http://로 들어와도 https://로 이어지게 하려면?",
    code: null,
    choices: [
      "방화벽은 그대로 두고, 80 포트로 온 접속을 https 주소로 넘긴다",
      "방화벽에서 80 포트를 열고, 거기로 온 접속을 https 주소로 넘긴다",
      "방화벽에서 53 포트를 열고, 거기로 온 접속을 https 주소로 넘긴다",
      "방화벽은 그대로 두고, 443 포트로 온 접속을 https 주소로 넘긴다"
    ],
    answer: 2,
    explain: "따로 적지 않으면 http는 80, https는 443 포트로 가요. 방화벽에서 80이 막혀 있으면 접속이 서버까지 오지 못해 넘겨 줄 기회도 없어요. 80은 열어서 https 주소로 보내기만 하고, 실제 화면은 443에서 보여 줘요. 53은 이름을 주소로 바꾸는 DNS가 써요."
  },
  {
    id: "office-automation-043", certId: "office-automation", day: 15, subject: "사무자동화시스템", status: "확인 완료",
    question: "WORKDAY(시작일, 날수, 휴일)는 시작일 다음 날부터 토·일요일과 휴일을 빼고 센다. A2는 2026년 12월 24일(목), D2는 휴일인 12월 25일이다. =WORKDAY(A2,3,D2)의 결과는? (Excel 기준)",
    code: null,
    choices: [
      "12월 31일",
      "12월 30일",
      "12월 27일",
      "12월 29일"
    ],
    answer: 2,
    explain: "25일은 휴일, 26일과 27일은 주말이라 빼요. 28일(월), 29일(화), 30일(수)이 사흘이에요. 시작일인 24일은 세지 않아요."
  },
  {
    id: "office-automation-044", certId: "office-automation", day: 15, subject: "프로그래밍일반", status: "확인 완료",
    question: "각 자료가 다음 자료의 이름을 가지고 있는 연결 리스트이다. 다음 파이썬 코드의 출력 결과는?",
    code: "nxt = {\"A\": \"B\", \"B\": \"C\", \"C\": \"D\", \"D\": None}\nnxt[\"B\"] = nxt[\"C\"]\nnxt[\"X\"] = nxt[\"A\"]\nnxt[\"A\"] = \"X\"\n\nnow = \"A\"\nwhile now is not None:\n    print(now, end=\" \")\n    now = nxt[now]",
    choices: [
      "A X B D",
      "A X D",
      "A X B C D",
      "A B X D"
    ],
    answer: 1,
    explain: "B의 다음을 D로 바꾸면 C가 빠져요. 그다음 X의 다음을 B로, A의 다음을 X로 이으면 A와 B 사이에 X가 끼어들어요."
  },
  {
    id: "office-automation-045", certId: "office-automation", day: 15, subject: "네트워크 일반", status: "확인 완료",
    question: "무선 공유기 하나가 2.4GHz와 5GHz 신호를 함께 내보낸다. 두 신호를 A와 B라고 하고 잰 속도가 아래와 같다. 어느 쪽이 5GHz이고, 벽 두 개 너머의 창고 PC는 어디에 연결해야 할까? (창고 PC에는 10Mbps가 필요하다)",
    code: "자리              A          B\n공유기 옆         40Mbps     300Mbps\n벽 두 개 너머     25Mbps     3Mbps",
    choices: [
      "A가 5GHz이고, 창고 PC는 A에 연결한다",
      "A가 5GHz이고, 창고 PC는 B에 연결한다",
      "B가 5GHz이고, 창고 PC는 B에 연결한다",
      "B가 5GHz이고, 창고 PC는 A에 연결한다"
    ],
    answer: 4,
    explain: "5GHz는 가까운 곳에서 훨씬 빠르지만 벽을 지나면 많이 약해지므로 B예요. 창고에서 10Mbps를 넘는 것은 벽을 지나도 덜 약해지는 2.4GHz인 A예요."
  },
  {
    id: "office-automation-046", certId: "office-automation", day: 16, subject: "사무자동화시스템", status: "확인 완료",
    question: "가로 8인치, 세로 10인치인 종이 500장을 색이 있게 스캔한다. 1인치에 300점씩 읽고 점 하나에 3바이트를 쓴다. 저장할 때 10분의 1로 줄어든다면 필요한 공간은? (1GB = 10억 바이트)",
    code: null,
    choices: [
      "약 1.1GB",
      "약 0.36GB",
      "약 3.2GB",
      "약 11GB"
    ],
    answer: 1,
    explain: "한 장은 (8 × 300) × (10 × 300) = 720만 점이고 3바이트씩이라 2,160만 바이트예요. 10분의 1로 줄여 500장을 곱하면 10억 8천만 바이트, 약 1.1GB예요."
  },
  {
    id: "office-automation-047", certId: "office-automation", day: 16, subject: "프로그래밍일반", status: "확인 완료",
    question: "사번 103이 있는지 찾는 다음 파이썬 코드의 출력 결과와 까닭은?",
    code: "result = \"없음\"\nfor x in [101, 103, 105]:\n    if x == 103:\n        result = \"있음\"\n    else:\n        result = \"없음\"\nprint(result)",
    choices: [
      "있음 — 103을 볼 때 반복이 바로 끝난다",
      "있음 — 103을 본 뒤에는 결과가 남는다",
      "없음 — 103을 보기 전에 반복이 끝난다",
      "없음 — 105를 볼 때 결과가 다시 바뀐다"
    ],
    answer: 4,
    explain: "103에서 '있음'이 되지만 반복은 이어지고, 105에서 else가 '없음'으로 덮어써요. else를 없애거나, 찾은 다음 break로 반복을 끝내면 돼요."
  },
  {
    id: "office-automation-048", certId: "office-automation", day: 16, subject: "네트워크 일반", status: "확인 완료",
    question: "회사 웹사이트를 열면 브라우저에 '연결이 안전하지 않다'는 경고가 나온다. 아래를 차례로 확인했다. 알맞은 조치는?",
    code: "오늘 날짜             2026-03-05\nPC의 시계             2026-03-05\n서버의 443 포트       접속됨\n접속한 이름           www.example.com\n인증서에 적힌 이름    www.example.com\n인증서에 적힌 날짜    2025-02-10 ~ 2026-02-10",
    choices: [
      "PC의 시계를 오늘 날짜에 맞게 고친다",
      "인증서를 새로 받아 웹 서버에 넣는다",
      "방화벽에서 443 포트를 새로 열어 준다",
      "인증서와 같은 이름의 주소로 접속한다"
    ],
    answer: 2,
    explain: "인증서에 적힌 날짜는 쓸 수 있는 기간이고, 2월 10일에 끝났는데 오늘은 3월 5일이에요. PC의 시계와 이름은 맞고 443 포트에도 접속되므로 거기는 고칠 것이 없어요. 기간이 끝나기 전에 미리 바꾸면 경고를 막을 수 있어요."
  },
  {
    id: "office-automation-049", certId: "office-automation", day: 17, subject: "사무자동화시스템", status: "확인 완료",
    question: "B2:B5의 점수는 차례로 80, 95, 70, 90이다. C2에 =RANK.EQ(B2,B2:B5)를 넣고 C5까지 채웠다. C5에 나오는 순위와 고치는 방법은? (B6 아래는 비어 있다. Excel 기준)",
    code: null,
    choices: [
      "4가 나온다. 찾는 점수를 B$2로 고정한다",
      "1이 나온다. 찾는 점수를 B$2로 고정한다",
      "1이 나온다. 범위를 B$2:B$5로 고정한다",
      "4가 나온다. 범위를 B$2:B$5로 고정한다"
    ],
    answer: 3,
    explain: "C5의 수식은 =RANK.EQ(B5,B5:B8)이 되어 90점 혼자만 견주므로 1위예요. 견줄 범위를 고정하면 95점 다음인 2위가 나와요."
  },
  {
    id: "office-automation-050", certId: "office-automation", day: 17, subject: "프로그래밍일반", status: "확인 완료",
    question: "두 파이썬 파일을 각각 실행했다. 화면에 '시작'이 나오는 것은?",
    code: "가.py\nprint(\"시작\")\nprint(10 / 0)\n\n나.py\nprint(\"시작\")\nprint(10 / 2",
    choices: [
      "두 파일 모두 나오지 않는다",
      "가.py에서만 나온다",
      "나.py에서만 나온다",
      "두 파일 모두 나온다"
    ],
    answer: 2,
    explain: "나.py는 닫는 괄호가 빠진 문법 오류라서 파일을 읽는 단계에서 막혀 한 줄도 실행되지 않아요. 가.py는 문법이 맞아 '시작'을 찍고 나서 0으로 나눌 때 멈춰요."
  },
  {
    id: "office-automation-051", certId: "office-automation", day: 17, subject: "네트워크 일반", status: "확인 완료",
    question: "스위치는 자료를 보낸 PC가 몇 번 포트에 있는지 적어 두고, 받을 PC의 자리를 모르면 들어온 포트를 뺀 모든 포트로 보낸다. 방금 켜서 적어 둔 것이 없다. 첫 번째와 세 번째 자료가 나가는 포트를 차례로 쓴 것은?",
    code: "포트 1: A   포트 2: B   포트 3: C   포트 4: D\n\n첫 번째 : A → B\n두 번째 : B → A\n세 번째 : C → A",
    choices: [
      "(2) 다음 (1)",
      "(2, 3, 4) 다음 (1, 2, 4)",
      "(2) 다음 (1, 2, 4)",
      "(2, 3, 4) 다음 (1)"
    ],
    answer: 4,
    explain: "처음에는 B의 자리를 몰라 2, 3, 4번으로 모두 보내고, 이때 A가 1번에 있다고 적어 둬요. 그래서 세 번째에는 A의 자리인 1번으로만 보내요."
  },
  {
    id: "office-automation-052", certId: "office-automation", day: 18, subject: "사무자동화시스템", status: "확인 완료",
    question: "주문 금액을 구하려고 줄마다 아래 수식을 쓰고 합계를 냈다. 단가표에는 A01(1,000원)과 A02(500원)만 있다. 맞는 것은? (Excel 기준)",
    code: "주문 : A01 2개, B07 1개, A02 3개\n\n=IFERROR(VLOOKUP(코드, 단가표, 2, FALSE), 0) * 수량",
    choices: [
      "합계는 2,000원이고, B07부터 계산이 멈춘다",
      "합계는 3,500원이고, B07 줄에 #N/A가 남아 있다",
      "합계는 #N/A이고, B07 줄에 #N/A가 남아 있다",
      "합계는 3,500원이고, B07이 빠진 것이 드러나지 않는다"
    ],
    answer: 4,
    explain: "B07은 단가표에 없어 오류가 나야 하는데 IFERROR가 0으로 바꿔 2000 + 0 + 1500이 돼요. 0 대신 \"단가 없음\"처럼 보이게 하면 빠진 단가를 바로 찾을 수 있어요."
  },
  {
    id: "office-automation-053", certId: "office-automation", day: 18, subject: "프로그래밍일반", status: "확인 완료",
    question: "앞에서부터 하나씩 꺼내 알맞은 자리에 끼워 넣는 삽입 정렬이다. 두 번만 끼워 넣은 뒤의 출력 결과는?",
    code: "a = [5, 2, 4, 1]\nfor i in range(1, 3):\n    x = a[i]\n    j = i - 1\n    while j >= 0 and a[j] > x:\n        a[j + 1] = a[j]\n        j -= 1\n    a[j + 1] = x\nprint(a)",
    choices: [
      "[2, 5, 4, 1]",
      "[1, 2, 4, 5]",
      "[2, 4, 5, 1]",
      "[1, 2, 5, 4]"
    ],
    answer: 3,
    explain: "range(1, 3)은 1과 2라서 2와 4만 끼워 넣어요. 2를 5 앞에 넣어 [2, 5, 4, 1], 4를 2와 5 사이에 넣어 [2, 4, 5, 1]이 되고, 마지막 1은 아직 그대로예요."
  },
  {
    id: "office-automation-054", certId: "office-automation", day: 18, subject: "네트워크 일반", status: "확인 완료",
    question: "회의를 10분 동안 녹음한다. 소리의 크기를 1초에 16,000번 재고, 한 번 잴 때마다 16비트로 적는다. 압축하지 않은 파일의 크기는? (1바이트 = 8비트, 1MB = 100만 바이트)",
    code: null,
    choices: [
      "1.92MB",
      "9.6MB",
      "153.6MB",
      "19.2MB"
    ],
    answer: 4,
    explain: "한 번에 16비트, 곧 2바이트이므로 1초에 32,000바이트예요. 10분은 600초라 32,000 × 600 = 1,920만 바이트, 19.2MB예요. 비트를 바이트로 바꾸지 않으면 153.6이 나와요."
  },
  {
    id: "office-automation-055", certId: "office-automation", day: 19, subject: "사무자동화시스템", status: "확인 완료",
    question: "노트북의 폴더를 클라우드와 늘 똑같이 맞추고 있다. 실수로 내용을 지우고 저장하면 늦을 때는 60일 뒤에야 알아챈다. 지우기 전의 내용을 되찾을 수 있게 하는 방법은? (지금 클라우드는 앞의 버전을 30일 동안만 보관한다)",
    code: null,
    choices: [
      "매주 사본을 따로 만들고 12주 동안 보관한다",
      "매일 사본을 따로 만들고 30일 동안 보관한다",
      "매주 사본을 따로 만들고 6주 동안 보관한다",
      "클라우드와 맞추는 간격을 1분으로 줄인다"
    ],
    answer: 1,
    explain: "60일 전보다 앞선 사본이 남아 있어야 해요. 12주는 84일이라 넉넉하지만 30일과 6주(42일)는 모자라요. 동기화는 잘못 고친 내용까지 똑같이 맞추므로, 간격을 줄이면 잘못이 더 빨리 퍼질 뿐이에요."
  },
  {
    id: "office-automation-056", certId: "office-automation", day: 19, subject: "프로그래밍일반", status: "확인 완료",
    question: "가로 한 줄이 지점, 세로 한 줄이 상품인 판매표이다. 다음 파이썬 코드의 출력 결과는?",
    code: "sales = [[3, 5, 2],\n         [4, 1, 6],\n         [2, 2, 2]]\nbest = 0\nmost = 0\nfor c in range(3):\n    s = 0\n    for row in sales:\n        s += row[c]\n    if s > most:\n        most = s\n        best = c\nprint(best, most)",
    choices: [
      "0 10",
      "1 11",
      "3 10",
      "2 10"
    ],
    answer: 4,
    explain: "행마다 같은 c번 자리를 더하므로 상품별 합계예요. 9, 8, 10이고 가장 큰 것은 번호가 2인 세 번째 상품이에요. 1 11은 가로로 더했을 때의 답이에요."
  },
  {
    id: "office-automation-057", certId: "office-automation", day: 19, subject: "네트워크 일반", status: "확인 완료",
    question: "PC 100대에 200MB짜리 업데이트를 설치한다. 인터넷 회선은 100Mbps, 사무실 안의 파일 서버에서 PC들로 나가는 회선은 1,000Mbps이다. 서버가 인터넷에서 한 번 다 받은 뒤 100대에 나눠 주면 모두 받는 데 걸리는 시간은? (1바이트 = 8비트, 회선을 다 쓴다고 본다)",
    code: null,
    choices: [
      "176초",
      "16초",
      "1,600초",
      "160초"
    ],
    answer: 1,
    explain: "서버가 받는 데 200 × 8 ÷ 100 = 16초, 100대에 주는 데 200 × 8 × 100 ÷ 1,000 = 160초예요. 100대가 저마다 인터넷에서 받으면 1,600초가 걸려요."
  },
  {
    id: "office-automation-058", certId: "office-automation", day: 20, subject: "사무자동화시스템", status: "확인 완료",
    question: "화면 조작을 프로그램이 대신하는 자동화(RPA)를 한 업무에만 먼저 써 보려고 한다. 자주 고치지 않아도 되면서 시간을 가장 많이 아낄 업무는?",
    code: "업무   한 번에   한 달에   하는 방법\n가     30분      60번      글을 읽고 사람이 판단함. 화면은 늘 같음\n나     10분      150번     규칙이 정해져 있음. 화면이 매주 바뀜\n다     3분       400번     규칙이 정해져 있음. 화면은 늘 같음\n라     60분      4번       규칙이 정해져 있음. 화면은 늘 같음",
    choices: [
      "가",
      "나",
      "다",
      "라"
    ],
    answer: 3,
    explain: "한 달에 드는 시간은 가 30시간, 나 25시간, 다 20시간, 라 4시간이에요. 가는 사람의 판단이 필요해 규칙으로 적기 어렵고, 나는 화면이 바뀔 때마다 프로그램을 고쳐야 해요. 남은 다와 라 가운데 시간을 더 아끼는 것은 다예요."
  },
  {
    id: "office-automation-059", certId: "office-automation", day: 20, subject: "프로그래밍일반", status: "확인 완료",
    question: "색 코드 #FF8040은 앞에서부터 두 자리씩 빨강, 초록, 파랑의 세기를 16진수로 적은 것이다. 초록의 세기만 절반으로 줄인 색 코드는?",
    code: null,
    choices: [
      "#FF6440",
      "#FF8020",
      "#FF4040",
      "#FF0840"
    ],
    answer: 3,
    explain: "초록은 가운데의 80이고 16진수 80은 8 × 16 = 128이에요. 절반인 64를 다시 16진수로 적으면 4 × 16이라 40이에요. 10진수 64를 그대로 적으면 안 돼요."
  },
  {
    id: "office-automation-060", certId: "office-automation", day: 20, subject: "네트워크 일반", status: "확인 완료",
    question: "스위치 1, 2, 3이 아래처럼 이어져 있고, 겹친 길을 막아 주는 기능(STP)은 꺼져 있다. 케이블을 하나 더 꽂자 사무실 네트워크가 모두 느려지다 멈췄다. 새 케이블로 이은 두 기기는?",
    code: "스위치 1 ─── 스위치 2 ─── 스위치 3\n\n아직 아무 데도 꽂지 않은 것 : 새 PC, 새 프린터, 새 스위치 4",
    choices: [
      "새 PC와 스위치 2",
      "새 스위치 4와 스위치 3",
      "스위치 1과 스위치 3",
      "새 프린터와 스위치 1"
    ],
    answer: 3,
    explain: "1과 3을 이으면 1 → 2 → 3 → 1로 도는 고리가 생겨요. 모두에게 보내는 자료가 고리를 끝없이 돌아 회선이 가득 차요. 새 기기를 하나 붙이는 것은 길이 늘어날 뿐 고리가 되지 않아요. 예비 회선이 필요하면 STP를 켠 뒤 꽂아요."
  }
];
