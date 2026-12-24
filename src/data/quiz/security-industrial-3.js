// 21~30일 차 (난이도 상). 직접 만든 문제예요. 칸 설명은 index.js에 있어요.
// 검증(정답을 가리고 풀기, 해설 확인)을 통과하면 status를 "확인 완료"로 바꿔요.
export default [
  {
    id: "security-industrial-061", certId: "security-industrial", day: 21, subject: "시스템보안", status: "확인 완료",
    question: "리눅스 서버의 디렉터리와 파일 권한이 아래와 같다. 일반 사용자 bob(기본 그룹 dev, root 아님)이 /shared/doc.txt에 대해 수행할 수 있는 작업을 모두 고른 것은?",
    code: "drwxrwxrwt  root  root  /shared\n-rw-rw-r--  alice dev   /shared/doc.txt",
    choices: [
      "읽기와 내용 수정 가능 (파일 삭제는 불가)",
      "읽기만 가능 (내용 수정과 파일 삭제는 불가)",
      "읽기와 파일 삭제 가능 (내용 수정은 불가)",
      "읽기, 내용 수정, 파일 삭제 모두 가능"
    ],
    answer: 1,
    explain: "bob은 파일의 소유 그룹 dev에 속하고 그룹 권한이 rw-이므로 파일을 읽고 내용을 수정할 수 있어요. 하지만 파일 삭제는 디렉터리 권한에 좌우되며 /shared에 Sticky Bit(t)가 걸려 있어 파일 소유자(alice), 디렉터리 소유자(root), root만 삭제할 수 있으므로 bob은 지울 수 없어요."
  },
  {
    id: "security-industrial-062", certId: "security-industrial", day: 21, subject: "네트워크보안", status: "확인 완료",
    question: "리눅스 서버의 iptables INPUT 체인 규칙이 위에서 아래 순서대로 설정되어 있다(기본 정책 DROP). 아래 세 패킷이 도착했을 때 각각 허용(ACCEPT)인지 차단(DROP)인지 차례로 짝지은 것은?",
    code: "규칙 A: -m conntrack --ctstate ESTABLISHED,RELATED -j ACCEPT\n규칙 B: -p tcp -s 192.168.10.0/24 --dport 22 -j ACCEPT\n규칙 C: -p tcp --dport 22 -j DROP\n규칙 D: -p tcp --dport 443 -j ACCEPT\n\n패킷 (가): 198.51.100.9 → 서버 (내부에서 먼저 연 연결의 응답 패킷, ESTABLISHED)\n패킷 (나): 192.168.10.25 → 서버 TCP 22 (신규 연결, NEW)\n패킷 (다): 198.51.100.9 → 서버 TCP 22 (신규 연결, NEW)",
    choices: [
      "(가) ACCEPT, (나) ACCEPT, (다) DROP",
      "(가) ACCEPT, (나) DROP, (다) DROP",
      "(가) ACCEPT, (나) ACCEPT, (다) ACCEPT",
      "(가) DROP, (나) ACCEPT, (다) DROP"
    ],
    answer: 1,
    explain: "패킷 (가)는 이미 수립된 연결의 응답이므로 맨 위의 규칙 A에 바로 걸려 ACCEPT돼요. 패킷 (나)는 출발지가 192.168.10.0/24에 속해 규칙 B에서 ACCEPT되고, 패킷 (다)는 규칙 B에 맞지 않아 다음 규칙 C에서 DROP돼요."
  },
  {
    id: "security-industrial-063", certId: "security-industrial", day: 21, subject: "어플리케이션보안", status: "확인 완료",
    question: "웹 서버의 HTTP 응답 보안 헤더가 아래와 같이 설정되어 있다. 이 설정만으로 방어하기 어려운 공격과, 추가로 보완해야 할 헤더로 알맞은 것은?",
    code: "Strict-Transport-Security: max-age=31536000\nContent-Security-Policy: script-src 'self'\nX-Content-Type-Options: nosniff",
    choices: [
      "인라인 XSS — Content-Security-Policy에 default-src * 추가",
      "프로토콜 다운그레이드 — Referrer-Policy: no-referrer 헤더 추가",
      "클릭재킹 — X-Frame-Options: DENY나 frame-ancestors 추가",
      "MIME 타입 혼동 — Strict-Transport-Security에 preload 추가"
    ],
    answer: 3,
    explain: "HSTS는 다운그레이드를, script-src 'self'는 인라인 스크립트 실행을, nosniff는 MIME 스니핑을 막아 주지만, 다른 사이트가 우리 페이지를 투명 <iframe> 안에 끼워 넣어 클릭을 유도하는 클릭재킹 방지 설정(X-Frame-Options나 CSP frame-ancestors)이 빠져 있어요."
  },
  {
    id: "security-industrial-064", certId: "security-industrial", day: 22, subject: "정보보안일반", status: "확인 완료",
    question: "통신 패킷의 기밀성(암호화)과 무결성(MAC)을 함께 보장하려고 한다. '평문에 MAC을 먼저 붙인 뒤 암호화(MAC-then-Encrypt)'하는 옛 방식보다 '암호화한 결과에 MAC을 붙이는 방식(Encrypt-then-MAC)'이나 AES-GCM 같은 인증 암호화(AEAD)가 선호되는 핵심 까닭은?",
    code: null,
    choices: [
      "복호화 전에 변조를 걸러 패딩 오라클 같은 복호화 공격을 막는다",
      "평문에 MAC을 붙이는 방식보다 암호문 길이가 항상 절반으로 줄어든다",
      "수신자가 MAC 검증 없이도 복호화 패딩 값만으로 위변조를 알 수 있다",
      "평문 해시와 암호화에 같은 대칭키를 재사용해도 키 노출 위험이 없다"
    ],
    answer: 1,
    explain: "MAC-then-Encrypt는 변조 여부를 알려면 먼저 복호화를 수행해야 하므로, 복호화 과정에서 패딩 오류 여부 등을 관찰하는 패딩 오라클 공격에 노출될 수 있어요. Encrypt-then-MAC과 AES-GCM(AEAD)은 암호문 자체의 인증 태그를 복호화 전에 검증해 변조된 패킷을 즉시 폐기해요."
  },
  {
    id: "security-industrial-065", certId: "security-industrial", day: 22, subject: "시스템보안", status: "확인 완료",
    question: "침해 사고 조사 중 리눅스 서버의 세 로그에서 아래 흔적이 시간순으로 발견되었다. 최초 침입 경로와 공격자가 확보한 지속성 수단을 바르게 연결한 것은?",
    code: "14:02:11 [웹 접근 로그] POST /upload/profile  200  (파일: avatar.php)\n14:02:45 [웹 접근 로그] GET  /uploads/avatar.php?c=id  200\n14:04:10 [파일 변경 로그] /var/spool/cron/crontabs/www-data 생성됨",
    choices: [
      "SQL 삽입으로 DB 관리자 권한 획득 — 방화벽 규칙 삭제로 지속성 확보",
      "DNS 영역 전송으로 계정 탈취 — SetUID 셸 복사로 지속성 확보",
      "SSH 비밀번호 대입으로 침입 — /etc/passwd 변조로 지속성 확보",
      "파일 업로드 취약점으로 웹셸 실행 — 크론탭 등록으로 지속성 확보"
    ],
    answer: 4,
    explain: "14:02:11에 업로드된 avatar.php가 34초 뒤 웹 공개 경로 /uploads/에서 직접 실행(웹셸)되어 명령 실행 권한을 얻었고, 약 1분 반 뒤 웹 서버 계정(www-data)의 크론탭을 생성해 재부팅이나 웹셸 삭제 뒤에도 다시 접속할 지속성 통로를 심었어요."
  },
  {
    id: "security-industrial-066", certId: "security-industrial", day: 22, subject: "네트워크보안", status: "확인 완료",
    question: "네트워크 센서에서 10초 동안 수집된 두 패킷 요약 (가)와 (나)의 특징을 비교해 각각에 해당하는 공격 유형을 바르게 짝지은 것은?",
    code: "패킷 묶음 (가): 출발지 IP 1개(198.51.100.7), 목적지 IP 1개(우리 서버),\n                목적지 포트 1~1024번 순차 증가, TCP SYN 패킷 1,024건\n패킷 묶음 (나): 출발지 IP 3,500개(무작위 분산), 목적지 IP 1개(우리 서버),\n                목적지 포트 443번 단일 고정, TCP SYN 패킷 90,000건(후속 ACK 없음)",
    choices: [
      "(가) 포트 스캔, (나) HTTP Slowloris 공격",
      "(가) 포트 스캔, (나) SYN 플러딩",
      "(가) SYN 플러딩, (나) 포트 스캔",
      "(가) ARP 스푸핑, (나) DNS 증폭 공격"
    ],
    answer: 2,
    explain: "(가)는 단일 출발지가 목적지 포트 번호를 1부터 차례로 훑으며 열린 서비스를 찾는 포트 스캔이에요. (나)는 수많은 위조·분산 출발지가 단일 서비스 포트(443)에 ACK 없는 대량 SYN을 쏟아부어 연결 대기열을 고갈시키는 SYN 플러딩이에요."
  },
  {
    id: "security-industrial-067", certId: "security-industrial", day: 23, subject: "어플리케이션보안", status: "확인 완료",
    question: "웹 서비스가 로그인 토큰으로 서명된 JWT(헤더.페이로드.서명)를 발급한다. 페이로드 JSON {\"sub\":\"user1\",\"role\":\"guest\"}를 Base64URL로 인코딩해 토큰에 넣었을 때의 보안 특성과 서버 검증 원칙으로 옳은 것은?",
    code: null,
    choices: [
      "페이로드는 비밀키로 암호화되어 읽을 수 없고 헤더의 alg대로 검증한다",
      "서명 알고리즘을 none으로 두더라도 HTTPS 구간이면 위변조가 막힌다",
      "페이로드는 누구나 디코딩해 볼 수 있어 기밀을 빼고 알고리즘을 고정 검증한다",
      "페이로드를 Base64URL로 감싸면 클라이언트에서 변조해도 서명이 자동 갱신된다"
    ],
    answer: 3,
    explain: "일반적인 JWS 형태의 JWT는 Base64URL 인코딩만 쓰므로 토큰을 가진 누구나 페이로드 내용을 그대로 읽을 수 있어 비밀번호 같은 기밀 정보를 넣으면 안 돼요. 또 공격자가 헤더를 alg: none이나 다른 알고리즘으로 바꿔치기하는 것을 막으려면 서버가 기대하는 알고리즘을 코드에 고정해 서명을 검증해야 해요."
  },
  {
    id: "security-industrial-068", certId: "security-industrial", day: 23, subject: "정보보안일반", status: "확인 완료",
    question: "RSA 공개키 암호에서 두 소수 p = 3, q = 11, 공개 지수 e = 7로 정했다. 공개 모듈러스 n, 개인 지수 d(1 < d < φ(n)), 그리고 평문 M = 2를 암호화한 암호문 C = M^e mod n을 차례로 쓴 것은?",
    code: null,
    choices: [
      "n = 20, d = 3, C = 29",
      "n = 33, d = 7, C = 29",
      "n = 33, d = 3, C = 14",
      "n = 33, d = 3, C = 29"
    ],
    answer: 4,
    explain: "n = 3 × 11 = 33이고 φ(n) = 2 × 10 = 20이에요. 7 × d ≡ 1 (mod 20)을 만족하는 d는 3(21 mod 20 = 1)이에요. 평문 2를 암호화하면 2⁷ mod 33 = 128 mod 33 = 29이고, 29³ mod 33 = 2로 원래 평문이 복원돼요."
  },
  {
    id: "security-industrial-069", certId: "security-industrial", day: 23, subject: "시스템보안", status: "확인 완료",
    question: "리눅스 협업 폴더 /srv/team의 권한이 drwxrws---(2770), 소유자 root, 소유 그룹 dev이다. 기본 그룹이 alice이면서 보조 그룹 dev에 속한 사용자 alice(umask 027)가 /srv/team/spec.txt 파일을 새로 만들었을 때, 이 파일의 소유 그룹과 8진수 권한은?",
    code: null,
    choices: [
      "소유 그룹 dev, 권한 750",
      "소유 그룹 alice, 권한 640",
      "소유 그룹 root, 권한 660",
      "소유 그룹 dev, 권한 640"
    ],
    answer: 4,
    explain: "디렉터리의 그룹 실행 자리에 s(SetGID, 2xxx)가 설정되어 있으면 그 안에 새로 생성되는 파일은 작성자의 기본 그룹(alice) 대신 디렉터리의 소유 그룹(dev)을 자동으로 상속해요. 일반 파일 기본 권한 666에 umask 027을 빼면 640이 돼요."
  },
  {
    id: "security-industrial-070", certId: "security-industrial", day: 24, subject: "네트워크보안", status: "확인 완료",
    question: "사내 부서 세 곳(10.20.0.0/24, 10.20.1.0/24, 10.20.2.0/24)의 PC에만 내부 관리 서버 접속을 허용해야 한다. 관리자가 규칙을 한 줄로 줄이려고 10.20.0.0/22를 허용했을 때 함께 열려 버리는 의도치 않은 네트워크 대역은?",
    code: null,
    choices: [
      "10.19.255.0/24",
      "10.20.3.0/24",
      "10.20.4.0/24",
      "의도치 않게 열리는 대역은 없다"
    ],
    answer: 2,
    explain: "/22는 세 번째 옥텟을 4개씩 묶으므로 10.20.0.0/22는 10.20.0.0/24, 10.20.1.0/24, 10.20.2.0/24뿐 아니라 네 번째 대역인 10.20.3.0/24까지 포함해요. 3개의 /24를 누출 없이 표현하려면 /23(0~1)과 /24(2) 두 줄로 나누어 써야 해요."
  },
  {
    id: "security-industrial-071", certId: "security-industrial", day: 24, subject: "어플리케이션보안", status: "확인 완료",
    question: "상품 목록 API가 사용자가 고른 sort 값으로 정렬한다. 일반 WHERE 조건에는 매개변수화 쿼리(?)를 적용했지만 ORDER BY 뒤의 열 이름에는 ? 바인딩을 쓸 수 없어 문자열을 이어 붙였다가 SQL 삽입 취약점이 생겼다. 가장 안전한 수정 방법은?",
    code: "# 취약 코드:\nsql = f\"SELECT name, price FROM items WHERE category = ? ORDER BY {sort}\"",
    choices: [
      "ORDER BY ?처럼 정렬 열 이름도 일반 값과 동일하게 매개변수 바인딩한다",
      "허용된 정렬 열 사전에 있는 값만 매핑하고 나머지는 기본값으로 고정한다",
      "sort 문자열에서 작은따옴표(')만 이스케이프한 뒤 쿼리에 이어 붙인다",
      "sort 문자열에서 세미콜론(;)과 주석(--)만 제거한 뒤 이어 붙인다"
    ],
    answer: 2,
    explain: "SQL 매개변수 바인딩은 값(리터럴)에만 동작하고 열 이름·테이블 이름·ASC/DESC 같은 식별자에는 쓸 수 없어요. 따라서 동적 정렬이 필요하면 서버에 미리 정의한 화이트리스트 사전에 있는 값만 골라 쓰고, 그 외 입력은 안전한 기본 열로 고정해야 SQL 삽입을 완전히 막아요."
  },
  {
    id: "security-industrial-072", certId: "security-industrial", day: 24, subject: "정보보안일반", status: "확인 완료",
    question: "유출된 해시를 풀려는 공격자는 빠른 해시를 1초에 10억 번 계산한다. 지금은 숫자 8자리 비밀번호를 빠른 해시로 저장한다. 두 대책 가운데 모든 조합을 대입하는 데 더 오래 걸리는 것과 그 시간은?",
    code: "대책 A   빠른 해시를 그대로 쓰고, 숫자를 10자리로 늘린다\n대책 B   숫자 8자리를 그대로 쓰고, 1초에 1만 번만 계산되는 느린 해시로 바꾼다",
    choices: [
      "대책 A, 10,000초",
      "대책 B, 10,000초",
      "대책 A, 100초",
      "대책 B, 1,000초"
    ],
    answer: 2,
    explain: "A는 10¹⁰가지를 1초에 10⁹번 대입하니 10초면 끝나요. B는 10⁸가지를 1초에 10⁴번만 대입하니 10,000초가 걸려요. 그래도 세 시간이 안 되므로, bcrypt 같은 느린 해시에 더해 글자 종류와 길이도 함께 늘려야 해요."
  },
  {
    id: "security-industrial-073", certId: "security-industrial", day: 25, subject: "시스템보안", status: "확인 완료",
    question: "Windows 도메인 멤버 서버의 보안 로그에 아래 세 이벤트가 연속으로 남았다. 이 흐름을 가장 정확하게 해석한 것은?",
    code: "22:10:01  이벤트 4624 (로그온 성공, 유형 3 네트워크) : 계정 admin_ops, 출발지 10.1.5.22\n22:10:01  이벤트 4672 (새 로그온에 특수 권한 할당)    : 계정 admin_ops (SeDebugPrivilege 등)\n22:10:04  이벤트 4688 (새 프로세스 생성)              : 부모 services.exe → 자식 cmd.exe /c powershell ...",
    choices: [
      "services.exe가 부모 프로세스이므로 정상 Windows 예약 업데이트가 돌았다",
      "4672는 관리자 권한 거절 이벤트이므로 공격자의 셸 실행이 차단되었다",
      "내부 호스트에서 관리자 원격 로그온 뒤 서비스를 거쳐 셸 명령을 실행했다",
      "유형 3 로그온은 콘솔 직접 로그인이라 내부 직원이 화면에서 작업한 기록이다"
    ],
    answer: 3,
    explain: "로그온 유형 3은 SMB·원격 관리 같은 네트워크 로그온이고, 4672는 관리자급 특수 권한이 부여됐음을 뜻해요. 이어서 3초 만에 services.exe 아래에서 cmd.exe와 powershell이 실행된 것은 원격 명령 실행(내부 확산)의 전형적인 징후라 출발지 10.1.5.22의 침해 여부도 함께 확인해야 해요."
  },
  {
    id: "security-industrial-074", certId: "security-industrial", day: 25, subject: "네트워크보안", status: "확인 완료",
    question: "침입 탐지 시스템(IDS)에 적용할 두 규칙 세트 A와 B를 같은 시험 트래픽(실제 공격 100건, 정상 통신 10,000건)으로 평가한 결과가 아래와 같다. 두 규칙의 탐지율(재현율)과 오탐률(FPR)을 바르게 계산한 것은?",
    code: "규칙 A: TP = 90, FN = 10, FP = 200, TN = 9,800\n규칙 B: TP = 85, FN = 15, FP = 10,  TN = 9,990",
    choices: [
      "규칙 A: 탐지율 90% · 오탐률 2.0% / 규칙 B: 탐지율 85% · 오탐률 0.1%",
      "규칙 A: 탐지율 31% · 오탐률 2.0% / 규칙 B: 탐지율 89% · 오탐률 0.1%",
      "규칙 A: 탐지율 98% · 오탐률 10.0% / 규칙 B: 탐지율 99.9% · 오탐률 15.0%",
      "규칙 A: 탐지율 90% · 오탐률 20.0% / 규칙 B: 탐지율 85% · 오탐률 1.0%"
    ],
    answer: 1,
    explain: "탐지율(TPR)은 TP ÷ (TP + FN)이라 규칙 A는 90%, 규칙 B는 85%예요. 오탐률(FPR)은 정상 중 잘못 경보한 비율 FP ÷ (FP + TN)이라 규칙 A는 200 ÷ 10,000 = 2.0%, 규칙 B는 10 ÷ 10,000 = 0.1%예요. 실무에서는 오탐 건수(200건 vs 10건)와 관제 인력 부담을 함께 따져 정책을 골라요."
  },
  {
    id: "security-industrial-075", certId: "security-industrial", day: 25, subject: "어플리케이션보안", status: "확인 완료",
    question: "웹 서버가 로그인 성공 시 아래 Set-Cookie 헤더로 세션 쿠키를 내려주고 있다. 이 설정만으로 막을 수 있는 공격과, 여전히 남아 있는 위험 두 가지를 바르게 짝지은 것은?",
    code: "Set-Cookie: sid=9f8a7b6c; Path=/; HttpOnly",
    choices: [
      "CSRF 요청 위조는 막지만 XSS 쿠키 탈취와 HTTP 평문 노출 위험이 남는다",
      "XSS 쿠키 탈취와 CSRF는 막지만 HTTP 평문 전송 노출 위험만 남는다",
      "평문 네트워크 스니핑은 막지만 XSS 쿠키 탈취와 CSRF 요청 위조 위험이 남는다",
      "XSS 쿠키 탈취는 막지만 평문 전송 노출과 CSRF 자동 전송 위험이 남는다"
    ],
    answer: 4,
    explain: "HttpOnly 덕분에 자바스크립트(document.cookie)로 세션 값을 읽어 가는 것은 막아요. 하지만 Secure 속성이 없어 HTTP 요청에 쿠키가 평문으로 실릴 수 있고, SameSite 속성(및 CSRF 토큰)이 없어 외부 사이트발 요청에 쿠키가 함께 실릴 위험이 남아요."
  },
  {
    id: "security-industrial-076", certId: "security-industrial", day: 26, subject: "정보보안일반", status: "확인 완료",
    question: "블록 크기가 16바이트인 AES-CBC 모드에서 표준 패딩 방식(PKCS#7)을 사용한다. 평문의 길이가 (가) 20바이트일 때와 (나) 32바이트일 때, 패딩을 붙인 뒤의 최종 암호문 길이를 차례로 쓴 것은? (IV 길이는 제외)",
    code: null,
    choices: [
      "(가) 32바이트, (나) 48바이트",
      "(가) 20바이트, (나) 32바이트",
      "(가) 24바이트, (나) 40바이트",
      "(가) 32바이트, (나) 32바이트"
    ],
    answer: 1,
    explain: "PKCS#7 패딩은 마지막 바이트의 값을 보고 패딩 길이를 판단하므로 항상 1~16바이트의 패딩을 붙여요. 20바이트는 다음 16의 배수인 32바이트(12바이트 패딩)가 되고, 이미 16의 배수인 32바이트도 패딩과 원래 데이터를 구별하기 위해 16바이트 한 블록을 통째로 더해 48바이트가 돼요."
  },
  {
    id: "security-industrial-077", certId: "security-industrial", day: 26, subject: "시스템보안", status: "확인 완료",
    question: "외부에 공개되는 웹 앱 컨테이너가 뚫렸을 때 호스트 침해와 악성 파일 설치 피해를 최소화하려고 한다. 아래 네 설정 중 보안 강화 효과가 가장 높은 조합은?",
    code: null,
    choices: [
      "root 실행 + 읽기 전용 루트 파일시스템 + --network=host 적용",
      "일반 사용자 실행 + 쓰기 가능 루트 파일시스템 + 기본 Capability 유지",
      "비루트 실행 + 읽기 전용 루트 파일시스템 + --cap-drop=ALL 적용",
      "일반 사용자 실행 + 읽기 전용 루트 파일시스템 + 호스트 / 마운트"
    ],
    answer: 3,
    explain: "컨테이너를 비루트 사용자로 돌리고 루트 파일시스템을 읽기 전용으로 잠그면 침입자가 컨테이너 안에 악성 바이너리나 웹셸을 쓰기 어려워요. 여기에 --cap-drop=ALL로 불필요한 커널 특권까지 떼어 내면 컨테이너 탈출 위험을 여러 겹으로 줄일 수 있어요."
  },
  {
    id: "security-industrial-078", certId: "security-industrial", day: 26, subject: "네트워크보안", status: "확인 완료",
    question: "IPsec ESP 패킷이 가정이나 지사의 NAT(PAT) 공유기를 통과할 때 연결이 끊어지는 문제가 생겼다. 그 원인과 해결 방식으로 알맞은 것은?",
    code: null,
    choices: [
      "전송 모드를 터널 모드로 바꾸면 내부 포트가 드러나 NAT를 바로 통과한다",
      "포트 헤더가 암호화돼 NAT 변환이 깨지므로 UDP 4500(NAT-T)로 감싼다",
      "ESP 대신 AH 프로토콜로 바꾸면 포트와 IP 주소가 변환되어 NAT를 통과한다",
      "IKE 협상 포트인 UDP 500만 방화벽에서 열면 ESP 패킷도 NAT를 통과한다"
    ],
    answer: 2,
    explain: "NAT(PAT) 장비는 내부 호스트를 구별하려 TCP/UDP 포트 번호를 고쳐 쓰는데, ESP는 IP 페이로드 전체(전송 계층 포트 포함)를 암호화해 버려 포트 변환이 불가능해요. NAT-T는 ESP 바깥에 UDP 4500 헤더를 한 겹 더 씌워 NAT 장비가 정상적으로 포트를 변환하도록 도와요."
  },
  {
    id: "security-industrial-079", certId: "security-industrial", day: 27, subject: "어플리케이션보안", status: "확인 완료",
    question: "메일 포워딩 서버를 거쳐 도착한 메일의 인증 결과가 아래와 같다. example.com의 DMARC 정책이 p=reject일 때 이 메일의 DMARC 최종 판정은?",
    code: "화면에 보이는 발신자(From) : notice@example.com\nSPF 결과                    : fail (포워딩 서버 IP가 example.com SPF에 없음)\nDKIM 결과                   : pass (서명 도메인 d=example.com, 본문·헤더 변조 없음)",
    choices: [
      "SPF 실패 시 정책이 완화되어 reject 대신 none으로 기록만 남는다",
      "SPF와 DKIM이 모두 통과해야 하므로 격리(quarantine)로 낮춰 처리된다",
      "DKIM이 통과하고 서명 도메인이 From과 정렬되므로 DMARC는 통과(pass)한다",
      "SPF가 실패했으므로 DMARC도 실패해 메일이 거부(reject)된다"
    ],
    answer: 3,
    explain: "DMARC는 SPF와 DKIM 중 **어느 하나라도** 통과하면서 From 도메인과 일치(정렬)하면 통과(pass)로 판정해요(OR 조건). 메일 포워딩에서는 발신 IP가 바뀌어 SPF가 깨지기 쉬우므로, 메일 본문과 헤더에 붙는 DKIM 서명이 살아 있으면 정상 메일이 거부되지 않아요."
  },
  {
    id: "security-industrial-080", certId: "security-industrial", day: 27, subject: "정보보안일반", status: "확인 완료",
    question: "웹 서버에 공인 기관에서 새로 발급받은 TLS 인증서를 설치했는데, 일부 브라우저와 모바일 기기에서 '신뢰할 수 없는 인증서' 오류가 났다. 점검해 보니 서버 인증서 자체는 정상이고 루트 CA도 기기에 기본 탑재되어 있었다. 가장 흔한 원인과 조치는?",
    code: null,
    choices: [
      "서버 인증서의 공개키를 브라우저 신뢰 저장소에 직접 등록해야 해결된다",
      "서버 인증서와 함께 최상위 루트 CA의 개인키까지 번들로 묶어 전송한다",
      "OCSP 스테이플링을 끄면 클라이언트가 체인 검증 없이 인증서를 신뢰한다",
      "중간 CA 인증서 체인이 누락되었으므로 전체 체인을 함께 전송하게 설정한다"
    ],
    answer: 4,
    explain: "기기에는 최상위 루트 CA 인증서만 들어 있고, 서버 인증서는 보통 중간 CA가 서명해요. 웹 서버가 중간 CA 인증서를 빠뜨리면 클라이언트가 루트 CA까지 이어지는 신뢰 사슬(체인)을 완성하지 못해 검증에 실패하므로, 중간 인증서를 포함한 전체 체인(fullchain)을 함께 전송해야 해요."
  },
  {
    id: "security-industrial-081", certId: "security-industrial", day: 27, subject: "시스템보안", status: "확인 완료",
    question: "매주 일요일 밤 전체 백업을 하고 월~토요일 밤마다 백업을 수행한다. 목요일 오전에 디스크 장애가 발생해 수요일 밤 시점으로 복구하려 한다. (가) 매일 증분(Incremental) 백업을 했을 때와 (나) 매일 차등(Differential) 백업을 했을 때, 복구에 순서대로 적용해야 하는 백업 세트의 개수는?",
    code: null,
    choices: [
      "(가) 4개, (나) 2개",
      "(가) 2개, (나) 4개",
      "(가) 4개, (나) 4개",
      "(가) 3개, (나) 3개"
    ],
    answer: 1,
    explain: "증분 백업은 직전 백업 이후 바뀐 부분만 저장하므로 일요일 전체 + 월·화·수요일 증분 총 4개를 차례로 모두 복원해야 해요. 차등 백업은 마지막 전체 백업(일요일) 이후 누적 변경분을 저장하므로 일요일 전체 + 수요일 차등 딱 2개만으로 복원이 끝나요."
  },
  {
    id: "security-industrial-082", certId: "security-industrial", day: 28, subject: "네트워크보안", status: "확인 완료",
    question: "DNS 캐시 포이즈닝 공격자는 정상 응답보다 먼저 위조 응답을 넣기 위해 질의의 16비트 트랜잭션 ID(65,536가지)를 맞혀야 한다. 여기에 DNS 리졸버가 질의마다 16,384개(2¹⁴)의 임시 출발지 포트 중 하나를 무작위로 고르는 소스 포트 무작위화까지 적용하면, 공격자가 한 번에 맞혀야 할 전체 조합 수는?",
    code: null,
    choices: [
      "2¹⁶ = 65,536가지 그대로 변화 없음",
      "2¹⁶ + 2¹⁴ = 81,920가지",
      "2² = 4가지",
      "2³⁰ (약 10억 7천만)가지"
    ],
    answer: 4,
    explain: "공격자는 트랜잭션 ID(2¹⁶)와 출발지 포트 번호(2¹⁴)를 **동시에** 맞혀야 하므로 전체 경우의 수는 더하기가 아니라 곱하기인 2¹⁶ × 2¹⁴ = 2³⁰가지로 16,384배 늘어나요. 이처럼 독립적인 무작위 요소를 곱으로 결합해 추측 난이도를 크게 높여요."
  },
  {
    id: "security-industrial-083", certId: "security-industrial", day: 28, subject: "어플리케이션보안", status: "확인 완료",
    question: "API 서버가 여러 외부 프런트엔드 도메인을 지원하려고, 요청의 Origin 헤더 값을 그대로 Access-Control-Allow-Origin에 복사해 돌려주면서 Access-Control-Allow-Credentials: true까지 함께 응답했다. 이 설정의 치명적인 보안 위험과 올바른 수정은?",
    code: null,
    choices: [
      "Access-Control-Allow-Origin을 *로 바꾸고 Credentials: true를 유지한다",
      "Credentials: true는 쿠키가 아닌 Authorization 헤더만 허용하므로 안전하다",
      "출처 비교는 브라우저가 자동 차단하므로 서버가 Origin을 검증할 필요는 없다",
      "쿠키가 실린 응답이 외부 출처에 노출되므로 허용 출처 화이트리스트만 쓴다"
    ],
    answer: 4,
    explain: "요청 Origin을 검증 없이 그대로 반사하고 Credentials: true를 함께 주면, 악성 사이트의 스크립트가 피해자의 세션 쿠키를 실어 API를 호출한 뒤 응답 본문(개인정보·토큰 등)까지 읽어 갈 수 있어요. 반드시 서버에 등록된 허용 출처 목록과 정확히 비교해 일치할 때만 해당 Origin을 내려줘야 해요."
  },
  {
    id: "security-industrial-084", certId: "security-industrial", day: 28, subject: "정보보안일반", status: "확인 완료",
    question: "어떤 파일의 첫 3바이트를 고정된 1바이트 키 K로 각각 XOR 암호화했더니 암호문이 0x7B, 0x78, 0x79가 되었다. 원래 첫 번째 평문 바이트가 0x41(문자 'A')임을 알고 있을 때, 키 K와 나머지 두 평문 바이트를 차례로 구한 것은?",
    code: null,
    choices: [
      "K = 0x3A, 평문 0x43, 0x42",
      "K = 0x3A, 평문 0x42, 0x43",
      "K = 0x2A, 평문 0x52, 0x53",
      "K = 0x41, 평문 0x39, 0x38"
    ],
    answer: 2,
    explain: "XOR은 같은 값을 두 번 연산하면 원래대로 돌아오므로 K = 0x41 ^ 0x7B = 0x3A예요. 이 키를 뒤의 두 바이트에 다시 XOR하면 0x78 ^ 0x3A = 0x42('B'), 0x79 ^ 0x3A = 0x43('C')가 복원돼요. 고정 키 XOR은 평문 1바이트만 알아도 전체가 풀려요."
  },
  {
    id: "security-industrial-085", certId: "security-industrial", day: 29, subject: "시스템보안", status: "확인 완료",
    question: "AWS 계정 안의 직원 역할 analyst에게 붙은 IAM 정책에는 finance-logs S3 버킷의 읽기(s3:GetObject)가 Allow로 되어 있다. 동시에 finance-logs 버킷 정책에는 사내 VPN IP 외의 모든 요청에 대해 s3:GetObject를 Deny로 막아 두었다. analyst가 외부 카페 IP에서 파일을 읽으려 할 때의 결과와 근거는?",
    code: null,
    choices: [
      "IAM 정책과 버킷 정책이 충돌하면 더 최근에 수정된 정책이 우선 적용된다",
      "S3 버킷 정책은 익명 사용자에게만 적용되므로 로그인한 analyst는 허용된다",
      "명시적 거부(Explicit Deny)는 모든 허용(Allow)보다 우선하므로 접근이 거부된다",
      "IAM 정책에 Allow가 있으므로 외부 카페에서도 파일을 읽을 수 있다"
    ],
    answer: 3,
    explain: "AWS 권한 평가에서는 어떤 정책에서든 Explicit Deny가 하나라도 일치하면 다른 정책에 Allow가 있더라도 무조건 거부돼요. 이 규칙 덕분에 부서별 IAM 역할에 넓은 권한이 있더라도 버킷 정책이나 SCP로 민감한 조건(예: 사내 IP 제한)을 강하게 강제할 수 있어요."
  },
  {
    id: "security-industrial-086", certId: "security-industrial", day: 29, subject: "네트워크보안", status: "확인 완료",
    question: "외부 사용자가 HTTPS(TLS 1.3)로 접속하면 앞단의 리버스 프록시(로드 밸런서)가 TLS를 복호화해 뒤쪽 웹 서버로 HTTP 트래픽을 전달한다. 암호화된 SQL 삽입과 XSS 공격을 탐지·차단하기 위해 WAF(웹 방화벽)를 배치하는 위치로 가장 알맞은 것은? (WAF는 서버 개인키를 갖지 않는다고 가정)",
    code: null,
    choices: [
      "TLS 복호화가 끝난 리버스 프록시 뒷단이나 프록시 내부에서 검사한다",
      "웹 서버와 내부 DB 서버 사이에 두어 DB 응답에서 XSS 스크립트를 차단한다",
      "리버스 프록시 앞단(복호화 전)에 두어 암호화된 HTTP 본문을 검사한다",
      "리버스 프록시 앞단에 두어 TLS SNI 헤더의 도메인 이름으로 SQL 삽입을 차단한다"
    ],
    answer: 1,
    explain: "서버 개인키가 없는 장비는 TLS 1.3으로 암호화된 패킷의 HTTP URI·헤더·본문을 볼 수 없어요. 따라서 L7 공격을 검사하는 WAF는 TLS 종료가 끝난 리버스 프록시 뒷단에 두거나, 리버스 프록시 자체에서 복호화 직후 검사하도록 구성해야 제 기능을 해요."
  },
  {
    id: "security-industrial-087", certId: "security-industrial", day: 29, subject: "어플리케이션보안", status: "확인 완료",
    question: "디렉터리 스캔을 당한 웹 서버의 접근 로그이다. 이 서버는 없는 주소를 요청해도 늘 같은 안내 화면을 200으로 보낸다. 민감한 파일이 새어 나갔다고 볼 줄은?",
    code: "로그 A   GET /zzz918273.html    200   5120\n로그 B   GET /backup_2026.sql   200   5120\n로그 C   GET /.env              200    412\n로그 D   GET /admin.zip         403    214",
    choices: [
      "로그 A",
      "로그 B",
      "로그 C",
      "로그 D"
    ],
    answer: 3,
    explain: "아무렇게나 적은 A의 응답이 5,120바이트이니 이것이 안내 화면의 크기예요. B도 크기가 같아 백업 파일이 아니라 안내 화면이 나간 거예요. C는 200이면서 크기가 달라 비밀번호 같은 설정이 든 .env가 실제로 나갔을 가능성이 커요. D의 403은 거절했다는 뜻이에요."
  },
  {
    id: "security-industrial-088", certId: "security-industrial", day: 30, subject: "정보보안일반", status: "확인 완료",
    question: "문서를 열 수 있는지를 부서 5곳, 시간대 3가지, 단말 점검 결과 2가지, 문서 등급 4가지로 정하려고 한다. 조합마다 역할을 하나씩 만들면 필요한 역할의 수와, 역할을 늘리지 않고 규칙 하나로 판단하기에 알맞은 모델은?",
    code: null,
    choices: [
      "14개, ABAC",
      "120개, ABAC",
      "120개, MAC",
      "14개, DAC"
    ],
    answer: 2,
    explain: "조합은 5 × 3 × 2 × 4 = 120가지라 역할만으로 관리하면 수가 금세 불어나요. ABAC(속성 기반 접근 통제)는 사용자, 자원, 접속 환경의 값을 규칙에 넣어 그때그때 판단해요. MAC은 정해진 보안 등급으로, DAC는 자료의 주인이 권한을 정하는 방식이라 시간대나 단말 상태를 담기 어려워요."
  },
  {
    id: "security-industrial-089", certId: "security-industrial", day: 30, subject: "네트워크보안", status: "확인 완료",
    question: "리눅스 서버의 세 포트(A, B, C)에 대해 Nmap으로 TCP SYN 스캔과 TCP FIN 스캔을 각각 수행한 결과가 아래와 같다(RFC 793 표준 응답 기준, 방화벽이 패킷을 조용히 버릴 때는 무응답). 세 포트의 상태를 순서대로 바르게 판별한 것은?",
    code: "포트 A: SYN 스캔 → SYN/ACK 응답 | FIN 스캔 → 무응답\n포트 B: SYN 스캔 → RST 응답     | FIN 스캔 → RST 응답\n포트 C: SYN 스캔 → 무응답       | FIN 스캔 → 무응답",
    choices: [
      "포트 A 닫힘(closed), 포트 B 열림(open), 포트 C 필터링됨(filtered)",
      "포트 A 열림(open), 포트 B 닫힘(closed), 포트 C 필터링됨(filtered)",
      "포트 A 열림(open), 포트 B 필터링됨(filtered), 포트 C 닫힘(closed)",
      "포트 A 필터링됨(filtered), 포트 B 닫힘(closed), 포트 C 열림(open)"
    ],
    answer: 2,
    explain: "열린 포트(A)는 SYN에 SYN/ACK로 답하고, 비정상적인 단독 FIN은 무시해요. 닫힌 포트(B)는 SYN과 FIN 모두에 RST를 돌려줘요. 방화벽이 DROP으로 막은 포트(C)는 SYN과 FIN 모두 아무 응답이 오지 않아 필터링 상태로 구별돼요."
  },
  {
    id: "security-industrial-090", certId: "security-industrial", day: 30, subject: "정보보안일반", status: "확인 완료",
    question: "공격자가 1년 동안 한 회사의 HTTPS 암호화 트래픽을 모두 녹화해 보관하고 있었다. 오늘 서버의 장기 RSA 개인키가 유출되었을 때, (가) 과거에 구형 RSA 키 교환을 썼던 통신과 (나) 임시 디피-헬먼(ECDHE) 키 교환을 썼던 통신의 복호화 가능 여부를 비교한 것은?",
    code: null,
    choices: [
      "(가)는 과거 트래픽이 안전하지만, (나)는 장기 개인키로 모든 과거 세션키가 즉시 복원된다",
      "(가)와 (나) 모두 세션키가 대칭키라 장기 개인키 유출과 무관하다",
      "(가)는 개인키로 복호화되지만 (나)는 임시 키를 폐기해 과거 통신이 안전하다",
      "(가)와 (나) 모두 장기 개인키로 세션키를 복원해 과거 트래픽을 해독할 수 있다"
    ],
    answer: 3,
    explain: "구형 RSA 키 교환은 클라이언트가 만든 예비 세션키를 서버의 장기 공개키로 감싸 보내므로, 나중에 장기 개인키가 유출되면 녹화해 둔 과거 트래픽을 모두 복호화할 수 있어요. 반면 ECDHE는 세션마다 임시 키쌍을 만들어 세션키를 합의한 뒤 버리므로(장기 키는 서명용) 장기 키가 유출되어도 과거 통신은 안전한 전방향 비밀성(PFS)을 보장해요."
  }
];
