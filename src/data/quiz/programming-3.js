// 21~30일 차 (난이도 상). 직접 만든 문제예요. 칸 설명은 index.js에 있어요.
// 검증(정답을 가리고 풀기, 해설 확인)을 통과하면 status를 "확인 완료"로 바꿔요.
export default [
  {
    id: "programming-061", certId: "programming", day: 21, subject: "프로그래밍 언어", status: "확인 완료",
    question: "다음 파이썬 코드의 출력 결과는?",
    code: "sales = [(\"빵\", 3), (\"우유\", 5), (\"김밥\", 4), (\"빵\", 2), (\"우유\", 1), (\"김밥\", 2)]\ntotal = {}\nfor name, qty in sales:\n    total[name] = total.get(name, 0) + qty\nrank = sorted(total.items(), key=lambda x: (-x[1], x[0]))\nprint(rank[0][0], rank[-1][1])",
    choices: [
      "김밥 6",
      "우유 5",
      "빵 6",
      "김밥 5"
    ],
    answer: 4,
    explain: "합치면 빵 5, 우유 6, 김밥 6이에요. 합계에 -를 붙여 큰 것부터 놓고, 같으면 이름의 가나다순이라 김밥이 우유보다 앞이에요. rank[-1][1]은 맨 끝인 빵의 합계 5예요."
  },
  {
    id: "programming-062", certId: "programming", day: 21, subject: "응용SW기초기술", status: "확인 완료",
    question: "0초에 A, B, C가 이 순서로 도착했고 필요한 시간은 4초, 2초, 6초이다. 2초씩 돌아가며 처리하는 라운드 로빈 방식일 때, 세 작업의 평균 대기 시간은? (작업을 바꾸는 시간은 없음)",
    code: null,
    choices: [
      "2초",
      "8초",
      "4초",
      "5초"
    ],
    answer: 3,
    explain: "처리 순서는 A(0~2), B(2~4), C(4~6), A(6~8), C(8~12)예요. 끝난 때에서 필요한 시간을 빼면 A 8-4=4, B 4-2=2, C 12-6=6이라 평균은 4초예요. 끝난 때의 평균인 8초와 헷갈리지 마세요."
  },
  {
    id: "programming-063", certId: "programming", day: 21, subject: "SQL 활용", status: "확인 완료",
    question: "배송비 합계를 구하려고 아래 SQL을 썼는데 실제보다 크게 나왔다. 나온 값과 실제 배송비 합계를 차례로 쓴 것은?",
    code: "[주문]\n주문번호 | 배송비\n1 | 3000\n2 | 2500\n\n[주문상품]\n주문번호 | 상품\n1 | 연필\n1 | 공책\n2 | 필통\n\nSELECT SUM(배송비)\nFROM 주문 JOIN 주문상품\n  ON 주문.주문번호 = 주문상품.주문번호;",
    choices: [
      "11000, 8500",
      "8500, 5500",
      "8500, 3000",
      "11000, 5500"
    ],
    answer: 2,
    explain: "1번 주문은 상품이 2개라서 조인하면 배송비 3000이 두 줄에 나와 3000 + 3000 + 2500 = 8500이 돼요. 배송비는 조인하기 전에 주문 표에서 따로 더해야 해요. 조인한 뒤의 합계가 이상하면 먼저 행이 몇 줄로 늘었는지 보세요."
  },
  {
    id: "programming-064", certId: "programming", day: 22, subject: "정보시스템 기초기술", status: "확인 완료",
    question: "커밋 1번은 정상이고 17번은 오류가 난다. 어느 한 커밋에서 오류가 생겼고 그 뒤로는 계속 남아 있다. 매번 가운데 커밋을 시험해 범위를 반씩 줄일 때, 오류가 처음 생긴 커밋을 찾는 데 필요한 시험은 몇 번인가? (1번과 17번은 이미 확인함)",
    code: null,
    choices: [
      "4번",
      "15번",
      "8번",
      "5번"
    ],
    answer: 1,
    explain: "처음 오류가 난 커밋은 2~17번의 16개 가운데 하나이고, 한 번 시험할 때마다 반으로 줄어 16 → 8 → 4 → 2 → 1, 곧 4번이에요. 차례로 하나씩 확인하면 많게는 15번이 걸려요. git에는 이 일을 도와주는 bisect 명령이 있어요."
  },
  {
    id: "programming-065", certId: "programming", day: 22, subject: "프로그래밍 언어", status: "확인 완료",
    question: "다음 파이썬 코드의 출력 결과는?",
    code: "a = [1, 2]\nb = a\nc = a[:]\na.append(3)\nb = b + [4]\na.append(5)\nprint(len(a), len(b), len(c))",
    choices: [
      "5 5 5",
      "4 4 2",
      "4 3 2",
      "5 5 2"
    ],
    answer: 2,
    explain: "b = a는 같은 리스트라 a에 3을 넣으면 b에도 보여요. b + [4]는 새 리스트 [1, 2, 3, 4]를 만들어 b만 옮겨 가므로, 나중에 a에 넣은 5는 b에 없어요. a[:]는 처음에 따로 복사한 것이라 2개 그대로예요."
  },
  {
    id: "programming-066", certId: "programming", day: 22, subject: "응용SW기초기술", status: "확인 완료",
    question: "기본키가 (주문번호, 상품번호)인 아래 표에서 정해지는 관계는 다음과 같다. 제3정규형이 되도록 나눈 것은?",
    code: "표   : 주문번호, 상품번호, 수량, 상품명, 고객번호, 고객명\n\n주문번호, 상품번호 → 수량\n상품번호 → 상품명\n주문번호 → 고객번호\n고객번호 → 고객명",
    choices: [
      "(주문번호, 상품번호, 수량) (상품번호, 상품명) (고객번호, 고객명)",
      "(주문번호, 상품번호, 수량) (상품번호, 상품명) (주문번호, 고객번호, 고객명)",
      "(주문번호, 상품번호, 수량) (상품번호, 상품명) (주문번호, 고객번호) (고객번호, 고객명)",
      "(주문번호, 상품번호, 수량, 상품명) (주문번호, 고객번호) (고객번호, 고객명)"
    ],
    answer: 3,
    explain: "상품명은 기본키의 일부인 상품번호만으로, 고객명은 키가 아닌 고객번호로 정해지므로 모두 나눠야 해요. 고객명을 주문 표에 두면 고객이 주문할 때마다 이름이 겹쳐요. 주문번호와 고객번호를 잇는 표를 빼면 누구의 주문인지 알 수 없어요."
  },
  {
    id: "programming-067", certId: "programming", day: 23, subject: "SQL 활용", status: "확인 완료",
    question: "3월에 주문하지 않은 고객(지영, 현우, 서연)을 모두 찾는 SQL은?",
    code: "[고객]\n번호 | 이름\n1 | 민수\n2 | 지영\n3 | 현우\n4 | 서연\n\n[주문]\n고객번호 | 월\n1 | 3\n1 | 4\n2 | 4\n4 | 2",
    choices: [
      "SELECT 이름 FROM 고객 LEFT JOIN 주문 ON 번호 = 고객번호 WHERE 월 <> 3;",
      "SELECT 이름 FROM 고객 LEFT JOIN 주문 ON 번호 = 고객번호 AND 월 = 3 WHERE 고객번호 IS NULL;",
      "SELECT 이름 FROM 고객 LEFT JOIN 주문 ON 번호 = 고객번호 WHERE 고객번호 IS NULL;",
      "SELECT 이름 FROM 고객 LEFT JOIN 주문 ON 번호 = 고객번호 AND 월 <> 3 WHERE 고객번호 IS NULL;"
    ],
    answer: 2,
    explain: "3월 주문만 짝지어 보고, 짝이 없어 NULL로 남은 고객을 고르면 돼요. 월 <> 3으로 거르면 4월에도 주문한 민수가 나오고, 주문이 하나도 없는 현우는 월이 NULL이라 빠져요."
  },
  {
    id: "programming-068", certId: "programming", day: 23, subject: "정보시스템 기초기술", status: "확인 완료",
    question: "쇼핑몰의 주문이 모두 실패했다. 세 서버의 기록이 아래와 같고 시계는 서로 맞다. 주문이 다시 되게 하려면 가장 먼저 할 일은?",
    code: "[웹 서버]   10:03:20  /order 응답 500\n            10:03:25  /order 응답 500\n[앱 서버]   10:03:19  주문 저장 실패: DB 쓰기 오류\n            10:02:58  DB 응답 느림 (3초)\n[DB 서버]   10:03:18  쓰기 중단: No space left on device\n            09:40:00  /data 95% 사용 (주문 자료와 지난달 백업)",
    choices: [
      "DB 서버의 지난달 백업을 다른 서버로 옮긴다",
      "앱 서버가 DB의 응답을 더 오래 기다리게 한다",
      "DB 서버의 메모리를 늘려 응답을 빠르게 한다",
      "앱 서버의 수를 늘려 들어온 요청을 나눈다"
    ],
    answer: 1,
    explain: "시간순으로 이으면 /data가 거의 참 → DB가 느려짐 → 쓰기 중단 → 저장 실패 → 500 응답이에요. No space left on device는 저장 장치에 빈 공간이 없다는 뜻이라, 같은 곳에 있는 백업을 옮겨 공간을 만들어야 해요. 앱 서버의 오류는 뒤따라 생긴 결과예요."
  },
  {
    id: "programming-069", certId: "programming", day: 23, subject: "프로그래밍 언어", status: "확인 완료",
    question: "괄호의 짝이 맞는지 검사하는 다음 코드의 출력 결과는?",
    code: "def check(s):\n    pair = {\")\": \"(\", \"]\": \"[\"}\n    st = []\n    for i, c in enumerate(s):\n        if c in \"([\":\n            st.append(c)\n        elif c in \")]\":\n            if not st or st.pop() != pair[c]:\n                return i\n    return \"OK\" if not st else \"남음\"\n\nprint(check(\"[(a)b]\"), check(\"[(a])\"), check(\"((a)\"))",
    choices: [
      "OK 4 남음",
      "OK 3 남음",
      "OK 4 OK",
      "OK 5 3"
    ],
    answer: 2,
    explain: "둘째 글 [(a])에서 ]가 나올 때 스택의 맨 위는 (라서 짝이 어긋나요. 자리 번호는 0부터 세므로 [ 0, ( 1, a 2, ] 3이라 3을 돌려줘요. 셋째 글은 끝까지 어긋나지 않지만 (가 하나 남아서 '남음'이에요."
  },
  {
    id: "programming-070", certId: "programming", day: 24, subject: "응용SW기초기술", status: "확인 완료",
    question: "PC가 서버에 접속하지 못한다. 둘은 같은 스위치에 꽂혀 있고, 설정은 아래와 같다. 원래 이 사무실의 마스크는 255.255.255.0이다. 맞는 판단은?",
    code: "        IP 주소          서브넷 마스크       게이트웨이\nPC      192.168.1.10     255.255.255.0       없음\n서버    192.168.1.200    255.255.255.128     없음",
    choices: [
      "서버가 PC를 다른 네트워크로 보아 응답을 보내지 못한다",
      "둘 다 상대를 다른 네트워크로 보아 아무것도 보내지 못한다",
      "둘 다 상대를 같은 네트워크로 보므로 주소가 아닌 케이블이 문제이다",
      "PC가 서버를 다른 네트워크로 보아 요청을 보내지 못한다"
    ],
    answer: 1,
    explain: "서버의 마스크로는 128~255만 같은 네트워크라 10번인 PC는 밖에 있어요. 밖으로 나갈 게이트웨이도 없어서 응답을 보낼 수 없어요. PC의 마스크로는 200번이 같은 네트워크라 요청 쪽은 막히지 않아요. 서버의 마스크를 255.255.255.0으로 고치면 돼요."
  },
  {
    id: "programming-071", certId: "programming", day: 24, subject: "SQL 활용", status: "확인 완료",
    question: "다음 SQL의 결과로 나오는 직원은?",
    code: "[직원]\n이름 | 부서 | 급여\n민수 | 영업 | 300\n지영 | 영업 | 400\n현우 | 개발 | 450\n서연 | 개발 | 550\n유진 | 인사 | 380\n\nSELECT 이름 FROM 직원 AS a\nWHERE 급여 > (SELECT AVG(급여) FROM 직원 AS b\n              WHERE b.부서 = a.부서);",
    choices: [
      "현우, 서연",
      "지영, 서연, 유진",
      "서연",
      "지영, 서연"
    ],
    answer: 4,
    explain: "괄호 안은 바깥 직원과 같은 부서의 평균을 구해요. 영업 평균은 350, 개발 평균은 500이라 지영과 서연이 나와요. 유진은 혼자라 평균이 자기 급여와 같아 빠져요. 현우는 전체 평균(416)보다 많지만 개발 평균보다는 적어요."
  },
  {
    id: "programming-072", certId: "programming", day: 24, subject: "정보시스템 기초기술", status: "확인 완료",
    question: "아래 규칙을 코드로 옮겼다. 코드가 규칙과 다른 할인율을 내는 경우는?",
    code: "규칙 : 우수 회원은 20%, 쿠폰은 10%이고, 둘 다이면 20%만 준다\n       50,000원 이상이면 5%를 더하되, 모두 합쳐 20%를 넘지 않는다\n\nrate = 0\nif coupon:\n    rate = 10\nif vip:\n    rate = 20\nif total >= 50000:\n    rate += 5",
    choices: [
      "우수 회원이고 쿠폰이 있고 40,000원일 때",
      "우수 회원이 아니고 쿠폰이 있고 60,000원일 때",
      "우수 회원이고 쿠폰이 없고 60,000원일 때",
      "우수 회원이 아니고 쿠폰이 없고 50,000원일 때"
    ],
    answer: 3,
    explain: "우수 회원의 20%에 5%를 더하면 25%가 되는데, 코드에는 20%에서 멈추는 줄이 없어요. 쿠폰과 우수 회원이 겹치면 뒤의 if가 20으로 덮어써서 규칙과 같아요. 쿠폰만 있고 60,000원이면 15%, 둘 다 없고 50,000원이면 5%로 맞아요."
  },
  {
    id: "programming-073", certId: "programming", day: 25, subject: "프로그래밍 언어", status: "확인 완료",
    question: "다음 C 코드의 출력 결과는?",
    code: "int a[6] = {3, 1, 4, 8, 5, 9};\nint *p = a;\nint s = 0;\nwhile (p < a + 6) {\n    if (*p % 2 == 1)\n        s += *p;\n    p += 2;\n}\nprintf(\"%d %d\", s, *(a + 3));",
    choices: [
      "8 8",
      "12 8",
      "18 8",
      "8 4"
    ],
    answer: 1,
    explain: "p는 두 칸씩 옮겨 가며 3, 4, 5를 읽고 그중 홀수인 3과 5만 더해 8이에요. a + 3은 네 번째 칸이라 8이에요. 18은 두 칸씩 건너뛰는 것을 놓치고 홀수를 모두 더한 값, 12는 짝수까지 더한 값이에요."
  },
  {
    id: "programming-074", certId: "programming", day: 25, subject: "응용SW기초기술", status: "확인 완료",
    question: "잔액 100만 원인 계좌를 두 작업이 동시에 고쳤다. 작업이 모두 끝난 뒤의 잔액과, 이런 일을 막는 방법은?",
    code: "순서   작업 1 (30만 원 출금)      작업 2 (50만 원 입금)\n1      잔액을 읽음 (100만)\n2                                 잔액을 읽음 (100만)\n3      100만 - 30만을 저장\n4                                 100만 + 50만을 저장",
    choices: [
      "150만 원 — 두 작업이 잔액을 더 자주 저장하게 한다",
      "120만 원 — 한 작업이 끝날 때까지 그 계좌를 잠근다",
      "70만 원 — 두 작업이 잔액을 더 자주 저장하게 한다",
      "150만 원 — 한 작업이 끝날 때까지 그 계좌를 잠근다"
    ],
    answer: 4,
    explain: "작업 2는 출금 전에 읽은 100만 원에 더해 저장하므로, 작업 1의 출금이 사라지고 150만 원이 돼요(갱신 손실). 차례로 했다면 120만 원이에요. 읽을 때부터 잠그면 작업 2는 70만 원을 읽고 시작해요. 자주 저장해도 옛 값을 읽은 문제는 그대로예요."
  },
  {
    id: "programming-075", certId: "programming", day: 25, subject: "SQL 활용", status: "확인 완료",
    question: "다음 SQL을 차례로 실행했을 때 마지막에 나오는 값은?",
    code: "[상품]\n번호 | 가격\n1 | 1000\n2 | 2000\n3 | 3000\n\n[주문]\n상품번호 | 수량\n1 | 3\n2 | 4\n1 | 2\n3 | 1\n2 | 1\n\nUPDATE 상품 SET 가격 = 가격 - 100\nWHERE 번호 IN (SELECT 상품번호 FROM 주문\n               GROUP BY 상품번호\n               HAVING SUM(수량) >= 5);\nSELECT SUM(가격) FROM 상품;",
    choices: [
      "5800",
      "5700",
      "6000",
      "5600"
    ],
    answer: 1,
    explain: "괄호 안에서 수량 합계가 5 이상인 상품은 1번(3 + 2)과 2번(4 + 1)이에요. 두 상품이 100원씩 내려 900 + 1900 + 3000 = 5800이에요. 주문이 두 줄이어도 상품 표의 한 행은 한 번만 바뀌므로 5600이 아니에요. 한 줄씩 보면 5 이상이 없어 6000으로 틀려요."
  },
  {
    id: "programming-076", certId: "programming", day: 26, subject: "정보시스템 기초기술", status: "확인 완료",
    question: "한 서버에서 두 프로그램이 같은 라이브러리를 함께 쓴다. 두 조건을 모두 만족하는 버전은?",
    code: "프로그램 A : 2.9.0 이상, 3.0.0 미만\n프로그램 B : 2.1.0 이상, 2.10.5 이하",
    choices: [
      "2.11.0",
      "2.8.5",
      "3.0.0",
      "2.10.3"
    ],
    answer: 4,
    explain: "버전은 점으로 나눈 칸마다 수로 비교해요. 그래서 2.10.3은 2.9.0보다 새 버전이고 2.10.5보다는 낮아요. 소수처럼 읽어 2.10을 2.1로 보면 2.9보다 낮다고 잘못 판단해요."
  },
  {
    id: "programming-077", certId: "programming", day: 26, subject: "프로그래밍 언어", status: "확인 완료",
    question: "다음 파이썬 코드의 출력 결과는?",
    code: "calls = 0\n\ndef fib(n):\n    global calls\n    calls += 1\n    if n < 2:\n        return n\n    return fib(n - 1) + fib(n - 2)\n\nprint(fib(5), calls)",
    choices: [
      "5 9",
      "5 5",
      "8 15",
      "5 15"
    ],
    answer: 4,
    explain: "불린 횟수는 fib(0)과 fib(1)이 1번이고, 그 위는 '앞의 두 횟수 + 1'이에요. fib(2) 3, fib(3) 5, fib(4) 9, fib(5) 15번이에요. 같은 값을 여러 번 다시 구하므로, 구한 값을 저장해 두면 훨씬 빨라져요."
  },
  {
    id: "programming-078", certId: "programming", day: 26, subject: "응용SW기초기술", status: "확인 완료",
    question: "사용자 guest(dev 그룹이 아님)가 /srv/app/readme.txt를 읽으려는데 'Permission denied'가 나온다. /srv까지는 들어갈 수 있다. 까닭은?",
    code: "drwxr-x---  root dev  /srv/app\n-rw-r--r--  root dev  /srv/app/readme.txt",
    choices: [
      "readme.txt에서 그 밖의 사용자의 r이 빠져 있어서",
      "readme.txt에서 그 밖의 사용자의 x가 빠져 있어서",
      "/srv/app에서 그 밖의 사용자의 x가 빠져 있어서",
      "/srv/app에서 소유자의 w가 빠져 있어서"
    ],
    answer: 3,
    explain: "디렉터리의 x는 안으로 들어가 지나갈 수 있는 권한이에요. /srv/app은 그 밖의 사용자에게 아무 권한이 없어서, 파일에 읽기(r)가 있어도 거기까지 갈 수 없어요. 파일의 x는 실행할 때 필요하고 읽을 때는 없어도 돼요."
  },
  {
    id: "programming-079", certId: "programming", day: 27, subject: "SQL 활용", status: "확인 완료",
    question: "주문이 1건 이하인 고객에게 쿠폰을 보내려고 한다. 다음 SQL의 결과로 나오는 고객은?",
    code: "[고객]\n번호 | 이름\n1 | 민수\n2 | 지영\n3 | 현우\n\n[주문]\n주문번호 | 고객번호\n11 | 1\n12 | 1\n13 | 2\n\nSELECT 이름 FROM 고객\nLEFT JOIN 주문 ON 번호 = 고객번호\nGROUP BY 번호, 이름\nHAVING COUNT(주문번호) = 1;",
    choices: [
      "세 명이 모두 나와서, 2건인 민수가 섞인다",
      "현우만 나와서, 1건인 지영이 빠진다",
      "지영만 나와서, 0건인 현우가 빠진다",
      "지영과 현우가 나와서, 뜻한 대로 된다"
    ],
    answer: 3,
    explain: "COUNT(주문번호)는 NULL을 세지 않아 현우는 0이에요. 조건이 '= 1'이라 지영만 나오므로, 0건도 넣으려면 '<= 1'로 써야 해요. COUNT(*)로 세면 짝이 없는 현우의 한 줄도 1로 세어져 0건과 1건을 구별하지 못해요."
  },
  {
    id: "programming-080", certId: "programming", day: 27, subject: "정보시스템 기초기술", status: "확인 완료",
    question: "요구사항은 '무게가 5kg 이하면 3,000원, 넘으면 5,000원. 단, 30,000원 이상 사면 무료'이다. 아래 코드에는 오류가 두 곳 있다. 시험 1과 시험 2가 서로 다른 오류를 하나씩 드러내는 묶음은?",
    code: "fee = 3000 if weight < 5 else 5000\nif total > 30000:\n    fee = 0",
    choices: [
      "(5kg, 10,000원)과 (3kg, 30,001원)",
      "(5kg, 10,000원)과 (3kg, 30,000원)",
      "(5kg, 40,000원)과 (5kg, 10,000원)",
      "(3kg, 10,000원)과 (7kg, 40,000원)"
    ],
    answer: 2,
    explain: "5kg, 10,000원은 3,000원이어야 하는데 5,000원이 나와 무게의 < 오류를, 3kg, 30,000원은 무료여야 하는데 3,000원이 나와 금액의 > 오류를 드러내요. 30,001원이나 40,000원은 코드도 무료로 처리해서 금액 오류가 숨어요."
  },
  {
    id: "programming-081", certId: "programming", day: 27, subject: "프로그래밍 언어", status: "확인 완료",
    question: "이어진 같은 글자를 '글자+개수'로 줄이는 코드이다. \"aaabcc\"를 넣으면 \"a3b1c2\"가 나와야 하는데, 실제 출력 결과는?",
    code: "s = \"aaabcc\"\nout = \"\"\nn = 1\nfor i in range(1, len(s)):\n    if s[i] == s[i - 1]:\n        n += 1\n    else:\n        out += s[i - 1] + str(n)\n        n = 1\nprint(out)",
    choices: [
      "a3b1",
      "a3b1c1",
      "a2b1c1",
      "a3b1c2"
    ],
    answer: 1,
    explain: "다른 글자가 나타날 때만 앞 묶음을 적으므로, 뒤에 다른 글자가 없는 마지막 cc는 적히지 않아요. 반복이 끝난 뒤 out += s[-1] + str(n)을 한 번 더 해야 해요. 묶음 단위로 처리하는 코드에서 자주 나오는 실수예요."
  },
  {
    id: "programming-082", certId: "programming", day: 28, subject: "응용SW기초기술", status: "확인 완료",
    question: "서버가 1초에 200건씩 쉬지 않고 기록을 남긴다. 아래 조건으로 보관할 때 필요한 저장 공간은? (1GB = 10억 바이트)",
    code: "기록 한 건    : 500바이트\n보관 기간     : 30일 (하루 86,400초)\n압축          : 원래 크기의 10분의 1로 줄어듦\n사본          : 압축한 것을 서버 두 곳에 똑같이 저장",
    choices: [
      "약 52GB",
      "약 104GB",
      "약 518GB",
      "약 26GB"
    ],
    answer: 1,
    explain: "1초에 200 × 500 = 10만 바이트이고, 30일이면 10만 × 86,400 × 30 = 259.2GB예요. 압축하면 25.92GB, 두 곳에 두면 51.84GB라 약 52GB예요. 약 26GB는 사본을, 약 518GB는 압축을 빼먹은 값이에요."
  },
  {
    id: "programming-083", certId: "programming", day: 28, subject: "SQL 활용", status: "확인 완료",
    question: "자기 관리자보다 급여가 많은 직원을 찾는 SQL이다. 결과로 나오는 직원은?",
    code: "[직원]\n번호 | 이름 | 급여 | 관리자번호\n1 | 민수 | 500 | NULL\n2 | 지영 | 550 | 1\n3 | 현우 | 520 | 2\n4 | 서연 | 480 | 1\n5 | 유진 | 560 | 2\n\nSELECT a.이름\nFROM 직원 AS a JOIN 직원 AS b\n  ON a.관리자번호 = b.번호\nWHERE a.급여 > b.급여;",
    choices: [
      "지영, 유진",
      "민수, 지영, 유진",
      "유진",
      "지영, 현우, 유진"
    ],
    answer: 1,
    explain: "a는 직원, b는 그 관리자예요. 지영(550)은 관리자 민수(500)보다, 유진(560)은 관리자 지영(550)보다 많아요. 현우(520)의 관리자는 민수가 아니라 지영(550)이라 빠지고, 민수는 관리자가 없어 짝이 없어요."
  },
  {
    id: "programming-084", certId: "programming", day: 28, subject: "정보시스템 기초기술", status: "확인 완료",
    question: "가격과 이름이 각각 다른 파일에 있다. 아래 순서로 커밋한 뒤 '커밋 2'를 git revert했다. 두 파일의 내용은?",
    code: "커밋 1 : 가격 1000, 이름 연필\n커밋 2 : 가격을 1200으로 바꿈\n커밋 3 : 이름을 볼펜으로 바꿈\n\ngit revert <커밋 2>",
    choices: [
      "가격 1000, 이름 연필",
      "가격 1000, 이름 볼펜",
      "가격 1200, 이름 볼펜",
      "가격 1200, 이름 연필"
    ],
    answer: 2,
    explain: "revert는 고른 커밋이 바꾼 것만 거꾸로 바꾸는 새 커밋을 만들어요. 그래서 가격만 돌아가고 커밋 3의 볼펜은 남아요. '커밋 2 이전 상태로 모두 돌아간다'고 생각하면 이름까지 연필로 잘못 봐요."
  },
  {
    id: "programming-085", certId: "programming", day: 29, subject: "프로그래밍 언어", status: "확인 완료",
    question: "10진수를 2진수로 바꾸는 코드인데 순서가 잘못되었다. 출력 결과와 26의 바른 2진수를 차례로 쓴 것은?",
    code: "n = 26\nout = \"\"\nwhile n > 0:\n    out = out + str(n % 2)\n    n //= 2\nprint(out)",
    choices: [
      "01011, 10110",
      "01011, 11010",
      "10110, 11010",
      "11010, 01011"
    ],
    answer: 2,
    explain: "26을 2로 나눈 나머지는 0, 1, 0, 1, 1의 순서로 나오고 이것이 아래 자리부터예요. 뒤에 붙이면 01011로 거꾸로 되므로 out = str(n % 2) + out처럼 앞에 붙여야 11010(16 + 8 + 2)이 돼요."
  },
  {
    id: "programming-086", certId: "programming", day: 29, subject: "응용SW기초기술", status: "확인 완료",
    question: "네 작업이 아래처럼 자원을 가진 채 다른 자원을 기다리며 모두 멈췄다. 작업 하나를 끝내면 가진 자원이 풀린다. 다음 중 끝내도 나머지 셋이 계속 멈춰 있는 것은?",
    code: "작업   가진 자원   기다리는 자원\nP1     가          나\nP2     나          다\nP3     다          가\nP4     라          가",
    choices: [
      "P2",
      "P1",
      "P4",
      "P3"
    ],
    answer: 3,
    explain: "P1 → P2 → P3 → P1로 서로 기다리는 고리가 있어요. 고리 안의 하나를 끝내면 자원이 풀려 차례로 움직이지만, P4가 가진 '라'는 아무도 기다리지 않아서 끝내도 달라지지 않아요."
  },
  {
    id: "programming-087", certId: "programming", day: 29, subject: "SQL 활용", status: "확인 완료",
    question: "3월보다 4월 매출이 가장 많이 늘어난 지점부터 보는 SQL이다. 결과의 첫 번째 행은?",
    code: "[매출]\n지점 | 월 | 금액\n강남 | 3 | 500\n강남 | 4 | 700\n부산 | 3 | 200\n부산 | 4 | 300\n부산 | 4 | 200\n대전 | 4 | 250\n\nSELECT 지점,\n  SUM(CASE WHEN 월 = 4 THEN 금액 ELSE 0 END) -\n  SUM(CASE WHEN 월 = 3 THEN 금액 ELSE 0 END) AS 차이\nFROM 매출\nGROUP BY 지점\nORDER BY 차이 DESC;",
    choices: [
      "강남 200",
      "부산 300",
      "부산 100",
      "대전 250"
    ],
    answer: 2,
    explain: "부산은 4월이 300 + 200 = 500이고 3월이 200이라 300 늘었어요. 강남은 4월 매출이 가장 많지만 늘어난 양은 200이에요. 대전은 3월 자료가 없어 0으로 치므로 250이에요. 부산의 4월이 두 줄인 것을 놓치면 100으로 틀려요."
  },
  {
    id: "programming-088", certId: "programming", day: 30, subject: "정보시스템 기초기술", status: "확인 완료",
    question: "주문 목록 화면이 열리는 데 2.4초가 걸린다. 시간을 나누어 보니 아래와 같다. 가장 많이 빨라지는 방법은?",
    code: "DB 조회     : 2.0초 (한 건에 0.02초씩 100번 조회)\n화면 만들기 : 0.2초\n네트워크    : 0.2초",
    choices: [
      "DB 서버를 바꿔 조회 한 건의 시간을 절반으로 줄인다",
      "코드를 고쳐 화면 만드는 시간을 10분의 1로 줄인다",
      "100번 나눠 하던 조회를 0.1초짜리 조회 한 번으로 바꾼다",
      "네트워크를 바꿔 네트워크 시간을 10분의 1로 줄인다"
    ],
    answer: 3,
    explain: "조회를 한 번으로 묶으면 0.1 + 0.2 + 0.2 = 0.5초예요. 조회 한 건을 절반으로 줄이면 1.4초, 네트워크나 화면을 10분의 1로 줄여도 2.22초예요. 줄이는 비율보다 전체에서 차지하는 시간이 큰 곳부터 봐야 해요."
  },
  {
    id: "programming-089", certId: "programming", day: 30, subject: "프로그래밍 언어", status: "확인 완료",
    question: "좌석 표에서 0은 빈자리, 1은 예약된 자리이다. 다음 파이썬 코드의 출력 결과는?",
    code: "seats = [\n    [0, 0, 1, 0],\n    [1, 0, 0, 0],\n    [0, 1, 0, 1],\n]\nfound = []\nfor r in range(3):\n    run = 0\n    for c in range(4):\n        run = run + 1 if seats[r][c] == 0 else 0\n        if run == 2:\n            found.append((r, c - 1))\nprint(found)",
    choices: [
      "[(0, 0), (1, 1), (1, 2)]",
      "[(0, 0), (0, 3), (1, 1)]",
      "[(0, 1), (1, 2)]",
      "[(0, 0), (1, 1)]"
    ],
    answer: 4,
    explain: "이어진 빈자리가 2개가 되는 순간, 한 칸 앞(c - 1)을 시작 자리로 적어요. 둘째 줄은 빈자리가 3개 이어지지만 run이 2가 되는 때는 한 번뿐이에요. run은 줄마다 0으로 시작하므로 첫 줄 끝의 빈자리와 다음 줄은 이어지지 않아요."
  },
  {
    id: "programming-090", certId: "programming", day: 30, subject: "응용SW기초기술", status: "확인 완료",
    question: "회사 DNS 서버는 한 번 알아낸 주소를 TTL(보관 시간)이 끝날 때까지 다시 묻지 않고 쓴다. 아래 순서로 일이 있었다면, 이 회사 직원이 새 서버 주소를 받게 되는 가장 이른 때는? (PC에는 저장된 주소가 없다)",
    code: "10:00  회사 DNS 서버가 www.example.com의 주소를 알아 와 저장함 (TTL 3600초)\n10:20  사이트 관리자가 주소를 새 서버로 바꾸고 TTL을 600초로 줄임",
    choices: [
      "11:20",
      "10:30",
      "10:20",
      "11:00"
    ],
    answer: 4,
    explain: "회사 DNS 서버는 10:00에 받은 기록을 그때의 TTL인 3600초, 곧 11:00까지 써요. 10:20에 줄인 TTL 600초는 새로 물어본 다음부터 적용돼요. 그래서 서버를 옮기기 전에 TTL을 미리 줄여 두어야 빨리 바뀌어요."
  }
];
