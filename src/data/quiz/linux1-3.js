// 21~30일 차 (난이도 상). 직접 만든 문제예요. 칸 설명은 index.js에 있어요.
// 검증(정답을 가리고 풀기, 해설 확인)을 통과하면 status를 "확인 완료"로 바꿔요.
export default [
  {
    id: "linux1-061", certId: "linux1", day: 21, subject: "리눅스 실무의 이해", status: "확인 완료",
    question: "세 줄이 든 list.txt가 있습니다. bash에서 아래 스크립트를 실행하면 나오는 것은?",
    code: "n=0\ncat list.txt | while read line; do n=$((n+1)); done\necho -n \"$n \"\nwhile read line; do n=$((n+1)); done < list.txt\necho \"$n\"",
    choices: [
      "3 3",
      "0 3",
      "3 6",
      "0 0"
    ],
    answer: 2,
    explain: "파이프 뒤의 while은 따로 만든 셸(서브셸)에서 돌아서, 거기서 센 n은 끝나면 사라지고 바깥의 n은 0 그대로예요. 둘째 반복문은 < 로 파일을 바로 읽어 지금 셸에서 돌기 때문에 3이 남아요. 반복문에서 센 값을 나중에 쓰려면 둘째 방법으로 적어요."
  },
  {
    id: "linux1-062", certId: "linux1", day: 21, subject: "리눅스 시스템 관리", status: "확인 완료",
    question: "/srv/doc 디렉터리의 기본 ACL이 아래와 같습니다. 어떤 프로그램이 권한 644를 달라고 하며 이 안에 새 파일을 만들었습니다. kim(소유자가 아님)이 새 파일에 실제로 할 수 있는 일은?",
    code: "default:user::rwx\ndefault:user:kim:rwx\ndefault:group::r-x\ndefault:mask::rwx\ndefault:other::---",
    choices: [
      "읽기와 쓰기",
      "읽기, 쓰기, 실행",
      "아무것도 할 수 없음",
      "읽기만"
    ],
    answer: 4,
    explain: "새 파일은 기본 ACL을 물려받지만, mask는 프로그램이 달라고 한 권한 644의 그룹 자리(r--)와 겹치는 만큼으로 줄어요. 그래서 user:kim:rwx라고 보여도 mask가 r--라 실제로는 읽기만 돼요. 이런 때는 setfacl로 mask를 다시 넓혀야 해요."
  },
  {
    id: "linux1-063", certId: "linux1", day: 21, subject: "네트워크 및 서비스의 활용", status: "확인 완료",
    question: "메일 서버 mail.example.com의 주소는 192.0.2.25입니다. 역방향 영역 2.0.192.in-addr.arpa의 파일에 넣을 알맞은 줄은? ($ORIGIN은 이 영역의 이름입니다)",
    code: null,
    choices: [
      "25 IN PTR mail.example.com.",
      "192.0.2.25 IN PTR mail.example.com.",
      "25.2.0.192 IN PTR mail.example.com.",
      "25 IN PTR mail.example.com"
    ],
    answer: 1,
    explain: "역방향 이름은 주소를 거꾸로 적은 25.2.0.192.in-addr.arpa.이고, 영역 이름이 뒤에 저절로 붙으니 앞에는 25만 적어요. PTR 뒤의 이름은 끝에 점이 없으면 mail.example.com.2.0.192.in-addr.arpa.로 늘어나 버려요. 역방향 이름이 없으면 메일을 거절하는 곳이 많아 꼭 맞춰야 해요."
  },
  {
    id: "linux1-064", certId: "linux1", day: 22, subject: "리눅스 실무의 이해", status: "확인 완료",
    question: "서버 세 대가 부팅하다 멈췄고 화면이 아래와 같습니다. 먼저 살펴볼 곳을 차례로 짝지은 것은?",
    code: "서버 1  No bootable device found\n서버 2  grub>  (글자만 나오고 메뉴가 없음)\n서버 3  dracut:/#  Warning: /dev/mapper/rl-root does not exist",
    choices: [
      "부팅 순서와 디스크 연결, 루트 볼륨과 커널 인수, GRUB 설정 파일",
      "GRUB 설정 파일, 부팅 순서와 디스크 연결, 루트 볼륨과 커널 인수",
      "부팅 순서와 디스크 연결, GRUB 설정 파일, 루트 볼륨과 커널 인수",
      "루트 볼륨과 커널 인수, GRUB 설정 파일, 부팅 순서와 디스크 연결"
    ],
    answer: 3,
    explain: "부팅은 펌웨어가 디스크를 고르고, GRUB이 커널을 올리고, 임시 루트(initramfs)가 진짜 루트를 연결하는 차례예요. 서버 1은 디스크를 못 찾은 첫 단계, 서버 2는 GRUB은 떴지만 설정을 못 읽은 단계예요. 서버 3은 커널까지 올라온 뒤 루트 볼륨을 못 찾은 거예요."
  },
  {
    id: "linux1-065", certId: "linux1", day: 22, subject: "리눅스 시스템 관리", status: "확인 완료",
    question: "tar의 증분 방식으로 아래처럼 백업했습니다. 빈 디렉터리에 두 백업을 차례로, 둘 다 --listed-incremental=/dev/null 옵션을 붙여 풀면 남는 파일은?",
    code: "일요일  a, b가 있음               → 전체 백업\n월요일  b를 지우고 c를 새로 만듦    → 증분 백업",
    choices: [
      "a, b",
      "a, b, c",
      "a, c",
      "c"
    ],
    answer: 3,
    explain: "증분 백업에는 그날 디렉터리에 있던 파일의 목록도 들어 있어요. 이 옵션을 붙여 풀면 목록에 없는 b를 지워 월요일의 모습 그대로 되돌려요. 옵션 없이 그냥 풀면 b가 되살아나 a, b, c가 되니, 지운 파일까지 맞춰야 하면 꼭 붙여요."
  },
  {
    id: "linux1-066", certId: "linux1", day: 22, subject: "네트워크 및 서비스의 활용", status: "확인 완료",
    question: "앞단의 부하 분산 장비가 HTTPS를 풀어, 뒤의 아파치에는 늘 HTTP(80번)로 넘깁니다. 장비는 손님이 처음 접속한 방식을 X-Forwarded-Proto 머리글에 적어 줍니다. 아파치에 아래 규칙을 넣자 https로 접속해도 301이 끝없이 되풀이됩니다. RewriteCond 줄을 어떻게 바꿔야 할까요?",
    code: "RewriteEngine On\nRewriteCond %{HTTPS} !=on\nRewriteRule ^ https://%{HTTP_HOST}%{REQUEST_URI} [R=301,L]",
    choices: [
      "RewriteCond %{HTTP:X-Forwarded-Proto} !=https",
      "RewriteCond %{SERVER_PORT} !=443",
      "RewriteCond %{HTTP:X-Forwarded-Proto} =https",
      "RewriteCond %{REQUEST_SCHEME} !=https"
    ],
    answer: 1,
    explain: "손님은 이미 HTTPS로 왔지만 아파치가 보는 연결은 늘 HTTP의 80번이라, 포트나 방식을 직접 보는 조건은 언제나 맞아 맴돌아요. 장비가 적어 준 값이 https가 아닐 때만 옮겨야 해요. 거꾸로 https일 때 옮기면 HTTPS 손님이 다시 맴돌아요."
  },
  {
    id: "linux1-067", certId: "linux1", day: 23, subject: "리눅스 실무의 이해", status: "확인 완료",
    question: "아래 스크립트를 두 번 실행했습니다. 한 번은 도는 동안 kill로, 다른 한 번은 kill -9로 끝냈습니다. 임시 파일 /tmp/job.$$는 각각 어떻게 될까요? ($$는 이 셸의 번호입니다)",
    code: "#!/bin/bash\ntrap 'rm -f /tmp/job.$$; exit 1' TERM\ntouch /tmp/job.$$\nwhile true; do sleep 1; done",
    choices: [
      "kill은 남고, kill -9는 지워진다",
      "둘 다 지워진다",
      "둘 다 남는다",
      "kill은 지워지고, kill -9는 남는다"
    ],
    answer: 4,
    explain: "kill은 기본으로 TERM 신호를 보내고, trap이 이 신호를 받아 파일을 지운 뒤 끝내요. kill -9의 KILL 신호는 프로그램이 받아서 처리할 수 없어 뒷정리 없이 바로 끝나요. 그래서 먼저 kill을 쓰고, 듣지 않을 때만 -9를 써요."
  },
  {
    id: "linux1-068", certId: "linux1", day: 23, subject: "리눅스 시스템 관리", status: "확인 완료",
    question: "100GB 볼륨을 멈추지 않고 백업하려고 5GB짜리 LVM 스냅숏(그 순간의 모습을 보여 주는 볼륨)을 만들어, 그것을 연결해 복사합니다. 복사하는 세 시간 동안 원본의 서로 다른 곳 8GB가 새로 쓰였습니다. 어떻게 될까요? (스냅숏이 저절로 늘어나는 설정은 없습니다)",
    code: null,
    choices: [
      "원본의 자료까지 깨져 둘 다 쓸 수 없다",
      "원본은 괜찮지만 스냅숏을 못 쓰게 되어 백업이 실패한다",
      "원본이 5GB까지만 쓰이고 그 뒤로는 멈춘다",
      "원본도 스냅숏도 괜찮고 백업에 새로 쓴 8GB가 더 들어간다"
    ],
    answer: 2,
    explain: "스냅숏은 원본이 바뀔 때마다 바뀌기 전 내용을 자기 자리에 옮겨 둬요. 바뀐 양이 5GB를 넘으면 자리가 없어 스냅숏은 못 쓰게 되고 원본은 그대로 돌아가요. 복사하는 동안 바뀔 양보다 넉넉하게 만들고 끝나면 지워요."
  },
  {
    id: "linux1-069", certId: "linux1", day: 23, subject: "네트워크 및 서비스의 활용", status: "확인 완료",
    question: "리눅스 방화벽이 바깥 주소 203.0.113.5의 80번으로 온 접속을 안쪽 웹 서버 10.0.0.10의 8080번으로 넘깁니다. 넘기는 규칙은 아래와 같고 FORWARD의 기본 정책은 DROP입니다. 접속이 되게 FORWARD에 더할 허용 규칙은? (답은 이미 허용되어 있습니다)",
    code: "iptables -t nat -A PREROUTING -d 203.0.113.5 -p tcp --dport 80 \\\n         -j DNAT --to-destination 10.0.0.10:8080",
    choices: [
      "-d 10.0.0.10 -p tcp --dport 8080 -j ACCEPT",
      "-d 203.0.113.5 -p tcp --dport 80 -j ACCEPT",
      "-d 203.0.113.5 -p tcp --dport 8080 -j ACCEPT",
      "-d 10.0.0.10 -p tcp --dport 80 -j ACCEPT"
    ],
    answer: 1,
    explain: "PREROUTING은 패킷이 들어오자마자 목적지를 바꾸고, FORWARD는 그 뒤에 봐요. 그래서 FORWARD에서는 이미 바뀐 주소 10.0.0.10과 포트 8080이 보여요. 바뀌기 전 값으로 적으면 규칙에 맞지 않아 DROP으로 버려져요."
  },
  {
    id: "linux1-070", certId: "linux1", day: 24, subject: "리눅스 실무의 이해", status: "확인 완료",
    question: "서버의 eth0은 인터넷 쪽(기본 경로), eth1은 사내망 쪽(10.1.1.5, 게이트웨이 10.1.1.1)입니다. 다른 층의 PC 172.16.0.5가 10.1.1.5로 접속하면 요청은 eth1로 들어오는데 응답이 돌아오지 않습니다. 결과가 아래와 같을 때 알맞은 조치는?",
    code: "$ ip route get 172.16.0.5\n172.16.0.5 via 203.0.113.1 dev eth0",
    choices: [
      "172.16.0.0/16 via 203.0.113.1 경로를 넣는다",
      "eth1의 주소를 172.16.0.6으로 바꾼다",
      "172.16.0.0/16 via 10.1.1.1 경로를 넣는다",
      "eth1에 기본 경로를 하나 더 똑같은 metric으로 넣는다"
    ],
    answer: 3,
    explain: "서버는 요청이 온 길을 기억하지 않고 경로 표만 보고 답을 보내요. 172.16.0.5로 가는 경로가 따로 없어 기본 경로인 인터넷 쪽으로 나가 버린 거예요. 사내망 대역을 eth1의 게이트웨이로 보내는 경로를 넣으면 들어온 쪽으로 나가요."
  },
  {
    id: "linux1-071", certId: "linux1", day: 24, subject: "리눅스 시스템 관리", status: "확인 완료",
    question: "서비스 web의 설정에 'After=db.service'만 적었습니다. db와 web이 모두 꺼져 있을 때 systemctl start web을 실행하면 어떻게 될까요?",
    code: null,
    choices: [
      "db가 먼저 켜지고 web이 켜진다",
      "web만 켜지고 db는 꺼진 채로 있다",
      "web이 먼저 켜지고 db가 켜진다",
      "db가 꺼져 있다는 오류가 나고 둘 다 안 켜진다"
    ],
    answer: 2,
    explain: "After는 둘을 함께 켤 때의 차례만 정하고, db를 켜 달라는 뜻은 없어요. db도 같이 켜지게 하려면 Requires=나 Wants=를 더해야 해요. 거꾸로 Requires=만 적으면 함께 켜지지만 차례가 정해지지 않아 거의 동시에 켜져요."
  },
  {
    id: "linux1-072", certId: "linux1", day: 24, subject: "네트워크 및 서비스의 활용", status: "확인 완료",
    question: "Postfix 기록에서 두 메일의 결과가 아래와 같습니다. 바르게 읽은 것은?",
    code: "가  to=<kim@a.example>, status=deferred\n    (connect to mx.a.example[198.51.100.7]:25: Connection timed out)\n나  to=<lee@b.example>, status=bounced\n    (host mx.b.example said: 550 5.1.1 User unknown)",
    choices: [
      "가와 나 모두 서버가 나중에 다시 보낸다",
      "가와 나 모두 보낸 사람에게 되돌려 보냈다",
      "가는 되돌려 보냈고, 나는 서버가 나중에 다시 보낸다",
      "가는 서버가 나중에 다시 보내고, 나는 되돌려 보냈다"
    ],
    answer: 4,
    explain: "deferred는 상대 서버에 닿지 못한 것처럼 잠깐일 수 있는 문제라 대기 줄에 두고 다시 보내요. bounced는 받는 사람이 없다는 답처럼 다시 보내도 소용없는 문제라 보낸 사람에게 알려 줘요. 여러 곳으로 가는 메일이 모두 가처럼 멈추면 우리 쪽 25번 포트가 나갈 때 막혔는지 봐요."
  },
  {
    id: "linux1-073", certId: "linux1", day: 25, subject: "리눅스 실무의 이해", status: "확인 완료",
    question: "부서별 지출이 든 pay.txt에 아래 명령을 실행한 결과는?",
    code: "sales 30\ndev   5\nsales 20\ndev   40\nhr    15\n$ awk '$2 >= 10 {s[$1] += $2} END {for (k in s) print k, s[k]}' pay.txt | sort",
    choices: [
      "dev 45, hr 15, sales 50",
      "dev 40, sales 50",
      "hr 15, dev 40, sales 50",
      "dev 40, hr 15, sales 50"
    ],
    answer: 4,
    explain: "둘째 칸이 10 이상인 줄만 골라 첫째 칸의 이름별로 더해요. dev의 5는 조건에 맞지 않아 빠지고 40만 남아요. awk가 꺼내는 차례는 정해져 있지 않아서, 맨 뒤의 sort가 이름 차례로 다시 늘어놓아요."
  },
  {
    id: "linux1-074", certId: "linux1", day: 25, subject: "리눅스 시스템 관리", status: "확인 완료",
    question: "로그인할 때 쓰는 PAM 설정이 아래와 같습니다. 어떤 사용자가 로그인할 때 저마다의 결과가 오른쪽과 같았습니다. 마지막 결과는?",
    code: "auth  required    A     실패\nauth  sufficient  B     성공\nauth  required    C     성공",
    choices: [
      "B가 성공해 바로 로그인된다",
      "C까지 확인하고 거절된다",
      "C까지 확인하고 로그인된다",
      "A에서 바로 멈추고 거절된다"
    ],
    answer: 2,
    explain: "required는 실패해도 바로 멈추지 않고 나머지를 다 확인한 뒤 거절해요. sufficient는 앞의 required가 모두 성공했을 때만 거기서 바로 통과시키므로, A가 실패한 뒤의 B는 힘이 없어요. A에서 바로 멈추게 하려면 requisite를 써요."
  },
  {
    id: "linux1-075", certId: "linux1", day: 25, subject: "네트워크 및 서비스의 활용", status: "확인 완료",
    question: "NFS로 서버의 /data를 클라이언트가 함께 씁니다. 두 컴퓨터의 계정 번호가 아래처럼 다릅니다. 서버의 plan.txt는 서버의 kim이 주인이고 권한은 600입니다. 클라이언트에서 이 파일을 읽을 수 있는 일반 사용자는? (따로 바꿔 주는 설정이 없는 기본 인증입니다)",
    code: "          서버      클라이언트\nkim      1001      1002\nlee      1002      1001",
    choices: [
      "kim",
      "kim과 lee",
      "lee",
      "아무도 없다"
    ],
    answer: 3,
    explain: "기본 방식의 NFS는 이름이 아니라 번호로 사람을 알아봐요. 파일 주인은 1001번인데 클라이언트에서 1001번은 lee라서, 엉뚱하게 lee가 주인처럼 열 수 있어요. 여러 컴퓨터가 함께 쓰면 LDAP 같은 것으로 번호를 똑같이 맞춰야 해요."
  },
  {
    id: "linux1-076", certId: "linux1", day: 26, subject: "리눅스 실무의 이해", status: "확인 완료",
    question: "ssh -X로 서버에 들어갔더니 아래와 같이 나오고 그래픽 프로그램이 켜지지 않습니다. 내 PC의 X 서버는 잘 돌고, 다른 서버에는 -X가 잘 됩니다. 알맞은 조치는?",
    code: "X11 forwarding request failed on channel 0\n[kim@server ~]$ echo \"[$DISPLAY]\"\n[]",
    choices: [
      "서버의 X11 전달 설정과 xauth 설치를 확인한다",
      "서버에서 export DISPLAY=:0을 실행한다",
      "내 PC에서 xhost +를 실행한다",
      "서버에 그래픽 화면(graphical.target)을 켠다"
    ],
    answer: 1,
    explain: "다른 서버에는 되니 내 PC 쪽은 정상이고, 서버가 전달 요청을 거절한 거예요. sshd_config의 X11Forwarding이 no이거나, 서버에 xauth 프로그램이 없어도 이렇게 돼요. DISPLAY는 전달이 되면 저절로 정해지고, 서버에는 그래픽 화면이 없어도 괜찮아요."
  },
  {
    id: "linux1-077", certId: "linux1", day: 26, subject: "리눅스 시스템 관리", status: "확인 완료",
    question: "두 프로그램 모두 로그 파일을 한 번 열어 계속 붙잡고 씁니다. logrotate로 돌려 낸 뒤 새 로그는 비어 있고 옛 로그(.1)만 커집니다. 프로그램을 멈추지 않고 고치려면 설정에 각각 무엇을 더해야 할까요?",
    code: "A  HUP 신호를 받으면 로그를 다시 연다. 기록을 한 줄도 잃으면 안 된다\nB  로그를 다시 여는 기능이 없다. 기록을 몇 줄 잃는 것은 괜찮다",
    choices: [
      "A는 copytruncate, B는 postrotate의 kill -HUP",
      "A는 postrotate의 kill -HUP, B는 copytruncate",
      "A와 B 모두 postrotate의 kill -HUP",
      "A와 B 모두 copytruncate"
    ],
    answer: 2,
    explain: "이름을 바꿔도 프로그램이 붙잡은 파일은 그대로라 옛 파일에 계속 써요. A는 신호를 보내 새 파일을 열게 하면 잃는 줄이 없어요. B는 내용을 복사한 뒤 원래 파일을 비우는 copytruncate를 쓰는데, 복사와 비우기 사이에 적힌 줄은 사라질 수 있어요."
  },
  {
    id: "linux1-078", certId: "linux1", day: 26, subject: "네트워크 및 서비스의 활용", status: "확인 완료",
    question: "삼바 공유의 설정이 아래와 같습니다. Windows에서 새 파일과 새 폴더를 만들 때, 삼바가 처음 계산한 권한이 파일은 0744이고 폴더는 0755라면 서버에 만들어지는 권한은 차례로?",
    code: "create mask          = 0660\nforce create mode    = 0020\ndirectory mask       = 0770\nforce directory mode = 2000",
    choices: [
      "0660, 0750",
      "0640, 2750",
      "0660, 2750",
      "0764, 2755"
    ],
    answer: 3,
    explain: "mask는 겹치는 권한만 남기고 force는 꼭 넣을 권한을 더해요. 파일은 0744에서 0640이 남고 0020을 더해 0660이에요. 폴더는 0755에서 0750이 남고 2000을 더해 2750이라, 안에 만드는 파일이 폴더의 그룹을 물려받아요."
  },
  {
    id: "linux1-079", certId: "linux1", day: 27, subject: "리눅스 실무의 이해", status: "확인 완료",
    question: "2TB 디스크만으로 서버를 꾸밉니다. 아래 조건을 모두 지키려면 디스크는 적어도 몇 개 필요할까요?",
    code: "운영체제용  자료용과 따로, 디스크 2개로 RAID 1\n자료용     쓸 수 있는 용량 8TB 이상\n          어느 디스크 두 개가 함께 고장 나도 자료가 남을 것\n          하나가 고장 나면 사람 없이 바로 되살리기를 시작할 것",
    choices: [
      "8개",
      "9개",
      "10개",
      "7개"
    ],
    answer: 2,
    explain: "어느 두 개가 고장 나도 버티려면 RAID 6이 알맞고, 8TB에는 자료 몫 4개와 복구 몫 2개로 6개가 들어요. 바로 되살리려면 예비 디스크 1개가 더 있어야 해요. 운영체제용 2개까지 더해 9개예요. RAID 10은 짝을 이룬 두 개가 함께 고장 나면 자료를 잃어요."
  },
  {
    id: "linux1-080", certId: "linux1", day: 27, subject: "리눅스 시스템 관리", status: "확인 완료",
    question: "RAID 5 배열에서 sdd가 빠져 [UUU_] 상태입니다. 남은 디스크를 살피니 sdb에 읽기 어려운 곳이 조금씩 늘고 있습니다. 어제까지의 백업은 없습니다. 가장 안전한 차례는?",
    code: null,
    choices: [
      "sdb를 먼저 빼고 새 디스크를 넣는다 → sdd를 바꾼다 → 백업한다",
      "서버를 다시 시작한다 → sdd를 바꾼다 → 백업한다",
      "중요한 자료부터 백업한다 → sdd를 바꾼다 → 다 되살린 뒤 sdb를 바꾼다",
      "sdd와 sdb를 함께 빼고 새 디스크 두 개를 넣는다 → 백업한다"
    ],
    answer: 3,
    explain: "RAID 5는 하나까지만 견뎌서 지금 sdb까지 빠지면 모두 잃어요. 새 디스크를 넣으면 남은 디스크를 끝까지 읽으며 되살리는데, 그때 약한 sdb가 고장 날 수 있어 자료부터 옮겨 둬요. sdd를 다 되살려 여유가 생긴 다음에 sdb를 바꿔요."
  },
  {
    id: "linux1-081", certId: "linux1", day: 27, subject: "네트워크 및 서비스의 활용", status: "확인 완료",
    question: "ISC DHCP 서버의 설정이 아래와 같습니다. 세 기기가 주소를 빌릴 때 실제로 빌리는 시간은 차례로?",
    code: "default-lease-time 3600;\nmax-lease-time     7200;\nsubnet 10.0.1.0 netmask 255.255.255.0 {\n    range 10.0.1.100 10.0.1.200;\n    default-lease-time 600;\n    max-lease-time     1200;\n}\nsubnet 10.0.2.0 netmask 255.255.255.0 {\n    range 10.0.2.100 10.0.2.200;\n}\n\n기기 1  10.0.1.0 쪽, 원하는 시간을 말하지 않음\n기기 2  10.0.1.0 쪽, 86400초를 원함\n기기 3  10.0.2.0 쪽, 1800초를 원함",
    choices: [
      "3600초, 7200초, 1800초",
      "600초, 600초, 1800초",
      "600초, 1200초, 1800초",
      "600초, 1200초, 3600초"
    ],
    answer: 3,
    explain: "서브넷 안에 적은 값이 바깥의 값보다 먼저예요. 원하는 시간을 말하지 않은 기기 1은 기본값 600초이고, 하루를 원한 기기 2는 최댓값 1200초로 줄어요. 기기 3의 서브넷에는 따로 적은 값이 없어 바깥의 최댓값 7200초를 따르니 원한 1800초를 그대로 받아요."
  },
  {
    id: "linux1-082", certId: "linux1", day: 28, subject: "리눅스 실무의 이해", status: "확인 완료",
    question: "Rocky Linux 8에서 커널을 새로 올리려는데 /boot에 공간이 없다고 합니다. 설치된 커널과 지금 상태가 아래와 같을 때, 지워도 가장 안전한 것은? (110은 어제 설치했고 아직 재부팅하지 않았습니다)",
    code: "$ rpm -q kernel-core\nkernel-core-4.18.0-80.el8\nkernel-core-4.18.0-100.el8\nkernel-core-4.18.0-110.el8\n$ uname -r\n4.18.0-100.el8",
    choices: [
      "100",
      "110",
      "100과 110",
      "80"
    ],
    answer: 4,
    explain: "지금 돌고 있는 100은 잘 켜진다고 확인된 커널이라 남겨야 해요. 110은 아직 켜 보지 않아, 문제가 생기면 100으로 돌아올 수 있어야 해요. 그래서 가장 오래되고 쓰지 않는 80을 dnf remove로 지워요."
  },
  {
    id: "linux1-083", certId: "linux1", day: 28, subject: "리눅스 시스템 관리", status: "확인 완료",
    question: "ops 그룹이 /etc/nginx/nginx.conf만 고칠 수 있게 하고, 편집기에서 root 셸을 여는 일은 막으려고 합니다. sudoers에 넣을 줄로 가장 알맞은 것은?",
    code: null,
    choices: [
      "%ops ALL=(root) sudoedit /etc/nginx/nginx.conf",
      "%ops ALL=(root) /usr/bin/vi /etc/nginx/nginx.conf",
      "%ops ALL=(root) /usr/bin/vi /etc/nginx/*",
      "%ops ALL=(root) NOPASSWD: /usr/bin/vi"
    ],
    answer: 1,
    explain: "vi를 root로 실행하게 하면 편집기 안에서 셸을 열어 root로 무엇이든 할 수 있어요. sudoedit은 파일의 복사본을 사용자 자신의 권한으로 고치게 하고, 끝나면 원래 자리에 옮겨 줘요. 편집기가 root로 돌지 않으니 셸을 열어도 자기 권한뿐이에요."
  },
  {
    id: "linux1-084", certId: "linux1", day: 28, subject: "네트워크 및 서비스의 활용", status: "확인 완료",
    question: "웹 서버를 멈추게 한 공격 세 가지의 자취입니다. 가장 알맞은 대응을 차례로 짝지은 것은?",
    code: "1. SYN-RECV 상태가 수천 개 쌓임\n2. ESTAB 상태가 수천 개이고, 요청 머리글을 10초에 한 글자씩 보냄\n3. 원하지 않은 UDP 답이 회선 용량 1Gbps를 가득 채움",
    choices: [
      "통신사에 앞단 차단 요청, tcp_syncookies 켜기, 요청을 기다리는 시간 줄이기",
      "tcp_syncookies 켜기, 요청을 기다리는 시간 줄이기, 통신사에 앞단 차단 요청",
      "요청을 기다리는 시간 줄이기, tcp_syncookies 켜기, 통신사에 앞단 차단 요청",
      "tcp_syncookies 켜기, 통신사에 앞단 차단 요청, 요청을 기다리는 시간 줄이기"
    ],
    answer: 2,
    explain: "1은 연결 요청만 쏟아붓는 SYN 플러딩, 2는 연결을 맺고 아주 천천히 보내 자리를 붙잡는 공격이에요. 3은 회선 자체를 채우므로 서버에서 버려도 이미 늦어, 회선에 들어오기 전에 통신사에서 막아야 해요. 어디가 바닥났는지를 보고 막을 자리를 정해요."
  },
  {
    id: "linux1-085", certId: "linux1", day: 29, subject: "리눅스 실무의 이해", status: "확인 완료",
    question: "bash에서 아래 스크립트를 실행하면 나오는 것은?",
    code: "x=1\nf() {\n  local x=5\n  y=$((x + 1))\n  return 300\n}\nf\nr=$?\necho \"$x $y $r\"",
    choices: [
      "1 6 44",
      "5 6 300",
      "1 6 300",
      "1 2 44"
    ],
    answer: 1,
    explain: "local x는 함수 안에서만 쓰여 바깥의 x는 1 그대로예요. y는 local이 없어 함수 밖에서도 6으로 보여요. 종료 코드는 0~255까지만 담을 수 있어 300은 256을 뺀 44가 돼요."
  },
  {
    id: "linux1-086", certId: "linux1", day: 29, subject: "리눅스 시스템 관리", status: "확인 완료",
    question: "/var/log/secure를 정리한 것입니다. 198.51.100.23은 회사에서 쓰지 않는 주소이고, kim은 사내 주소에서 접속한 진짜 직원입니다. 증거를 따로 남긴 뒤 바로 막아야 할 계정은?",
    code: "02:01~02:13  Failed password for backup from 198.51.100.23 (200번)\n02:14        Accepted password for backup from 198.51.100.23\n02:16        sudo: backup : COMMAND=/usr/sbin/useradd -o -u 0 sys1\n02:20        Accepted password for sys1 from 198.51.100.23\n09:00        Accepted publickey for kim from 10.0.0.15",
    choices: [
      "backup",
      "backup, sys1",
      "sys1",
      "backup, sys1, kim"
    ],
    answer: 2,
    explain: "공격자는 backup의 비밀번호를 맞혀 들어온 뒤, 번호가 0인 sys1을 만들었어요. 번호 0은 이름이 달라도 root와 같은 권한이라 backup만 막으면 sys1로 다시 들어와요. 이미 root 권한을 얻었으니 계정만 막고 끝내지 말고, 서버를 떼어 내 다시 설치하는 것까지 생각해요."
  },
  {
    id: "linux1-087", certId: "linux1", day: 29, subject: "네트워크 및 서비스의 활용", status: "확인 완료",
    question: "아래 두 규칙이 차례로 있습니다. 조용하던 서버에 한 주소에서 새 SSH 접속이 1초에 하나씩 40초 동안 40개 왔습니다. 통과한 접속은 모두 몇 개일까요? (burst만큼은 바로 통과하고, 그 뒤로는 12초에 하나씩 다시 채워집니다)",
    code: "-p tcp --dport 22 -m conntrack --ctstate NEW \\\n   -m limit --limit 5/minute --limit-burst 5 -j ACCEPT\n-p tcp --dport 22 -m conntrack --ctstate NEW -j DROP",
    choices: [
      "3개",
      "5개",
      "8개",
      "20개"
    ],
    answer: 3,
    explain: "처음 5개는 바로 통과해요. 1분에 5개면 12초에 하나씩 채워지니, 시작하고 12초, 24초, 36초 뒤의 접속이 하나씩 더 통과해 모두 8개예요. limit은 주소를 가리지 않고 함께 세므로, 이때는 진짜 관리자의 접속도 막힐 수 있어요."
  },
  {
    id: "linux1-088", certId: "linux1", day: 30, subject: "리눅스 실무의 이해", status: "확인 완료",
    question: "서비스 app이 'Too many open files' 오류로 멈춥니다. 관리자가 자기 셸에서 ulimit -n을 65535로 올리고 systemctl restart app을 했지만 그대로입니다. 알맞은 조치는?",
    code: "$ grep 'open files' /proc/$(pidof app)/limits\nMax open files     1024     1024     files",
    choices: [
      "셸에서 ulimit -n을 더 큰 값으로 올린다",
      "app의 로그 파일을 지우고 다시 시작한다",
      "서비스 설정에 LimitNOFILE=65535를 적고 다시 읽어 시작한다",
      "/etc/fstab에 열 수 있는 파일 수를 적고 다시 연결한다"
    ],
    answer: 3,
    explain: "ulimit은 그 셸과 거기서 켠 프로그램에만 쓰여요. 서비스는 셸이 아니라 systemd가 켜므로 서비스 설정의 LimitNOFILE을 따라요. 바꾼 뒤에는 systemctl daemon-reload와 restart가 필요하고, 숫자가 끝없이 늘면 파일을 닫지 않는 프로그램 오류인지도 봐요."
  },
  {
    id: "linux1-089", certId: "linux1", day: 30, subject: "리눅스 시스템 관리", status: "확인 완료",
    question: "Rocky Linux 8에서 홈에 만들어 둔 page.html을 mv로 /var/www/html에 옮겼더니, 웹에서 403 오류가 납니다. 확인한 결과가 아래와 같을 때 알맞은 조치는?",
    code: "$ ls -lZ /var/www/html\n-rw-r--r--. root root  ...:httpd_sys_content_t:s0  index.html\n-rw-r--r--. root root  ...:user_home_t:s0          page.html",
    choices: [
      "chmod 777 /var/www/html/page.html",
      "restorecon /var/www/html/page.html",
      "chown apache /var/www/html/page.html",
      "setenforce 0으로 SELinux를 늘 꺼 둔다"
    ],
    answer: 2,
    explain: "읽기 권한은 모두에게 있는데 SELinux 문맥이 '홈의 파일'(user_home_t)이라 웹 서버가 못 읽어요. mv는 원래 문맥을 그대로 가져오고, restorecon은 지금 있는 자리에 맞는 문맥으로 되돌려 줘요. SELinux를 끄면 열리기는 해도 다른 보호까지 모두 사라져요."
  },
  {
    id: "linux1-090", certId: "linux1", day: 30, subject: "네트워크 및 서비스의 활용", status: "확인 완료",
    question: "서버의 랜카드는 eth0 하나이고, 사무실(10.0.0.0/24)과 창고(10.0.20.0/24), 인터넷의 접속이 모두 이리로 들어옵니다. 웹이 사무실에서는 되고 창고에서는 안 됩니다. 인터넷에는 웹을 열지 않으면서 창고에서도 되게 하는 명령은?",
    code: "# firewall-cmd --get-active-zones\ninternal\n  sources: 10.0.0.0/24\npublic\n  interfaces: eth0\n# firewall-cmd --zone=internal --list-services\nhttp ssh\n# firewall-cmd --zone=public --list-services\nssh",
    choices: [
      "firewall-cmd --zone=public --add-service=http",
      "firewall-cmd --zone=public --add-source=10.0.20.0/24",
      "firewall-cmd --zone=internal --change-interface=eth0",
      "firewall-cmd --zone=internal --add-source=10.0.20.0/24"
    ],
    answer: 4,
    explain: "firewalld는 보낸 주소가 등록된 구역을 먼저 보고, 없으면 들어온 랜카드의 구역을 써요. 창고 주소는 등록되지 않아 http가 없는 public으로 들어와요. 창고를 internal에 넣으면 돼요. public에 http를 더하거나 eth0을 internal로 옮기면 인터넷에도 웹이 열려요."
  }
];
