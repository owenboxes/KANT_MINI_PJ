// 11~20일 차 (난이도 중). 직접 만든 문제예요. 칸 설명은 index.js에 있어요.
// 검증(정답을 가리고 풀기, 해설 확인)을 통과하면 status를 "확인 완료"로 바꿔요.
export default [
  {
    id: "linux1-031", certId: "linux1", day: 11, subject: "리눅스 실무의 이해", status: "확인 완료",
    question: "bash에서 아래를 실행하면 나오는 것은?",
    code: "f=/srv/log/app.2026.log\necho \"${f##*/} ${f%.*}\"",
    choices: [
      "app.2026.log /srv/log/app",
      "app.2026.log /srv/log/app.2026",
      "srv/log/app.2026.log /srv/log/app.2026",
      "srv/log/app.2026.log /srv/log/app"
    ],
    answer: 2,
    explain: "##*/는 앞에서부터 가장 길게 맞는 '/까지'를 떼어 파일 이름만 남겨요. %.*는 뒤에서부터 가장 짧게 맞는 '.부터 끝까지'를 떼어서 .log만 사라져요. #이나 %를 두 번 쓰면 길게, 한 번 쓰면 짧게 떼요."
  },
  {
    id: "linux1-032", certId: "linux1", day: 11, subject: "리눅스 시스템 관리", status: "확인 완료",
    question: "chage -l kim의 결과가 아래와 같습니다. kim이 1월 5일에 맞는 비밀번호로 로그인하면 어떻게 될까요?",
    code: "Last password change                 : Dec 01, 2026\nPassword expires                     : Dec 31, 2026\nPassword inactive                    : Jan 10, 2027\nAccount expires                      : never",
    choices: [
      "아무 말 없이 평소처럼 로그인된다",
      "비밀번호가 만료되어 로그인할 수 없다",
      "계정이 지워져 로그인할 수 없다",
      "새 비밀번호를 정하라고 하고, 바꾸면 로그인된다"
    ],
    answer: 4,
    explain: "비밀번호가 만료된 뒤에도 비활성 날짜까지는 로그인하면서 비밀번호를 바꿀 기회를 줘요. 1월 5일은 만료일과 비활성 날짜 사이예요. 1월 10일을 넘기면 스스로 바꿀 수 없어 관리자가 풀어 줘야 해요."
  },
  {
    id: "linux1-033", certId: "linux1", day: 11, subject: "네트워크 및 서비스의 활용", status: "확인 완료",
    question: "아파치 2.4에서 관리자 페이지에 아래 설정을 넣었습니다. 접속할 수 있는 곳은?",
    code: "<RequireAll>\n    Require ip 10.0.0.0/16\n    Require not ip 10.0.5.0/24\n</RequireAll>",
    choices: [
      "10.0.9.7",
      "10.0.5.7",
      "10.5.0.7",
      "192.168.0.7"
    ],
    answer: 1,
    explain: "RequireAll은 안의 조건을 모두 채워야 들어올 수 있다는 뜻이에요. 10.0으로 시작하면서 10.0.5로 시작하지 않는 10.0.9.7만 두 조건에 맞아요. 10.5.0.7은 비슷해 보여도 둘째 칸이 5라 10.0.0.0/16 밖이에요."
  },
  {
    id: "linux1-034", certId: "linux1", day: 12, subject: "리눅스 실무의 이해", status: "확인 완료",
    question: "아래 스크립트를 bash run.sh red green blue로 실행하면 나오는 것은?",
    code: "n=$#\nshift\necho \"$n $# $1\"",
    choices: [
      "3 3 red",
      "3 2 red",
      "3 2 green",
      "2 2 green"
    ],
    answer: 3,
    explain: "$#은 넘겨받은 값의 개수이고 $1은 첫 번째 값이에요. shift는 맨 앞의 값을 버리고 나머지를 한 칸씩 당겨서, 개수가 2로 줄고 green이 첫 번째가 돼요. n에는 shift 전의 3이 그대로 남아 있어요."
  },
  {
    id: "linux1-035", certId: "linux1", day: 12, subject: "리눅스 시스템 관리", status: "확인 완료",
    question: "sudoers의 맨 끝에 아래 두 줄을 이 차례로 적었습니다. kim이 sudo로 passwd root와 passwd lee를 실행하면?",
    code: "kim ALL=(root) !/usr/bin/passwd root\nkim ALL=(root) /usr/bin/passwd *",
    choices: [
      "passwd root만 된다",
      "passwd lee만 된다",
      "둘 다 된다",
      "둘 다 안 된다"
    ],
    answer: 3,
    explain: "sudoers는 여러 줄이 맞으면 마지막에 맞는 줄을 따라요. passwd root는 금지한 첫 줄에도, 모두 허용한 둘째 줄에도 맞아서 결국 허용돼요. 금지하는 줄은 허용하는 줄보다 아래에 적어야 해요."
  },
  {
    id: "linux1-036", certId: "linux1", day: 12, subject: "네트워크 및 서비스의 활용", status: "확인 완료",
    question: "example.com 영역 파일에 아래처럼 적었더니 www.example.com으로 접속되지 않습니다. $ORIGIN은 example.com.입니다. 셋째 줄을 어떻게 고쳐야 할까요?",
    code: "web   IN  A      203.0.113.20\nmail  IN  A      203.0.113.21\nwww   IN  CNAME  web.example.com",
    choices: [
      "끝에 점을 붙여 web.example.com. 으로 적는다",
      "CNAME을 A로 바꾼다",
      "앞의 www를 www.example.com으로 바꾼다",
      "CNAME 뒤를 203.0.113.20으로 바꾼다"
    ],
    answer: 1,
    explain: "영역 파일에서 끝에 점이 없는 이름에는 뒤에 example.com.이 저절로 붙어요. 그래서 web.example.com.example.com.을 가리키게 돼요. 점을 붙이거나 아예 web이라고만 적으면 되고, CNAME 뒤에는 주소가 아니라 이름이 와야 해요."
  },
  {
    id: "linux1-037", certId: "linux1", day: 13, subject: "리눅스 실무의 이해", status: "확인 완료",
    question: "CPU가 4개인 서버가 몹시 느립니다. 살펴본 결과가 아래와 같을 때 가장 먼저 볼 곳은?",
    code: "부하 평균(1분)       14.2\nCPU 사용            사용자 3%, 시스템 2%, 입출력 대기 70%\n상태가 D인 프로세스    12개\n상태가 R인 프로세스    1개",
    choices: [
      "CPU를 많이 쓰는 프로세스",
      "부모가 거두지 않은 좀비 프로세스",
      "네트워크 카드의 연결 속도",
      "디스크나 네트워크 저장소의 응답"
    ],
    answer: 4,
    explain: "부하 평균에는 CPU를 기다리는 프로세스뿐 아니라 D 상태, 곧 디스크 같은 장치의 답을 기다리는 프로세스도 들어가요. CPU는 거의 놀고 입출력 대기가 70%이니 저장 장치가 느리거나 끊긴 거예요. D 상태는 kill -9도 바로 듣지 않아요."
  },
  {
    id: "linux1-038", certId: "linux1", day: 13, subject: "리눅스 시스템 관리", status: "확인 완료",
    question: "kim의 계정은 어제부터 있었습니다. 오늘 관리자가 /etc/skel에 guide.txt를 넣은 다음 useradd -m lee로 새 계정을 만들었습니다. guide.txt가 있는 홈 디렉터리는?",
    code: null,
    choices: [
      "kim의 홈",
      "lee의 홈",
      "kim과 lee의 홈",
      "어느 홈에도 없다"
    ],
    answer: 2,
    explain: "/etc/skel의 파일은 홈 디렉터리를 처음 만들 때 한 번 복사돼요. 그래서 나중에 만든 lee에게만 생기고, 이미 있던 kim에게는 따로 복사해 줘야 해요. .bashrc 같은 기본 설정 파일도 여기서 복사된 거예요."
  },
  {
    id: "linux1-039", certId: "linux1", day: 13, subject: "네트워크 및 서비스의 활용", status: "확인 완료",
    question: "NFS 서버가 /data를 아래처럼 내보냅니다. /data는 누구나 쓸 수 있습니다. 클라이언트 192.168.0.10의 root가 여기에 파일을 만들었습니다. 서버에서 본 파일의 주인은?",
    code: "/data 192.168.0.10(rw,sync)",
    choices: [
      "nobody(번호 65534)",
      "root",
      "클라이언트에 처음 만든 일반 사용자",
      "파일이 만들어지지 않는다"
    ],
    answer: 1,
    explain: "NFS는 기본으로 root_squash가 켜져 있어, 클라이언트의 root를 권한이 거의 없는 익명 사용자로 바꿔요. 남의 컴퓨터의 root가 서버 파일을 마음대로 다루지 못하게 하려는 거예요. no_root_squash로 끌 수 있지만 꼭 필요할 때만 써요."
  },
  {
    id: "linux1-040", certId: "linux1", day: 14, subject: "리눅스 실무의 이해", status: "확인 완료",
    question: "쓰지 않는 네트워크 브리지 관련 모듈을 내리려고 합니다. lsmod 결과가 아래와 같을 때 rmmod로 내릴 수 있는 차례는?",
    code: "Module          Size   Used by\nbr_netfilter   32768   0\nbridge        311296   1 br_netfilter\nstp            16384   1 bridge",
    choices: [
      "stp → bridge → br_netfilter",
      "bridge → br_netfilter → stp",
      "br_netfilter → bridge → stp",
      "br_netfilter → stp → bridge"
    ],
    answer: 3,
    explain: "Used by에는 이 모듈을 쓰고 있는 다른 모듈이 나와요. 쓰는 곳이 0인 br_netfilter부터 내리면 bridge가 풀리고, 그다음 stp가 풀려요. 쓰이고 있는 모듈을 먼저 내리려 하면 '사용 중'이라는 오류가 나요."
  },
  {
    id: "linux1-041", certId: "linux1", day: 14, subject: "리눅스 시스템 관리", status: "확인 완료",
    question: "systemd 서비스 파일에 Restart=on-failure를 적었습니다. 아래 가운데 서비스가 저절로 다시 켜지는 경우를 모두 고르면?",
    code: "가  프로그램이 할 일을 마치고 종료 코드 0으로 끝났다\n나  프로그램이 오류로 종료 코드 1을 내고 끝났다\n다  다른 관리자가 kill -9로 프로그램을 끝냈다\n라  관리자가 systemctl stop으로 멈췄다",
    choices: [
      "나",
      "나, 다",
      "가, 나, 다",
      "나, 다, 라"
    ],
    answer: 2,
    explain: "on-failure는 0이 아닌 종료 코드나 KILL 같은 신호로 끝났을 때, 곧 실패했을 때만 다시 켜요. 정상으로 끝난 가까지 켜려면 always를 써요. systemctl stop은 관리자가 뜻한 일이라 always여도 다시 켜지 않아요."
  },
  {
    id: "linux1-042", certId: "linux1", day: 14, subject: "네트워크 및 서비스의 활용", status: "확인 완료",
    question: "Rocky Linux 8의 웹 서버에서 아래 명령을 실행하고 success라는 글자까지 보았습니다. 그런데 다른 PC에서 아직 접속이 안 됩니다. 웹 서버는 잘 돌아갑니다. 지금 바로 열리게 하려면?",
    code: "firewall-cmd --permanent --add-service=http",
    choices: [
      "같은 명령을 한 번 더 실행한다",
      "systemctl restart httpd를 실행한다",
      "firewall-cmd --list-services를 실행한다",
      "firewall-cmd --reload를 실행한다"
    ],
    answer: 4,
    explain: "--permanent는 저장된 설정만 바꾸고 지금 돌고 있는 설정은 그대로 둬요. --reload로 저장된 설정을 다시 읽어야 바로 열려요. 거꾸로 --permanent 없이 넣으면 바로 열리지만 재부팅하면 사라져요."
  },
  {
    id: "linux1-043", certId: "linux1", day: 15, subject: "리눅스 실무의 이해", status: "확인 완료",
    question: "Rocky Linux 8의 root 비밀번호를 잊어, 부팅 메뉴에서 커널 줄 끝에 rd.break를 붙여 응급 셸로 들어왔습니다. 이어서 할 일의 차례는? (SELinux를 쓰고 있습니다)",
    code: "가  passwd로 새 비밀번호를 정한다\n나  chroot /sysroot로 원래 시스템 안으로 들어간다\n다  mount -o remount,rw /sysroot로 쓸 수 있게 연결한다\n라  touch /.autorelabel로 문맥을 다시 붙이게 하고 나간다",
    choices: [
      "나 → 다 → 가 → 라",
      "가 → 다 → 나 → 라",
      "다 → 가 → 나 → 라",
      "다 → 나 → 가 → 라"
    ],
    answer: 4,
    explain: "이때 원래 시스템은 /sysroot에 읽기 전용으로 연결되어 있어 먼저 쓸 수 있게 바꿔요. chroot로 들어가야 응급 셸이 아닌 원래 시스템의 비밀번호가 바뀌어요. 마지막 표시를 빼먹으면 바뀐 파일의 SELinux 문맥이 맞지 않아 로그인이 안 될 수 있어요."
  },
  {
    id: "linux1-044", certId: "linux1", day: 15, subject: "리눅스 시스템 관리", status: "확인 완료",
    question: "어젯밤 서버가 저절로 재부팅되었습니다. 그 전의 기록을 보려고 journalctl -b -1을 실행했더니 지난 부팅의 기록이 없다고 나옵니다. 다음부터는 재부팅해도 기록이 남게 하려면?",
    code: "$ grep Storage /etc/systemd/journald.conf\n#Storage=auto\n$ ls -d /var/log/journal\nls: cannot access '/var/log/journal': No such file or directory",
    choices: [
      "journalctl --vacuum-time=1d를 실행한다",
      "journald.conf에 Storage=persistent를 적고 journald를 다시 시작한다",
      "journald.conf에 Storage=volatile을 적고 journald를 다시 시작한다",
      "/run/log/journal 디렉터리의 권한을 777로 바꾼다"
    ],
    answer: 2,
    explain: "auto는 /var/log/journal이 있을 때만 디스크에 저장해요. 지금은 없어서 메모리인 /run 아래에만 쌓였고 재부팅하며 사라졌어요. persistent는 디렉터리를 만들어 디스크에 남기고, volatile은 반대로 메모리에만 둬요."
  },
  {
    id: "linux1-045", certId: "linux1", day: 15, subject: "네트워크 및 서비스의 활용", status: "확인 완료",
    question: "Postfix 메일 서버의 /etc/aliases에 아래 줄을 넣어 저장했습니다. 그런데 root에게 온 메일이 아직 kim에게 가지 않습니다. 할 일은?",
    code: "root:   kim",
    choices: [
      "kim을 root 그룹에 넣는다",
      "DNS에 kim의 MX 레코드를 넣는다",
      "newaliases를 실행한다",
      "root의 메일함을 kim의 홈으로 옮긴다"
    ],
    answer: 3,
    explain: "Postfix는 글로 된 /etc/aliases를 바로 읽지 않고, 빨리 찾도록 바꾼 데이터베이스 파일을 읽어요. newaliases가 그 파일을 새로 만들어 줘요. 별명은 이 서버 안에서 받는 메일에만 쓰여서 DNS와는 상관없어요."
  },
  {
    id: "linux1-046", certId: "linux1", day: 16, subject: "리눅스 실무의 이해", status: "확인 완료",
    question: "NetworkManager를 쓰는 서버에서 아래 명령으로 주소를 바꿨습니다. 오류는 없었는데 ip addr에는 옛 주소가 그대로 보입니다. 알맞은 것은?",
    code: "nmcli con mod eth0 ipv4.addresses 192.168.0.50/24",
    choices: [
      "저장만 되었으니 nmcli con up eth0으로 적용한다",
      "명령이 틀렸으니 ip addr add로 넣어야 저장된다",
      "주소가 겹쳤으니 다른 주소로 다시 넣는다",
      "저장도 안 되었으니 nmcli con save를 실행한다"
    ],
    answer: 1,
    explain: "con mod는 저장된 연결 설정만 바꾸고 지금 쓰는 주소는 그대로 둬요. con up으로 연결을 다시 올리거나 재부팅해야 적용돼요. ip addr add는 거꾸로 지금만 바뀌고 저장되지 않아요."
  },
  {
    id: "linux1-047", certId: "linux1", day: 16, subject: "리눅스 시스템 관리", status: "확인 완료",
    question: "rsyslog에 아래 규칙이 있습니다. /var/log/messages에 적히는 기록은?",
    code: "*.info;mail.none;authpriv.none    /var/log/messages",
    choices: [
      "메일 서비스의 err 기록",
      "cron의 warning 기록",
      "cron의 debug 기록",
      "로그인 인증(authpriv)의 notice 기록"
    ],
    answer: 2,
    explain: "*.info는 모든 종류의 info와 그보다 심각한 기록을 뜻하고, none은 그 종류를 빼라는 뜻이에요. warning은 info보다 심각해서 적히고 debug는 더 가벼워 빠져요. 메일은 err이라도 none 때문에 적히지 않아요."
  },
  {
    id: "linux1-048", certId: "linux1", day: 16, subject: "네트워크 및 서비스의 활용", status: "확인 완료",
    question: "서버에 로컬 계정 kim(번호 1003)이 있고, 회사 LDAP(계정을 한곳에 모은 서버)에도 이름이 같은 kim(번호 5001)이 있습니다. 서버의 설정이 아래와 같습니다. id kim을 실행하면 나오는 번호는?",
    code: "[/etc/nsswitch.conf]\npasswd:  files ldap",
    choices: [
      "1003",
      "5001",
      "1003과 5001",
      "이름이 겹쳐 오류가 난다"
    ],
    answer: 1,
    explain: "nsswitch.conf는 계정을 어디서 어떤 차례로 찾을지 정해요. 먼저 적힌 files, 곧 /etc/passwd에서 찾았으니 거기서 멈춰요. 순서를 바꾸면 LDAP의 kim이 쓰이고, 어느 쪽이든 이름이 겹치면 헷갈리니 하나를 바꾸는 것이 좋아요."
  },
  {
    id: "linux1-049", certId: "linux1", day: 17, subject: "리눅스 실무의 이해", status: "확인 완료",
    question: "서버의 주소가 192.168.4.70/27입니다. 게이트웨이를 192.168.4.1로 넣었더니 바깥과 통신이 안 됩니다. 같은 네트워크의 주소라서 게이트웨이로 쓸 수 있는 것은?",
    code: null,
    choices: [
      "192.168.4.33",
      "192.168.4.62",
      "192.168.4.94",
      "192.168.4.96"
    ],
    answer: 3,
    explain: "/27은 주소를 32개씩 나누므로 70은 64~95 구간에 있어요. 처음 64와 마지막 95를 빼면 65~94가 쓸 수 있는 주소예요. 96은 다음 구간의 시작이고, 지금의 1은 첫 구간이라 서버에서 바로 닿을 수 없어요."
  },
  {
    id: "linux1-050", certId: "linux1", day: 17, subject: "리눅스 시스템 관리", status: "확인 완료",
    question: "소프트웨어 RAID 1의 상태가 아래와 같습니다. 새 디스크로 갈아 끼우는 차례는?",
    code: "md0 : active raid1 sdb1[1](F) sda1[0]\n      976630464 blocks [2/1] [U_]",
    choices: [
      "sda1을 빼고(--remove) → 디스크를 바꾸고 → 새 파티션을 넣는다(--add)",
      "sda1을 고장으로 표시하고(--fail) → sdb1을 다시 넣는다(--add)",
      "sdb1을 빼고(--remove) → 디스크를 바꾸고 → 새 파티션을 넣는다(--add)",
      "배열을 멈추고(--stop) → 새 디스크로 배열을 처음부터 만든다(--create)"
    ],
    answer: 3,
    explain: "(F)가 붙은 sdb1이 고장 난 것이고 [U_]는 둘째 자리가 비었다는 뜻이에요. 이미 고장으로 표시되었으니 빼고, 새것을 넣으면 sda1의 내용이 저절로 복사돼요. sda1은 자료가 남은 하나뿐인 디스크라 건드리면 안 돼요."
  },
  {
    id: "linux1-051", certId: "linux1", day: 17, subject: "네트워크 및 서비스의 활용", status: "확인 완료",
    question: "서버에 리눅스 계정 kim과 lee가 있고 둘 다 SSH에는 잘 들어갑니다. 그런데 Windows에서 삼바 공유 폴더에 접속하면 lee는 되고 kim은 비밀번호가 틀렸다고 합니다. 확인한 결과가 아래와 같을 때 알맞은 명령은?",
    code: "# pdbedit -L\nlee:1002:",
    choices: [
      "smbpasswd -e kim",
      "passwd kim",
      "smbpasswd -a kim",
      "usermod -aG lee kim"
    ],
    answer: 3,
    explain: "삼바는 Windows 방식으로 바꾼 비밀번호를 자기 파일에 따로 저장하는데, 목록에 kim이 없어요. smbpasswd -a로 kim을 새로 등록해야 해요. -e는 이미 등록됐지만 꺼 둔 계정을 다시 켤 때 쓰고, passwd는 리눅스 비밀번호만 바꿔요."
  },
  {
    id: "linux1-052", certId: "linux1", day: 18, subject: "리눅스 실무의 이해", status: "확인 완료",
    question: "그래픽 화면에 kim으로 로그인한 뒤, 터미널에서 su - lee로 바꾸고 DISPLAY 값도 똑같이 맞췄습니다. 그래도 lee로 그래픽 프로그램을 켜면 화면에 접근할 권한이 없다고 합니다. 다른 사람에게는 화면을 열지 않으면서 해결하려면?",
    code: null,
    choices: [
      "kim이 xhost +를 실행한다",
      "lee가 DISPLAY 값을 :1로 바꾼다",
      "lee가 X 서버를 다시 시작한다",
      "kim의 xauth 인증 값을 lee의 xauth에 넣어 준다"
    ],
    answer: 4,
    explain: "X 서버는 화면마다 비밀 값(쿠키)을 두고 그 값을 아는 프로그램만 받아 줘요. 이 값은 kim의 홈에만 있으니 xauth로 꺼내 lee에게 넣어 주면 lee만 쓸 수 있어요. xhost +는 누구나 화면에 접근하게 열어 버려요."
  },
  {
    id: "linux1-053", certId: "linux1", day: 18, subject: "리눅스 시스템 관리", status: "확인 완료",
    question: "ext4로 만든 자료용 디스크 /data에 일반 사용자는 '공간이 없다'며 파일을 쓰지 못하는데 root는 잘 씁니다. 디스크를 늘리거나 파일을 지우지 않고, 일반 사용자가 몇 GB를 더 쓰게 하는 명령은? (아이노드는 남아 있고 할당량은 쓰지 않으며, 파일 시스템이 파티션을 모두 쓰고 있습니다)",
    code: "Filesystem   Size  Used  Avail  Use%  Mounted on\n/dev/sdb1    100G   95G      0  100%  /data",
    choices: [
      "tune2fs -m 1 /dev/sdb1",
      "resize2fs /dev/sdb1",
      "mount -o remount,rw /data",
      "fsck.ext4 -f /dev/sdb1"
    ],
    answer: 1,
    explain: "ext4는 보통 전체의 5%를 root 몫으로 남겨 둬서, 100G 가운데 95G를 쓰면 일반 사용자에게는 0으로 보여요. 이 몫을 1%로 줄이면 4G쯤이 풀려요. 파티션을 이미 다 쓰고 있어 resize2fs로는 늘어날 곳이 없고, root가 쓸 수 있으니 읽기 전용도 아니에요."
  },
  {
    id: "linux1-054", certId: "linux1", day: 18, subject: "네트워크 및 서비스의 활용", status: "확인 완료",
    question: "서버의 iptables를 아래처럼 정한 뒤, 바깥에서 오는 SSH는 되지만 서버에서 하는 dnf update와 DNS 질의가 모두 멈춥니다. INPUT 체인에 더할 규칙은?",
    code: "INPUT   기본 정책 DROP\n        -p tcp --dport 22 -j ACCEPT\nOUTPUT  기본 정책 ACCEPT",
    choices: [
      "-p tcp --dport 443 -j ACCEPT",
      "-m conntrack --ctstate ESTABLISHED,RELATED -j ACCEPT",
      "-m conntrack --ctstate NEW -j ACCEPT",
      "-p udp --dport 53 -j ACCEPT"
    ],
    answer: 2,
    explain: "나가는 요청은 허용했지만 그 답이 INPUT에서 버려지고 있어요. ESTABLISHED는 이미 오간 연결의 패킷이라 답만 골라 받아들여요. 답의 목적지 포트는 443이나 53이 아니라 서버의 임시 포트이고, NEW를 열면 아무나 새로 접속할 수 있어요."
  },
  {
    id: "linux1-055", certId: "linux1", day: 19, subject: "리눅스 실무의 이해", status: "확인 완료",
    question: "app.conf라는 파일은 있고 그 안에 debug라는 글자는 없습니다. old.conf라는 파일은 없습니다. 아래를 실행하면 나오는 것은?",
    code: "grep -q debug app.conf;     echo $?\ngrep -qs debug old.conf;    echo $?",
    choices: [
      "1, 2",
      "0, 1",
      "0, 2",
      "1, 1"
    ],
    answer: 1,
    explain: "grep의 종료 코드는 찾으면 0, 못 찾으면 1, 파일이 없는 것처럼 오류가 나면 2예요. -q는 화면에 아무것도 쓰지 않고 -s는 오류 글자를 감출 뿐, 종료 코드는 그대로예요. 그래서 '없다'와 '확인하지 못했다'를 구별할 수 있어요."
  },
  {
    id: "linux1-056", certId: "linux1", day: 19, subject: "리눅스 시스템 관리", status: "확인 완료",
    question: "root로 ext4에 있는 로그 파일을 다루고 있습니다. 파일의 속성이 아래와 같을 때 성공하는 명령은? (디렉터리에는 특별한 속성이 없습니다)",
    code: "# lsattr app.log\n-----a--------e------- app.log",
    choices: [
      "echo start > app.log",
      "echo start >> app.log",
      "rm -f app.log",
      "mv app.log old.log"
    ],
    answer: 2,
    explain: "a는 뒤에 덧붙이기만 허용하는 속성이에요. 내용을 비우고 새로 쓰는 >와, 지우기나 이름 바꾸기는 root라도 거절돼요. 침입자가 로그를 지우지 못하게 할 때 쓰고, 로그를 돌려 낼 때는 chattr -a로 잠깐 풀어야 해요."
  },
  {
    id: "linux1-057", certId: "linux1", day: 19, subject: "네트워크 및 서비스의 활용", status: "확인 완료",
    question: "인텔 CPU 서버에서 KVM으로 가상 머신을 켜려니 '하드웨어 가속을 쓸 수 없다'고 나옵니다. BIOS의 가상화 설정은 켜져 있습니다. 확인한 결과가 아래와 같을 때 먼저 할 일은?",
    code: "# grep -m1 -oE 'vmx|svm' /proc/cpuinfo\nvmx\n# ls /dev/kvm\nls: cannot access '/dev/kvm': No such file or directory\n# lsmod | grep kvm\n#",
    choices: [
      "modprobe kvm_amd",
      "systemctl restart libvirtd",
      "virsh autostart vm1",
      "modprobe kvm_intel"
    ],
    answer: 4,
    explain: "vmx가 보이니 CPU는 준비됐지만, 커널에 KVM 모듈이 올라와 있지 않아 /dev/kvm도 없어요. 인텔 CPU에는 kvm_intel을 올려야 하고 kvm_amd는 svm이 보이는 AMD용이에요. libvirtd를 다시 켜는 것은 모듈이 준비된 뒤에 살펴볼 일이에요."
  },
  {
    id: "linux1-058", certId: "linux1", day: 20, subject: "리눅스 실무의 이해", status: "확인 완료",
    question: "서버가 점점 느려져 vmstat 5를 실행했습니다. 첫 줄은 부팅 뒤 평균이라 뺐습니다. 가장 알맞은 해석은?",
    code: " r  b   swpd   free   si   so   us sy id wa\n 1  6  91230  10240  850  920    5  4 21 70\n 1  7  95810   9870  910  980    4  5 19 72",
    choices: [
      "메모리는 넉넉하고 CPU가 모자란다",
      "메모리는 넉넉하고 큰 파일을 복사하고 있다",
      "메모리가 모자라 디스크의 스왑을 계속 오간다",
      "메모리와 CPU가 모두 한가하다"
    ],
    answer: 3,
    explain: "si와 so는 스왑에서 읽어 들인 양과 스왑으로 내보낸 양이에요. 둘 다 계속 크면 메모리가 모자라 디스크를 메모리처럼 쓰는 거라, 입출력 대기(wa)도 높아져요. swpd만 크고 si와 so가 0이라면 옛날에 쓴 것이 남았을 뿐이라 괜찮아요."
  },
  {
    id: "linux1-059", certId: "linux1", day: 20, subject: "리눅스 시스템 관리", status: "확인 완료",
    question: "/etc/anacrontab에 아래 줄이 있는 PC를 금요일 저녁에 껐다가 월요일 아침 9시에 켰습니다. backup.sh는 어떻게 될까요? (금요일 낮에는 정상으로 실행되었습니다)",
    code: "RANDOM_DELAY=0\n# 기간(일)  기다림(분)  이름    명령\n1          10        backup  /opt/backup.sh",
    choices: [
      "화요일이 될 때까지 실행되지 않는다",
      "켠 뒤 10분쯤 지나 한 번 실행된다",
      "켠 뒤 10분쯤 지나 세 번 이어서 실행된다",
      "켜자마자 기다리지 않고 한 번 실행된다"
    ],
    answer: 2,
    explain: "anacron은 마지막 실행 날짜를 적어 두고, 켜졌을 때 정한 기간이 지났으면 기다림 시간 뒤에 실행해요. 며칠을 빠뜨렸어도 밀린 만큼 되풀이하지 않고 한 번만 해요. RANDOM_DELAY가 0보다 크면 그 안에서 무작위로 더 기다려요."
  },
  {
    id: "linux1-060", certId: "linux1", day: 20, subject: "네트워크 및 서비스의 활용", status: "확인 완료",
    question: "fail2ban이 한 주소에서 10분 안에 5번 실패하면 그 주소를 1시간 막고 있습니다. 그런데도 /var/log/secure에 아래 같은 기록이 하룻밤에 수천 줄 쌓이고, 주소 수백 개가 저마다 한두 번씩만 나옵니다. 이런 시도로 뚫리는 일을 막는 데 가장 효과 있는 것은?",
    code: "Failed password for root from 198.51.100.23 port 40122 ssh2\nFailed password for kim from 203.0.113.88 port 51514 ssh2\nFailed password for lee from 192.0.2.140 port 38820 ssh2",
    choices: [
      "fail2ban이 막는 시간을 하루로 늘린다",
      "기록에 나온 주소를 방화벽에서 모두 막는다",
      "sshd의 MaxAuthTries를 1로 줄인다",
      "sshd가 공개키 로그인만 받게 한다"
    ],
    answer: 4,
    explain: "여러 주소로 나눠 한두 번씩만 비밀번호를 넣어 보면 주소마다 세는 fail2ban에 걸리지 않아요. 막는 시간을 늘리거나 접속 한 번의 시도 수를 줄여도 새 주소로 다시 오면 그만이에요. 비밀번호를 아예 받지 않으면 아무리 맞춰 봐도 들어올 수 없어요."
  }
];
