// 1~10일 차 (난이도 하). 직접 만든 문제예요. 칸 설명은 index.js에 있어요.
// 검증(정답을 가리고 풀기, 해설 확인)을 통과하면 status를 "확인 완료"로 바꿔요.
export default [
  {
    id: "office-automation-001", certId: "office-automation", day: 1, subject: "사무자동화시스템", status: "확인 완료",
    question: "환율이 E1 셀에 있다. C2 셀에 아래 수식을 넣고 C4 셀까지 아래로 채웠을 때 C4 셀의 수식은? (Excel 기준)",
    code: "=B2*$E$1",
    choices: [
      "=B4*$E$1",
      "=B2*$E$1",
      "=B2*$E$3",
      "=B4*$E$3"
    ],
    answer: 1,
    explain: "$가 없는 B2는 아래로 두 칸 가면서 B4로 바뀌고, $E$1은 고정이라 그대로예요. $를 빼먹으면 환율 자리도 E3으로 내려가 빈 셀을 곱하게 돼요."
  },
  {
    id: "office-automation-002", certId: "office-automation", day: 1, subject: "프로그래밍일반", status: "확인 완료",
    question: "점수가 92일 때 다음 파이썬 코드의 출력 결과는?",
    code: "score = 92\nif score >= 60:\n    print(\"합격\")\nelif score >= 90:\n    print(\"우수\")\nelse:\n    print(\"불합격\")",
    choices: [
      "우수",
      "합격과 우수가 차례로 나온다",
      "불합격",
      "합격"
    ],
    answer: 4,
    explain: "위에서부터 처음 맞는 조건 하나만 실행하므로 60 이상에서 바로 끝나요. 우수를 나오게 하려면 더 좁은 조건인 90 이상을 먼저 써야 해요."
  },
  {
    id: "office-automation-003", certId: "office-automation", day: 1, subject: "네트워크 일반", status: "확인 완료",
    question: "100MB(메가바이트) 파일을 100Mbps(초당 메가비트) 회선으로 보낸다. 이론상 가장 빠를 때 걸리는 시간은? (1바이트 = 8비트, 다른 손실은 없음)",
    code: null,
    choices: [
      "1초",
      "8초",
      "10초",
      "80초"
    ],
    answer: 2,
    explain: "파일 크기는 바이트, 회선 속도는 비트라서 단위를 맞춰야 해요. 100MB는 800메가비트이므로 800 ÷ 100 = 8초예요."
  },
  {
    id: "office-automation-004", certId: "office-automation", day: 2, subject: "사무자동화시스템", status: "확인 완료",
    question: "A1에 1.4, A2에 1.4가 있고 A3은 =A1+A2이다. 세 셀 모두 표시 형식에서 소수 자릿수를 0으로 했을 때 화면에 보이는 값은? (Excel 기준)",
    code: null,
    choices: [
      "1, 1, 2",
      "2, 2, 3",
      "1.4, 1.4, 3",
      "1, 1, 3"
    ],
    answer: 4,
    explain: "표시 형식은 보이는 모양만 바꾸고 실제 값은 그대로라서 2.8이 반올림되어 3으로 보여요. 보이는 값끼리 더한 2가 필요하면 ROUND 함수로 값 자체를 반올림해야 해요."
  },
  {
    id: "office-automation-005", certId: "office-automation", day: 2, subject: "프로그래밍일반", status: "확인 완료",
    question: "다음 파이썬 코드의 출력 결과는?",
    code: "n = 352\ntotal = 0\nwhile n > 0:\n    total += n % 10\n    n //= 10\nprint(total)",
    choices: [
      "5",
      "10",
      "30",
      "352"
    ],
    answer: 2,
    explain: "10으로 나눈 나머지는 끝자리, 몫은 끝자리를 뺀 수예요. 2, 5, 3을 차례로 더해서 각 자리의 합인 10이 나와요."
  },
  {
    id: "office-automation-006", certId: "office-automation", day: 2, subject: "네트워크 일반", status: "확인 완료",
    question: "사무실 PC들이 스위치 한 대에 각각 케이블로 연결되어 있다(스타형). PC 한 대의 케이블이 빠지면 어떻게 되는가?",
    code: null,
    choices: [
      "그 PC만 통신하지 못한다",
      "모든 PC가 통신하지 못한다",
      "옆 PC를 거쳐 돌아서 통신한다",
      "스위치에서 그 PC보다 뒤에 꽂힌 PC만 끊긴다"
    ],
    answer: 1,
    explain: "스타형은 가운데 장비에 하나씩 따로 연결해서 한 선의 고장이 다른 PC로 번지지 않아요. 대신 가운데 스위치가 고장 나면 모두 끊겨요."
  },
  {
    id: "office-automation-007", certId: "office-automation", day: 3, subject: "사무자동화시스템", status: "확인 완료",
    question: "종이 계약서 500장을 스캔했는데 PDF에서 거래처 이름으로 검색이 되지 않는다. 글자로 검색하려면 필요한 처리는?",
    code: null,
    choices: [
      "PDF/A 변환",
      "해상도 높이기",
      "OCR 처리",
      "전자서명 넣기"
    ],
    answer: 3,
    explain: "스캔한 문서는 글자가 아니라 그림이라 검색할 수 없어요. OCR(광학 문자 인식)로 글자 정보를 넣어야 하고, 글자가 잘못 읽힐 수 있어서 중요한 숫자는 확인해야 해요. 해상도를 높이거나 오래 보관하기 위한 형식인 PDF/A로 바꾸기만 해서는 글자 정보가 생기지 않아요."
  },
  {
    id: "office-automation-008", certId: "office-automation", day: 3, subject: "프로그래밍일반", status: "확인 완료",
    question: "먼저 보낸 문서가 먼저 인쇄되는 대기열(큐)에 A, B, C를 차례로 넣고 하나를 꺼낸 뒤 D를 넣고 하나를 꺼냈다. 다음에 인쇄될 문서는?",
    code: null,
    choices: [
      "A",
      "D",
      "B",
      "C"
    ],
    answer: 4,
    explain: "큐는 넣은 순서대로 나가므로 A와 B가 나가고 C 차례예요. 나중에 넣은 것이 먼저 나오는 스택이라면 C와 D가 나가고 다음은 B가 돼요."
  },
  {
    id: "office-automation-009", certId: "office-automation", day: 3, subject: "네트워크 일반", status: "확인 완료",
    question: "자동으로 IP 주소를 받게 한 PC의 주소가 169.254.12.7로 나오고 인터넷이 안 된다. 무슨 뜻인가? (Windows 기준)",
    code: null,
    choices: [
      "DHCP 서버에서 주소를 받지 못했다",
      "기본 게이트웨이가 응답하지 않았다",
      "공인 IP 주소를 바로 받아 왔다",
      "DNS 서버가 이름을 찾지 못했다"
    ],
    answer: 1,
    explain: "DHCP(주소를 자동으로 나눠 주는 서비스)의 응답이 없으면 Windows가 스스로 169.254로 시작하는 주소를 붙여요. 케이블이나 공유기를 확인하고 주소를 다시 받아야 해요."
  },
  {
    id: "office-automation-010", certId: "office-automation", day: 4, subject: "사무자동화시스템", status: "확인 완료",
    question: "아래 표에서 =VLOOKUP(75, A1:B4, 2, TRUE)의 결과는? (Excel 기준)",
    code: "    A    B\n1   0    D\n2   60   C\n3   70   B\n4   90   A",
    choices: [
      "C",
      "B",
      "#N/A",
      "A"
    ],
    answer: 2,
    explain: "마지막 값이 TRUE이면 75를 넘지 않는 가장 큰 값인 70을 찾아 B를 돌려줘요. 점수 구간처럼 범위로 찾을 때 쓰며, FALSE였다면 똑같은 75가 없어서 #N/A가 나와요."
  },
  {
    id: "office-automation-011", certId: "office-automation", day: 4, subject: "프로그래밍일반", status: "확인 완료",
    question: "세 과목 평균을 구하는 프로그램이 오류 없이 끝났지만 결과가 실제 평균과 다르다. 이 오류의 종류와 찾는 방법으로 알맞은 것은?",
    code: "kor, eng, math = 80, 90, 100\nprint(kor + eng + math / 3)",
    choices: [
      "논리 오류이며, 답을 아는 값으로 결과를 비교한다",
      "실행 오류이며, 0으로 나눈 곳을 찾는다",
      "구문 오류이며, 번역기가 알려 주는 줄을 고친다",
      "링크 오류이며, 빠진 라이브러리를 연결한다"
    ],
    answer: 1,
    explain: "math만 3으로 나눠서 계산식의 뜻이 잘못된 논리 오류예요. 문법은 맞아서 컴퓨터가 알려 주지 않으므로 답을 아는 값을 넣어 직접 비교해야 하고, (kor + eng + math) / 3으로 고쳐요."
  },
  {
    id: "office-automation-012", certId: "office-automation", day: 4, subject: "네트워크 일반", status: "확인 완료",
    question: "메일 프로그램에서 메일을 받는 것은 되는데 보내는 것만 실패한다. 가장 먼저 확인할 설정은?",
    code: null,
    choices: [
      "IMAP 서버 주소와 포트",
      "FTP 서버 주소와 포트",
      "POP3 서버 주소와 포트",
      "SMTP 서버 주소와 포트"
    ],
    answer: 4,
    explain: "SMTP는 메일을 보낼 때 쓰는 규칙(프로토콜)이에요. IMAP과 POP3는 받을 때 쓰므로, 받기가 잘 된다면 그쪽 설정은 문제가 없어요."
  },
  {
    id: "office-automation-013", certId: "office-automation", day: 5, subject: "사무자동화시스템", status: "확인 완료",
    question: "영업팀이 주문을 넣으면 재고와 회계 자료를 다른 팀이 다시 손으로 입력한다. 한 번 입력한 자료를 여러 팀이 함께 쓰게 하려고 할 때 가장 알맞은 시스템은?",
    code: null,
    choices: [
      "CRM(고객 관계 관리)",
      "KMS(지식 관리 시스템)",
      "ERP(전사적 자원 관리)",
      "SCM(공급망 관리)"
    ],
    answer: 3,
    explain: "ERP는 영업, 재고, 회계 같은 회사 안의 업무를 하나의 자료로 묶어요. CRM은 고객 정보, SCM은 재료 공급부터 배송까지 여러 회사 사이의 흐름을 관리하는 데 초점이 있어요."
  },
  {
    id: "office-automation-014", certId: "office-automation", day: 5, subject: "프로그래밍일반", status: "확인 완료",
    question: "다음 C 코드의 출력 결과는?",
    code: "int i, j, cnt = 0;\nfor (i = 0; i < 3; i++)\n  for (j = i; j < 3; j++)\n    cnt++;\nprintf(\"%d\", cnt);",
    choices: [
      "3",
      "5",
      "6",
      "9"
    ],
    answer: 3,
    explain: "안쪽 반복이 i부터 시작해서 i가 0, 1, 2일 때 3번, 2번, 1번 돌아요. j가 0부터 시작했다면 3 × 3 = 9번이에요."
  },
  {
    id: "office-automation-015", certId: "office-automation", day: 5, subject: "네트워크 일반", status: "확인 완료",
    question: "옆 자리 프린터로 인쇄는 되는데 인터넷만 안 되는 PC의 설정이다. 잘못된 항목은? (공유기 주소는 192.168.10.1이다)",
    code: "IP 주소: 192.168.10.25\n서브넷 마스크: 255.255.255.0\n기본 게이트웨이: 192.168.1.1\nDNS 서버: 192.168.10.1",
    choices: [
      "DNS 서버",
      "서브넷 마스크",
      "IP 주소",
      "기본 게이트웨이"
    ],
    answer: 4,
    explain: "기본 게이트웨이는 다른 네트워크로 나가는 문이라 같은 네트워크에 있는 공유기 주소 192.168.10.1이어야 해요. 같은 네트워크의 프린터는 게이트웨이를 거치지 않아서 인쇄는 돼요."
  },
  {
    id: "office-automation-016", certId: "office-automation", day: 6, subject: "사무자동화시스템", status: "확인 완료",
    question: "'날짜, 부서, 품목, 금액'이 한 줄씩 적힌 2만 줄의 표가 있다. 수식을 쓰지 않고 월별·부서별 금액 합계표를 만들고, 품목별 보기로도 쉽게 바꾸려면? (Excel 기준)",
    code: null,
    choices: [
      "피벗 테이블",
      "조건부 서식",
      "데이터 유효성 검사",
      "자동 필터"
    ],
    answer: 1,
    explain: "피벗 테이블은 열 이름을 행과 열 자리에 끌어다 놓는 것만으로 합계표를 만들고 모양을 바꿔요. 자동 필터는 필요한 줄만 골라 보여 줄 뿐 월과 부서로 엮은 합계표를 만들지는 않아요."
  },
  {
    id: "office-automation-017", certId: "office-automation", day: 6, subject: "프로그래밍일반", status: "확인 완료",
    question: "옆 자리 값끼리 비교해 큰 값을 뒤로 보내는 버블 정렬이다. 처음 한 번만 훑은 뒤의 출력 결과는?",
    code: "a = [5, 1, 4, 2]\nfor i in range(len(a) - 1):\n    if a[i] > a[i + 1]:\n        a[i], a[i + 1] = a[i + 1], a[i]\nprint(a)",
    choices: [
      "[1, 5, 2, 4]",
      "[1, 4, 2, 5]",
      "[1, 5, 4, 2]",
      "[1, 2, 4, 5]"
    ],
    answer: 2,
    explain: "5가 1, 4, 2와 차례로 자리를 바꿔 맨 뒤로 가요. 한 번 훑으면 가장 큰 값 하나만 제자리를 찾으므로, 모두 정렬하려면 여러 번 반복해야 해요."
  },
  {
    id: "office-automation-018", certId: "office-automation", day: 6, subject: "네트워크 일반", status: "확인 완료",
    question: "집에서 일하는 직원이 회사 안의 파일 서버(192.168.0.10)를 써야 한다. 서버를 인터넷에 공개하지 않고, 오가는 자료도 암호화하는 방법은?",
    code: null,
    choices: [
      "회사 공유기에서 파일 서버로 포트 포워딩을 한다",
      "집 공유기의 와이파이를 WPA3 방식으로 바꾼다",
      "VPN으로 회사 네트워크에 연결한다",
      "집 PC의 IP 주소를 회사와 같은 대역으로 바꾼다"
    ],
    answer: 3,
    explain: "VPN(가상 사설망)은 인터넷 위에 암호화된 통로를 만들어 회사 안에 있는 것처럼 연결해 줘요. 포트 포워딩은 밖에서 오는 접속을 서버로 넘겨 주어 서버가 공개되고, WPA3는 집 안의 무선 구간만 암호화해요."
  },
  {
    id: "office-automation-019", certId: "office-automation", day: 7, subject: "사무자동화시스템", status: "확인 완료",
    question: "아래 표에서 '영업' 부서이면서 금액이 100 이상인 줄의 수를 세는 수식은? (Excel 기준)",
    code: "    A      B\n1   부서   금액\n2   영업   150\n3   총무   200\n4   영업   80\n5   영업   100",
    choices: [
      "=COUNTIFS(A2:A5,\"영업\",B2:B5,\">=100\")",
      "=COUNTIFS(A2:A5,\"영업\",B2:B5,>=100)",
      "=SUMIFS(B2:B5,A2:A5,\"영업\",B2:B5,\">=100\")",
      "=COUNTIF(A2:B5,\"영업\",\">=100\")"
    ],
    answer: 1,
    explain: "조건이 두 개 이상이면 COUNTIFS에 범위와 조건을 짝지어 써요. 비교 조건은 \">=100\"처럼 따옴표로 감싸야 하고, SUMIFS는 줄의 수가 아니라 금액의 합계를 구해요."
  },
  {
    id: "office-automation-020", certId: "office-automation", day: 7, subject: "프로그래밍일반", status: "확인 완료",
    question: "'19세 이상이고 회원인 사람'만 통과시킨다. 통과하지 못하는 사람을 고르는 조건으로 옳은 것은?",
    code: null,
    choices: [
      "나이 >= 19 and 회원 == False",
      "나이 < 19 and 회원 == False",
      "나이 <= 19 or 회원 == False",
      "나이 < 19 or 회원 == False"
    ],
    answer: 4,
    explain: "'둘 다 맞다'의 반대는 '하나라도 틀리다'라서 and가 or로 바뀌어요. and로 쓰면 19세 미만인 회원이 걸러지지 않아요."
  },
  {
    id: "office-automation-021", certId: "office-automation", day: 7, subject: "네트워크 일반", status: "확인 완료",
    question: "1의 개수가 짝수가 되도록 맨 끝에 1비트를 붙여 보낸다(짝수 패리티). 받은 자료 중 오류가 확실히 있는 것은?",
    code: null,
    choices: [
      "1100 0011 0",
      "1000 0000 1",
      "1011 0100 1",
      "0111 0001 0"
    ],
    answer: 3,
    explain: "1의 개수가 5개로 홀수인 자료는 전송 중에 비트가 바뀐 거예요. 다른 자료는 2개나 4개로 짝수지만, 두 비트가 함께 바뀌면 짝수가 유지되어 이 방법으로는 찾지 못해요."
  },
  {
    id: "office-automation-022", certId: "office-automation", day: 8, subject: "사무자동화시스템", status: "확인 완료",
    question: "사번으로 이름을 찾는데, 표에서 이름은 A열, 사번은 B열에 있다. 표의 열 순서를 바꾸지 않고 사번 103의 이름을 구하는 수식은? (Excel 기준)",
    code: "    A      B\n1   이름   사번\n2   민수   101\n3   지영   102\n4   현우   103",
    choices: [
      "=MATCH(103,INDEX(A2:A4,0),0)",
      "=INDEX(A2:A4,MATCH(103,B2:B4,0))",
      "=VLOOKUP(103,B2:B4,-1,FALSE)",
      "=VLOOKUP(103,A2:B4,1,FALSE)"
    ],
    answer: 2,
    explain: "MATCH가 사번이 몇 번째 줄인지 찾고 INDEX가 그 줄의 이름을 가져와요. VLOOKUP은 범위의 맨 왼쪽 열에서만 찾고 오른쪽 값만 가져올 수 있어서 이 표에는 바로 쓸 수 없어요."
  },
  {
    id: "office-automation-023", certId: "office-automation", day: 8, subject: "프로그래밍일반", status: "확인 완료",
    question: "CSV 파일의 줄(품목, 수량, 단가)을 읽어 합계를 구하는 코드이다. 출력 결과는?",
    code: "lines = [\"연필,3,500\", \"공책,2,1200\", \"지우개,x,300\"]\ntotal = 0\nfor line in lines:\n    name, qty, price = line.split(\",\")\n    if not qty.isdigit():\n        continue\n    total += int(qty) * int(price)\nprint(total)",
    choices: [
      "1500",
      "2000",
      "3900",
      "4200"
    ],
    answer: 3,
    explain: "쉼표로 나눠 3 × 500과 2 × 1200을 더하면 3900이에요. 수량이 숫자가 아닌 줄은 continue로 건너뛰어서, 잘못 입력된 줄 때문에 프로그램이 멈추지 않아요."
  },
  {
    id: "office-automation-024", certId: "office-automation", day: 8, subject: "네트워크 일반", status: "확인 완료",
    question: "인터넷 업체에서 받은 공인 IP 주소는 1개인데 사무실 PC 30대가 동시에 인터넷을 쓴다. 이를 가능하게 하는 공유기의 기능은?",
    code: null,
    choices: [
      "QoS(통신 우선순위 조절)",
      "DNS(이름 변환)",
      "ARP(물리 주소 찾기)",
      "NAT/PAT(주소·포트 변환)"
    ],
    answer: 4,
    explain: "공유기가 PC들의 사설 주소를 공인 주소 하나로 바꾸고, 포트 번호로 어느 PC의 통신인지 구별해요. DNS는 사이트 이름을 IP 주소로 바꿀 뿐 주소를 함께 쓰게 해 주지는 않아요."
  },
  {
    id: "office-automation-025", certId: "office-automation", day: 9, subject: "사무자동화시스템", status: "확인 완료",
    question: "A열에 101이 보이는데도 =VLOOKUP(101, A2:B50, 2, FALSE)가 #N/A이다. A열의 숫자들은 왼쪽으로 붙어 있고 셀 모서리에 초록색 표시가 있다. 원인은? (Excel 기준)",
    code: null,
    choices: [
      "A열의 101이 숫자가 아니라 텍스트로 저장되어 있다",
      "가져올 열 번호 2가 범위를 벗어났다",
      "A열이 작은 수부터 정렬되어 있지 않다",
      "찾을 범위의 끝을 $로 고정하지 않았다"
    ],
    answer: 1,
    explain: "텍스트 \"101\"과 숫자 101은 다른 값이라 정확히 찾기에서 맞지 않아요. 열 번호가 범위를 벗어나면 #REF!가 나오고, FALSE로 찾을 때는 정렬하지 않아도 돼요."
  },
  {
    id: "office-automation-026", certId: "office-automation", day: 9, subject: "프로그래밍일반", status: "확인 완료",
    question: "프로그램을 여러 개 열자 PC가 매우 느려졌다. 따로 파일을 복사하거나 저장하는 프로그램은 없다. 디스크가 계속 바쁜 가장 큰 이유는?",
    code: "CPU 사용률: 12%\n메모리 사용률: 97%\n디스크 사용률: 100% (쉬지 않고 읽고 씀)\n디스크 남은 공간: 500GB 중 300GB",
    choices: [
      "저장할 빈 공간이 모자라 빈자리를 계속 찾는다",
      "당장 쓰지 않는 자료를 디스크로 옮겼다가 다시 읽는다",
      "CPU가 계산을 따라가지 못해 일이 디스크에 쌓인다",
      "프로그램이 메모리를 거치지 않고 디스크에서 실행된다"
    ],
    answer: 2,
    explain: "메모리가 모자라면 운영체제가 디스크를 메모리처럼 쓰며 자료를 바꿔 넣는데, 이 일이 지나치게 잦은 상태를 스래싱이라고 해요. CPU와 디스크 공간은 여유가 있으므로, 안 쓰는 프로그램을 닫거나 메모리를 늘려야 해요."
  },
  {
    id: "office-automation-027", certId: "office-automation", day: 9, subject: "네트워크 일반", status: "확인 완료",
    question: "1층은 192.168.1.0/24, 2층은 192.168.2.0/24 네트워크이다. 두 층의 PC끼리 통신하게 하려면 꼭 필요한 장비는?",
    code: null,
    choices: [
      "허브(또는 신호를 키우는 리피터)",
      "L2 스위치(또는 브리지)",
      "라우터(또는 라우팅이 되는 L3 스위치)",
      "무선 AP(또는 무선 랜카드)"
    ],
    answer: 3,
    explain: "서로 다른 네트워크 사이에 자료를 보내는 일(라우팅)은 IP 주소를 보는 장비가 해요. L2 스위치는 같은 네트워크 안에서 물리 주소(MAC)만 보고 전달해요."
  },
  {
    id: "office-automation-028", certId: "office-automation", day: 10, subject: "사무자동화시스템", status: "확인 완료",
    question: "일요일에 전체 백업, 월~토요일 밤에는 '바로 전 백업 뒤에 바뀐 것'만 저장하는 증분 백업을 한다. 목요일 낮에 자료가 모두 지워졌다면 복구에 필요한 백업은?",
    code: null,
    choices: [
      "일요일 전체와 수요일 증분",
      "일요일 전체와 월·화·수 증분",
      "일요일 전체와 목요일 증분",
      "수요일 증분 하나"
    ],
    answer: 2,
    explain: "증분 백업은 하루치 변화만 담고 있어서 전체 백업 뒤의 것을 순서대로 모두 복구해야 해요. 전체와 마지막 것만 있으면 되는 방식은 전체 백업 뒤에 바뀐 것을 모두 담는 차등 백업이에요."
  },
  {
    id: "office-automation-029", certId: "office-automation", day: 10, subject: "프로그래밍일반", status: "확인 완료",
    question: "재고를 확인하며 주문을 처리하는 코드이다. 출력 결과는?",
    code: "stock = {\"A4\": 5, \"펜\": 30}\norders = [(\"A4\", 3), (\"펜\", 10), (\"A4\", 4), (\"A4\", 2)]\nfail = []\nfor item, n in orders:\n    if stock[item] >= n:\n        stock[item] -= n\n    else:\n        fail.append(item)\nprint(stock[\"A4\"], fail)",
    choices: [
      "2 ['A4']",
      "0 []",
      "0 ['A4']",
      "-4 ['A4']"
    ],
    answer: 3,
    explain: "A4는 5에서 3을 빼 2가 남고, 4개 주문은 모자라서 실패 목록에 들어가요. 실패한 주문은 재고를 줄이지 않으므로 마지막 2개 주문은 성공해 0이 돼요."
  },
  {
    id: "office-automation-030", certId: "office-automation", day: 10, subject: "네트워크 일반", status: "확인 완료",
    question: "사무실 인터넷 회선은 100Mbps이고 평소 업무에 40Mbps를 쓴다. 한 명당 4Mbps를 쓰는 화상 회의에 동시에 참여할 수 있는 최대 인원은? (모두 이 회선을 따로따로 쓴다)",
    code: null,
    choices: [
      "10명",
      "15명",
      "25명",
      "60명"
    ],
    answer: 2,
    explain: "남은 대역폭은 100 - 40 = 60Mbps이고 60 ÷ 4 = 15명이에요. 업무에 이미 쓰는 양을 빼지 않으면 25명으로 잘못 계산해 회의가 끊길 수 있어요."
  }
];
