// 21~30일 차 (난이도 상). 직접 만든 문제예요. 칸 설명은 index.js에 있어요.
// 검증(정답을 가리고 풀기, 해설 확인)을 통과하면 status를 "확인 완료"로 바꿔요.
export default [
  {
    id: "security-engineer-061", certId: "security-engineer", day: 21, subject: "시스템보안", status: "확인 완료",
    question: "리눅스 파일 /srv/app.conf의 소유자는 alice이고, getfacl 출력이 아래와 같다. 소유자 alice, 명명된 사용자 bob, 그리고 dev 그룹 소속 일반 사용자 charlie(alice·bob 아님)가 실제로 갖는 유효 권한을 차례로 쓴 것은?",
    code: "user::rwx\nuser:bob:rwx\ngroup:dev:rw-\nmask::r-x\nother::---",
    choices: [
      "alice rwx, bob r-x, charlie r-x",
      "alice rwx, bob r-x, charlie r--",
      "alice r-x, bob r-x, charlie r--",
      "alice rwx, bob rwx, charlie rw-"
    ],
    answer: 2,
    explain: "POSIX ACL의 mask는 파일 소유자(user::)와 other::에는 적용되지 않고 명명된 사용자(user:bob)와 모든 그룹 항목의 상한만 제한해요. 따라서 alice는 rwx 그대로이고, bob은 rwx & r-x = r-x, charlie는 rw- & r-x = r--가 돼요."
  },
  {
    id: "security-engineer-062", certId: "security-engineer", day: 21, subject: "네트워크보안", status: "확인 완료",
    question: "아래 Snort 탐지 규칙이 적용되어 있다(depth:10은 대상 버퍼의 앞 10바이트 안에서만 일치 여부를 검사). 이 규칙에 의해 경보가 발생하는 HTTP 요청은?",
    code: "alert tcp any any -> 10.0.1.5 80 (msg:\"Admin Access\";\n  flow:to_server,established; content:\"/admin\"; http_uri; nocase; depth:10; sid:2001;)",
    choices: [
      "10.0.1.5:80에서 클라이언트로 보낸 응답 본문의 /admin",
      "10.0.1.5:80으로 보낸 GET /v1/static/admin/login HTTP/1.1",
      "10.0.1.5:80으로 보낸 GET /ADMIN/login HTTP/1.1",
      "10.0.1.5:443으로 보낸 GET /admin/login HTTP/1.1"
    ],
    answer: 3,
    explain: "nocase 덕분에 대문자 /ADMIN도 일치하고, URI의 0~5바이트 위치라 depth:10 조건과 포트 80·to_server 방향까지 모두 만족해 경보가 울려요. /v1/static/admin/login은 /admin이 10바이트 뒤에 시작해 depth:10에서 빠지고, 443과 응답 방향은 포트·흐름 조건이 달라요."
  },
  {
    id: "security-engineer-063", certId: "security-engineer", day: 21, subject: "어플리케이션보안", status: "확인 완료",
    question: "오류 메시지를 숨긴 상품 조회 주소에 공격자가 아래 조건을 차례로 끼워 넣었다. 조건이 참이면 5초 늦게 답하게 했다. 알아낸 비밀번호 첫 글자와 근본적인 대책은? (문자 코드: Q는 81, R은 82, S는 83, T는 84)",
    code: "첫 글자의 문자 코드 > 64    5.1초\n첫 글자의 문자 코드 > 96    0.1초\n첫 글자의 문자 코드 > 80    5.1초\n첫 글자의 문자 코드 > 88    0.1초\n첫 글자의 문자 코드 > 84    0.1초\n첫 글자의 문자 코드 > 82    5.1초\n첫 글자의 문자 코드 > 83    0.1초",
    choices: [
      "S, SLEEP이라는 글자를 막는다",
      "S, 입력값을 매개변수로 넘긴다",
      "T, 입력값을 매개변수로 넘긴다",
      "R, 응답 시간을 늘 1초로 맞춘다"
    ],
    answer: 2,
    explain: "82보다 크고 83보다 크지 않으니 83, 곧 S예요. 화면에 아무것도 나오지 않아도 응답 시간만으로 한 글자씩 알아내는 블라인드 SQL 삽입이에요. 글자 하나를 막아도 다른 지연 함수나 참·거짓 차이로 돌아갈 수 있어, 입력이 SQL 문법으로 읽히지 않게 매개변수로 넘겨야 해요."
  },
  {
    id: "security-engineer-064", certId: "security-engineer", day: 22, subject: "정보보안일반", status: "확인 완료",
    question: "보안 등급 1급(최고) > 2급 > 3급(최저) 체계 하나에 기밀성을 위한 벨-라파둘라(BLP) 모델과 무결성을 위한 비바(Biba) 모델을 **동시에** 엄격하게 적용했다. 2급 사용자가 읽기와 쓰기를 모두 할 수 있는 문서 등급은?",
    code: null,
    choices: [
      "읽기와 쓰기 모두 2급 문서만 가능",
      "읽기는 2급과 3급, 쓰기는 1급과 2급",
      "읽기는 1급과 2급, 쓰기는 2급과 3급",
      "1급·2급·3급 어느 문서에도 읽기와 쓰기가 모두 불가능"
    ],
    answer: 1,
    explain: "BLP는 2급에게 읽기 {2급, 3급}, 쓰기 {1급, 2급}을 허용하고, 비바는 읽기 {1급, 2급}, 쓰기 {2급, 3급}을 허용해요. 두 모델의 교집합을 취하면 읽기와 쓰기 모두 같은 등급인 {2급}만 남아, 실무에서는 기밀성 등급과 무결성 등급을 서로 다른 축으로 분리해 운영해요."
  },
  {
    id: "security-engineer-065", certId: "security-engineer", day: 22, subject: "정보보안관리 및 법규", status: "확인 완료",
    question: "자산 가치가 2억 원, 사고 1회당 노출 계수(EF)가 50%, 현재 연간 발생률(ARO)이 0.4인 시스템에 아래 두 보안 대책 중 하나만 도입하려 한다. 연간 순이익(줄어든 ALE - 연간 유지 비용)이 더 큰 대책과 그 순이익은?",
    code: "대책 A: 도입 후 ARO 0.10으로 감소, 연간 유지 비용 2,200만 원\n대책 B: 도입 후 ARO 0.15로 감소, 연간 유지 비용 1,200만 원",
    choices: [
      "대책 A가 유리하며 연간 순이익은 800만 원이다",
      "대책 A가 유리하며 연간 순이익은 3,000만 원이다",
      "대책 B가 유리하며 연간 순이익은 1,300만 원이다",
      "두 대책의 연간 순이익이 모두 1,000만 원으로 같다"
    ],
    answer: 3,
    explain: "1회 손실액(SLE)은 2억 × 0.5 = 1억 원이고 도입 전 ALE는 4,000만 원이에요. 대책 A는 ALE가 1,000만 원으로 3,000만 원 줄어 비용을 빼면 순이익 800만 원이고, 대책 B는 ALE가 1,500만 원으로 2,500만 원 줄어 비용 1,200만 원을 빼면 순이익 1,300만 원이라 B가 더 경제적이에요."
  },
  {
    id: "security-engineer-066", certId: "security-engineer", day: 22, subject: "시스템보안", status: "확인 완료",
    question: "리눅스 바이너리에 스택 카나리, DEP(NX), ASLR 세 보호 기법이 모두 켜져 있다. 그럼에도 공격자가 기존 프로그램 코드 조각(가젯)의 주소를 연결해 실행하는 ROP(Return-Oriented Programming) 공격을 시도할 때, 세 기법과의 관계를 바르게 설명한 것은?",
    code: null,
    choices: [
      "ROP는 기존 코드 영역을 써 DEP를 우회하지만 ASLR이 주소 추측을 막는다",
      "ASLR은 스택에 삽입된 셸코드의 실행 비트를 꺼서 ROP 가젯 실행을 막는다",
      "DEP는 스택뿐 아니라 코드 영역의 반환 명령(ret) 실행도 막아 ROP를 차단한다",
      "스택 카나리는 힙과 공유 라이브러리의 배치 주소를 실행마다 무작위로 섞는다"
    ],
    answer: 1,
    explain: "DEP는 스택·힙의 새 셸코드 실행은 막지만 원래 실행 권한이 있는 코드 영역의 가젯을 이어 쓰는 ROP는 막지 못해요. 이때 ASLR이 코드·라이브러리 주소를 무작위화해 공격자가 가젯 위치를 알기 어렵게 막아 주므로(추가로 정보 유출 취약점이 있어야 우회 가능), 다층 방어가 중요해요."
  },
  {
    id: "security-engineer-067", certId: "security-engineer", day: 23, subject: "네트워크보안", status: "확인 완료",
    question: "내부 업무 서버가 악성 메일로 감염된 뒤, 고객 자료를 바깥 서버에 HTTPS로 보냈다. 이 서버는 update.example.com에서 업데이트만 받으면 된다. 방화벽 규칙을 어떻게 바꿔야 하는가?",
    code: "1  인터넷          → DMZ 웹 서버   443    허용\n2  DMZ 웹 서버     → 내부 DB       5432   허용\n3  내부 업무 서버  → 인터넷        443    허용\n4  모두            → 모두          모두   차단",
    choices: [
      "1번의 출발지를 국내 주소로 좁히고, 웹 방화벽을 앞에 둔다",
      "3번을 지우고, update.example.com만 여는 프록시를 거치게 한다",
      "2번을 지우고, 웹 서버가 DB의 복사본만 읽게 한다",
      "3번을 그대로 두고, 서버마다 443 포트의 연결 수를 제한한다"
    ],
    answer: 2,
    explain: "자료는 3번 규칙을 타고 안에서 밖으로 나갔어요. 1번과 2번을 고쳐도 이 길은 그대로예요. 밖으로 나가는 통신도 기본으로 막고, 필요한 도메인만 프록시로 열면 공격자 서버로 가는 연결이 끊겨요. 연결 수만 줄이면 한 연결로도 자료를 보낼 수 있어요."
  },
  {
    id: "security-engineer-068", certId: "security-engineer", day: 23, subject: "어플리케이션보안", status: "확인 완료",
    question: "OAuth 2.0 인가 서버가 클라이언트의 redirect_uri를 검증하려고 아래 코드를 작성했다. 공격자가 인가 코드를 탈취할 수 있는 우회 입력과 올바른 수정으로 알맞은 것은?",
    code: "allowed = \"https://app.example.com\"\nif redirect_uri.startswith(allowed):\n    issue_code_and_redirect(redirect_uri)",
    choices: [
      "https://app.example.com/callback?next=1이 막히므로 정규식 접두사로 넓힌다",
      "https://evil.test/app.example.com이 통과하므로, in 연산자로 바꾸어 검사한다",
      "https://app.example.com.evil.test/cb가 통과해 정확 일치 비교로 고친다",
      "http://app.example.com/cb가 통과하므로, 문자열 끝이 .com인지 추가로 검사한다"
    ],
    answer: 3,
    explain: "단순 접두사(startswith) 검사는 https://app.example.com 뒤에 .evil.test를 붙인 전혀 다른 공격자 도메인까지 참으로 통과시켜요. OAuth 2.0 보안 모범 사례에 따라 사전에 등록된 정확한 리다이렉트 URI 문자열과 정확 일치(exact match)로만 검증해야 해요."
  },
  {
    id: "security-engineer-069", certId: "security-engineer", day: 23, subject: "정보보안일반", status: "확인 완료",
    question: "무작위 패딩(OAEP) 없이 순수 교과서 RSA(C = M^e mod n)로 암호화한다. n = 33, e = 7일 때 M1 = 2의 암호문이 C1 = 29, M2 = 3의 암호문이 C2 = 9이다. 공격자가 개인키 없이 두 암호문을 곱해 얻은 (C1 × C2) mod 33의 값과, 이 성질이 주는 보안 위험은?",
    code: null,
    choices: [
      "30 — 평문 곱의 암호문과 같아 변조되므로 패딩을 써야 한다",
      "27 — 두 암호문을 곱하면 복호화가 실패해 위변조가 자동 검출된다",
      "30 — 평문 합의 암호문과 같아지므로 공개 지수 e를 크게 늘려야 한다",
      "15 — 평문 곱의 암호문과 같지만 n이 2048비트 이상이면 사라진다"
    ],
    answer: 1,
    explain: "(29 × 9) mod 33 = 261 mod 33 = 30이고, (2 × 3)⁷ mod 33 = 6⁷ mod 33 = 30으로 정확히 같아요. 패딩 없는 교과서 RSA는 곱셈 준동형성 때문에 암호문을 변조해 의미 있는 새 암호문을 만들 수 있고 같은 평문이 같은 암호문이 되므로 반드시 OAEP 패딩을 써야 해요."
  },
  {
    id: "security-engineer-070", certId: "security-engineer", day: 24, subject: "정보보안관리 및 법규", status: "확인 완료",
    question: "네 서버에서 취약점이 나왔는데 오늘은 한 대만 패치할 수 있다. 가장 먼저 패치할 서버는?",
    code: "서버  CVSS  위치      보관 자료      확인한 사실\nA     9.8   인터넷    고객 정보      취약한 기능이 꺼져 있음\nB     8.8   내부망    인사 정보      실제 공격 사례 없음\nC     7.5   인터넷    결제 정보      실제 공격에 쓰이는 중\nD     9.1   인터넷    고객 정보      어제 이 취약점을 패치함",
    choices: [
      "서버 A",
      "서버 B",
      "서버 C",
      "서버 D"
    ],
    answer: 3,
    explain: "CVSS 기본 점수는 취약점 자체의 심각도일 뿐, 우리 서버의 위험은 아니에요. A는 취약한 기능이 꺼져 있고 D는 이미 고쳤어요. C는 점수가 가장 낮지만 인터넷에 열려 있고, 실제 공격이 이어지며, 결제 정보까지 있어 가장 급해요."
  },
  {
    id: "security-engineer-071", certId: "security-engineer", day: 24, subject: "시스템보안", status: "확인 완료",
    question: "빌드용 컨테이너를 아래처럼 띄웠다. 공격자가 컨테이너 안의 root 셸을 얻어, 호스트의 /를 마운트한 새 컨테이너를 만들었다. 이 방법을 막으려면?",
    code: "docker run -v /var/run/docker.sock:/var/run/docker.sock ci-runner",
    choices: [
      "소켓을 :ro를 붙여 읽기 전용으로 연결한다",
      "소켓 연결을 빼고, 도커 데몬을 쓰지 않는 빌드 도구로 바꾼다",
      "소켓은 두고, 컨테이너에 --cap-drop=ALL을 붙인다",
      "소켓은 두고, 컨테이너의 네트워크를 --network=none으로 끊는다"
    ],
    answer: 2,
    explain: "도커 소켓에 명령을 보낼 수 있으면 보통 호스트의 root와 같은 힘을 가져요. :ro는 소켓 파일을 지우거나 바꾸지 못하게 할 뿐, 소켓으로 명령을 보내는 것은 막지 못해요. 새 컨테이너는 호스트의 데몬이 만들므로 지금 컨테이너의 권한이나 네트워크를 줄여도 소용없어요."
  },
  {
    id: "security-engineer-072", certId: "security-engineer", day: 24, subject: "네트워크보안", status: "확인 완료",
    question: "공격자가 60바이트짜리 DNS 질의를 초당 10,000건 보내면 공개 DNS 리졸버가 3,000바이트짜리 응답을 피해 서버로 돌려보낸다. 이 공격의 증폭 배수와 피해 서버 회선에 쏟아지는 총 공격 대역폭(Mbps, 1Mbps = 10⁶bps)은?",
    code: null,
    choices: [
      "증폭 배수 50배, 총 240Mbps",
      "증폭 배수 50배, 총 2,400Mbps",
      "증폭 배수 30배, 총 240Mbps",
      "증폭 배수 50배, 총 30Mbps"
    ],
    answer: 1,
    explain: "증폭 배수는 응답 크기 ÷ 질의 크기 = 3,000 ÷ 60 = 50배예요. 초당 피해 서버에 유입되는 비트 수는 10,000건 × 3,000바이트 × 8비트 = 240,000,000bps = 240Mbps예요. 바이트를 비트로 바꾸는 × 8을 빼먹으면 30Mbps로 틀려요."
  },
  {
    id: "security-engineer-073", certId: "security-engineer", day: 25, subject: "어플리케이션보안", status: "확인 완료",
    question: "웹 사이트가 XSS를 막으려 Content-Security-Policy: script-src 'self' 'unsafe-eval' https://cdn.public-host.test를 적용했다. 이 정책이 여전히 우회될 수 있는 이유와 더 안전한 CSP 강화 방식은?",
    code: null,
    choices: [
      "공용 CDN에 HTTPS를 명시했으므로 외부 스크립트 위변조 위험이 없어 유지한다",
      "'unsafe-eval'만 빼고 https://cdn.public-host.test에 'unsafe-inline'을 더한다",
      "'self'를 제거하고 허용할 스크립트 도메인 목록에 * 와일드카드를 적용한다",
      "동적 실행과 공용 호스트가 악용되므로 이를 빼고 요청별 난수 nonce를 쓴다"
    ],
    answer: 4,
    explain: "'unsafe-eval'은 eval() 같은 동적 코드 실행을 허용하고, 누구나 파일을 올리거나 JSONP 엔드포인트가 있는 공용 호스트를 도메인 단위로 믿으면 공격자가 그 경로로 스크립트를 실행할 수 있어요. 매 응답마다 서버가 새로 생성하는 예측 불가능한 nonce를 허가된 <script nonce=\"...\">에만 부여하는 방식이 훨씬 안전해요."
  },
  {
    id: "security-engineer-074", certId: "security-engineer", day: 25, subject: "정보보안일반", status: "확인 완료",
    question: "소수 p = 23, g = 5를 쓰는 비인증 디피-헬먼 키 교환에서 Alice(비밀 6, 공개 8)와 Bob(비밀 15, 공개 19) 사이에 공격자 Mallory(비밀 4, 공개 5⁴ mod 23 = 4)가 끼어들어 양쪽 모두에게 자신의 공개 값 4를 대신 보냈다. 이때 Alice와 Bob이 각각 계산하게 되는 공유키(K_AM, K_BM)와 이를 막는 근본 대책은?",
    code: null,
    choices: [
      "K_AM = 2, K_BM = 3 — 양쪽 키가 달라 중계되므로 교환 값에 전자서명을 붙인다",
      "K_AM = 4, K_BM = 4 — 생성자 g를 큰 소수로 바꾸면 중간자 위조가 막힌다",
      "K_AM = 8, K_BM = 19 — 소수 p를 2048비트 이상으로 키우면 중간자 공격이 막힌다",
      "K_AM = 2, K_BM = 2 — 두 키가 같으므로 중간자는 통신 내용을 복호화할 수 없다"
    ],
    answer: 1,
    explain: "Alice는 4⁶ mod 23 = 2, Bob은 4¹⁵ mod 23 = 3을 계산하고 Mallory는 두 키(2와 3)를 모두 알고 있어 중간에서 복호화해 읽은 뒤 다시 암호화해 넘길 수 있어요. 소수 p를 아무리 키워도 상대 신원을 확인하지 않으면 MITM을 못 막으므로 TLS처럼 인증서 기반 전자서명으로 교환 값을 인증해야 해요."
  },
  {
    id: "security-engineer-075", certId: "security-engineer", day: 25, subject: "정보보안관리 및 법규", status: "확인 완료",
    question: "위험 점수는 '가능성 × 영향'이고, 회사가 정한 수용 가능 위험 수준(DoA)은 8점이다. 세 위험을 처리하는 방법으로 알맞은 것은?",
    code: "위험   처음 (가능성, 영향)   대책을 적용한 뒤\n가     5, 4                  3, 2\n나     4, 4                  2, 5\n다     2, 3                  (대책을 적용하지 않음)",
    choices: [
      "다만 추가로 낮추고, 가와 나는 승인을 받아 수용한다",
      "나와 다를 추가로 낮추고, 가는 승인을 받아 수용한다",
      "가와 나를 추가로 낮추고, 다는 승인을 받아 수용한다",
      "나만 추가로 낮추고, 가와 다는 승인을 받아 수용한다"
    ],
    answer: 4,
    explain: "남은 위험은 가 6점, 나 10점, 다 6점이에요. 나는 대책을 했어도 8점을 넘으니 더 낮추거나 피하거나 넘겨야 해요. 다는 대책이 없어도 처음부터 기준 아래예요. 대책을 했는지가 아니라 지금 남은 위험이 기준을 넘는지로 정하고, 수용할 때는 책임자의 승인을 남겨요."
  },
  {
    id: "security-engineer-076", certId: "security-engineer", day: 26, subject: "시스템보안", status: "확인 완료",
    question: "Windows Active Directory 환경의 두 측면 이동 공격인 패스 더 해시(Pass-the-Hash)와 케르베로스팅(Kerberoasting)을 바르게 비교한 것은?",
    code: null,
    choices: [
      "PtH는 TGT 티켓을 위조해 인증하고 케르베로스팅은 NTLM 해시를 재전송한다",
      "PtH는 NTLM 해시를 오프라인 크래킹하고 케르베로스팅은 TGS를 바로 재사용한다",
      "두 공격 모두 커버로스 티켓을 가로채므로 NTLM을 꺼도 영향이 같다",
      "PtH는 NTLM 해시로 바로 인증하고 케르베로스팅은 TGS 티켓을 오프라인 대입한다"
    ],
    answer: 4,
    explain: "패스 더 해시는 NTLM 인증이 비밀번호 해시 값을 그대로 쓰는 특성을 악용해 평문을 풀지 않고도 다른 호스트에 인증해요(NTLM 제한·자격 증명 보호로 대응). 케르베로스팅은 일반 도메인 사용자가 SPN이 등록된 서비스의 TGS 티켓을 합법적으로 요청한 뒤 서비스 계정 비밀번호 해시로 암호화된 티켓을 오프라인 대입하므로, 서비스 계정에 길고 무작위한 비밀번호(gMSA)와 AES 암호화를 써야 해요."
  },
  {
    id: "security-engineer-077", certId: "security-engineer", day: 26, subject: "네트워크보안", status: "확인 완료",
    question: "기업 유·무선망에 802.1X와 EAP-TLS를 결합해 도입했다. 인증이 완료되기 전의 스위치(Authenticator) 동작과 EAP-TLS의 인증 방식으로 옳은 것은?",
    code: null,
    choices: [
      "인증 전에도 내부망 통신은 열어 두고 RADIUS가 접속 기록만 사후 감사한다",
      "인증 전 데이터 포트를 막고 RADIUS와 단말이 인증서로 상호 인증한다",
      "스위치에 등록된 MAC 주소만 확인하고 인증서 검증은 무선 AP에서만 수행한다",
      "EAP-TLS는 서버 인증서만 검증하고 단말 인증은 공유 사전 키(PSK)로 처리한다"
    ],
    answer: 2,
    explain: "802.1X에서 스위치(Authenticator)는 인증 전까지 비제어 포트로 EAP 메시지만 RADIUS(Authentication Server)에 전달하고 업무용 제어 포트는 닫아 둬요. EAP-TLS는 서버 인증서뿐 아니라 클라이언트 인증서까지 양방향으로 검증해 가짜 AP와 비인가 단말을 모두 막아요."
  },
  {
    id: "security-engineer-078", certId: "security-engineer", day: 26, subject: "어플리케이션보안", status: "확인 완료",
    question: "서버가 비대칭 키 RS256(개인키로 서명, 공개키로 검증)으로 JWT를 발급하는데, 검증 라이브러리가 토큰 헤더의 alg 값을 그대로 믿고 검증 키 하나만 넘기도록 잘못 구현되어 있다. 공격자가 alg를 대칭 방식인 HS256으로 바꾼 뒤 위조 토큰을 통과시키는 원리와 방어책은?",
    code: null,
    choices: [
      "HS256은 대칭키 방식이라 서버의 RSA 개인키를 알아야만 서명을 위조할 수 있다",
      "토큰 만료 시간(exp)을 짧게 줄이고 HTTPS를 적용하면 알고리즘 혼동이 막힌다",
      "공개된 RSA 공개키를 HS256 비밀키로 악용하므로 서버에서 알고리즘을 고정한다",
      "RS256 키 길이를 4096비트로 늘리고 페이로드를 Base64URL로 인코딩해 막는다"
    ],
    answer: 3,
    explain: "알고리즘 혼동(Algorithm Confusion)은 비대칭 검증용으로 서버에 들어 있는 공개키(외부에도 공개됨)를 서버가 HS256 대칭 비밀키로 착각해 검증할 때 발생해요. 검증 함수에 토큰 헤더의 alg를 믿지 말고 허용 알고리즘(algorithms=[\"RS256\"])과 키 유형을 명확히 고정해야 해요."
  },
  {
    id: "security-engineer-079", certId: "security-engineer", day: 27, subject: "정보보안일반", status: "확인 완료",
    question: "메시지 무결성을 검증하려고 HMAC 대신 단순히 비밀키를 메시지 앞에 붙여 해시하는 SHA-256(key || msg) 방식을 직접 구현했다. 이 방식이 취약한 공격과 HMAC이 이를 막는 구조적 이유는?",
    code: null,
    choices: [
      "SHA-256(key || msg)는 키가 앞에 있어 레인보우 테이블 공격에 노출되므로 뒤에 붙인다",
      "단순 결합은 해시 충돌이 쉽게 나지만 HMAC은 AES 블록 암호를 내부에 써서 막는다",
      "단순 결합은 키 길이가 64바이트 미만이면 무력화되지만 HMAC은 출력 길이를 2배로 늘린다",
      "길이 확장 공격에 취약하지만 HMAC은 키를 섞어 두 번 해시해 이를 막는다"
    ],
    answer: 4,
    explain: "SHA-256 같은 Merkle-Damgård 기반 해시는 최종 해시 값이 곧 내부 압축 상태여서, 키를 몰라도 H(key || msg)와 msg 길이만으로 뒤에 패딩과 임의 데이터를 덧붙인 H(key || msg || pad || extra)를 계산할 수 있어요(길이 확장 공격). HMAC은 H((K⊕opad) || H((K⊕ipad) || msg))의 2중 구조로 이를 원천 차단해요."
  },
  {
    id: "security-engineer-080", certId: "security-engineer", day: 27, subject: "정보보안관리 및 법규", status: "확인 완료",
    question: "핵심 업무 서버에 정체불명의 암호화 악성코드가 메모리 상에서 실행 중이며 내부망으로 확산을 시도하고 있다. 피해 확산을 즉시 막으면서도 포렌식 증거(메모리에 남은 암호화 키와 C2 연결 정보)를 보전하기 위한 가장 알맞은 초기 대응 순서는?",
    code: null,
    choices: [
      "네트워크를 연결한 채 디스크 전체를 먼저 백업한 뒤 원격으로 프로세스를 종료한다",
      "네트워크를 먼저 격리하고 전원을 유지해 메모리를 확보한 뒤 디스크를 뜬다",
      "즉시 전원 코드를 뽑아 암호화를 멈춘 뒤, 재부팅해 메모리 덤프를 수집한다",
      "네트워크를 연결한 채 악성 프로세스만 종료하고 백신 치료 뒤 업무를 재개한다"
    ],
    answer: 2,
    explain: "전원을 뽑으면 메모리에만 들어 있던 복호화 키, 파일리스 악성코드, 활성 소켓 정보가 영구히 사라져요. 따라서 네트워크 격리로 내부 확산을 먼저 차단한 뒤, 전원이 켜진 상태에서 휘발성 메모리와 연결 정보를 확보하고 그다음 비휘발성 디스크를 이미징하는 것이 정석이에요."
  },
  {
    id: "security-engineer-081", certId: "security-engineer", day: 27, subject: "시스템보안", status: "확인 완료",
    question: "리눅스에서 일반 사용자가 환경 변수 LD_PRELOAD=/tmp/hook.so를 설정해 공유 라이브러리 함수를 가로채려 한다. 일반 실행 파일과 달리 root 소유 SetUID 실행 파일(/usr/bin/passwd 등)을 실행할 때 이 시도가 막히는 이유는?",
    code: null,
    choices: [
      "/tmp 디렉터리에 있는 공유 라이브러리는 기본 정책상 모든 실행에서 적재가 막힌다",
      "SetUID 파일은 컴파일 시 정적 링크로 빌드되어 외부 공유 라이브러리를 참조하지 않는다",
      "동적 링커가 SetUID 실행 시 보안 모드로 LD_PRELOAD를 무시하기 때문이다",
      "일반 사용자가 설정한 환경 변수는 자식 프로세스를 실행할 때 셸이 모두 초기화한다"
    ],
    answer: 3,
    explain: "만약 SetUID root 프로그램이 일반 사용자의 LD_PRELOAD를 그대로 받아들이면 누구나 가짜 공유 라이브러리를 끼워 넣어 즉시 root 권한을 얻게 돼요. 그래서 리눅스 커널과 동적 링커는 권한이 상승하는 SetUID/SetGID 실행 시 보안 모드(AT_SECURE)를 켜 LD_PRELOAD와 LD_LIBRARY_PATH를 무시해요."
  },
  {
    id: "security-engineer-082", certId: "security-engineer", day: 28, subject: "네트워크보안", status: "확인 완료",
    question: "공격자가 요청을 세 조각으로 나눠 보냈고, 조각 2와 3은 자리가 겹친다. 겹친 자리에서 IDS는 먼저 온 글자를, 서버는 나중에 온 글자를 쓴다. IDS가 /etc/passwd 규칙으로 잡지 못한 까닭과 고치는 방법은?",
    code: "조각 1   1번째 글자부터    GET /etc\n조각 2   9번째 글자부터    /abcdef\n조각 3   10번째 글자부터   passwd",
    choices: [
      "/etc만 읽었으므로, IDS가 조각을 이어 붙이도록 기능을 켠다",
      "/etc/abcdef로 읽었으므로, IDS가 서버와 같은 방식으로 잇게 한다",
      "/etc/passwd로 읽었으므로, IDS가 대문자와 소문자를 함께 찾게 한다",
      "/etc/abcdefpasswd로 읽었으므로, IDS가 긴 요청을 막게 한다"
    ],
    answer: 2,
    explain: "먼저 온 글자를 남기면 /etc/abcdef, 나중 글자로 덮으면 /etc/passwd가 돼요. IDS도 조각을 이어 붙이긴 했지만 겹친 자리를 서버와 다르게 처리해 속은 거예요. 그래서 IDS는 지키는 서버의 운영체제에 맞춰 재조립 방식을 정해요."
  },
  {
    id: "security-engineer-083", certId: "security-engineer", day: 28, subject: "어플리케이션보안", status: "확인 완료",
    question: "이미지 미리보기 서버가 SSRF를 막기 위해 사용자가 입력한 URL의 최초 도메인만 DNS 조회해 공인 IP인지 확인한 뒤 HTTP 클라이언트로 요청한다. 공격자가 자신의 공인 서버에서 HTTP 302 Location: http://169.254.169.254/...로 응답했을 때 생기는 문제와 다계층 방어책은?",
    code: null,
    choices: [
      "302 응답은 GET 요청에서만 자동 추적되므로 이미지 요청을 POST로 바꾸어 막는다",
      "302 리다이렉트가 재검사 없이 내부로 향하므로 리다이렉트 차단과 이그레스 통제를 함께 쓴다",
      "최초 URL에 https:// 스킴만 허용하면 http:// 내부 주소로의 리다이렉트가 차단된다",
      "최초 도메인의 DNS 응답을 10분간 캐싱해 두면 302 리다이렉트 우회가 차단된다"
    ],
    answer: 2,
    explain: "최초 요청 시점에만 IP를 검증하면 공격자 서버가 돌려주는 302 리다이렉트나 짧은 TTL을 악용한 DNS 리바인딩으로 2차 연결이 내부망 주소로 튈 수 있어요. 따라서 자동 리다이렉트를 끄거나 매 연결 직전 소켓 단계에서 IP를 재검증하고, 서버 아웃바운드 방화벽·IMDSv2로 이중 차단해야 해요."
  },
  {
    id: "security-engineer-084", certId: "security-engineer", day: 28, subject: "정보보안일반", status: "확인 완료",
    question: "공격자가 서명을 조금씩 바꿔 보내며 응답 시간을 수천 번 재어 평균을 낸다. 서명이 앞에서 몇 바이트까지 맞았는지 새어 나가지 않는 코드는? (a와 b는 늘 32바이트이다)",
    code: "가   return a == b\n\n나   for x, y in zip(a, b):\n         if x != y: return False\n     return True\n\n다   time.sleep(random.random() / 100)\n     return a == b\n\n라   d = 0\n     for x, y in zip(a, b):\n         d = d | (x ^ y)\n     return d == 0",
    choices: [
      "가",
      "나",
      "다",
      "라"
    ],
    answer: 4,
    explain: "라는 다른 바이트가 나와도 멈추지 않고 32바이트를 끝까지 보므로, 맞은 바이트 수에 따라 시간이 달라지지 않아요. 가와 나는 처음 다른 곳에서 끝날 수 있어요. 다처럼 무작위로 기다려도 여러 번 재어 평균을 내면 차이가 드러나요. 실제로는 검증된 함수인 hmac.compare_digest를 써요."
  },
  {
    id: "security-engineer-085", certId: "security-engineer", day: 29, subject: "정보보안관리 및 법규", status: "확인 완료",
    question: "logkit 2.0 이상 2.15 미만에서 심각한 취약점이 나왔다. 서비스마다 만든 SBOM(들어 있는 부품 목록)이 아래와 같을 때, 취약한 버전을 쓰는 서비스는? (화살표는 그 부품이 다시 불러오는 부품이다)",
    code: "주문   logkit 2.17\n회원   webx 5.1 → logkit 2.14\n배송   webx 5.3 → logkit 2.16\n정산   report 1.2 → logkit 2.9",
    choices: [
      "주문, 회원",
      "배송, 정산",
      "회원",
      "회원, 정산"
    ],
    answer: 4,
    explain: "버전은 점으로 나눈 자리마다 수로 견줘요. 2.9는 9가 15보다 작아 취약하고, 2.16과 2.17은 고쳐진 버전이에요. 회원과 정산은 logkit을 직접 고르지 않았는데도 다른 부품을 따라 들어왔어요. SBOM이 있으면 이렇게 숨은 부품까지 바로 찾을 수 있어요."
  },
  {
    id: "security-engineer-086", certId: "security-engineer", day: 29, subject: "시스템보안", status: "확인 완료",
    question: "침해 의심 리눅스·윈도우 서버를 점검했는데 디스크 백신 검사와 파일 무결성 검사에서는 새 악성 파일이 전혀 나오지 않았다. 그러나 메모리 포렌식에서 정상 powershell.exe(또는 python) 프로세스 메모리에 난독화된 외부 다운로드 스크립트와 의심스러운 외부 C2 소켓 연결이 남아 있었다. 이 공격 형태와 핵심 대응 원칙은?",
    code: null,
    choices: [
      "파일리스 공격 — EDR 행위 탐지, 스크립트 로깅, 휘발성 메모리 분석을 함께 쓴다",
      "오탐(False Positive) — 파일 무결성 검사(FIM)가 정상이므로 정상 관리 스크립트로 본다",
      "부트킷(Bootkit) — 디스크 백신의 정밀 검사 주기를 매일 1회로 늘려 탐지한다",
      "루트킷 — 실행 중인 프로세스를 강제 종료한 뒤 재부팅하면 흔적이 정리된다"
    ],
    answer: 1,
    explain: "파일리스 악성코드는 디스크에 실행 파일을 떨구지 않고 PowerShell·WMI·메모리 주입처럼 정상 시스템 도구를 악용해 메모리에서만 동작해요. 파일 해시·디스크 검사만으로는 잡기 어려워 프로세스 행위 감시(EDR), 스크립트 블록 로깅, 메모리 포렌식이 필수예요."
  },
  {
    id: "security-engineer-087", certId: "security-engineer", day: 29, subject: "네트워크보안", status: "확인 완료",
    question: "직원 한 명이 고객 자료를 빼돌리는 흐름을 SIEM(보안 기록을 모아 분석하는 시스템)으로 찾으려고 한다. 매일 새벽에는 백업 계정이 DB를 대량으로 읽어 백업 서버에 보낸다. 잘못된 경보가 가장 적으면서 유출을 잡는 규칙은?",
    code: null,
    choices: [
      "같은 계정이 30분 안에 새벽 VPN 접속, 고객 DB 대량 조회, 회사 밖 대용량 전송 중 하나를 함",
      "계정과 상관없이 하루 안에 새벽 VPN 접속, 고객 DB 대량 조회, 회사 밖 대용량 전송이 모두 있음",
      "같은 계정이 30분 안에 새벽 VPN 접속, 고객 DB 대량 조회, 회사 밖 대용량 전송을 이어서 함",
      "같은 계정이 30분 안에 고객 DB 대량 조회와 백업 서버로 보내는 대용량 전송을 이어서 함"
    ],
    answer: 3,
    explain: "세 행동은 하나씩 보면 정상 업무에서도 생겨요. 같은 계정이 짧은 시간에 이어서 했는지를 함께 봐야 한 사람의 유출 흐름으로 좁혀져요. 계정을 따지지 않으면 서로 다른 직원의 정상 업무가 섞이고, 백업 서버로 보내는 조건은 날마다 도는 백업에 경보를 내요."
  },
  {
    id: "security-engineer-088", certId: "security-engineer", day: 30, subject: "어플리케이션보안", status: "확인 완료",
    question: "모바일 앱의 API GET /api/users/105를 다른 일반 회원(ID 102)이 호출했더니 105번 회원의 프로필이 그대로 내려왔고, 응답 JSON 안에는 화면에 쓰지도 않는 password_hash와 internal_role 필드까지 모두 들어 있었다. 이 응답에서 동시에 드러난 두 가지 API 보안 취약점과 수정 조합은?",
    code: null,
    choices: [
      "인증 누락과 SQL 삽입 — API에 JWT 인증만 추가하고 숫자 ID를 POST 본문으로 옮긴다",
      "BOLA와 XSS — 객체 소유권을 검증하고 응답 JSON 전체에 HTML 엔티티 인코딩을 적용한다",
      "BOLA와 과도한 데이터 노출 — 소유권 인가 검증과 응답 DTO 필터링을 적용한다",
      "세션 고정과 CSRF — 요청에 CSRF 토큰을 추가하고 password_hash를 Base64로 감싼다"
    ],
    answer: 3,
    explain: "타인의 식별자(105)로 남의 자원을 열람하는 것은 객체 수준 인가 누락(BOLA/IDOR)이고, DB 엔터티 객체를 그대로 직렬화해 불필요한 내부·민감 필드까지 내려주는 것은 과도한 데이터 노출(Excessive Data Exposure)이에요. 서버 측 소유권 인가 검사와 응답 전용 DTO 필터링을 함께 적용해야 해요."
  },
  {
    id: "security-engineer-089", certId: "security-engineer", day: 30, subject: "정보보안일반", status: "확인 완료",
    question: "클라이언트가 HTTPS 접속마다 CA의 OCSP 서버에 직접 인증서 폐기 여부를 물으면 접속이 느려지고, CA가 사용자의 방문 사이트를 알 수 있는 프라이버시 문제가 생긴다. 이를 해결하는 OCSP 스테이플링(Stapling)의 동작과, 부당하게 발급된 인증서를 공개 감시하는 인증서 투명성(CT)의 역할을 바르게 짝지은 것은?",
    code: null,
    choices: [
      "스테이플링은 브라우저가 CRL 전체를 미리 캐싱하고 CT는 사설 CA 발급을 자동 차단한다",
      "스테이플링은 CA가 클라이언트에게 폐기 알림을 밀어 주고 CT는 인증서 만료를 연장한다",
      "스테이플링은 서버가 자체 서명한 상태 값을 보내고 CT는 도메인 소유자의 개인키를 검증한다",
      "스테이플링은 서버가 서명된 OCSP 응답을 함께 보내고 CT는 발급 로그로 감시한다"
    ],
    answer: 4,
    explain: "OCSP 스테이플링은 웹 서버가 주기적으로 CA 서명이 담긴 OCSP 응답을 받아 두었다가 핸드셰이크 때 클라이언트에 직접 실어 보내므로(서명 덕에 위조 불가) 지연을 줄이고 사용자 프라이버시를 지켜요. 인증서 투명성(CT)은 발급된 모든 공개 인증서를 변조 불가능한 공개 로그에 남겨 도메인 소유자가 무단 발급을 즉시 감지하게 해요."
  },
  {
    id: "security-engineer-090", certId: "security-engineer", day: 30, subject: "정보보안관리 및 법규", status: "확인 완료",
    question: "핵심 결제 업무는 6시간 넘게 멈추면 안 되고, 잃어도 되는 자료는 최대 1시간치이다. 두 조건을 모두 지키는 재해복구 계획은? (RTO는 시스템을 살리는 시간, WRT는 그 뒤 자료를 확인하고 업무를 정상으로 돌리는 시간이다)",
    code: "계획   RTO     WRT      자료 복제 간격\n가     4시간   1.5시간  30분\n나     5시간   2시간    10분\n다     3시간   2시간    4시간\n라     5.5시간 1시간    30분",
    choices: [
      "계획 가",
      "계획 나",
      "계획 다",
      "계획 라"
    ],
    answer: 1,
    explain: "업무가 멈춘 시간은 RTO와 WRT를 더한 값이라 가 5.5시간, 나 7시간, 다 5시간, 라 6.5시간이에요. 나와 라는 RTO만 보면 6시간 안이지만 업무 정상화까지 더하면 넘어요. 다는 시간은 맞지만 4시간마다 복제해 최대 4시간치 자료를 잃을 수 있어요."
  }
];
