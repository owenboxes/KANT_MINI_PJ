// 11~20일 차 (난이도 중). 직접 만든 문제예요. 칸 설명은 index.js에 있어요.
// 검증(정답을 가리고 풀기, 해설 확인)을 통과하면 status를 "확인 완료"로 바꿔요.
export default [
  {
    id: "security-industrial-031", certId: "security-industrial", day: 11, subject: "시스템보안", status: "확인 완료",
    question: "리눅스 공용 임시 폴더 /tmp의 권한이 drwxrwxrwt(1777)로 설정되어 있다. 일반 사용자 alice가 만든 파일 /tmp/memo.txt에 대해 다른 일반 사용자 bob이 삭제(rm)를 시도했을 때의 결과와 그 이유는?",
    code: null,
    choices: [
      "폴더에 쓰기 권한(w)이 있으므로 bob도 alice의 파일을 삭제할 수 있다",
      "SetUID가 폴더에 걸려 있어 삭제 명령이 항상 alice 권한으로 실행된다",
      "Sticky Bit 때문에 파일·폴더 소유자와 root만 지울 수 있다",
      "Sticky Bit(t)가 설정되어 있어 bob은 파일의 내용조차 읽을 수 없다"
    ],
    answer: 3,
    explain: "공용 디렉터리 끝에 붙는 t는 Sticky Bit예요. 모든 사용자에게 쓰기 권한(rwx)을 주되, 남이 만든 파일을 함부로 지우거나 이름을 바꾸지 못하도록 소유자와 root에게만 삭제를 허용해요."
  },
  {
    id: "security-industrial-032", certId: "security-industrial", day: 11, subject: "네트워크보안", status: "확인 완료",
    question: "침입 탐지 장비에 외부 호스트가 우리 서버의 여러 포트에 SYN 패킷을 보내고, 서버가 열린 포트에서 SYN/ACK를 돌려주자 정상적인 ACK 대신 곧바로 RST 패킷을 보내는 흐름이 포착되었다. 이 기법의 이름과 특징은?",
    code: null,
    choices: [
      "TCP FIN 스캔 — FIN 패킷을 보내 닫힌 포트에서 RST 응답이 오는지 확인한다",
      "UDP 스캔 — 응답이 없는 포트에 ICMP 도달 불가 패킷을 유도한다",
      "TCP 스텔스(Half-Open) 스캔 — 3-Way Handshake를 완성하지 않아 응용 로그에 덜 남는다",
      "TCP Connect 스캔 — 3-Way Handshake를 끝까지 맺어 정상 연결 기록을 남긴다"
    ],
    answer: 3,
    explain: "SYN → SYN/ACK 뒤 ACK 대신 RST로 연결을 끊는 방식이 TCP 스텔스(SYN/Half-Open) 스캔이에요. 완전한 연결이 성립되지 않아 일부 서비스 로그에는 남지 않지만, 네트워크 방화벽이나 IDS의 패킷 로그에는 흔적이 남아요."
  },
  {
    id: "security-industrial-033", certId: "security-industrial", day: 11, subject: "어플리케이션보안", status: "확인 완료",
    question: "웹 사이트가 로그인하기 전의 비회원 방문자에게 발급한 세션 ID를 로그인에 성공한 뒤에도 그대로 유지한다. 공격자가 미리 알아낸 세션 ID를 피해자에게 심어 두었을 때 생기는 공격과 알맞은 방어 대책은?",
    code: null,
    choices: [
      "세션 고정(Session Fixation) — 로그인 성공 직후 기존 세션을 폐기하고 새 세션 ID를 발급한다",
      "세션 하이재킹 — 쿠키에 Secure 속성만 추가하고 기존 세션 ID는 그대로 유지한다",
      "세션 고정(Session Fixation) — 세션 쿠키 만료 시간을 늘려 로그인 전 세션을 연장한다",
      "세션 고정(Session Fixation) — 로그인 전후의 세션 ID가 일치하는지 서버에서 확인한다"
    ],
    answer: 1,
    explain: "로그인 전 세션 ID를 로그인 뒤에도 재사용하면, 그 ID를 미리 알고 있던 공격자가 인증된 사용자 권한을 그대로 얻는 세션 고정 공격이 성립해요. 로그인처럼 권한 수준이 바뀔 때마다 서버가 새 세션 ID를 발급하고 이전 ID를 무효화해야 해요."
  },
  {
    id: "security-industrial-034", certId: "security-industrial", day: 12, subject: "정보보안일반", status: "확인 완료",
    question: "직원 20명이 서로 누구와도 둘만의 비밀 통신을 할 수 있도록 키를 미리 준비한다. 모든 쌍마다 서로 다른 비밀키를 쓰는 대칭키 방식과, 각자 공개키·개인키 한 쌍을 갖는 공개키 방식에 필요한 총 키 개수를 차례로 쓴 것은?",
    code: null,
    choices: [
      "190개, 40개",
      "190개, 20개",
      "380개, 40개",
      "200개, 20개"
    ],
    answer: 1,
    explain: "대칭키 방식은 두 사람 조합마다 키 하나가 필요하므로 20 × 19 ÷ 2 = 190개예요. 공개키 방식은 한 사람당 공개키 1개·개인키 1개씩 2개만 가지면 되어 20 × 2 = 40개예요. 인원이 늘수록 대칭키는 제곱으로 늘어 키 분배가 어려워져요."
  },
  {
    id: "security-industrial-035", certId: "security-industrial", day: 12, subject: "시스템보안", status: "확인 완료",
    question: "리눅스에서 사용자 계정 정보는 /etc/passwd에 두고 비밀번호 해시는 /etc/shadow로 따로 분리해 둔다. /etc/passwd의 두 번째 칸에 x가 적혀 있고 일반 사용자에게 읽기 권한(644)이 열려 있는 까닭으로 알맞은 것은?",
    code: null,
    choices: [
      "x는 계정 잠금 표시이므로 passwd -u로 풀기 전까지 로그인이 막힌다",
      "/etc/shadow는 일반 사용자에게 읽기만 열어 두고 수정만 root로 제한한다",
      "/etc/passwd에 해시를 직접 두면 나중에 해시 알고리즘을 바꿀 수 없기 때문이다",
      "일반 명령도 계정 정보를 읽으므로 해시만 root 전용 파일로 분리한다"
    ],
    answer: 4,
    explain: "ls 같은 일반 명령도 UID를 이름으로 바꾸려 /etc/passwd를 읽어야 해요. 그래서 누구나 읽는 파일에는 해시 대신 x 표시만 두고, 실제 비밀번호 해시는 root만 읽을 수 있는 /etc/shadow로 분리해 오프라인 대입 공격을 막아요."
  },
  {
    id: "security-industrial-036", certId: "security-industrial", day: 12, subject: "네트워크보안", status: "확인 완료",
    question: "사내 PC가 외부 웹 서버(TCP 443)로 접속할 때, 방화벽의 인바운드 정책에 '외부 → 내부 전체 포트 허용' 규칙을 넣지 않았는데도 웹 서버의 응답 패킷이 사내 PC까지 정상 도착한다. 이를 가능하게 하는 방화벽 기능은?",
    code: null,
    choices: [
      "무상태 패킷 필터는 출발지 포트가 443인 응답 패킷을 별도 규칙 없이 기본 허용한다",
      "응용 계층 프록시가 외부 응답 패킷의 목적지 포트를 443으로 바꾸어 전달한다",
      "아웃바운드 규칙을 열면 반대 방향 인바운드 규칙이 정책 파일에 자동 추가된다",
      "상태 기반 검사가 아웃바운드 연결을 상태 표에 기록해 대응 응답만 자동 허용한다"
    ],
    answer: 4,
    explain: "상태 기반(Stateful) 방화벽은 내부에서 시작한 연결의 IP·포트·TCP 상태를 테이블에 기억해 두고, 그 세션에 속한 응답 패킷만 자동으로 통과시켜요. 덕분에 외부에서 먼저 들어오는 연결은 막으면서도 내부 사용자의 정상 통신을 안전하게 처리해요."
  },
  {
    id: "security-industrial-037", certId: "security-industrial", day: 13, subject: "어플리케이션보안", status: "확인 완료",
    question: "쇼핑몰 세션 쿠키에 SameSite=Lax 속성을 적용했다. 다른 외부 사이트에서 (가) 일반 하이퍼링크(<a> 태그 GET 이동)를 클릭해 쇼핑몰로 이동할 때와, (나) 숨겨진 양식이 쇼핑몰로 자동 POST 요청을 보낼 때 쿠키가 전송되는지 차례로 짝지은 것은?",
    code: null,
    choices: [
      "(가) 전송됨, (나) 전송됨",
      "(가) 전송됨, (나) 전송 안 됨",
      "(가) 전송 안 됨, (나) 전송됨",
      "(가) 전송 안 됨, (나) 전송 안 됨"
    ],
    answer: 2,
    explain: "SameSite=Lax는 외부 사이트에서 링크 클릭으로 최상위 주소가 바뀌는 안전한 GET 이동에는 쿠키를 보내 사용성을 지키되, 숨겨진 POST 요청이나 이미지·프레임 로딩 같은 크로스 사이트 요청에는 쿠키를 빼서 CSRF를 줄여요. 링크 이동까지 막는 것은 Strict예요."
  },
  {
    id: "security-industrial-038", certId: "security-industrial", day: 13, subject: "정보보안일반", status: "확인 완료",
    question: "유출된 회원 표의 일부이다. 비밀번호는 솔트 없이 SHA-256으로만 저장했다. 이 표로 알 수 있는 것과 고치는 방법은?",
    code: "회원   비밀번호 해시(앞부분)\n민수   bd94dcda…\n지영   bd94dcda…\n철수   5e884898…",
    choices: [
      "민수와 지영의 비밀번호가 같고, 모든 회원에게 같은 솔트를 써야 한다",
      "세 사람의 비밀번호를 바로 읽을 수 있고, 해시를 두 번 해야 한다",
      "세 사람의 비밀번호가 모두 다르고, 지금 방식을 그대로 써도 된다",
      "민수와 지영의 비밀번호가 같고, 회원마다 다른 솔트를 써야 한다"
    ],
    answer: 4,
    explain: "같은 입력은 늘 같은 해시가 되므로 값이 같은 민수와 지영은 비밀번호도 같아요. 솔트를 모두 같게 쓰면 두 값은 여전히 같아요. 회원마다 다른 솔트를 붙여야 같은 비밀번호가 드러나지 않고, 미리 만든 해시 표도 쓸모없어져요. 실제로는 bcrypt처럼 일부러 느린 방식도 함께 써요."
  },
  {
    id: "security-industrial-039", certId: "security-industrial", day: 13, subject: "시스템보안", status: "확인 완료",
    question: "인터넷에 노출된 리눅스 서버의 /etc/ssh/sshd_config에서 PermitRootLogin no와 PasswordAuthentication no를 함께 적용하고 공개키 인증만 허용했다. 이 설정의 직접적인 보안 효과는?",
    code: null,
    choices: [
      "유출된 개인키 파일로 접속하려는 시도까지 비밀번호 재확인으로 막는다",
      "root 계정으로의 직접 원격 접속과 비밀번호 무작위 대입 공격을 동시에 차단한다",
      "SSH 기본 포트를 22번 외의 다른 번호로 자동 변경해 포트 스캔을 숨긴다",
      "서버에 로그인한 일반 사용자가 sudo로 root 권한을 얻는 기능까지 막는다"
    ],
    answer: 2,
    explain: "PermitRootLogin no는 가장 먼저 표적이 되는 root 직접 SSH 로그인을 막고, PasswordAuthentication no는 비밀번호 대입 자체를 거부해 개인키를 가진 사용자만 접속하게 해요. 로컬에서의 sudo 권한 전환이나 개인키 유출 자체를 막는 설정은 아니에요."
  },
  {
    id: "security-industrial-040", certId: "security-industrial", day: 14, subject: "네트워크보안", status: "확인 완료",
    question: "허브(Hub)로 연결된 구형 네트워크에서는 공격자 PC가 무차별 모드(Promiscuous Mode)만 켜도 같은 망의 다른 PC 통신을 엿볼 수 있었지만, 스위치(Switch)로 바꾼 뒤에는 브로드캐스트 외에 남의 유니캐스트 패킷이 보이지 않는다. 그 이유와 스위치 환경에서 보안 장비가 전체 트래픽을 합법적으로 수집하는 방법은?",
    code: null,
    choices: [
      "스위치가 MAC 표로 목적지 포트에만 전달하므로 포트 미러링을 쓴다",
      "스위치가 포트마다 VLAN을 자동 분리하므로 트렁크 포트로 묶어 수집한다",
      "스위치가 MAC 주소를 IP로 변환해 보내므로 라우터의 ARP 표를 복제한다",
      "스위치가 무차별 모드를 자동 차단하므로 보안 장비의 MAC 주소를 위조한다"
    ],
    answer: 1,
    explain: "허브는 들어온 신호를 모든 포트로 복제하지만, 스위치는 MAC 주소 테이블을 학습해 해당 목적지 포트로만 프레임을 보내요. 그래서 IDS 같은 보안 장비가 전체 트래픽을 보려면 스위치에서 트래픽을 복제해 주는 포트 미러링(SPAN)이나 네트워크 TAP을 써야 해요."
  },
  {
    id: "security-industrial-041", certId: "security-industrial", day: 14, subject: "어플리케이션보안", status: "확인 완료",
    question: "비밀번호를 5회 연속 틀리면 계정을 관리자가 풀 때까지 영구 잠그는 정책을 적용했다. 공격자가 모든 직원 아이디에 일부러 틀린 비밀번호를 5번씩 넣어 업무를 마비시키는 문제가 생겼을 때, 무작위 대입 방어와 가용성을 함께 고려한 개선책은?",
    code: null,
    choices: [
      "실패마다 지연 시간을 늘리고 짧은 임시 잠금·CAPTCHA를 결합한다",
      "영구 잠금 기준을 5회에서 10회로만 늘려 관리자가 수동 해제하게 둔다",
      "로그인 실패가 누적되면 해당 계정 대신 서버의 443 포트를 잠시 닫는다",
      "계정 잠금을 끄고 비밀번호 만료 주기만 30일로 단축해 대입을 막는다"
    ],
    answer: 1,
    explain: "영구 잠금은 정상 사용자의 업무를 끊는 서비스 거부(DoS) 공격에 악용될 수 있어요. 실패할수록 대기 시간을 지수적으로 늘리거나 15분 같은 짧은 임시 잠금·추가 인증(CAPTCHA)·IP 속도 제한을 조합하면 대입 속도를 막으면서도 업무 마비를 줄일 수 있어요."
  },
  {
    id: "security-industrial-042", certId: "security-industrial", day: 14, subject: "정보보안일반", status: "확인 완료",
    question: "AES-CBC 모드에서 첫 번째 평문 블록 P1은 초기화 벡터 IV와 XOR된 뒤 암호화된다. 같은 비밀키로 서로 다른 두 메시지를 암호화할 때 매번 새 무작위 IV를 쓰지 않고 같은 IV를 재사용하면 생기는 문제는?",
    code: null,
    choices: [
      "앞부분 평문이 같으면 첫 암호문 블록도 같아져 내용 중복이 드러난다",
      "복호화 시 첫 블록의 XOR이 어긋나 수신자가 원래 메시지를 복원하지 못한다",
      "첫 블록의 암호문만 분석해도 비밀키 전체를 수학적으로 역산할 수 있다",
      "체이닝이 끊겨 두 번째 블록부터는 평문이 암호화되지 않고 그대로 남는다"
    ],
    answer: 1,
    explain: "같은 키와 같은 IV를 쓰면 앞부분이 같은 두 메시지(예: 공통 헤더)의 XOR 결과와 암호문 블록이 동일하게 나와 공격자가 같은 내용임을 알아채요. 그래서 CBC에서는 메시지마다 예측 불가능한 새 IV를 생성해 암호문과 함께 보내야 해요."
  },
  {
    id: "security-industrial-043", certId: "security-industrial", day: 15, subject: "시스템보안", status: "확인 완료",
    question: "새벽 3시, Windows 서버 보안 로그이다. svc_web은 웹 프로그램을 돌리는 서비스 계정이고, 이날 예정된 작업은 없었다. 가장 알맞은 조치는?",
    code: "03:12:04  4720 계정 생성              대상 helper_sys   작업한 계정 svc_web\n03:12:09  4732 로컬 그룹에 추가       대상 helper_sys   그룹 Administrators\n                                      작업한 계정 svc_web",
    choices: [
      "helper_sys를 지우고, svc_web은 서비스 계정이므로 그대로 둔다",
      "svc_web의 비밀번호를 바꾸고, helper_sys는 관리자이므로 그대로 둔다",
      "helper_sys를 잠그고, svc_web이 침해된 경로도 조사한다",
      "두 계정을 그대로 두고, 같은 기록이 또 나오는지 지켜본다"
    ],
    answer: 3,
    explain: "웹 프로그램용 계정이 새벽에 관리자 계정을 만들었다면, 웹 프로그램이 뚫려 그 계정이 악용됐을 가능성이 커요. helper_sys는 다시 들어오려고 만든 뒷문이고 svc_web은 들어온 길이에요. 뒷문만 없애면 같은 길로 또 들어오므로 둘 다 다뤄야 해요."
  },
  {
    id: "security-industrial-044", certId: "security-industrial", day: 15, subject: "네트워크보안", status: "확인 완료",
    question: "외부에서 아래 패킷이 계속 들어오자, 198.51.100.0/24 네트워크의 PC 200대가 모두 응답했다. 응답이 몰려 피해를 보는 주소와, 이 네트워크의 라우터에서 할 대책은?",
    code: "ICMP Echo Request   출발지 203.0.113.9   목적지 198.51.100.255",
    choices: [
      "203.0.113.9, 들어오는 연결 요청에 SYN 쿠키를 쓴다",
      "198.51.100.255, 외부에서 온 브로드캐스트를 전달하지 않는다",
      "198.51.100.255, 들어오는 조각난 패킷을 모두 버린다",
      "203.0.113.9, 외부에서 온 브로드캐스트를 전달하지 않는다"
    ],
    answer: 4,
    explain: "목적지는 /24의 모든 PC에게 가는 브로드캐스트 주소라 200대가 한꺼번에 답해요. 답은 출발지로 가는데, 공격자가 출발지를 피해자 주소인 203.0.113.9로 속였어요. 이것이 Smurf 공격이고, 라우터가 외부에서 온 브로드캐스트를 안으로 넘기지 않으면 증폭에 이용되지 않아요."
  },
  {
    id: "security-industrial-045", certId: "security-industrial", day: 15, subject: "어플리케이션보안", status: "확인 완료",
    question: "웹 사이트가 HTTPS를 지원하지만 사용자가 주소창에 example.com만 치면 브라우저가 처음에는 평문 http://로 접속했다가 리다이렉트된다. 이 첫 평문 요청을 중간자가 가로채 HTTPS로 넘어가지 못하게 막는 다운그레이드 공격을 줄이기 위해 서버가 응답에 추가할 헤더는?",
    code: null,
    choices: [
      "Cache-Control: no-store",
      "Access-Control-Allow-Origin: https://example.com",
      "X-Content-Type-Options: nosniff",
      "Strict-Transport-Security: max-age=31536000"
    ],
    answer: 4,
    explain: "HSTS(Strict-Transport-Security) 헤더를 한 번 받은 브라우저는 max-age 기간 동안 사용자가 http://를 입력해도 서버에 평문 요청을 보내지 않고 내부에서 곧바로 https://로 바꿔 접속해요. 덕분에 중간자의 SSL 스트리핑(다운그레이드) 위험을 크게 줄여요."
  },
  {
    id: "security-industrial-046", certId: "security-industrial", day: 16, subject: "정보보안일반", status: "확인 완료",
    question: "공개키 기반 구조(PKI)에서 만료 전 폐기된 인증서를 확인하는 두 방식인 CRL과 OCSP의 차이로 알맞은 것은?",
    code: null,
    choices: [
      "CRL은 인증 기관이 폐기 사실을 서버에 밀어 주고 OCSP는 주기적으로 받는다",
      "CRL은 전체 목록을 주기적으로 받고 OCSP는 단건을 실시간 조회한다",
      "CRL과 OCSP 모두 서버 인증서 안에 미리 내장되어 오프라인으로만 확인한다",
      "CRL은 단건을 실시간으로 묻고 OCSP는 전체 폐기 목록을 하루 한 번 받는다"
    ],
    answer: 2,
    explain: "CRL(인증서 폐기 목록)은 CA가 주기적으로 갱신하는 목록 전체를 받아 대조하므로 목록이 커지면 부담이 늘고 갱신 주기만큼 시차가 생겨요. OCSP는 해당 인증서의 일련번호만 실시간으로 질의해 최신 폐기 상태를 빠르게 확인해요."
  },
  {
    id: "security-industrial-047", certId: "security-industrial", day: 16, subject: "시스템보안", status: "확인 완료",
    question: "리눅스의 로그 파일 /var/log/audit.log에 새 줄은 계속 쌓여야 하지만, 이미 적힌 줄을 고치거나 파일을 지우지는 못하게 하려고 한다. 알맞은 명령은?",
    code: null,
    choices: [
      "chattr +i /var/log/audit.log",
      "chattr +a /var/log/audit.log",
      "chattr +A /var/log/audit.log",
      "chattr -a /var/log/audit.log"
    ],
    answer: 2,
    explain: "+a(append, 덧붙이기) 속성이 있으면 끝에 새 줄을 붙이는 것만 되고, 고치거나 지울 수는 없어요. +i를 걸면 새 줄도 쌓이지 않아 기록이 멈춰요. 대문자 +A는 파일을 읽은 시각을 적지 않게 할 뿐이고, -a는 보호를 푸는 명령이에요."
  },
  {
    id: "security-industrial-048", certId: "security-industrial", day: 16, subject: "네트워크보안", status: "확인 완료",
    question: "한 층의 물리 스위치 하나에 사내 업무 PC와 방문객용 게스트 PC를 함께 연결해야 한다. 방문객 PC에서 보내는 브로드캐스트나 ARP 스푸핑이 업무 PC에 닿지 않게 분리하는 가장 알맞은 L2 스위치 설정은?",
    code: null,
    choices: [
      "같은 VLAN 1에 두고 스위치 포트 보안(MAC 수 제한)만 켜서 분리한다",
      "같은 VLAN 1에 두고 게스트 PC의 서브넷 마스크만 다르게 설정한다",
      "업무와 게스트를 다른 VLAN으로 나누고 트렁크에 모든 VLAN을 허용한다",
      "업무·게스트 포트를 다른 VLAN으로 나누고 트렁크 허용을 제한한다"
    ],
    answer: 4,
    explain: "VLAN은 같은 물리 스위치 안에서도 브로드캐스트 도메인을 논리적으로 완전히 나눠 다른 VLAN으로 L2 프레임이 넘어가지 못하게 해요. 트렁크 링크에도 필요한 VLAN만 허용 목록으로 제한하면 불필요한 망 노출과 VLAN 호핑 위험을 줄일 수 있어요."
  },
  {
    id: "security-industrial-049", certId: "security-industrial", day: 17, subject: "어플리케이션보안", status: "확인 완료",
    question: "쇼핑몰 웹 서버 앞단에 L4 네트워크 방화벽을 두어 TCP 443 포트만 열어 두었는데도, 정상적인 443 요청 안에 숨긴 SQL 삽입과 XSS 공격이 계속 통과해 들어온다. 이를 추가로 방어하기 위해 도입해야 할 장비와 이유는?",
    code: null,
    choices: [
      "L3 라우터의 ACL로 출발지 포트 443과 SQL 키워드 패킷을 차단한다",
      "L4 방화벽의 상태 기반 검사(Stateful)를 켜서 HTTP 파라미터를 검사한다",
      "웹 방화벽(WAF)으로 복호화된 L7 본문·파라미터 공격을 검사한다",
      "L4 로드 밸런서로 443 트래픽을 여러 웹 서버에 분산해 공격을 막는다"
    ],
    answer: 3,
    explain: "L4 네트워크 방화벽은 IP와 포트 번호까지만 보므로 웹 서비스용 443 포트를 열어 두면 그 안의 HTTP 내용까지는 검사하지 못해요. 웹 방화벽(WAF)은 응용 계층(L7)에서 HTTP 요청의 URI, 파라미터, 쿠키, 본문을 분석해 SQL 삽입이나 XSS 같은 웹 공격을 차단해요."
  },
  {
    id: "security-industrial-050", certId: "security-industrial", day: 17, subject: "정보보안일반", status: "확인 완료",
    question: "세 사고가 각각 가장 직접 해친 보안 요소를 차례로 쓴 것은?",
    code: "(가) 암호화된 노트북을 잃어버렸다. 풀 수 있는 열쇠는 회사에 있지만,\n     그 안의 설계 자료는 다른 곳에 복사본이 없다\n(나) 침입자가 서버의 접속 기록에서 시각만 두 시간 뒤로 바꿔 놓았다\n(다) 퇴사자가 바뀌지 않은 공용 비밀번호로 고객 메일을 읽기만 했다",
    choices: [
      "기밀성, 무결성, 가용성",
      "기밀성, 가용성, 무결성",
      "가용성, 무결성, 기밀성",
      "가용성, 기밀성, 무결성"
    ],
    answer: 3,
    explain: "(가)는 노트북을 주운 사람이 내용을 읽을 수 없지만 회사도 자료를 쓸 수 없게 되어 가용성이 깨졌어요. (나)는 기록이 허락 없이 바뀌어 무결성, (다)는 봐서는 안 되는 사람이 내용을 봐서 기밀성이 깨졌어요. 잃어버렸다고 늘 기밀성 문제인 것은 아니에요."
  },
  {
    id: "security-industrial-051", certId: "security-industrial", day: 17, subject: "시스템보안", status: "확인 완료",
    question: "리눅스 서버 점검 중 /etc/crontab에서 아래 예약 작업을 발견했다. 이 작업이 하루 동안 실행되는 횟수와 첫 두 실행 시각은?",
    code: "15 */4 * * * root /usr/local/bin/sync_agent",
    choices: [
      "하루 6회 — 00:15, 04:15",
      "하루 4회 — 04:15, 08:15",
      "하루 15회 — 00:04, 01:04",
      "하루 24회 — 00:15, 01:15"
    ],
    answer: 1,
    explain: "크론 필드는 왼쪽부터 분 시 일 월 요일이에요. 분이 15, 시가 */4(0시부터 4시간마다: 0, 4, 8, 12, 16, 20시)이므로 하루 총 6회 실행되며 첫 두 시각은 00:15와 04:15예요."
  },
  {
    id: "security-industrial-052", certId: "security-industrial", day: 18, subject: "네트워크보안", status: "확인 완료",
    question: "브라우저가 HTTPS 사이트에 접속할 때 수행하는 TLS 핸드셰이크 과정의 핵심 역할로 가장 알맞은 것은?",
    code: null,
    choices: [
      "서버와 클라이언트의 IP 헤더까지 암호화해 출발지 주소를 숨긴다",
      "클라이언트가 미리 가진 서버 개인키로 통신 세션을 암호화한다",
      "서버 인증서를 검증하고 통신에 쓸 대칭 세션키를 협상한다",
      "서버 인증서로 대칭키를 만든 뒤 HTTP 본문은 서버 공개키로 암호화한다"
    ],
    answer: 3,
    explain: "TLS 핸드셰이크는 신뢰할 수 있는 CA가 서명한 서버 인증서로 서버 신원을 확인한 뒤, ECDHE 같은 키 교환으로 대칭 세션키를 합의해요. 실제 HTTP 본문은 속도가 빠른 대칭키(예: AES-GCM)로 암호화하고, IP 헤더 자체는 라우팅을 위해 평문으로 남아요."
  },
  {
    id: "security-industrial-053", certId: "security-industrial", day: 18, subject: "어플리케이션보안", status: "확인 완료",
    question: "사내 메일 서버(SMTP)가 어느 날 스팸 차단 목록(RBL)에 등록되어 정상 업무 메일까지 반송되기 시작했다. 로그를 보니 외부의 모르는 IP들이 인증 없이 우리 메일 서버를 거쳐 외부 도메인으로 수만 통의 메일을 발송한 흔적이 있다. 원인과 대책으로 알맞은 것은?",
    code: null,
    choices: [
      "메일 위조 — 모든 발송 메일에 DKIM 서명만 추가하고 릴레이는 유지한다",
      "오픈 릴레이 — SMTP AUTH 인증과 허용 내부 IP만 중계한다",
      "오픈 릴레이 — 외부 수신용 TCP 25번 포트까지 모두 차단한다",
      "SPF 설정 누락 — SPF 레코드를 +all로 넓혀 외부 발송을 허용한다"
    ],
    answer: 2,
    explain: "인증 없이 제3자의 외부 발송을 중계해 주는 상태가 오픈 릴레이예요. 외부에서 우리 도메인으로 들어오는 수신 메일은 받되, 외부 도메인으로 나가는 중계(릴레이)는 SMTP AUTH 인증을 통과한 계정이나 인가된 내부 대역에만 허용해야 해요."
  },
  {
    id: "security-industrial-054", certId: "security-industrial", day: 18, subject: "정보보안일반", status: "확인 완료",
    question: "사내 단일 로그인 환경에서 커버로스(Kerberos) 인증을 사용한다. 사용자가 최초 인증을 마친 뒤 여러 업무 서버(메일, 파일 서버 등)에 접속할 때 매번 비밀번호를 다시 보내지 않아도 되는 까닭은?",
    code: null,
    choices: [
      "AS에서 받은 TGT로 TGS에서 서비스 티켓을 발급받아 인증한다",
      "AS가 각 업무 서버에 사용자 비밀번호 해시를 실시간 배포해 인증한다",
      "클라이언트가 접속할 때마다 업무 서버의 공개키 인증서를 새로 발급받는다",
      "TGS가 발급한 TGT를 각 업무 서버에 직접 제시해 바로 인증한다"
    ],
    answer: 1,
    explain: "커버로스는 신뢰할 수 있는 제3자(KDC)의 AS에서 받은 티켓 부여 티켓(TGT)을 TGS에 제출해 필요한 서비스 티켓을 발급받는 구조예요. 비밀번호가 네트워크에 평문으로 흐르지 않고, 유효 시간이 짧은 티켓으로 여러 서비스에 안전하게 인증해요."
  },
  {
    id: "security-industrial-055", certId: "security-industrial", day: 19, subject: "시스템보안", status: "확인 완료",
    question: "리눅스 서버에서 평소 쓰지 않는 TCP 4444 포트가 열려 있다는 경보가 떴다. 어떤 실행 파일이 이 포트를 열고 있는지 확인하기 위해 가장 알맞게 이어지는 점검 절차는?",
    code: null,
    choices: [
      "cat /etc/services로 4444 포트에 매핑된 데몬 이름을 찾아 종료한다",
      "iptables -L로 4444 포트를 연 프로세스의 PID와 실행 경로를 확인한다",
      "ss -tulnp로 PID를 찾고 /proc/<PID>/exe로 실행 경로를 본다",
      "ps -ef로 전체 프로세스를 본 뒤 4444 포트가 적힌 명령줄만 찾는다"
    ],
    answer: 3,
    explain: "ss -tulnp(또는 netstat -tulnp)의 -p 옵션으로 해당 소켓을 연 프로세스의 PID와 이름을 확인하고, /proc/<PID>/exe 심볼릭 링크와 ps 명령으로 실제 실행 파일 위치와 명령행 인자를 추적해야 숨겨진 악성 바이너리를 정확히 특정할 수 있어요."
  },
  {
    id: "security-industrial-056", certId: "security-industrial", day: 19, subject: "네트워크보안", status: "확인 완료",
    question: "사내 PC 두 대(192.168.1.10, 192.168.1.11)가 같은 출발지 포트 51001을 사용해 하나의 공인 IP(203.0.113.5)를 공유하는 PAT(포트 주소 변환) 라우터를 거쳐 외부 웹 서버로 접속한다. 라우터가 두 PC의 응답을 헷갈리지 않고 되돌려 주는 방식과 보안상 부수 효과는?",
    code: null,
    choices: [
      "사설 IP를 공인 IP 1대1로만 바꿔 두 PC는 동시에 접속할 수 없다",
      "포트 번호를 다르게 매핑해 구분하며 표에 없는 외부 접속은 막힌다",
      "두 PC가 같은 포트 51001을 쓰면 뒤의 접속이 앞의 접속을 덮어쓴다",
      "두 PC의 사설 IP를 그대로 인터넷에 내보내 외부에서 직접 접속할 수 있다"
    ],
    answer: 2,
    explain: "PAT(NAPT)는 (사설 IP, 사설 포트)를 (공인 IP, 고유 공인 포트)로 매핑 테이블에 기록해 여러 내부 호스트가 공인 IP 하나를 동시에 쓰게 해요. 매핑 기록이나 별도 포트 포워딩이 없으면 외부에서 내부 사설 IP로 직접 연결을 시작할 수 없어요."
  },
  {
    id: "security-industrial-057", certId: "security-industrial", day: 19, subject: "어플리케이션보안", status: "확인 완료",
    question: "웹 서버가 사용자가 쿠키로 보낸 문자열을 파이썬 pickle.loads()로 바로 복원해 세션 객체로 쓰고 있다. 이 구현의 가장 큰 보안 위험과 알맞은 개선 방법은?",
    code: null,
    choices: [
      "pickle은 크기 문제뿐이므로 쿠키에 HttpOnly와 Secure만 붙이면 안전하다",
      "pickle 데이터를 Base64로 인코딩해 쿠키에 넣으면 역직렬화 변조가 막힌다",
      "임의 코드 실행 위험이 크므로 서명된 JSON 같은 데이터 형식을 쓴다",
      "pickle 문자열에서 eval 단어만 필터링해 제거한 뒤 복원한다"
    ],
    answer: 3,
    explain: "파이썬 pickle은 객체를 복원하는 과정에서 임의의 함수나 명령을 호출할 수 있어, 외부 입력을 그대로 pickle.loads()에 넘기면 원격 코드 실행(안전하지 않은 역직렬화)으로 이어져요. 코드 실행 기능이 없는 JSON 형식을 쓰고 서버 비밀키로 서명(HMAC 등)해 변조를 막아야 해요."
  },
  {
    id: "security-industrial-058", certId: "security-industrial", day: 20, subject: "정보보안일반", status: "확인 완료",
    question: "전자서명에 쓸 해시 함수를 고른다. 해시 값이 같은 두 문서를 찾으려면 평균 약 2¹¹²번은 계산해야 한다는 기준이 있다. 기준을 지키면서 출력이 가장 짧은 것은? (모두 약점이 없는 해시로 본다)",
    code: null,
    choices: [
      "112비트",
      "224비트",
      "160비트",
      "256비트"
    ],
    answer: 2,
    explain: "아무 두 문서나 해시가 같으면 되므로, 필요한 계산은 출력 길이 n의 절반인 약 2^(n/2)번이에요(생일 역설). 224비트면 약 2¹¹²번이라 기준에 맞아요. 112비트는 2⁵⁶번, 160비트는 2⁸⁰번이라 모자라고, 256비트는 2¹²⁸번으로 충분하지만 더 길어요."
  },
  {
    id: "security-industrial-059", certId: "security-industrial", day: 20, subject: "시스템보안", status: "확인 완료",
    question: "팀 계정이 새로 만드는 파일과 디렉터리를 팀 그룹은 읽고 고칠 수 있고, 그 밖의 사용자는 전혀 쓰지 못하게 하려고 한다. 알맞은 umask는?",
    code: null,
    choices: [
      "002",
      "007",
      "027",
      "077"
    ],
    answer: 2,
    explain: "일반 파일은 666, 디렉터리는 777에서 umask에 적은 권한을 빼요. 007이면 파일은 660, 디렉터리는 770이 되어 그룹까지만 쓸 수 있어요. 002는 다른 사용자에게 읽기가 남고, 027은 그룹이 고칠 수 없으며, 077은 그룹도 아예 막아요."
  },
  {
    id: "security-industrial-060", certId: "security-industrial", day: 20, subject: "어플리케이션보안", status: "확인 완료",
    question: "운영 중인 웹 서비스에서 잘못된 입력이 들어오자 브라우저 화면에 데이터베이스 종류, 테이블 이름, SQL 문장, 내부 파일 경로가 담긴 상세 스택 트레이스가 그대로 출력되었다. 가장 알맞은 수정 방법은?",
    code: null,
    choices: [
      "오류 응답의 HTTP 상태 코드만 500에서 200으로 바꿔 노출을 줄인다",
      "상세 스택 트레이스는 관리자 외에 모든 로그인 회원에게만 보여 준다",
      "스택 트레이스를 HTML 주석으로 숨겨 브라우저 화면에만 안 보이게 한다",
      "화면에는 일반 안내만 보이고 추적용 기록은 서버 로그에만 남긴다"
    ],
    answer: 4,
    explain: "상세 오류 메시지에는 DB 구조, 프레임워크 버전, 파일 경로처럼 다음 공격에 바로 쓰이는 내부 정보가 담겨요. 사용자에게는 원인 파악에 필요한 최소한의 일반 안내와 추적 코드만 보여 주고, 디버깅용 스택 트레이스는 접근이 통제된 서버 로그에만 남겨야 해요."
  }
];
