// 11~20일 차 (난이도 중). 직접 만든 문제예요. 칸 설명은 index.js에 있어요.
// 검증(정답을 가리고 풀기, 해설 확인)을 통과하면 status를 "확인 완료"로 바꿔요.
export default [
  {
    id: "security-engineer-031", certId: "security-engineer", day: 11, subject: "시스템보안", status: "확인 완료",
    question: "같은 공격 코드로 두 서버를 시험했다. 이 코드는 스택에 셸코드를 넣고 반환 주소를 0x7ffd1a2b1000으로 덮어쓴다. 두 서버에서 공격을 멈춘 보호 기법을 차례로 짝지은 것은?",
    code: "서버 A: 실행할 때마다 스택 시작 주소가 0x7ffd1a2b1000, 0x7ffc83e47000,\n        0x7ffe5590c000으로 달라, 셸코드가 없는 곳으로 뛰었다\n서버 B: 셸코드가 있는 주소로 정확히 뛰었지만 첫 명령에서 멈췄다\n        (메모리 지도의 스택 권한: rw-p)",
    choices: [
      "(서버 A) DEP(NX), (서버 B) ASLR",
      "(서버 A) 스택 카나리, (서버 B) DEP(NX)",
      "(서버 A) ASLR, (서버 B) 스택 카나리",
      "(서버 A) ASLR, (서버 B) DEP(NX)"
    ],
    answer: 4,
    explain: "ASLR은 실행할 때마다 메모리 배치를 바꿔 공격자가 뛸 주소를 맞히기 어렵게 해요. DEP(NX)는 스택 같은 데이터 영역의 실행 권한(x)을 빼므로, 주소를 맞혀도 셸코드가 돌지 못해요. 스택 카나리는 반환 주소로 뛰기 전에 덮어쓴 흔적을 알아채고 프로그램을 끝내요."
  },
  {
    id: "security-engineer-032", certId: "security-engineer", day: 11, subject: "네트워크보안", status: "확인 완료",
    question: "같은 통신을 두 침입 탐지 정책으로 살핀다. 정책 A는 등록된 공격 시그니처와 같은지, 정책 B는 평소 통신량에서 크게 벗어나는지를 본다. 아래 세 통신의 결과로 옳은 것은?",
    code: "(가) 이미 등록된 취약점 공격 1건, 통신량은 평소와 같음\n(나) 처음 나온 악성코드가 새벽에 평소의 40배를 밖으로 보냄\n(다) 할인 행사로 정상 고객이 평소의 15배 들어옴",
    choices: [
      "(가)는 B만 잡고, (나)는 A가 놓친다",
      "(가)는 A만 잡고, (다)는 B가 잘못 경보한다",
      "(나)는 A만 잡고, (다)는 A가 잘못 경보한다",
      "(나)는 A와 B가 모두 놓치고, (다)는 B가 잘못 경보한다"
    ],
    answer: 2,
    explain: "(가)는 시그니처가 있어 A가 잡지만 통신량이 평소와 같아 B는 놓쳐요. (나)는 시그니처가 없어 A는 놓치고 B가 잡아요. (다)는 공격이 아닌데도 평소와 크게 달라 B가 오탐을 내요. 그래서 두 방식을 함께 쓰고 기준선을 꾸준히 다듬어요."
  },
  {
    id: "security-engineer-033", certId: "security-engineer", day: 11, subject: "어플리케이션보안", status: "확인 완료",
    question: "외부 거래처가 보낸 XML 청구서를 서버 파서가 읽어 처리한다. 공격자가 XML 앞부분에 <!DOCTYPE ... [<!ENTITY xxe SYSTEM \"file:///etc/passwd\">]>를 끼워 넣어 서버 내부 파일 내용이 응답에 실려 나오는 취약점이 발견되었다. 가장 근본적인 방어 대책은?",
    code: null,
    choices: [
      "XML 요청의 Content-Type 헤더가 application/xml인지 확인한다",
      "XML 파서에서 외부 개체와 DTD 처리를 끈다",
      "XML 응답 문자열에 HTML 엔티티 인코딩을 적용해 출력한다",
      "XML 본문에서 <script> 태그 문자열만 정규식으로 제거한다"
    ],
    answer: 2,
    explain: "XML 외부 개체 참조(XXE)는 파서가 DTD 안의 외부 엔티티 선언을 해석해 로컬 파일이나 내부 URL을 불러올 때 생겨요. 파서 옵션에서 DTD 선언과 외부 엔티티 해석 기능을 끄면 공격 구문이 무시되어 원천 차단돼요."
  },
  {
    id: "security-engineer-034", certId: "security-engineer", day: 12, subject: "정보보안일반", status: "확인 완료",
    question: "데이터의 변조를 막는 무결성 중심 접근 통제 모델인 비바(Biba) 모델에서 무결성 등급은 1급(최고) > 2급 > 3급(최저)이다. 2급 사용자에게 허용되는 동작은?",
    code: null,
    choices: [
      "1급 자료 읽기와 1급 자료에 쓰기",
      "3급 자료 읽기와 1급 자료에 쓰기",
      "3급 자료 읽기와 3급 자료에 쓰기",
      "1급 자료 읽기와 3급 자료에 쓰기"
    ],
    answer: 4,
    explain: "비바 모델은 신뢰도가 낮은 자료가 높은 자료를 오염시키지 못하게 막아요. 그래서 아래 등급을 읽지 못하고(No Read Down) 위 등급에 쓰지 못하므로(No Write Up), 2급 사용자는 1급(위)을 읽고 3급(아래)에만 쓸 수 있어요. 기밀성 모델인 벨-라파둘라와 방향이 정반대예요."
  },
  {
    id: "security-engineer-035", certId: "security-engineer", day: 12, subject: "정보보안관리 및 법규", status: "확인 완료",
    question: "정보보안 위험 평가 뒤 수립한 두 가지 대응 조치 (가)와 (나)는 위험 처리 4대 전략 중 각각 어디에 해당하는가?",
    code: "조치 (가): 랜섬웨어 사고에 따른 배상 손실을 보전하기 위해 사이버 보안 보험에 가입했다\n조치 (나): 보안 취약점이 심하고 수익이 없는 구형 외부 포털 서비스를 아예 폐기했다",
    choices: [
      "(가) 위험 전가, (나) 위험 회피",
      "(가) 위험 회피, (나) 위험 완화",
      "(가) 위험 수용, (나) 위험 전가",
      "(가) 위험 완화, (나) 위험 수용"
    ],
    answer: 1,
    explain: "보험 가입이나 외주 계약으로 재무적 손실 책임을 제3자에게 넘기는 것은 위험 전가(Transfer)예요. 위험의 원인이 되는 기능이나 사업 자체를 중단·폐기해 위험을 없애는 것은 위험 회피(Avoidance)예요."
  },
  {
    id: "security-engineer-036", certId: "security-engineer", day: 12, subject: "시스템보안", status: "확인 완료",
    question: "운영 담당자 ops는 nginx를 다시 시작하는 일만 해야 한다. 그런데 지금의 sudoers 설정으로는 다른 서비스를 멈추거나 설정을 바꿀 수도 있다. 바꿔 적을 줄로 알맞은 것은?",
    code: null,
    choices: [
      "ops ALL=(root) /usr/bin/systemctl",
      "ops ALL=(root) /usr/bin/systemctl restart *",
      "ops ALL=(root) /usr/bin/systemctl restart nginx",
      "ops ALL=(root) /usr/bin/systemctl * nginx"
    ],
    answer: 3,
    explain: "sudoers에는 명령의 전체 경로와 인자까지 적어야 그 일만 허용돼요. 인자를 적지 않으면 어떤 인자든 붙일 수 있고, restart *는 다른 서비스도 다시 시작하게 하며, * nginx는 nginx를 멈추거나 설정을 고치는 것까지 열어 줘요."
  },
  {
    id: "security-engineer-037", certId: "security-engineer", day: 13, subject: "네트워크보안", status: "확인 완료",
    question: "우리 회사(AS64500)는 아래 내용으로 ROA(이 대역을 광고해도 되는 AS를 적은 서명 문서)를 등록했다. RPKI 출처 검증에서 무효(invalid)로 나오는 광고를 모두 고른 것은? (다른 ROA는 없다)",
    code: "ROA   대역 203.0.112.0/22, 최대 길이 /23, 출처 AS64500\n\n광고 A   203.0.112.0/22   출처 AS64500\n광고 B   203.0.113.0/24   출처 AS64500\n광고 C   203.0.114.0/23   출처 AS64511\n광고 D   203.0.112.0/23   출처 AS64500",
    choices: [
      "광고 C",
      "광고 A, 광고 C",
      "광고 B, 광고 C",
      "광고 B, 광고 C, 광고 D"
    ],
    answer: 3,
    explain: "출처 AS가 같고 대역이 최대 길이를 넘지 않아야 유효해요. C는 남의 AS가 우리 대역을 광고한 것이라 무효이고, B는 우리 AS라도 /24가 최대 길이 /23보다 잘게 쪼개져 무효예요. 이렇게 걸러 남의 대역을 가로채는 BGP 경로 하이재킹을 줄여요."
  },
  {
    id: "security-engineer-038", certId: "security-engineer", day: 13, subject: "어플리케이션보안", status: "확인 완료",
    question: "서버가 대신 이미지를 받아 오는 기능에서, 주소에 127.0.0.1과 localhost라는 글자가 있는지만 검사했다. 아래 주소는 검사를 통과해 내부 서버로 연결되었다. 이런 요청을 막는 검증은?",
    code: "입력한 주소   http://img.evil.test/logo.png\nDNS 조회      img.evil.test → 10.0.0.5",
    choices: [
      "주소에 10.이나 192.168.이 들어 있으면 막고, 나머지는 연결한다",
      "주소가 https로 시작하지 않으면 막고, 인증서를 확인해 연결한다",
      "조회해 얻은 IP가 내부 대역이면 막고, 검사한 그 IP로 연결한다",
      "주소 끝이 이미지 확장자가 아니면 막고, 받은 파일의 형식을 확인한다"
    ],
    answer: 3,
    explain: "도메인 이름에는 내부 주소가 드러나지 않으므로 글자만 봐서는 알 수 없어요. DNS로 얻은 실제 IP가 사설, 루프백, 링크로컬 대역인지 봐야 해요. 검사한 뒤 다시 조회하면 그사이 다른 IP로 바뀔 수 있어, 검사한 IP로 바로 연결해요."
  },
  {
    id: "security-engineer-039", certId: "security-engineer", day: 13, subject: "정보보안일반", status: "확인 완료",
    question: "세 회사가 지키는 규칙이다. 각 규칙에 맞는 접근 통제 모델을 차례로 짝지은 것은?",
    code: "(가) 컨설턴트가 A은행 자료를 한 번 보면, 경쟁사인 B은행 자료는 열 수 없다\n(나) 장부는 정해진 프로그램으로만 고치고, 전표를 쓴 사람은 승인할 수 없다\n(다) 믿을 만한 정도가 낮은 자료는 읽을 수 없고, 높은 자료는 고칠 수 없다",
    choices: [
      "클락-윌슨, 만리장성, 비바",
      "만리장성, 클락-윌슨, 벨-라파둘라",
      "비바, 클락-윌슨, 벨-라파둘라",
      "만리장성, 클락-윌슨, 비바"
    ],
    answer: 4,
    explain: "만리장성 모델은 이미 본 자료에 따라 경쟁사 자료를 막아 이해 상충을 피해요. 클락-윌슨 모델은 정해진 절차와 직무 분리로 거래 자료의 무결성을 지켜요. (다)는 낮은 자료가 높은 자료를 더럽히지 못하게 하는 비바이고, 벨-라파둘라는 기밀이 새지 않게 방향이 반대예요."
  },
  {
    id: "security-engineer-040", certId: "security-engineer", day: 14, subject: "정보보안관리 및 법규", status: "확인 완료",
    question: "한 회사의 재해복구 준비 상태와 목표이다. 지금의 사이트 유형과 바꿔야 할 유형을 차례로 쓴 것은?",
    code: "지금   건물, 전기, 통신선만 빌려 둠. 서버는 재해가 나면 주문하고 3주 걸림\n목표   재해가 난 뒤 이틀 안에 핵심 업무를 다시 시작한다\n예산   서버는 미리 살 수 있지만, 자료를 실시간으로 복제할 돈은 없음",
    choices: [
      "콜드 사이트, 웜 사이트",
      "웜 사이트, 핫 사이트",
      "콜드 사이트, 미러 사이트",
      "웜 사이트, 콜드 사이트"
    ],
    answer: 1,
    explain: "공간과 전기만 있는 지금은 콜드 사이트라 이틀 안에 복구할 수 없어요. 서버를 미리 두고 백업 자료를 옮겨 살리는 웜 사이트면 비용을 아끼며 목표를 맞출 수 있어요. 핫 사이트와 미러 사이트는 더 빠르지만 자료를 계속 복제해야 해서 예산을 넘어요."
  },
  {
    id: "security-engineer-041", certId: "security-engineer", day: 14, subject: "시스템보안", status: "확인 완료",
    question: "SELinux가 켜진(enforcing) 웹 서버에서 index.html은 열리는데, 홈 폴더에서 mv로 옮겨 온 notice.html은 403 오류가 난다. 두 파일의 권한은 모두 644이다. 보호를 그대로 유지하면서 고치는 명령은?",
    code: "$ ls -Z /var/www/html\nunconfined_u:object_r:httpd_sys_content_t:s0  index.html\nunconfined_u:object_r:user_home_t:s0          notice.html",
    choices: [
      "chmod 777 /var/www/html/notice.html",
      "restorecon -v /var/www/html/notice.html",
      "chown nginx /var/www/html/notice.html",
      "setenforce 0"
    ],
    answer: 2,
    explain: "mv로 옮기면 홈 폴더의 라벨(user_home_t)이 그대로 따라와, 웹 서버가 읽어도 되는 라벨과 달라 막혀요. restorecon은 그 위치에 맞는 라벨로 되돌려요. 권한이나 주인을 바꿔도 라벨은 그대로이고, setenforce 0은 서버 전체의 보호를 꺼 버려요."
  },
  {
    id: "security-engineer-042", certId: "security-engineer", day: 14, subject: "네트워크보안", status: "확인 완료",
    question: "사내 스위치를 점검한 결과이다. 이런 일이 다시 생기지 않도록 Fa0/7에 적용할 기능은?",
    code: "Fa0/3의 PC    남에게 가는 프레임까지 갑자기 받기 시작함\nFa0/7         10초 사이에 배운 주소가 1개에서 8,180개로 늘어남\n주소 표       8,192칸이 모두 참",
    choices: [
      "포트 보안(Port Security)",
      "동적 ARP 검사(DAI)",
      "BPDU 가드(BPDU Guard)",
      "DHCP 스누핑(DHCP Snooping)"
    ],
    answer: 1,
    explain: "가짜 MAC 주소를 쏟아부어 스위치의 표를 채우는 MAC 플러딩이에요. 표가 차면 스위치가 갈 곳을 몰라 모든 포트로 보내요. 포트 보안은 한 포트에서 배울 MAC 주소 수를 제한해요. DAI는 ARP 위조, BPDU 가드는 스위치 구조 변조, DHCP 스누핑은 가짜 DHCP 서버를 막아요."
  },
  {
    id: "security-engineer-043", certId: "security-engineer", day: 15, subject: "어플리케이션보안", status: "확인 완료",
    question: "모바일 앱이 OAuth 2.0 인가 코드 방식으로 로그인한다. 공격자가 (가) 리다이렉트된 인가 코드를 가로채 토큰으로 바꾸려는 시도와, (나) 피해자 브라우저에 공격자의 인가 코드를 강제로 심는 CSRF 시도를 각각 막는 매개변수는?",
    code: null,
    choices: [
      "(가) state, (나) PKCE",
      "(가) scope, (나) redirect_uri",
      "(가) PKCE, (나) state",
      "(가) nonce, (나) scope"
    ],
    answer: 3,
    explain: "모바일 앱이나 SPA는 비밀키를 안전하게 숨기기 어려워, 매 요청마다 임시 code_verifier와 그 해시 code_challenge를 대조하는 PKCE로 탈취된 인가 코드의 토큰 교환을 막아요. state는 요청 전후의 난수를 대조해 위조된 리다이렉트(CSRF)를 차단해요."
  },
  {
    id: "security-engineer-044", certId: "security-engineer", day: 15, subject: "정보보안일반", status: "확인 완료",
    question: "배터리와 연산 자원이 제한된 IoT 센서 수만 대가 128비트 수준의 보안 강도로 TLS 핸드셰이크를 수행해야 한다. RSA 3,072비트 인증서 대신 타원곡선 암호(ECC 256비트) 인증서를 선택했을 때 얻는 실제 효과와 한계로 알맞은 것은?",
    code: null,
    choices: [
      "공개키 없이 개인키 하나로 검증하므로 CA 인증서 체인이 필요 없어진다",
      "소인수분해 난제를 쓰므로 같은 보안 강도에서 키 길이가 2배 길어진다",
      "대칭키 방식으로 동작하므로 세션키 협상 없이 본문을 바로 암호화한다",
      "키와 서명이 짧아 연산·전송 부담은 줄지만 양자 컴퓨터 위협은 남는다"
    ],
    answer: 4,
    explain: "타원곡선 이산대수 문제에 기반한 ECC는 256비트 키로 RSA 3,072비트와 비슷한 보안 강도를 제공해요. 키와 서명 크기가 훨씬 작아 인증서 전송량과 CPU·배터리 소모를 줄이는 데 유리해요. 단, ECC 역시 대규모 양자 컴퓨터에는 취약해 추후 양자내성암호로 전환해요."
  },
  {
    id: "security-engineer-045", certId: "security-engineer", day: 15, subject: "정보보안관리 및 법규", status: "확인 완료",
    question: "압수한 디스크 이미지의 보관 기록이다. 가장 알맞은 판단은?",
    code: "12월 1일 10:00  수집     김OO           SHA-256 9f2c…  봉인 1번\n12월 1일 11:00  인계     김OO → 이OO    (서명 있음)\n12월 3일 09:00  꺼냄     박OO           (넘겨받은 기록 없음)\n12월 3일 15:00  분석 끝  박OO           SHA-256 9f2c…  봉인 2번",
    choices: [
      "해시 값이 같으므로, 보관 기록이 끊긴 것은 문제가 되지 않는다",
      "내용은 그대로지만, 보관 기록이 끊겨 누가 넘겼는지 밝혀야 한다",
      "봉인 번호가 바뀌었으므로, 디스크 내용도 달라졌다고 보아야 한다",
      "분석을 마쳤으므로, 해시 값을 새로 계산해 앞으로의 기준으로 삼는다"
    ],
    answer: 2,
    explain: "SHA-256 값이 같으면 내용이 바뀌지 않았다고 볼 수 있어요. 하지만 이OO에게서 박OO에게 넘어간 기록이 없어 그사이 누가 다뤘는지 알 수 없어요. 증거로 쓰려면 내용의 무결성과 끊기지 않은 보관 기록(연계보관성)을 모두 보여야 해요."
  },
  {
    id: "security-engineer-046", certId: "security-engineer", day: 16, subject: "시스템보안", status: "확인 완료",
    question: "리눅스 서버에 아래와 같은 auditctl 감사 규칙을 등록했다. 이 규칙이 감시하는 대상과 조건으로 알맞은 것은?",
    code: "auditctl -w /etc/sudoers -p wa -k sudoers_change",
    choices: [
      "/etc/sudoers의 쓰기·속성 변경을 sudoers_change 키로 기록한다",
      "/etc/sudoers의 읽기·실행 시도를 sudoers_change 키로 기록한다",
      "/etc/sudoers에 쓰기나 속성 변경이 일어나면 커널이 즉시 차단한다",
      "sudoers_change 계정이 /etc/sudoers에 접근할 때만 로그를 남긴다"
    ],
    answer: 1,
    explain: "auditd의 -w는 감시 경로, -p wa는 쓰기(write)와 속성 변경(attribute change), -k는 로그 검색용 태그 키예요. 감사 도구는 차단이 아니라 커널 수준에서 변조 시도를 빠짐없이 기록해 추적하는 역할을 해요."
  },
  {
    id: "security-engineer-047", certId: "security-engineer", day: 16, subject: "네트워크보안", status: "확인 완료",
    question: "웹 서버의 네트워크 대역폭 사용량은 5% 미만으로 한가한데, 정상 사용자가 웹 페이지에 전혀 접속하지 못한다. 확인해 보니 다수의 연결이 불완전한 HTTP 요청 헤더를 10초마다 한 줄씩 아주 느리게 보내며 웹 서버의 동시 연결 슬롯을 모두 점유하고 있었다. 이 공격과 알맞은 대응은?",
    code: null,
    choices: [
      "Smurf 공격 — 라우터에서 브로드캐스트 ICMP를 차단한다",
      "Slowloris — 방화벽에서 초당 패킷 수(PPS) 임곗값을 10만 pps로 제한한다",
      "DNS 증폭 공격 — DNS 서버의 UDP 53번 포트를 차단한다",
      "Slowloris — 헤더 수신 타임아웃과 IP당 연결 수·최소 전송률을 제한한다"
    ],
    answer: 4,
    explain: "Slowloris는 HTTP 헤더 끝표시(\\r\\n\\r\\n)를 보내지 않고 가짜 헤더를 천천히 흘려보내 적은 대역폭으로 웹 서버의 연결 풀을 고갈시키는 L7 DoS예요. 헤더 완료 제한 시간(Request Header Timeout)을 짧게 잡고 동시 연결 수 제한이나 비동기 리버스 프록시를 두어 대응해요."
  },
  {
    id: "security-engineer-048", certId: "security-engineer", day: 16, subject: "어플리케이션보안", status: "확인 완료",
    question: "권한이 높은 프로그램이 아래처럼 access()로 파일 접근 권한을 먼저 확인한 뒤 open()으로 파일을 연다. 두 호출 사이의 짧은 틈에 공격자가 해당 경로를 민감 파일로 향하는 심볼릭 링크로 바꿔치기해 권한을 우회하는 취약점과 올바른 해결책은?",
    code: "if (access(path, W_OK) == 0) {\n    fd = open(path, O_WRONLY);\n}",
    choices: [
      "경로 조작 — path 문자열에 ..가 포함되었는지 정규식으로 먼저 검사한다",
      "TOCTOU — access()를 두 번 연속 호출해 결과가 같을 때만 open()한다",
      "TOCTOU — O_NOFOLLOW로 연 뒤 디스크립터(fstat)를 검사한다",
      "권한 상승 — open()으로 파일을 연 뒤 마지막에 access(path, W_OK)를 확인한다"
    ],
    answer: 3,
    explain: "검사 시점(Time of Check)과 사용 시점(Time of Use) 사이의 틈을 노리는 경쟁 조건이 TOCTOU예요. 경로 이름으로 두 번 접근하면 중간에 대상이 바뀔 수 있으므로, 심볼릭 링크를 따라가지 않게 먼저 열고 얻은 파일 디스크립터 자체의 소유자·권한을 검증해야 해요."
  },
  {
    id: "security-engineer-049", certId: "security-engineer", day: 17, subject: "정보보안일반", status: "확인 완료",
    question: "전자서명에 쓸 해시 함수를 두 가지 공격으로 평가한다. (가)는 해시 값 h만 보고 H(x) = h인 x를 찾는 공격이고, (나)는 공격자가 계약서 두 개를 마음대로 고쳐 가며 H(x1) = H(x2)로 만드는 공격이다. 두 공격을 막는 성질을 차례로 쓴 것은?",
    code: null,
    choices: [
      "(가) 역상 저항성, (나) 충돌 저항성",
      "(가) 역상 저항성, (나) 제2역상 저항성",
      "(가) 제2역상 저항성, (나) 충돌 저항성",
      "(가) 충돌 저항성, (나) 역상 저항성"
    ],
    answer: 1,
    explain: "해시 값에서 입력을 찾지 못하게 하는 것이 역상 저항성이에요. 공격자가 두 입력을 모두 고를 수 있으면 충돌 저항성 문제예요. 제2역상 저항성은 한쪽 문서가 이미 정해져 있고, 그것과 해시가 같은 다른 문서를 찾는 경우예요."
  },
  {
    id: "security-engineer-050", certId: "security-engineer", day: 17, subject: "정보보안관리 및 법규", status: "확인 완료",
    question: "침해사고 대응 절차(준비 → 탐지 및 분석 → 억제·근절·복구 → 사후 활동)에서 아래 두 업무 (가)와 (나)가 각각 속하는 단계는?",
    code: "업무 (가): 악성코드가 심어 둔 웹셸과 백도어 계정을 모두 제거하고 최초 침입 취약점을 패치한다\n업무 (나): 사고 경위와 대응 과정에서 드러난 탐지 공백을 정리해 보안 정책과 관제 규칙을 보완한다",
    choices: [
      "(가) 준비, (나) 근절",
      "(가) 근절, (나) 사후 활동",
      "(가) 억제, (나) 탐지 및 분석",
      "(가) 복구, (나) 준비"
    ],
    answer: 2,
    explain: "확산을 멈추는 것은 억제(Containment), 악성 파일·계정·취약점 같은 근본 원인을 완전히 없애는 것은 근절(Eradication), 사고 종결 뒤 교훈을 정책과 탐지 규칙에 반영해 재발을 막는 것은 사후 활동(Lessons Learned)이에요."
  },
  {
    id: "security-engineer-051", certId: "security-engineer", day: 17, subject: "시스템보안", status: "확인 완료",
    question: "Windows PC에서 자동 실행 항목을 찾았다. PC를 다시 켜고 lee 계정으로만 로그인하면 실행되는 파일은? (표에 없는 항목은 없다. Run은 SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Run이다)",
    code: "위치                                  파일\nHKLM\\…\\Run                            a.exe\nHKCU\\…\\Run (kim으로 로그인해 확인)     b.exe\n서비스 svcd (시작 유형: 사용 안 함)    d.exe",
    choices: [
      "b.exe",
      "a.exe, b.exe",
      "a.exe",
      "a.exe, b.exe, d.exe"
    ],
    answer: 3,
    explain: "HKLM의 Run은 누가 로그인해도 실행되고, HKCU의 Run은 그 사용자가 로그인할 때만 실행돼요. 그래서 kim에게 걸린 b.exe는 lee에게는 돌지 않아요. 사용 안 함으로 둔 서비스도 시작되지 않아요. 침해 점검 때는 계정마다 HKCU를 따로 살펴봐야 해요."
  },
  {
    id: "security-engineer-052", certId: "security-engineer", day: 18, subject: "네트워크보안", status: "확인 완료",
    question: "오래된 기기 때문에 TLS 1.2도 함께 켜 둔 서버이다. TLS 1.3처럼 전방향 비밀성과 인증 암호화(AEAD)를 모두 갖춘 것만 남기려고 한다. 아래 TLS 1.2 암호 스위트 가운데 남길 것은?",
    code: "가  TLS_RSA_WITH_AES_256_GCM_SHA384\n나  TLS_ECDHE_RSA_WITH_AES_128_GCM_SHA256\n다  TLS_ECDHE_RSA_WITH_AES_256_CBC_SHA384\n라  TLS_ECDHE_ECDSA_WITH_CHACHA20_POLY1305_SHA256",
    choices: [
      "가, 나",
      "나, 다",
      "나, 라",
      "가, 나, 라"
    ],
    answer: 3,
    explain: "전방향 비밀성은 접속마다 임시 키를 쓰는 ECDHE가 있어야 하므로 가는 빠져요. AEAD는 GCM이나 ChaCha20-Poly1305처럼 암호화와 변조 확인을 함께 하는 방식이라 CBC를 쓰는 다도 빠져요. TLS 1.3은 정적 RSA 키 교환과 CBC를 아예 없앴어요."
  },
  {
    id: "security-engineer-053", certId: "security-engineer", day: 18, subject: "어플리케이션보안", status: "확인 완료",
    question: "웹 서버가 사용자가 입력한 별명 name을 아래처럼 HTML 템플릿 문자열에 직접 합친 뒤 템플릿 엔진으로 렌더링한다. 공격자가 {{7*7}}을 넣었더니 화면에 49가 출력되었다. 이 취약점의 이름과 올바른 수정 방법은?",
    code: "# 취약 코드:\ntemplate = \"<h1>환영합니다, \" + user_name + \"님</h1>\"\nreturn render_template_string(template)",
    choices: [
      "서버 측 템플릿 삽입(SSTI) — 사용자 입력을 고정 템플릿의 데이터 변수로만 넘긴다",
      "반사형 XSS — 출력 HTML에 Content-Security-Policy 헤더만 추가한다",
      "서버 측 템플릿 삽입(SSTI) — 입력 문자열에서 <와 >만 HTML 엔티티로 바꾼다",
      "명령어 삽입 — user_name을 10글자 이내로 자른 뒤 템플릿 문자열에 합친다"
    ],
    answer: 1,
    explain: "사용자 입력이 템플릿 문법({{ ... }})으로 직접 해석되면 서버에서 임의 코드가 실행되는 SSTI(Server-Side Template Injection)로 이어져요. 템플릿 구조와 데이터를 분리해 사용자 입력을 데이터 변수로 넘기면 엔진이 이를 코드가 아닌 일반 문자열로 안전하게 출력해요."
  },
  {
    id: "security-engineer-054", certId: "security-engineer", day: 18, subject: "정보보안일반", status: "확인 완료",
    question: "중요한 루트 암호화 키를 샤미르 비밀 분산(Shamir Secret Sharing)의 (t=3, n=5) 방식으로 5명의 임원에게 한 조각씩 나누어 보관한다. 이 구성의 보안 특성과 가용성 한계로 옳은 것은?",
    code: null,
    choices: [
      "5조각 모두가 모여야만 키를 복원할 수 있어 단 1명이 부재중이면 복구할 수 없다",
      "3조각부터 복원되어 2조각 유실은 버티고 2조각 유출은 비밀이 안전하다",
      "3조각을 더하면 키가 나오므로 1조각만 탈취되어도 전체 키의 3분의 1이 노출된다",
      "2조각만 모여도 키의 절반을 알 수 있고, 1조각만 유실되어도 복구가 불가능하다"
    ],
    answer: 2,
    explain: "(t, n) 임계치 비밀 분산은 t개 이상의 조각이 있어야 다항식 보간으로 비밀을 복원하고, t-1개 이하만으로는 비밀에 관한 어떤 정보도 얻을 수 없어요. 따라서 (3, 5)에서는 2명 분실까지 복구 가능(가용성)하고 2명 유출까지 기밀성이 지켜져요."
  },
  {
    id: "security-engineer-055", certId: "security-engineer", day: 19, subject: "정보보안관리 및 법규", status: "확인 완료",
    question: "업무 영향 분석(BIA)을 한 결과이다. 가장 먼저 되살릴 업무와 그 업무의 복구 목표 시간으로 알맞은 것은?",
    code: "업무         최대 허용 중단 시간   먼저 살아 있어야 하는 업무\n주문 접수    4시간                 로그인\n로그인       12시간                없음\n정산         24시간                주문 접수\n사내 게시판  72시간                로그인",
    choices: [
      "로그인, 12시간보다 짧게",
      "주문 접수, 4시간보다 짧게",
      "정산, 24시간보다 짧게",
      "로그인, 4시간보다 짧게"
    ],
    answer: 4,
    explain: "주문 접수가 4시간 안에 돌아와야 하는데, 그러려면 로그인이 먼저 살아 있어야 해요. 그래서 로그인만 보면 12시간까지 버틸 수 있어도 목표는 4시간보다 짧아야 해요. BIA는 업무마다 버틸 수 있는 시간과 서로 기대는 관계를 함께 보고 복구 순서를 정해요."
  },
  {
    id: "security-engineer-056", certId: "security-engineer", day: 19, subject: "시스템보안", status: "확인 완료",
    question: "클라우드 가상 서버(EC2 등)의 애플리케이션이 스토리지 버킷에 접근할 때, 서버 설정 파일에 영구적인 IAM 액세스 키(AccessKeyId, SecretAccessKey)를 직접 넣는 대신 인스턴스에 IAM 역할을 연결해 임시 자격 증명(STS)을 쓰도록 권고하는 가장 큰 이유는?",
    code: null,
    choices: [
      "영구 액세스 키는 S3 버킷 접근을 지원하지 않아 STS 토큰만 쓸 수 있다",
      "수명이 짧아 자동 순환되므로 유출 피해를 줄이고 고정 키가 남지 않는다",
      "IAM 역할을 쓰면 버킷 정책의 명시적 거부(Deny)를 우회해 접근한다",
      "임시 자격 증명은 유출되어도 출발지 IP가 다르면 즉시 자동 폐기된다"
    ],
    answer: 2,
    explain: "고정 장기 키는 소스 코드나 백업에 섞여 유출되면 관리자가 수동으로 폐기할 때까지 무한정 악용돼요. IAM 역할로 발급받는 임시 토큰은 수명이 짧고 자동 순환되어 키 노출 위험과 관리 부담을 크게 낮춰요."
  },
  {
    id: "security-engineer-057", certId: "security-engineer", day: 19, subject: "네트워크보안", status: "확인 완료",
    question: "한 직원 PC가 처음 보는 도메인으로 아래와 같은 DNS 질의를 몇 분 동안 수천 번 보냈다. 의심할 공격과 먼저 할 일은?",
    code: "유형  이름\nTXT   4a6f686e5f73616c6172795f32303236.img7.example-stat.test\nTXT   706179726f6c6c5f646174615f303032.img7.example-stat.test",
    choices: [
      "DNS 캐시 포이즈닝, PC의 DNS 캐시를 지우고 다시 묻게 한다",
      "DNS 터널링, PC를 격리하고 그 도메인의 질의를 막는다",
      "DNS 증폭 공격, 통신사에 크기가 큰 DNS 응답을 걸러 달라고 한다",
      "DNS 영역 전송, 우리 DNS 서버가 보조 서버에만 전송하게 한다"
    ],
    answer: 2,
    explain: "앞부분은 글자를 16진수로 바꾼 것으로, 풀면 John_salary_2026과 payroll_data_002가 나와요. 방화벽이 흔히 열어 두는 DNS 질의에 자료를 실어 밖으로 빼내는 DNS 터널링이에요. 캐시 포이즈닝은 가짜 응답을 심는 공격, 증폭은 남에게 큰 응답을 쏟는 공격이에요."
  },
  {
    id: "security-engineer-058", certId: "security-engineer", day: 20, subject: "어플리케이션보안", status: "확인 완료",
    question: "C 코드이다. uint16_t는 0부터 65,535까지 담는 부호 없는 정수이다. len이 65,530일 때 할당되는 크기와 실제로 쓰는 크기는?",
    code: "uint16_t size = len + 10;\nchar *buf = malloc(size);\nmemcpy(buf, header, 10);\nmemcpy(buf + 10, data, len);",
    choices: [
      "4바이트를 할당하고 65,540바이트를 쓴다",
      "4바이트를 할당하고 4바이트를 쓴다",
      "65,535바이트를 할당하고 65,540바이트를 쓴다",
      "65,540바이트를 할당하고 65,540바이트를 쓴다"
    ],
    answer: 1,
    explain: "65,530 + 10은 65,540인데 16비트에는 65,536으로 나눈 나머지만 남아 4가 돼요. 하지만 복사는 원래 길이대로 머리글 10바이트와 자료 65,530바이트를 써서 할당한 곳을 크게 넘어요(힙 버퍼 오버플로). 더하기 전에 최댓값을 넘는지 검사해야 해요."
  },
  {
    id: "security-engineer-059", certId: "security-engineer", day: 20, subject: "정보보안일반", status: "확인 완료",
    question: "사용자 U와 서버 S가 비밀키 K를 나눠 가졌다. 공격자가 지난 로그인 때 U가 보낸 값을 녹화했다가 그대로 다시 보낼 때, 이를 거절할 수 있는 방식은?",
    code: "방식 1  U → S : 아이디, HMAC(K, 아이디)\n방식 2  U → S : 아이디, 비밀번호를 K로 암호화한 값\n방식 3  S → U : 접속마다 새로 만든 난수 R\n        U → S : 아이디, HMAC(K, R + 아이디)\n방식 4  U → S : 아이디, U가 만든 난수 R, HMAC(K, R + 아이디)\n        (S는 받은 R을 기록하지 않음)",
    choices: [
      "방식 1",
      "방식 2",
      "방식 3",
      "방식 4"
    ],
    answer: 3,
    explain: "방식 3은 서버가 접속마다 새 난수를 내므로 옛 값으로는 계산이 맞지 않아요. 방식 1과 2는 보내는 값이 늘 같아 그대로 통해요. 방식 4는 난수가 있어도 서버가 이미 쓴 난수인지 확인하지 않아, 난수까지 함께 녹화해 보내면 통과해요."
  },
  {
    id: "security-engineer-060", certId: "security-engineer", day: 20, subject: "정보보안관리 및 법규", status: "확인 완료",
    question: "위험을 5점 척도로 매겨 '가능성 × 영향'으로 점수를 냈다. 이 표로 내릴 수 있는 판단은?",
    code: "위험            가능성   영향   점수\nA 랜섬웨어      4        4      16\nB 사무실 침입   2        4      8",
    choices: [
      "A의 연간 손실액이 B의 두 배이므로, 대책 예산도 두 배로 잡는다",
      "A의 점수가 16점이므로, 연간 손실액을 16억 원으로 보고한다",
      "A와 B의 영향이 4점으로 같으므로, 두 위험을 같은 순서로 다룬다",
      "A를 먼저 다루고, 대책의 비용 효과는 손실액을 따로 구해 따진다"
    ],
    answer: 4,
    explain: "등급에 점수를 붙인 정성적 분석은 무엇을 먼저 다룰지 빨리 정할 때 써요. 점수는 순서를 나타낼 뿐이라 16점이 8점보다 손실액이 두 배라는 뜻은 아니에요. 비용과 견주려면 자산 가치와 발생 횟수로 금액을 구하는 정량적 분석이 필요해요."
  }
];
