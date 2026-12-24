// 11~20일 차 (난이도 중). 직접 만든 문제예요. 칸 설명은 index.js에 있어요.
// 검증(정답을 가리고 풀기, 해설 확인)을 통과하면 status를 "확인 완료"로 바꿔요.
export default [
  {
    id: "programming-031", certId: "programming", day: 11, subject: "프로그래밍 언어", status: "확인 완료",
    question: "다음 파이썬 코드의 출력 결과는?",
    code: "n = 4072\ntotal = 0\ncount = 0\nwhile n > 0:\n    total += n % 10\n    n //= 10\n    count += 1\nprint(total, count)",
    choices: [
      "4 13",
      "13 3",
      "2704 4",
      "13 4"
    ],
    answer: 4,
    explain: "n % 10은 맨 끝 자리, n //= 10은 끝 자리를 떼어 낸 나머지 수예요. 2, 7, 0, 4를 차례로 더해 13이고, 0은 합을 바꾸지 않지만 반복은 한 번 하므로 count는 4예요."
  },
  {
    id: "programming-032", certId: "programming", day: 11, subject: "응용SW기초기술", status: "확인 완료",
    question: "리눅스에서 사용자 mina(홈 디렉터리 /home/mina)가 /home/mina/app/src 에서 아래 명령을 실행했다. 원본 파일과 복사된 파일의 실제 위치는?",
    code: "cp ../config/db.txt ~/backup/",
    choices: [
      "/home/mina/app/config/db.txt → /home/mina/app/backup/db.txt",
      "/home/mina/app/config/db.txt → /home/mina/backup/db.txt",
      "/home/mina/app/src/config/db.txt → /home/backup/db.txt",
      "/home/mina/config/db.txt → /home/mina/backup/db.txt"
    ],
    answer: 2,
    explain: "..은 지금 있는 src의 한 단계 위인 app이고, ~는 어디에서 실행하든 내 홈 디렉터리인 /home/mina예요. ..을 홈 디렉터리로 생각하면 app을 빠뜨리게 돼요."
  },
  {
    id: "programming-033", certId: "programming", day: 11, subject: "SQL 활용", status: "확인 완료",
    question: "아래 두 SQL의 결과 행 수를 차례대로 쓴 것은?",
    code: "[고객]\n번호 | 이름\n1 | 민수\n2 | 지영\n3 | 현우\n\n[주문]\n고객번호 | 월\n1 | 3\n2 | 4\n\n가) SELECT 이름, 월 FROM 고객\n    LEFT JOIN 주문 ON 번호 = 고객번호 AND 월 = 3;\n나) SELECT 이름, 월 FROM 고객\n    LEFT JOIN 주문 ON 번호 = 고객번호 WHERE 월 = 3;",
    choices: [
      "3행, 1행",
      "3행, 3행",
      "1행, 3행",
      "1행, 1행"
    ],
    answer: 1,
    explain: "ON의 조건은 짝을 찾을 때만 쓰여서, 짝이 없는 고객도 NULL로 남아 3행이에요. WHERE는 조인이 끝난 뒤에 거르므로 월이 NULL이거나 4인 행이 빠져 민수만 남아요."
  },
  {
    id: "programming-034", certId: "programming", day: 12, subject: "정보시스템 기초기술", status: "확인 완료",
    question: "할인 함수를 고친 뒤 회귀 테스트(고친 것 때문에 다른 곳이 잘못되지 않았는지 다시 하는 시험)를 하려고 한다. 함수들이 부르는 관계가 아래와 같을 때, 결과가 달라질 수 있어 다시 시험할 함수를 모두 고른 것은? (공유하는 변수나 파일은 없다)",
    code: "부르는 함수   →  불리는 함수\n주문 계산     →  할인, 배송비\n영수증 출력   →  주문 계산\n회원 가입     →  메일 보내기",
    choices: [
      "할인, 주문 계산, 영수증 출력",
      "할인",
      "할인, 주문 계산, 배송비",
      "할인, 주문 계산"
    ],
    answer: 1,
    explain: "할인을 부르는 주문 계산뿐 아니라, 주문 계산을 부르는 영수증 출력도 결과가 달라질 수 있어요. 배송비는 주문 계산이 부르는 다른 함수일 뿐 할인을 쓰지 않으므로 영향을 받지 않아요."
  },
  {
    id: "programming-035", certId: "programming", day: 12, subject: "프로그래밍 언어", status: "확인 완료",
    question: "가장 높은 기온을 찾는 코드인데, 아래 자료에서는 0이 출력된다. 비어 있지 않은 어떤 자료를 넣어도 맞게 하려면 어떻게 고쳐야 할까?",
    code: "temps = [-5, -2, -9]\ntop = 0\nfor t in temps:\n    if t > top:\n        top = t\nprint(top)",
    choices: [
      "if t > top을 if t < top으로 바꾼다",
      "top = 0을 top = temps[0]으로 바꾼다",
      "top = 0을 top = -10으로 바꾼다",
      "if t > top을 if t >= top으로 바꾼다"
    ],
    answer: 2,
    explain: "처음 값 0이 모든 기온보다 커서 한 번도 바뀌지 않는 것이 원인이에요. 첫 자료로 시작하면 어떤 수가 들어와도 맞아요. -10은 이 자료에서는 되지만 모두 -10보다 낮은 자료에서는 또 틀려요."
  },
  {
    id: "programming-036", certId: "programming", day: 12, subject: "응용SW기초기술", status: "확인 완료",
    question: "PC의 IP 주소가 192.168.10.70이고 서브넷 마스크가 255.255.255.192이다. 라우터를 거치지 않고 바로 통신할 수 있는 주소는?",
    code: null,
    choices: [
      "192.168.10.60",
      "192.168.10.130",
      "192.168.10.100",
      "192.168.10.200"
    ],
    answer: 3,
    explain: "마지막 칸이 192이면 주소를 256 - 192 = 64개씩 나눠요. 70은 64~127 구간에 들어가므로 같은 구간의 100과 바로 통신해요. 앞 세 칸이 같다고 모두 같은 네트워크는 아니에요."
  },
  {
    id: "programming-037", certId: "programming", day: 13, subject: "SQL 활용", status: "확인 완료",
    question: "다음 SQL의 결과로 나오는 묶음은?",
    code: "[매출]\n지점 | 월 | 금액\n강남 | 3 | 300\n강남 | 3 | 200\n강남 | 4 | 400\n부산 | 3 | 450\n부산 | 4 | 100\n부산 | 4 | 350\n\nSELECT 지점, 월 FROM 매출\nGROUP BY 지점, 월\nHAVING SUM(금액) > 400\nORDER BY 지점, 월;",
    choices: [
      "부산 3월",
      "강남 3월, 강남 4월, 부산 3월, 부산 4월",
      "강남 3월, 부산 3월",
      "강남 3월, 부산 3월, 부산 4월"
    ],
    answer: 4,
    explain: "지점과 월이 모두 같은 행끼리 묶여 합계는 강남 3월 500, 강남 4월 400, 부산 3월 450, 부산 4월 450이에요. 묶기 전의 한 행씩 보면 400을 넘는 것이 부산 3월뿐이라 잘못 고르기 쉬워요."
  },
  {
    id: "programming-038", certId: "programming", day: 13, subject: "정보시스템 기초기술", status: "확인 완료",
    question: "파이썬 프로그램이 아래 기록을 남기고 멈췄다. 가장 알맞은 해석은?",
    code: "Traceback (most recent call last):\n  File \"main.py\", line 12, in <module>\n    print(average([]))\n  File \"calc.py\", line 4, in average\n    return sum(nums) / len(nums)\nZeroDivisionError: division by zero",
    choices: [
      "main.py가 빈 리스트를 넘겨서 calc.py에서 0으로 나누었다",
      "calc.py가 빈 리스트를 넘겨서 main.py에서 0으로 나누었다",
      "calc.py가 0을 넘겨서 main.py에서 0으로 나누었다",
      "main.py가 0을 넘겨서 calc.py에서 0으로 나누었다"
    ],
    answer: 1,
    explain: "파이썬 오류 기록은 위쪽이 부른 곳, 맨 아래쪽이 실제로 멈춘 곳이에요. 값이 하나도 없는 []가 넘어가 len(nums)가 0이 되었어요. 0이 든 [0]을 넘겼다면 길이가 1이라 오류가 나지 않아요."
  },
  {
    id: "programming-039", certId: "programming", day: 13, subject: "프로그래밍 언어", status: "확인 완료",
    question: "자기 자신을 다시 부르는(재귀) 다음 함수의 출력 결과는?",
    code: "def f(n):\n    if n <= 1:\n        return 1\n    return n + f(n - 2)\n\nprint(f(7))",
    choices: [
      "12",
      "28",
      "16",
      "15"
    ],
    answer: 3,
    explain: "부를 때마다 2씩 줄어서 7 + 5 + 3 + 1 = 16이에요. 28은 1씩 줄인다고 보고 7부터 1까지 모두 더한 값이고, 15는 마지막에 돌려주는 1을 빼먹은 값이에요."
  },
  {
    id: "programming-040", certId: "programming", day: 14, subject: "응용SW기초기술", status: "확인 완료",
    question: "메모리에 페이지(프로그램 조각)를 3개까지 둘 수 있고 처음에는 비어 있다. 자리가 없으면 가장 먼저 들어온 페이지를 내보낸다(FIFO). 아래 순서로 쓸 때, 메모리에 없어 새로 읽어 오는 것은 모두 몇 번인가?",
    code: "1 → 2 → 3 → 1 → 4 → 1",
    choices: [
      "6번",
      "4번",
      "3번",
      "5번"
    ],
    answer: 4,
    explain: "1, 2, 3을 읽고(3번), 네 번째의 1은 이미 있어요. 4가 오면 가장 먼저 들어온 1을 내보내므로 마지막 1을 다시 읽어 5번이에요. 최근에 쓴 1을 남겨 두는 것은 FIFO가 아니라 LRU 방식이고, 그때는 4번이에요."
  },
  {
    id: "programming-041", certId: "programming", day: 14, subject: "SQL 활용", status: "확인 완료",
    question: "아래 SQL로 등급별 인원을 세었다. 결과로 알맞은 것은?",
    code: "[시험]\n이름 | 점수\n민수 | 95\n지영 | 72\n현우 | 58\n서연 | 90\n\nSELECT CASE WHEN 점수 >= 60 THEN '통과'\n            WHEN 점수 >= 90 THEN '우수'\n            ELSE '재시험' END AS 등급,\n       COUNT(*) AS 인원\nFROM 시험\nGROUP BY CASE WHEN 점수 >= 60 THEN '통과'\n              WHEN 점수 >= 90 THEN '우수'\n              ELSE '재시험' END;",
    choices: [
      "우수 2명, 통과 1명, 재시험 1명",
      "우수 1명, 통과 2명, 재시험 1명",
      "통과 3명, 재시험 1명",
      "우수 2명, 통과 3명, 재시험 1명"
    ],
    answer: 3,
    explain: "CASE는 위에서부터 보다가 처음 맞는 조건에서 끝나요. 95점과 90점도 60점 이상에 먼저 걸려 '통과'가 돼요. 우수를 나누려면 90점 이상 조건을 위에 써야 해요."
  },
  {
    id: "programming-042", certId: "programming", day: 14, subject: "정보시스템 기초기술", status: "확인 완료",
    question: "요구사항은 '회원이면서 30,000원 이상이면 배송비 무료'인데 코드에는 or를 썼다. 아래 두 시험은 모두 통과했다. 오류를 드러내려면 어떤 시험을 더해야 할까?",
    code: "fee = 0 if member or total >= 30000 else 3000\n\n시험 1: 회원,   35000원 → 무료 (통과)\n시험 2: 비회원, 10000원 → 3000원 (통과)",
    choices: [
      "회원, 50000원",
      "회원, 10000원",
      "비회원, 5000원",
      "비회원, 29999원"
    ],
    answer: 2,
    explain: "두 조건이 모두 참이거나 모두 거짓이면 and와 or의 결과가 같아서 오류가 숨어요. 한쪽만 참인 '회원, 10,000원'을 넣으면 3,000원이어야 하는데 0원이 나와요."
  },
  {
    id: "programming-043", certId: "programming", day: 15, subject: "프로그래밍 언어", status: "확인 완료",
    question: "다음 C 코드의 출력 결과는?",
    code: "int a[2][3] = {{1, 2, 3}, {4, 5, 6}};\nint s = 0;\nfor (int i = 0; i < 2; i++)\n    s += a[i][i + 1];\nprintf(\"%d\", s);",
    choices: [
      "7",
      "8",
      "9",
      "6"
    ],
    answer: 2,
    explain: "앞 번호가 행, 뒤 번호가 열이고 둘 다 0부터 세요. a[0][1]은 2, a[1][2]는 6이라 합은 8이에요. 열에 1을 더하는 것을 놓치고 a[0][0]과 a[1][1]을 더하면 6이 돼요."
  },
  {
    id: "programming-044", certId: "programming", day: 15, subject: "응용SW기초기술", status: "확인 완료",
    question: "부서 하나에는 직원이 여러 명 있고, 직원은 반드시 한 부서에만 속한다. 표를 더 만들지 않고 두 표를 잇는 방법으로 가장 알맞은 것은?",
    code: "부서(부서번호, 부서이름)\n직원(직원번호, 이름)",
    choices: [
      "직원 표에 부서이름 열을 더한다",
      "부서 표에 직원 이름 열을 더한다",
      "직원 표에 부서번호 열을 더한다",
      "부서 표에 직원번호 열을 더한다"
    ],
    answer: 3,
    explain: "한 칸에는 값을 하나만 넣어야 하므로, 상대가 하나로 정해지는 '여러 개' 쪽인 직원 표에 부서번호를 외래키로 둬요. 부서 표에 직원번호를 두면 직원이 여러 명일 때 같은 부서를 여러 줄 적어야 해요. 부서이름은 바뀔 수 있어 번호로 잇는 것이 좋아요."
  },
  {
    id: "programming-045", certId: "programming", day: 15, subject: "SQL 활용", status: "확인 완료",
    question: "다음 SQL을 차례로 실행했을 때 마지막에 나오는 값은?",
    code: "[상품]\n이름 | 재고\n연필 | 5\n공책 | 1\n필통 | 2\n가방 | 0\n\nUPDATE 상품 SET 재고 = 재고 - 2 WHERE 재고 >= 2;\nSELECT SUM(재고) FROM 상품;",
    choices: [
      "0",
      "4",
      "6",
      "8"
    ],
    answer: 2,
    explain: "재고가 2 이상인 연필(5→3)과 필통(2→0)만 바뀌어 3 + 1 + 0 + 0 = 4예요. '2 이상'에는 2도 들어가므로 필통을 빼면 6으로 틀리고, 모든 행에서 2를 빼면 0이 돼요."
  },
  {
    id: "programming-046", certId: "programming", day: 16, subject: "정보시스템 기초기술", status: "확인 완료",
    question: "main 브랜치에 a.txt만 커밋되어 있다. 아래 명령을 차례로 실행할 때, (가)와 (나)에서 작업 폴더에 보이는 파일은?",
    code: "git switch -c login      (login 브랜치를 만들어 옮김)\nb.txt를 만들고 git add, git commit\ngit switch main\n(가)\ngit merge login\n(나)",
    choices: [
      "(가) a.txt, b.txt / (나) a.txt, b.txt",
      "(가) a.txt / (나) a.txt",
      "(가) a.txt, b.txt / (나) a.txt",
      "(가) a.txt / (나) a.txt, b.txt"
    ],
    answer: 4,
    explain: "b.txt는 login 브랜치에만 커밋되었으므로 main으로 돌아오면 보이지 않아요. merge로 합치면 main에도 b.txt가 들어와요. 파일이 사라진 것이 아니라 브랜치에 저장되어 있는 거예요."
  },
  {
    id: "programming-047", certId: "programming", day: 16, subject: "프로그래밍 언어", status: "확인 완료",
    question: "짝수가 하나라도 있으면 True를 돌려줘야 하는데 has_even([3, 4])가 False이다. 고치는 방법으로 알맞은 것은?",
    code: "def has_even(nums):\n    for n in nums:\n        if n % 2 == 0:\n            return True\n        else:\n            return False",
    choices: [
      "n % 2 == 0을 n % 2 == 1로 바꾼다",
      "else를 없애고 return False를 if 바로 앞으로 옮긴다",
      "return True와 return False의 자리를 서로 바꾼다",
      "else를 없애고 return False를 반복문이 끝난 뒤로 옮긴다"
    ],
    answer: 4,
    explain: "return을 만나면 함수가 바로 끝나서, 첫 수 3만 보고 False를 돌려줘요. 끝까지 봐도 짝수가 없을 때만 False이므로 return False는 반복이 끝난 뒤에 있어야 해요."
  },
  {
    id: "programming-048", certId: "programming", day: 16, subject: "응용SW기초기술", status: "확인 완료",
    question: "리눅스에서 app.log의 내용이 아래와 같을 때 명령의 출력은?",
    code: "09:01 ERROR db ERROR retry\n09:02 INFO start\n09:03 error disk\n09:04 ERROR net\n\n$ grep ERROR app.log | wc -l",
    choices: [
      "3",
      "2",
      "1",
      "4"
    ],
    answer: 2,
    explain: "grep은 ERROR가 든 줄을 고르고, wc -l은 넘겨받은 줄의 수를 세요. 첫 줄에 ERROR가 두 번 나와도 한 줄이고, 대소문자를 구별하므로 error 줄은 빠져 2예요. 대소문자를 가리지 않으려면 grep -i를 써요."
  },
  {
    id: "programming-049", certId: "programming", day: 17, subject: "SQL 활용", status: "확인 완료",
    question: "다음 SQL의 결과로 나오는 메뉴는?",
    code: "[메뉴]\n이름 | 가격\n김밥 | 3000\n참치김밥 | 4500\n김밥세트 | 4000\n치즈김밥 | 5000\n\nSELECT 이름 FROM 메뉴\nWHERE 이름 LIKE '%김밥' AND 가격 BETWEEN 3000 AND 4500;",
    choices: [
      "참치김밥, 치즈김밥",
      "김밥, 참치김밥",
      "김밥, 참치김밥, 김밥세트",
      "참치김밥"
    ],
    answer: 2,
    explain: "'%김밥'은 앞에 무엇이 있든(없어도) 김밥으로 끝나는 이름이라 김밥세트는 빠져요. BETWEEN은 양 끝 값을 포함하므로 3,000원과 4,500원도 들어가요."
  },
  {
    id: "programming-050", certId: "programming", day: 17, subject: "정보시스템 기초기술", status: "확인 완료",
    question: "아래 코드를 세 서버에 똑같이 올렸다. 환경 변수(서버마다 따로 정해 두는 값)가 아래와 같을 때, 세 서버의 출력을 차례로 쓴 것은?",
    code: "import os\nprint(os.environ.get(\"DB_HOST\", \"test-db\"))\n\n개발 서버 : 정한 값 없음\n운영 서버 : DB_HOST=real-db\n예비 서버 : DBHOST=real-db",
    choices: [
      "test-db, real-db, real-db",
      "test-db, real-db, test-db",
      "오류, real-db, real-db",
      "오류, real-db, 오류"
    ],
    answer: 2,
    explain: "DB_HOST라는 이름의 값이 있으면 그 값을, 없으면 뒤에 적은 기본값 test-db를 써요. 예비 서버는 이름에서 _가 빠져 다른 변수로 보므로 기본값이 나와요. 이렇게 서버마다 다른 값을 코드 밖에 두면 같은 코드를 그대로 올릴 수 있어요."
  },
  {
    id: "programming-051", certId: "programming", day: 17, subject: "프로그래밍 언어", status: "확인 완료",
    question: "다음 파이썬 코드의 출력 결과는?",
    code: "orders = [\n    {\"item\": \"연필\", \"qty\": 3, \"price\": 500, \"paid\": True},\n    {\"item\": \"공책\", \"qty\": 2, \"price\": 1500, \"paid\": False},\n    {\"item\": \"필통\", \"qty\": 1, \"price\": 4000, \"paid\": True},\n]\ntotal = 0\nfor o in orders:\n    if not o[\"paid\"]:\n        continue\n    total += o[\"qty\"] * o[\"price\"]\nprint(total)",
    choices: [
      "5500",
      "4500",
      "8500",
      "3000"
    ],
    answer: 1,
    explain: "not o[\"paid\"]는 '돈을 내지 않았으면'이라는 뜻이라 공책은 건너뛰어요. 연필 3 × 500과 필통 1 × 4000을 더해 5500이에요. 4500은 수량을 곱하지 않은 값, 3000은 건너뛰는 쪽을 거꾸로 본 값이에요."
  },
  {
    id: "programming-052", certId: "programming", day: 18, subject: "응용SW기초기술", status: "확인 완료",
    question: "CPU가 하나이고, 새 작업이 올 때마다 남은 시간이 가장 짧은 작업으로 바꾼다(SRT, 선점 방식). 작업 B가 끝나는 때는?",
    code: "작업   도착한 때   필요한 시간\nA      0초        7초\nB      2초        3초\nC      3초        1초",
    choices: [
      "6초",
      "5초",
      "10초",
      "11초"
    ],
    answer: 1,
    explain: "2초에 온 B(3초)는 남은 시간이 5초인 A를 밀어내고, 3초에 온 C(1초)는 남은 시간이 2초인 B를 밀어내요. C가 4초에 끝난 뒤 B가 남은 2초를 해서 6초에 끝나요. C가 끼어드는 것을 놓치면 5초로 틀려요."
  },
  {
    id: "programming-053", certId: "programming", day: 18, subject: "SQL 활용", status: "확인 완료",
    question: "'한 번이라도 주문한 회원이 몇 명인가'를 구하는 SQL이다. 비회원 주문은 회원 칸이 NULL이다. 결과는?",
    code: "[주문]\n주문번호 | 회원\n1 | 민수\n2 | 지영\n3 | 민수\n4 | NULL\n5 | 현우\n6 | NULL\n\nSELECT COUNT(DISTINCT 회원) FROM 주문;",
    choices: [
      "3",
      "6",
      "5",
      "4"
    ],
    answer: 1,
    explain: "DISTINCT는 같은 값을 하나로 세고, COUNT(열)은 NULL을 세지 않아서 민수, 지영, 현우의 3명이에요. 4는 겹치는 것을 빼지 않았거나 NULL까지 한 사람으로 센 값이에요."
  },
  {
    id: "programming-054", certId: "programming", day: 18, subject: "정보시스템 기초기술", status: "확인 완료",
    question: "주문 저장은 금액 계산을, 금액 계산은 세금 계산을 부른다. 함수마다 여러 값을 넣어 시험한 결과가 아래와 같다. 고칠 곳이 하나뿐이라면 가장 먼저 살펴볼 함수는?",
    code: "세금 계산  : 모두 통과\n금액 계산  : 실패 (기대 11000, 실제 10000)\n주문 저장  : 실패 (기대 11000, 실제 10000)",
    choices: [
      "주문 저장",
      "세금 계산과 주문 저장",
      "세금 계산",
      "금액 계산"
    ],
    answer: 4,
    explain: "불리는 쪽인 세금 계산은 혼자 시험했을 때 맞았고, 금액 계산부터 값이 틀려요. 주문 저장은 틀린 금액을 받아서 함께 실패한 것으로 볼 수 있어요. 실패한 것 가운데 가장 안쪽에서 불리는 함수부터 보면 빨라요."
  },
  {
    id: "programming-055", certId: "programming", day: 19, subject: "프로그래밍 언어", status: "확인 완료",
    question: "다음 코드는 가장 작은 값을 찾아 앞자리와 바꾸는 선택 정렬의 첫 단계이다. 출력 결과는?",
    code: "a = [5, 3, 8, 1, 4]\nm = 0\nfor j in range(1, len(a)):\n    if a[j] < a[m]:\n        m = j\na[0], a[m] = a[m], a[0]\nprint(a)",
    choices: [
      "[1, 3, 8, 5, 4]",
      "[3, 1, 4, 5, 8]",
      "[3, 5, 1, 4, 8]",
      "[1, 5, 3, 8, 4]"
    ],
    answer: 1,
    explain: "끝까지 비교해 가장 작은 1의 자리(3번)를 찾은 뒤, 맨 앞의 5와 한 번만 자리를 바꿔요. 1을 맨 앞에 끼워 넣고 나머지를 뒤로 미는 것이 아니라서 3과 8은 그대로 있어요."
  },
  {
    id: "programming-056", certId: "programming", day: 19, subject: "응용SW기초기술", status: "확인 완료",
    question: "웹 서버의 요청 기록이 아래와 같다. 요청과 가장 먼저 확인할 곳을 바르게 짝지은 것은?",
    code: "요청        상태 코드\n/old        301\n/admin      403\n/notice     404\n/order      500",
    choices: [
      "/order — 서버 프로그램의 오류 기록",
      "/admin — 요청한 주소의 철자",
      "/old — 서버 프로그램의 오류 기록",
      "/notice — 로그인한 사용자의 권한"
    ],
    answer: 1,
    explain: "500번대는 서버가 요청을 처리하다 실패했다는 뜻이라 서버의 오류 기록을 봐요. 403은 권한이 없어 거절한 것, 404는 그 주소에 자료가 없는 것이라 주소부터 봐요. 301은 새 주소로 옮겼다는 안내라 오류가 아니에요."
  },
  {
    id: "programming-057", certId: "programming", day: 19, subject: "SQL 활용", status: "확인 완료",
    question: "주문 표를 아래처럼 만들고 한 행을 넣었다. 이어서 실행할 때 오류 없이 저장되는 것은?",
    code: "CREATE TABLE 주문 (\n  번호 INTEGER PRIMARY KEY,\n  상품 VARCHAR(20) NOT NULL,\n  수량 INTEGER DEFAULT 1 CHECK (수량 > 0)\n);\nINSERT INTO 주문 (번호, 상품, 수량) VALUES (1, '연필', 3);",
    choices: [
      "INSERT INTO 주문 (번호, 상품) VALUES (1, '공책');",
      "INSERT INTO 주문 (번호, 상품, 수량) VALUES (4, '필통', 0);",
      "INSERT INTO 주문 (번호, 상품) VALUES (2, '연필');",
      "INSERT INTO 주문 (번호, 수량) VALUES (3, 2);"
    ],
    answer: 3,
    explain: "수량을 적지 않으면 기본값 1이 들어가고, 상품 이름은 겹쳐도 괜찮아요. 번호 1은 기본키라 겹칠 수 없고, 상품을 빼면 NULL이 되어 NOT NULL에 걸리고, 수량 0은 CHECK에 걸려요."
  },
  {
    id: "programming-058", certId: "programming", day: 20, subject: "정보시스템 기초기술", status: "확인 완료",
    question: "쇼핑몰 서버의 기록이다. 주문 실패를 가장 빨리 줄이려면 먼저 무엇을 해야 할까? (데이터베이스 구조는 바뀌지 않았다)",
    code: "시각    버전    1분 방문자   CPU 사용률   주문 오류\n09:50   v1.8    510명        35%          0.1%\n10:00   v1.9를 올림\n10:05   v1.9    505명        36%          30%\n10:10   v1.9    498명        35%          31%",
    choices: [
      "v1.9의 코드에서 오류가 난 곳을 찾아 고친다",
      "v1.9가 도는 서버의 수를 두 배로 늘린다",
      "v1.9가 도는 서버를 모두 껐다가 다시 켠다",
      "v1.9를 내리고 v1.8을 서버에 다시 올린다"
    ],
    answer: 4,
    explain: "방문자와 CPU는 그대로인데 버전을 바꾼 뒤에만 오류가 늘었으니, 서버가 모자란 것이 아니라 v1.9가 의심돼요. 잘 되던 버전으로 먼저 되돌려(롤백) 피해를 멈추고, 원인은 그다음에 찾아요. 코드를 고칠 때까지 두면 그동안 주문 열 건 가운데 세 건이 계속 실패해요."
  },
  {
    id: "programming-059", certId: "programming", day: 20, subject: "프로그래밍 언어", status: "확인 완료",
    question: "다음 Java 코드의 출력 결과는?",
    code: "int[] a = {1, 2, 3};\nint[] b = a;\nb[0] = 9;\na = new int[]{4, 5};\nSystem.out.print(a[0] + \" \" + b[0] + \" \" + b.length);",
    choices: [
      "4 1 3",
      "4 4 2",
      "4 9 3",
      "9 9 3"
    ],
    answer: 3,
    explain: "b = a는 배열을 복사하지 않고 같은 배열을 함께 가리키게 해요. 그 뒤 a에 새 배열을 넣으면 a만 새 배열로 옮겨 가고, b는 처음 배열 {9, 2, 3}을 그대로 가리켜요."
  },
  {
    id: "programming-060", certId: "programming", day: 20, subject: "응용SW기초기술", status: "확인 완료",
    question: "웹 브라우저를 만든다. 탭 하나에서 난 심한 오류로 다른 탭까지 꺼지면 안 된다. 메모리를 조금 더 쓰는 것은 괜찮다. 탭을 실행하는 방법으로 가장 알맞은 것은?",
    code: null,
    choices: [
      "탭 두 개마다 프로세스를 하나씩 만든다",
      "프로세스 하나에서 탭마다 스레드를 만든다",
      "탭 하나마다 프로세스를 하나씩 만든다",
      "프로세스 두 개에서 탭마다 스레드를 만든다"
    ],
    answer: 3,
    explain: "프로세스는 메모리가 서로 나뉘어 있어서 하나가 꺼져도 다른 프로세스는 계속 돌아요. 스레드는 한 프로세스의 메모리를 함께 쓰므로 심한 오류가 나면 그 프로세스의 탭이 모두 꺼질 수 있어요. 탭 두 개가 한 프로세스를 쓸 때도 함께 꺼져요."
  }
];
