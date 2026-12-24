// 1~10일 차 (난이도 하). 직접 만든 문제예요. 칸 설명은 index.js에 있어요.
// 검증(정답을 가리고 풀기, 해설 확인)을 통과하면 status를 "확인 완료"로 바꿔요.
export default [
  {
    id: "security-industrial-001", certId: "security-industrial", day: 1, subject: "시스템보안", status: "확인 완료",
    question: "새벽에 남은 리눅스 서버의 로그인 기록이다. 가장 알맞은 해석은?",
    code: "02:11:01 sshd: Failed password for admin from 203.0.113.5\n  (같은 주소에서 2분 동안 480번 반복)\n02:13:07 sshd: Accepted password for admin from 203.0.113.5",
    choices: [
      "비밀번호를 대입해 성공했으니 침해로 보고 대응한다",
      "서버가 꺼졌다 켜지면서 같은 기록이 여러 번 남았다",
      "관리자가 비밀번호를 잊었다가 기억해 낸 정상 접속이다",
      "실패가 많았으니 공격이 막힌 것으로 보고 지켜본다"
    ],
    answer: 1,
    explain: "2분에 480번은 사람이 손으로 넣기 어려운 속도이고, 마지막 Accepted는 로그인에 성공했다는 뜻이에요. 실패 횟수만 보고 막혔다고 여기면 이미 들어온 공격자를 놓쳐요."
  },
  {
    id: "security-industrial-002", certId: "security-industrial", day: 1, subject: "정보보안일반", status: "확인 완료",
    question: "민수가 지영에게 지영만 읽을 수 있는 파일을 보내려고 한다. 공개키 암호를 쓸 때 민수가 암호화에 써야 하는 키는?",
    code: null,
    choices: [
      "지영의 개인키",
      "지영의 공개키",
      "민수의 공개키",
      "민수의 개인키"
    ],
    answer: 2,
    explain: "지영의 공개키로 잠근 것은 지영만 가진 개인키로 풀 수 있어요. 민수의 개인키로 처리하면 누구나 민수의 공개키로 확인할 수 있어서, 비밀을 지키는 용도가 아니라 보낸 사람을 확인하는 서명이 돼요."
  },
  {
    id: "security-industrial-003", certId: "security-industrial", day: 1, subject: "네트워크보안", status: "확인 완료",
    question: "회사 PC에서 arp -a를 실행한 결과이다. 평소와 달리 의심해야 할 점은? (192.168.0.1은 공유기이다)",
    code: "인터넷 주소      물리적 주소\n192.168.0.1     aa-bb-cc-11-22-33\n192.168.0.10    d4-3d-7e-00-00-10\n192.168.0.25    aa-bb-cc-11-22-33",
    choices: [
      "공유기의 IP 주소가 1로 끝나고 있다",
      "세 주소가 모두 같은 네트워크에 있다",
      "192.168.0.10의 물리적 주소만 혼자 다르다",
      "공유기와 192.168.0.25의 물리적 주소가 같다"
    ],
    answer: 4,
    explain: "192.168.0.25가 공유기인 척해서 통신이 그 PC를 거쳐 가게 하는 ARP 스푸핑일 수 있어요. 물리적 주소(MAC)는 장치마다 다른 것이 정상이라, 다르다는 것은 문제가 아니에요."
  },
  {
    id: "security-industrial-004", certId: "security-industrial", day: 2, subject: "어플리케이션보안", status: "확인 완료",
    question: "댓글에 <script>로 시작하는 글을 쓰면 다른 사람의 화면에서 스크립트가 실행된다. 댓글을 HTML 본문에 보여 줄 때 해야 할 기본 대책은?",
    code: null,
    choices: [
      "출력할 때 < 같은 특수 문자를 &lt;처럼 인코딩한다",
      "댓글 창에 적을 수 있는 글자 수를 줄인다",
      "로그인한 회원에게만 댓글을 보여 준다",
      "댓글을 저장할 때 데이터베이스를 암호화한다"
    ],
    answer: 1,
    explain: "<를 &lt;로 바꿔(인코딩) 내보내면 브라우저가 명령이 아니라 글자로 보여 줘요(XSS 방어). 저장할 때 암호화해도 보여 줄 때는 다시 풀리므로 스크립트가 그대로 실행돼요."
  },
  {
    id: "security-industrial-005", certId: "security-industrial", day: 2, subject: "시스템보안", status: "확인 완료",
    question: "리눅스에서 umask가 027일 때 새로 만든 일반 파일의 권한은? (만드는 프로그램이 요청하는 기본 권한은 666)",
    code: null,
    choices: [
      "027",
      "639",
      "640",
      "750"
    ],
    answer: 3,
    explain: "umask는 뺄 권한을 뜻해요. 666에서 그룹의 쓰기(2)와 그 밖의 사용자의 모든 권한(7)을 빼면 640이고, 750은 기본 권한이 777인 폴더를 만들 때의 값이에요."
  },
  {
    id: "security-industrial-006", certId: "security-industrial", day: 2, subject: "정보보안일반", status: "확인 완료",
    question: "비밀번호 로그인에 한 단계를 더해 서로 다른 종류의 요소를 쓰는 다중 인증(MFA)으로 만들려고 한다. 알맞은 것은?",
    code: null,
    choices: [
      "생년월일 여섯 자리",
      "미리 정한 보안 질문의 답",
      "두 번째 비밀번호",
      "휴대폰 앱이 30초마다 만드는 일회용 번호"
    ],
    answer: 4,
    explain: "비밀번호는 '아는 것'이고 휴대폰은 '가진 것'이라 종류가 달라요. 보안 질문과 두 번째 비밀번호도 '아는 것'이라 함께 새어 나갈 수 있어 다중 인증이 되지 않아요."
  },
  {
    id: "security-industrial-007", certId: "security-industrial", day: 3, subject: "네트워크보안", status: "확인 완료",
    question: "관리자가 자기 서버를 nmap으로 점검하니 23번 포트가 filtered로 나왔다. 무슨 뜻인가?",
    code: null,
    choices: [
      "프로그램이 연결을 기다리고 있다",
      "방화벽 등이 막아 열렸는지 닫혔는지 알 수 없다",
      "포트에 닿았지만 받는 프로그램이 없다",
      "서버의 전원이 꺼져 있다"
    ],
    answer: 2,
    explain: "filtered는 점검용 패킷이 중간에서 걸러져 판단할 수 없다는 뜻이에요. 닿기는 했지만 기다리는 프로그램이 없는 상태는 closed라고 나와요."
  },
  {
    id: "security-industrial-008", certId: "security-industrial", day: 3, subject: "어플리케이션보안", status: "확인 완료",
    question: "거래처와 FTP로 파일을 주고받는데 아이디와 비밀번호가 암호화되지 않고 지나간다. 방화벽에서 22번 포트 하나만 열어 안전하게 바꾸려면?",
    code: null,
    choices: [
      "FTP를 수동 모드로 쓴다",
      "TFTP를 쓴다",
      "FTPS를 쓴다",
      "SFTP를 쓴다"
    ],
    answer: 4,
    explain: "SFTP는 SSH(22번 포트) 안에서 로그인과 파일을 모두 암호화해요. FTPS도 암호화하지만 FTP에 TLS를 더한 것이라 자료를 보낼 포트를 따로 더 열어야 해요."
  },
  {
    id: "security-industrial-009", certId: "security-industrial", day: 3, subject: "시스템보안", status: "확인 완료",
    question: "SetUID가 붙은 파일을 점검하다가 셸(/bin/bash)을 이름만 바꿔 복사한 아래 파일을 찾았다. 위험한 이유는?",
    code: "-rwsr-xr-x 1 root root 1446024 /tmp/.report",
    choices: [
      "root만 실행할 수 있어 관리자가 찾기 어렵다",
      "실행한 사용자의 비밀번호가 화면에 나타난다",
      "일반 사용자가 실행해 root 권한을 얻을 수 있다",
      "일반 사용자가 파일의 내용을 마음대로 고칠 수 있다"
    ],
    answer: 3,
    explain: "소유자 자리의 s(SetUID)는 누가 실행해도 소유자인 root의 권한을 쓰게 해서, 셸에 붙어 있으면 뒷문이 될 수 있어요. bash는 그냥 실행하면 권한을 스스로 낮추지만, 낮추지 않게 하는 옵션(-p)이 있어 여전히 위험해요. 끝의 r-x는 읽기와 실행만 된다는 뜻이라 일반 사용자가 내용을 고칠 수는 없어요."
  },
  {
    id: "security-industrial-010", certId: "security-industrial", day: 4, subject: "정보보안일반", status: "확인 완료",
    question: "파일과 그 파일의 SHA-256 값을 같은 게시판에 올렸다. 공격자가 게시판을 고칠 수 있을 때도, 비밀키를 나눠 가진 두 사람이 변조를 알아낼 수 있는 방법은?",
    code: null,
    choices: [
      "비밀키를 섞어 계산한 파일의 HMAC 값을 올린다",
      "비밀키를 파일과 함께 올려 두고 비교한다",
      "비밀키만 SHA-256으로 계산한 값을 올린다",
      "파일의 SHA-256 대신 SHA-512 값을 올린다"
    ],
    answer: 1,
    explain: "해시는 누구나 계산할 수 있어서 공격자가 파일과 해시값을 함께 바꾸면 알 수 없어요. HMAC은 비밀키를 모르면 맞는 값을 만들지 못해서 바뀐 것을 찾아낼 수 있어요. 비밀키만 계산한 값은 파일이 바뀌어도 그대로라 소용없어요."
  },
  {
    id: "security-industrial-011", certId: "security-industrial", day: 4, subject: "네트워크보안", status: "확인 완료",
    question: "웹 서버가 새 접속을 받지 못한다. 연결 상태를 보니 아래와 같을 때 의심할 공격과 대책은?",
    code: "상태           개수\nESTABLISHED      35\nSYN_RECV      18240\n(출발지 주소는 제각각)",
    choices: [
      "SYN 스캔, 쓰지 않는 포트를 닫는다",
      "SYN 플러딩, SYN 쿠키를 켠다",
      "SYN 플러딩, 통신을 TLS로 암호화한다",
      "HTTP 플러딩, 웹 페이지를 캐시에 저장한다"
    ],
    answer: 2,
    explain: "연결 요청(SYN)만 보내고 마지막 응답을 하지 않아 절반만 열린 연결이 대기 공간을 채운 거예요. SYN 쿠키는 마지막 응답이 올 때까지 자리를 잡아 두지 않아 대기 공간이 차는 것을 막아요. TLS는 연결이 맺어진 뒤에 시작되어 소용없고, HTTP 플러딩이라면 맺어진 연결(ESTABLISHED)이 많아야 해요."
  },
  {
    id: "security-industrial-012", certId: "security-industrial", day: 4, subject: "어플리케이션보안", status: "확인 완료",
    question: "웹 서버 로그에 아래 요청이 여러 번 보인다. 무엇을 노린 흔적인가?",
    code: "GET /item?id=7%27%20OR%20%271%27%3D%271 HTTP/1.1\n(%27 = ', %20 = 빈칸, %3D = =)",
    choices: [
      "SQL 조건을 바꿔 자료를 빼내려는 SQL 삽입",
      "상위 폴더의 파일을 열려는 경로 조작",
      "다른 사이트가 대신 요청을 보내게 하는 CSRF",
      "화면에서 스크립트를 실행시키는 XSS"
    ],
    answer: 1,
    explain: "기호를 풀면 7' OR '1'='1이 되어 조건을 늘 참으로 만들려는 모양이에요. 경로 조작이라면 ../, XSS라면 <script> 같은 글자가 주로 보여요."
  },
  {
    id: "security-industrial-013", certId: "security-industrial", day: 5, subject: "시스템보안", status: "확인 완료",
    question: "클라우드 저장소에 아래 접근 정책이 붙어 있다. 고객 신분증 사진이 들어 있을 때 가장 먼저 고칠 것은? (AWS S3 기준)",
    code: "{\n  \"Effect\": \"Allow\",\n  \"Principal\": \"*\",\n  \"Action\": \"s3:GetObject\",\n  \"Resource\": \"arn:aws:s3:::customer-id/*\"\n}",
    choices: [
      "Action을 s3:*로 넓혀 관리하기 쉽게 한다",
      "Principal을 필요한 역할로만 좁힌다",
      "Resource의 저장소 이름을 어려운 글자로 바꾼다",
      "Effect는 두고 파일 이름만 암호화한다"
    ],
    answer: 2,
    explain: "Principal이 *이면 로그인하지 않은 사람까지 누구나 파일을 읽을 수 있어요. 저장소 이름을 어렵게 바꾸는 것은 주소를 숨길 뿐이라, 주소가 알려지면 그대로 열려요."
  },
  {
    id: "security-industrial-014", certId: "security-industrial", day: 5, subject: "정보보안일반", status: "확인 완료",
    question: "직원이 부서를 옮길 때마다 시스템 20곳의 권한을 한 명씩 고치다 실수가 생긴다. 부서와 직무에 따라 권한을 묶어 관리하려면 알맞은 접근 통제 방식은?",
    code: null,
    choices: [
      "접근 통제 목록(ACL)을 사람마다 작성",
      "강제적 접근 통제(MAC)",
      "역할 기반 접근 통제(RBAC)",
      "임의적 접근 통제(DAC)"
    ],
    answer: 3,
    explain: "RBAC는 권한을 '영업 담당' 같은 역할에 주고 사람에게는 역할만 바꿔 줘요. DAC는 파일 주인이 마음대로 권한을 주는 방식이라 지금처럼 사람마다 다르게 관리하게 되기 쉬워요."
  },
  {
    id: "security-industrial-015", certId: "security-industrial", day: 5, subject: "네트워크보안", status: "확인 완료",
    question: "관리자 PC(10.0.0.5)만 SSH로 접속하게 하려고 아래 규칙을 차례로 넣었더니 관리자도 접속되지 않는다. 해결 방법은?",
    code: "iptables -A INPUT -p tcp --dport 22 -j DROP\niptables -A INPUT -p tcp -s 10.0.0.5 --dport 22 -j ACCEPT",
    choices: [
      "허용 규칙을 한 번 더 맨 아래에 넣는다",
      "차단 규칙의 DROP을 REJECT로 바꾼다",
      "두 규칙의 22번 포트를 443번으로 바꾼다",
      "허용 규칙을 차단 규칙보다 위에 둔다"
    ],
    answer: 4,
    explain: "위에서부터 비교해 처음 맞는 규칙을 따르므로 관리자의 접속도 첫 줄에서 막혀요. REJECT는 거절했다고 알려 주는 차이만 있을 뿐 막는 것은 같아요."
  },
  {
    id: "security-industrial-016", certId: "security-industrial", day: 6, subject: "어플리케이션보안", status: "확인 완료",
    question: "example.com의 SPF 기록이 아래와 같다. 198.51.100.7에서 보낸 사람(봉투 발신 주소)이 user@example.com인 메일이 왔을 때 SPF 결과는?",
    code: "v=spf1 ip4:192.0.2.0/24 -all",
    choices: [
      "실패(fail)",
      "통과(pass)",
      "판단 안 함(neutral)",
      "약한 실패(softfail)"
    ],
    answer: 1,
    explain: "허락된 주소는 192.0.2.0~192.0.2.255뿐이라 -all에 걸려 실패해요. 끝이 ~all이면 약한 실패가 되므로, 메일을 보내는 서버를 모두 적었는지 확인한 뒤 -all을 써야 해요."
  },
  {
    id: "security-industrial-017", certId: "security-industrial", day: 6, subject: "시스템보안", status: "확인 완료",
    question: "Windows 로그에서 한 IP 주소가 10분 동안 아래처럼 로그온에 실패했다(이벤트 4625). 계정은 5번 틀리면 잠기는데 잠긴 계정은 없다. 알맞은 탐지 기준은?",
    code: "계정 수: 60개\n계정마다 실패 횟수: 2번\n합계: 120번",
    choices: [
      "계정마다 성공한 횟수가 몇 번인지 센다",
      "계정마다 실패가 5번을 넘는지 센다",
      "출발지마다 실패한 계정이 몇 개인지 센다",
      "서버마다 잠긴 계정이 몇 개인지 센다"
    ],
    answer: 3,
    explain: "흔한 비밀번호 몇 개를 많은 계정에 조금씩 넣어 보는 방식(비밀번호 스프레이)은 계정 잠금에 걸리지 않아요. 계정별이 아니라 출발지별로 여러 계정에 걸친 실패를 봐야 드러나요."
  },
  {
    id: "security-industrial-018", certId: "security-industrial", day: 6, subject: "정보보안일반", status: "확인 완료",
    question: "그림 파일을 AES로 암호화했는데도 윤곽이 그대로 보인다. 원인이 된 운영 모드는?",
    code: null,
    choices: [
      "CTR",
      "ECB",
      "GCM",
      "CBC"
    ],
    answer: 2,
    explain: "ECB는 같은 내용의 블록을 항상 같은 암호문으로 바꿔서 무늬가 남아요. CBC는 앞 블록의 결과를 섞고, CTR과 GCM은 블록마다 다른 값을 섞어서 같은 내용도 다르게 나와요."
  },
  {
    id: "security-industrial-019", certId: "security-industrial", day: 7, subject: "네트워크보안", status: "확인 완료",
    question: "10.10.4.0부터 10.10.7.255까지만 허용하는 방화벽 규칙을 한 줄로 쓰려고 한다. 알맞은 주소 범위는?",
    code: null,
    choices: [
      "10.10.4.0/21",
      "10.10.4.0/24",
      "10.10.0.0/16",
      "10.10.4.0/22"
    ],
    answer: 4,
    explain: "세 번째 칸의 4~7은 네 묶음(2의 제곱)이라 /24에서 2비트를 줄인 /22예요. /21은 10.10.0.0~10.10.7.255 묶음이라 허용하면 안 되는 0~3까지 들어가요."
  },
  {
    id: "security-industrial-020", certId: "security-industrial", day: 7, subject: "어플리케이션보안", status: "확인 완료",
    question: "XSS로 스크립트가 실행되더라도 document.cookie로 세션 쿠키를 읽어 가지 못하게 하려면 쿠키에 어떤 속성을 넣어야 하는가?",
    code: null,
    choices: [
      "Max-Age",
      "HttpOnly",
      "Path",
      "Secure"
    ],
    answer: 2,
    explain: "HttpOnly는 자바스크립트가 쿠키를 읽지 못하게 해요. Secure는 HTTPS일 때만 쿠키를 보내게 하는 속성이라 함께 쓰는 것이 좋지만, 스크립트가 읽는 것은 막지 못해요."
  },
  {
    id: "security-industrial-021", certId: "security-industrial", day: 7, subject: "시스템보안", status: "확인 완료",
    question: "한 PC의 문서들이 빠르게 다른 확장자로 바뀌고 돈을 요구하는 글이 나타났다. 회사 파일 서버도 연결되어 있을 때 가장 먼저 할 일은?",
    code: null,
    choices: [
      "파일 서버의 백업을 이 PC에 바로 복원한다",
      "공격자에게 연락해 돈을 보낸다",
      "바뀐 파일의 확장자를 원래대로 고친다",
      "PC의 네트워크 연결을 끊는다"
    ],
    answer: 4,
    explain: "랜섬웨어가 공유 폴더로 번지지 않게 먼저 떼어 놓아야 해요. 원인을 없애기 전에 백업을 연결하거나 복원하면 백업까지 암호화될 수 있어요."
  },
  {
    id: "security-industrial-022", certId: "security-industrial", day: 8, subject: "정보보안일반", status: "확인 완료",
    question: "디피-헬먼 키 교환에서 p = 13, g = 2이다. 민수의 비밀 값이 5, 지영이 보내온 공개 값이 3일 때 두 사람이 함께 갖는 키는?",
    code: null,
    choices: [
      "3",
      "6",
      "9",
      "15"
    ],
    answer: 3,
    explain: "민수는 지영의 공개 값을 자기 비밀 값만큼 거듭제곱해 3⁵ mod 13 = 243 mod 13 = 9를 얻어요. 6은 민수가 지영에게 보내는 공개 값(2⁵ mod 13)이라 비밀 키가 아니에요."
  },
  {
    id: "security-industrial-023", certId: "security-industrial", day: 8, subject: "네트워크보안", status: "확인 완료",
    question: "침입 방지 시스템(IPS)에 새 규칙을 넣으려는데, 정상 주문을 공격으로 잘못 보는지는 아직 모른다. 정상 주문을 막지 않으면서 주문 서버까지 보호하려면 어떻게 적용해야 하는가?",
    code: null,
    choices: [
      "탐지만 하게 넣어 실제 통신의 경보를 살펴본 뒤 차단으로 바꾼다",
      "접속이 적은 새벽에 차단을 켜 보고 문제가 없으면 낮에도 켠다",
      "시험 서버에서 공격 예제를 막는지 확인한 뒤 차단으로 넣는다",
      "주문 서버는 규칙의 예외로 두고 나머지 서버에 차단으로 넣는다"
    ],
    answer: 1,
    explain: "막지 않고 경보만 보면 정상 주문을 공격으로 잘못 보는 것(오탐)을 피해 없이 찾아 고칠 수 있어요. 새벽에 차단을 켜면 그 시간의 주문이 막힐 수 있고, 공격 예제로는 공격을 막는지만 알 수 있을 뿐 오탐은 알 수 없어요."
  },
  {
    id: "security-industrial-024", certId: "security-industrial", day: 8, subject: "어플리케이션보안", status: "확인 완료",
    question: "쇼핑몰 웹 프로그램은 상품을 조회하고 주문을 넣기만 한다. 이 프로그램이 쓰는 데이터베이스 계정의 권한으로 가장 알맞은 것은?",
    code: null,
    choices: [
      "관리자 계정을 쓰고 비밀번호를 어렵게 만든다",
      "모든 표에 SELECT만 주고 주문은 파일로 저장한다",
      "상품 표는 SELECT, 주문 표는 INSERT만 준다",
      "모든 표에 SELECT, INSERT, UPDATE, DELETE를 준다"
    ],
    answer: 3,
    explain: "필요한 권한만 주면(최소 권한) 웹에 약점이 있어도 표를 지우거나 다른 표를 읽는 피해를 줄일 수 있어요. 관리자 계정은 비밀번호가 강해도, 웹 프로그램이 뚫리면 모든 권한이 함께 넘어가요."
  },
  {
    id: "security-industrial-025", certId: "security-industrial", day: 9, subject: "시스템보안", status: "확인 완료",
    question: "중요한 시스템 파일이 몰래 바뀌었는지 매일 해시값으로 비교하려고 한다. 공격자가 이 서버의 관리자 권한을 얻어도 기준 해시값 목록을 믿을 수 있게 하는 방법은?",
    code: null,
    choices: [
      "목록을 관리자(root)만 읽고 쓰는 권한으로 서버에 둔다",
      "목록을 암호화하고 그 키는 서버의 다른 폴더에 둔다",
      "목록을 매일 서버에서 새로 만들어 백업 서버에 덮어쓴다",
      "목록을 다른 장비에 두고 이 서버에는 읽기만 허용한다"
    ],
    answer: 4,
    explain: "관리자 권한을 얻은 공격자는 서버 안의 목록과 키를 모두 다룰 수 있어, 파일과 기준 목록을 함께 바꿔 변조를 숨길 수 있어요. 목록을 매일 새로 만들어 덮어쓰면 바뀐 파일의 해시값이 새 기준이 되어 버려요."
  },
  {
    id: "security-industrial-026", certId: "security-industrial", day: 9, subject: "네트워크보안", status: "확인 완료",
    question: "본사와 지사의 보안 장비 사이를 IPsec으로 잇는다. 내용을 암호화하고, 안쪽 PC들의 IP 주소도 인터넷에서 보이지 않게 하려면?",
    code: null,
    choices: [
      "AH를 터널 모드로 쓴다",
      "ESP를 전송 모드로 쓴다",
      "ESP를 터널 모드로 쓴다",
      "AH를 전송 모드로 쓴다"
    ],
    answer: 3,
    explain: "ESP는 내용을 암호화하고, 터널 모드는 원래 패킷을 통째로 감싸 새 IP 주소를 붙여요. AH는 바뀌지 않았는지만 확인할 뿐 암호화하지 않아서 안쪽 주소와 내용이 그대로 보여요."
  },
  {
    id: "security-industrial-027", certId: "security-industrial", day: 9, subject: "어플리케이션보안", status: "확인 완료",
    question: "사진을 올리는 기능에 서버에서 실행되는 스크립트 파일이 올라왔다. 검사에서 놓친 파일이 있어도 피해를 줄일 수 있게 고치려고 한다. 가장 알맞은 방법은? (웹 폴더는 인터넷 주소로 바로 열 수 있는 폴더이다)",
    code: null,
    choices: [
      "브라우저가 파일 형식을 검사하고 웹 폴더 안에 저장한다",
      "서버가 파일 형식을 검사하고 웹 폴더 밖에 저장한다",
      "서버가 파일 형식을 검사하고 웹 폴더 안에 저장한다",
      "브라우저가 파일 형식을 검사하고 웹 폴더 밖에 저장한다"
    ],
    answer: 2,
    explain: "브라우저의 검사는 보내는 사람이 건너뛸 수 있어서 서버가 허용한 형식인지 다시 검사해야 해요. 웹 폴더 밖에 두면 검사에서 놓친 스크립트도 주소로 바로 불러 실행하기 어려워서 두 겹으로 막을 수 있어요."
  },
  {
    id: "security-industrial-028", certId: "security-industrial", day: 10, subject: "정보보안일반", status: "확인 완료",
    question: "https://shop.example.com에 접속하니 인증서 경고가 떴다. 인증서 내용이 아래와 같고 오늘이 2026년 12월 24일일 때 경고의 원인은?",
    code: "대상 이름(SAN): www.example.com\n유효 기간: 2026-10-01 ~ 2027-01-15\n발급자: 브라우저가 믿는 인증 기관\n폐기 여부: 폐기되지 않음",
    choices: [
      "접속한 주소가 인증서의 대상 이름에 없다",
      "인증서가 폐기되었다",
      "발급자를 브라우저가 믿지 않는다",
      "인증서의 유효 기간이 지났다"
    ],
    answer: 1,
    explain: "인증서는 www.example.com용이라 shop.example.com에는 쓸 수 없어요. shop도 이름 목록에 넣거나 *.example.com으로 다시 발급받아야 하며, 기간과 발급자에는 문제가 없어요."
  },
  {
    id: "security-industrial-029", certId: "security-industrial", day: 10, subject: "시스템보안", status: "확인 완료",
    question: "컨테이너 이미지를 Trivy로 검사한 결과이다. 가장 알맞은 조치는?",
    code: "패키지 | 심각도 | 설치된 버전 | 고쳐진 버전\nlibssl | CRITICAL | 3.0.1 | 3.0.9\ntzdata | LOW | 2024a | (없음)",
    choices: [
      "고쳐진 버전이 없는 tzdata부터 모두 지운다",
      "검사 결과에서 CRITICAL을 숨기도록 설정한다",
      "실행 중인 컨테이너에 들어가 libssl을 고친다",
      "고쳐진 버전이 든 이미지를 새로 만들어 배포한다"
    ],
    answer: 4,
    explain: "컨테이너는 이미지에서 다시 만들어지므로 이미지를 고쳐야 해요. 실행 중인 것만 고치면 컨테이너를 새로 띄울 때 약한 버전이 다시 돌아와요."
  },
  {
    id: "security-industrial-030", certId: "security-industrial", day: 10, subject: "어플리케이션보안", status: "확인 완료",
    question: "DNS 서버 로그에 모르는 주소가 우리 도메인의 전체 기록을 받아 간 흔적(AXFR)이 있다. 기록을 복사해 가야 하는 보조 DNS 서버는 192.0.2.53 한 대이다. 다시 생기지 않게 하는 설정은?",
    code: null,
    choices: [
      "영역 전송을 192.0.2.53까지 포함해 모두 막는다",
      "영역 전송을 192.0.2.53에만 허용한다",
      "DNS 질문을 192.0.2.53에서 온 것만 받는다",
      "192.0.2.53과 주고받는 영역 전송을 암호화한다"
    ],
    answer: 2,
    explain: "영역 전송(AXFR)은 도메인의 모든 기록을 한 번에 복사하는 기능이라 보조 서버에만 필요해요. 일반 질문까지 보조 서버에서만 받으면 손님이 우리 사이트 주소를 찾지 못하고, 암호화는 엿보기를 막을 뿐 다른 주소가 받아 가는 것은 막지 못해요."
  }
];
