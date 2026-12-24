// 1~10일 차 (난이도 하). 직접 만든 문제예요. 칸 설명은 index.js에 있어요.
// 검증(정답을 가리고 풀기, 해설 확인)을 통과하면 status를 "확인 완료"로 바꿔요.
export default [
  {
    id: "linux1-001", certId: "linux1", day: 1, subject: "리눅스 실무의 이해", status: "확인 완료",
    question: "Rocky Linux 8 서버가 켜질 때마다 그래픽 화면이 떠서 메모리를 씁니다. 다음 부팅부터 네트워크 서비스가 모두 돌아가는 글자 화면으로 켜지게 하는 명령은?",
    code: null,
    choices: [
      "systemctl set-default rescue.target",
      "systemctl set-default multi-user.target",
      "systemctl isolate multi-user.target",
      "systemctl enable graphical.target"
    ],
    answer: 2,
    explain: "set-default는 부팅할 때 들어갈 기본 상태(타깃)를 바꾸고 재부팅 뒤에도 남아요. isolate는 지금 당장 상태를 바꿀 뿐 다음 부팅의 기본값은 그대로예요. rescue는 문제를 고칠 때 쓰는 최소 상태라 평소 서버 운영에 맞지 않아요."
  },
  {
    id: "linux1-002", certId: "linux1", day: 1, subject: "리눅스 시스템 관리", status: "확인 완료",
    question: "아래 cron 설정(예약 작업)은 언제 실행될까요?",
    code: "# 분 시 일 월 요일  명령\n0 3 1 * 1  /opt/bin/report.sh",
    choices: [
      "매달 1일 새벽 3시, 그리고 매주 월요일 새벽 3시",
      "매달 1일이 월요일인 날에만 새벽 3시",
      "1월 1일이 있는 주의 월요일에만 새벽 3시",
      "매달 첫 번째 월요일에만 새벽 3시"
    ],
    answer: 1,
    explain: "cron은 '일'과 '요일'을 둘 다 정하면 둘 중 하나만 맞아도 실행해요. 그래서 1일에도, 월요일마다도 돌아요. '1일이면서 월요일'일 때만 돌리려면 스크립트 안에서 날짜를 한 번 더 확인해야 해요."
  },
  {
    id: "linux1-003", certId: "linux1", day: 1, subject: "네트워크 및 서비스의 활용", status: "확인 완료",
    question: "DNS 서버의 example.com 설정 파일에 아래처럼 적었습니다. MX는 메일을 받을 서버를, A는 이름의 IP 주소를 알려 주는 줄입니다. 두 메일 서버는 모두 정상입니다. 누군가 user@example.com으로 메일을 보내면 가장 먼저 연결하는 주소는?",
    code: "@      IN  A       203.0.113.10\n@      IN  MX  20  mail1\n@      IN  MX  10  mail2\nmail1  IN  A       203.0.113.21\nmail2  IN  A       203.0.113.22",
    choices: [
      "203.0.113.10",
      "203.0.113.21",
      "203.0.113.21과 203.0.113.22에 번갈아",
      "203.0.113.22"
    ],
    answer: 4,
    explain: "MX 뒤의 수는 우선순위이고 작을수록 먼저 써요. 그래서 10번인 mail2로 먼저 보내고, 연결되지 않으면 20번인 mail1로 보내요. 203.0.113.10은 example.com이라는 이름 자체의 주소라, MX가 있으면 메일은 그쪽으로 가지 않아요."
  },
  {
    id: "linux1-004", certId: "linux1", day: 2, subject: "리눅스 실무의 이해", status: "확인 완료",
    question: "4TB 디스크 6개로 소프트웨어 RAID를 만듭니다. 어느 두 개가 동시에 고장 나도 자료가 남아야 하고, 그 조건에서 쓸 수 있는 용량이 가장 커야 합니다. 예비 디스크는 두지 않습니다. 알맞은 선택은?",
    code: null,
    choices: [
      "RAID 5로 묶어 20TB를 쓴다",
      "RAID 10으로 묶어 12TB를 쓴다",
      "RAID 6으로 묶어 16TB를 쓴다",
      "RAID 0으로 묶어 24TB를 쓴다"
    ],
    answer: 3,
    explain: "RAID 6은 디스크 두 개 분량을 복구 정보로 써서 (6-2)×4 = 16TB가 남고, 어느 두 개가 고장 나도 버텨요. 짝을 지어 복제하는 RAID 10은 같은 짝의 두 개가 함께 고장 나면 자료를 잃고, RAID 5는 하나까지만 버텨요."
  },
  {
    id: "linux1-005", certId: "linux1", day: 2, subject: "리눅스 시스템 관리", status: "확인 완료",
    question: "개발팀(dev 그룹)이 /srv/share에 함께 파일을 만듭니다. 디렉터리의 그룹은 dev이지만, 새 파일의 그룹이 만든 사람의 기본 그룹으로 정해져 서로 고치지 못합니다. 앞으로 만드는 파일의 그룹이 자동으로 dev가 되게 하려면?",
    code: null,
    choices: [
      "chmod u+s /srv/share",
      "chmod g+s /srv/share",
      "chmod g+w /srv/share",
      "chmod +t /srv/share"
    ],
    answer: 2,
    explain: "디렉터리에 SetGID(g+s)를 주면 그 안에 새로 만드는 파일이 디렉터리의 그룹을 물려받아요. +t(스티키 비트)는 남의 파일을 지우지 못하게 할 뿐 그룹을 바꾸지 않아요. 그룹이 함께 고치려면 umask도 그룹 쓰기를 허용해야 해요."
  },
  {
    id: "linux1-006", certId: "linux1", day: 2, subject: "네트워크 및 서비스의 활용", status: "확인 완료",
    question: "아파치 웹 서버(2.4) 한 대에 아래 순서로 가상 호스트를 두었습니다. 두 설정 모두 *:80입니다. 어디에도 적혀 있지 않은 이름 c.example.com으로 이 서버에 HTTP 요청이 오면?",
    code: "<VirtualHost *:80>\n  ServerName a.example.com\n  DocumentRoot /srv/a\n</VirtualHost>\n<VirtualHost *:80>\n  ServerName b.example.com\n  DocumentRoot /srv/b\n</VirtualHost>",
    choices: [
      "두 사이트를 번갈아 보여 준다",
      "이름이 없으므로 연결을 끊는다",
      "/srv/a의 내용을 보여 준다",
      "/srv/b의 내용을 보여 준다"
    ],
    answer: 3,
    explain: "이름이 맞는 설정이 없으면 같은 주소와 포트의 가상 호스트 가운데 맨 먼저 적힌 것이 기본으로 쓰여요. 그래서 엉뚱한 사이트가 보이지 않도록, 맨 앞에 안내용 기본 사이트를 두는 방법을 많이 써요."
  },
  {
    id: "linux1-007", certId: "linux1", day: 3, subject: "리눅스 실무의 이해", status: "확인 완료",
    question: "아래 셸 스크립트를 실행한 결과는?",
    code: "s=0\nfor i in 1 2 3 4 5 6; do\n  if [ $((i % 2)) -eq 1 ]; then continue; fi\n  [ $i -eq 6 ] && break\n  s=$((s + i))\ndone\necho \"$i $s\"",
    choices: [
      "6 6",
      "4 6",
      "5 6",
      "6 12"
    ],
    answer: 1,
    explain: "홀수는 continue로 건너뛰고 2와 4만 더해 6이 돼요. i가 6일 때는 더하기 전에 break로 나오므로 12가 아니라 6이고, i에는 마지막 값인 6이 남아 있어요."
  },
  {
    id: "linux1-008", certId: "linux1", day: 3, subject: "리눅스 시스템 관리", status: "확인 완료",
    question: "XFS로 만든 /data(논리 볼륨 /dev/vg0/data)가 가득 찼습니다. 볼륨 그룹 vg0에도 남은 공간이 없어 새 디스크 /dev/sdc를 달았습니다. /data를 떼지 않고 늘리는 순서는?",
    code: null,
    choices: [
      "pvcreate → lvextend → vgextend → xfs_growfs",
      "pvcreate → vgextend → lvextend → mkfs.xfs",
      "vgextend → pvcreate → xfs_growfs → lvextend",
      "pvcreate → vgextend → lvextend → xfs_growfs"
    ],
    answer: 4,
    explain: "디스크를 LVM용으로 준비하고(pvcreate), 볼륨 그룹에 넣고(vgextend), 논리 볼륨을 늘린 뒤(lvextend), 마지막으로 파일 시스템을 키워요(xfs_growfs). mkfs.xfs는 파일 시스템을 새로 만드는 명령이라 자료를 잃게 돼요."
  },
  {
    id: "linux1-009", certId: "linux1", day: 3, subject: "네트워크 및 서비스의 활용", status: "확인 완료",
    question: "iptables의 INPUT 체인(들어오는 데이터를 거르는 규칙 목록)이 위에서부터 아래와 같습니다. 203.0.113.9에서 오는 SSH(22번) 접속은 어떻게 될까요?",
    code: "순번  동작     프로토콜  보낸 곳           조건\n1    ACCEPT   tcp     0.0.0.0/0        dpt:22\n2    DROP     all     203.0.113.9\n3    DROP     all     0.0.0.0/0",
    choices: [
      "1번 규칙에 걸려 접속이 허용된다",
      "2번 규칙에 걸려 조용히 버려진다",
      "3번 규칙이 마지막이므로 버려진다",
      "더 자세한 2번 규칙이 1번보다 먼저 쓰인다"
    ],
    answer: 1,
    explain: "iptables는 위에서부터 보다가 ACCEPT나 DROP에 처음 맞는 규칙에서 멈춰요. 라우팅처럼 더 자세한 조건을 먼저 고르지 않아요. 이 주소를 막으려면 2번 규칙을 1번보다 위로 옮겨야 해요."
  },
  {
    id: "linux1-010", certId: "linux1", day: 4, subject: "리눅스 실무의 이해", status: "확인 완료",
    question: "bash에서 아래 명령을 실행하면 화면에 나오는 것은?",
    code: "false && echo A || echo B\ntrue || echo C && echo D",
    choices: [
      "B와 C와 D",
      "A와 D",
      "B와 D",
      "B만"
    ],
    answer: 3,
    explain: "&&는 앞이 성공했을 때, ||는 앞이 실패했을 때 뒤를 실행하고, 둘은 왼쪽부터 차례로 따져요. 둘째 줄은 true가 성공해 C를 건너뛰지만, 지금까지의 결과가 성공이므로 && 뒤의 D는 실행돼요."
  },
  {
    id: "linux1-011", certId: "linux1", day: 4, subject: "리눅스 시스템 관리", status: "확인 완료",
    question: "df로 보면 /var가 98% 찼는데, 관리자 권한으로 du로 더한 파일 크기는 40%밖에 안 됩니다. 어제 커다란 로그 파일을 rm으로 지웠고, 그 뒤로 재부팅하거나 프로그램을 끈 적은 없습니다. 다른 디스크가 그 아래 연결된 일은 없습니다. 가장 알맞은 조치는?",
    code: null,
    choices: [
      "sync를 실행해 메모리에 남은 내용을 디스크에 내려 쓴다",
      "같은 이름의 빈 로그 파일을 touch로 다시 만든다",
      "df -i로 남은 아이노드 수를 보고 작은 파일들을 지운다",
      "lsof +L1로 파일을 잡고 있는 프로그램을 찾아 다시 시작한다"
    ],
    answer: 4,
    explain: "프로그램이 파일을 열고 있으면 이름을 지워도 공간은 그 파일을 닫을 때까지 돌아오지 않아요. du는 이름이 있는 파일만 더하므로 df와 차이가 나요. 같은 이름으로 새 파일을 만들어도 프로그램은 지워진 옛 파일을 그대로 잡고 있어요."
  },
  {
    id: "linux1-012", certId: "linux1", day: 4, subject: "네트워크 및 서비스의 활용", status: "확인 완료",
    question: "삼바(Samba)로 자료실을 공유합니다. 모든 직원은 읽기만 하고, admins 그룹만 고칠 수 있어야 합니다. 공유 폴더의 리눅스 권한은 모든 직원이 쓸 수 있게 열려 있어서, 쓰기는 삼바 설정으로 막아야 합니다. [docs] 공유에 들어갈 설정은?",
    code: null,
    choices: [
      "read only = yes, valid users = @admins",
      "read only = yes, write list = @admins",
      "read only = no, read list = @admins",
      "read only = no, write list = @admins"
    ],
    answer: 2,
    explain: "기본을 읽기 전용으로 두고 write list에 적은 사람만 쓰게 하면 돼요. write list에 있으면 read only 값과 상관없이 쓸 수 있어요. 여기서는 리눅스 권한이 열려 있으니 read only = no로 두면 직원 모두가 쓸 수 있고, valid users는 들어올 수 있는 사람 자체를 제한해요."
  },
  {
    id: "linux1-013", certId: "linux1", day: 5, subject: "리눅스 실무의 이해", status: "확인 완료",
    question: "ps로 보니 상태가 Z(좀비)인 프로세스가 수십 개 있습니다. 부모는 모두 PID 900인 app입니다. 알맞은 조치는?",
    code: null,
    choices: [
      "app의 nice 값을 높여 좀비가 CPU를 양보하게 한다",
      "app에 CONT 신호를 보내 멈춘 자식을 다시 움직인다",
      "app이 자식의 종료 결과를 거두도록 고치고 다시 시작한다",
      "app은 그대로 두고 좀비마다 kill -9를 보낸다"
    ],
    answer: 3,
    explain: "좀비는 이미 끝났지만 부모가 종료 결과를 읽어 가지 않아 이름만 남은 프로세스예요. 그래서 CPU를 쓰지 않고, CONT나 kill -9 같은 신호를 보내도 그대로예요. 부모를 다시 시작하면 남은 좀비는 init(systemd)이 대신 거두지만, 프로그램을 고치지 않으면 또 쌓여요."
  },
  {
    id: "linux1-014", certId: "linux1", day: 5, subject: "리눅스 시스템 관리", status: "확인 완료",
    question: "아래 logrotate 설정으로 app.log를 관리합니다. 날마다 한 번 정상으로 실행되고 로그가 빈 날은 없습니다. 충분히 오래 돌린 뒤에 남는 로그 파일은?",
    code: "/var/log/app.log {\n    daily\n    rotate 7\n    compress\n    missingok\n    create 0640 app app\n}",
    choices: [
      "쓰고 있는 app.log를 포함해 모두 7개",
      "쓰고 있는 app.log와 지난 로그 7개",
      "쓰고 있는 app.log와 지난 로그 전부",
      "쓰고 있는 app.log와 지난 7주의 로그 49개"
    ],
    answer: 2,
    explain: "rotate 7은 돌려 낸 지난 로그를 7개까지 남기고 더 오래된 것을 지우라는 뜻이라, 지금 쓰는 파일은 따로 세요. missingok는 로그 파일이 없어도 오류로 여기지 않는다는 뜻이고 보관 개수와는 관계가 없어요."
  },
  {
    id: "linux1-015", certId: "linux1", day: 5, subject: "네트워크 및 서비스의 활용", status: "확인 완료",
    question: "NFS 서버의 /etc/exports에 아래처럼 적었습니다. 관리자의 뜻은 '192.168.0.10만 읽고 쓰기'였습니다. 실제로는 어떤 문제가 생길까요?",
    code: "/data 192.168.0.10 (rw,sync)",
    choices: [
      "빈칸은 무시되지만 sync 때문에 모두 읽기 전용이 된다",
      "192.168.0.10은 읽고 쓸 수 있고, 그 밖의 컴퓨터는 읽기만 할 수 있다",
      "192.168.0.10만 읽고 쓸 수 있어 뜻한 대로 된다",
      "192.168.0.10은 기본값인 읽기 전용이 되고, 그 밖의 모든 컴퓨터가 읽고 쓸 수 있다"
    ],
    answer: 4,
    explain: "주소와 괄호 사이에 빈칸이 있으면 서로 다른 두 항목이 돼요. 주소에는 기본 옵션이, 괄호만 있는 항목은 모든 컴퓨터에 대한 옵션이 돼 버려요. 192.168.0.10(rw,sync)처럼 붙여 써야 해요."
  },
  {
    id: "linux1-016", certId: "linux1", day: 6, subject: "리눅스 실무의 이해", status: "확인 완료",
    question: "서버의 랜카드 두 개를 본딩(하나처럼 묶기)해서, 하나가 끊기면 다른 하나로 이어지게 하려고 합니다. 두 랜카드는 서로 다른 스위치에 꽂혀 있고 스위치에는 아무 설정도 할 수 없습니다. 속도를 합칠 필요는 없습니다. 알맞은 모드는?",
    code: null,
    choices: [
      "active-backup (모드 1)",
      "802.3ad (모드 4)",
      "balance-xor (모드 2)",
      "balance-rr (모드 0)"
    ],
    answer: 1,
    explain: "active-backup은 한 번에 하나만 쓰고 끊기면 다른 것이 이어받아서 스위치 쪽 설정이 필요 없어요. 802.3ad는 스위치도 같은 규격(LACP)으로 맞춰야 하고, balance-rr과 balance-xor도 보통 스위치에서 포트를 묶어 주어야 해요."
  },
  {
    id: "linux1-017", certId: "linux1", day: 6, subject: "리눅스 시스템 관리", status: "확인 완료",
    question: "일요일 밤에 전체 백업, 월~토요일 밤에는 증분 백업(바로 앞 백업 뒤에 바뀐 것만)을 합니다. 목요일 낮에 디스크가 고장 났습니다. 복구할 때 차례로 풀어야 하는 백업은?",
    code: null,
    choices: [
      "일요일 전체 → 수 증분",
      "일요일 전체 → 월 → 화 → 수 증분",
      "수 증분 → 화 → 월 → 일요일 전체",
      "월 → 화 → 수 증분"
    ],
    answer: 2,
    explain: "증분 백업은 바로 앞 백업과의 차이만 담으므로 전체 백업부터 하나도 빠짐없이 순서대로 풀어야 해요. 전체와 마지막 하나만 있으면 되는 것은 '전체 백업 뒤에 바뀐 것 모두'를 담는 차등 백업이에요."
  },
  {
    id: "linux1-018", certId: "linux1", day: 6, subject: "네트워크 및 서비스의 활용", status: "확인 완료",
    question: "sshd_config에 아래처럼 설정하고 서비스를 다시 읽혔습니다. root가 이 서버에 접속하는 것에 대해 맞는 것은? (다른 설정 파일이나 Match 조건은 없습니다)",
    code: "PermitRootLogin prohibit-password\nPubkeyAuthentication yes\nPasswordAuthentication yes",
    choices: [
      "비밀번호로는 접속할 수 있지만 공개키로는 접속할 수 없다",
      "어떤 방법으로도 접속할 수 없다",
      "공개키와 비밀번호 어느 쪽으로도 접속할 수 있다",
      "공개키로는 접속할 수 있지만 비밀번호로는 접속할 수 없다"
    ],
    answer: 4,
    explain: "prohibit-password는 root에게만 비밀번호 접속을 막고 공개키는 허용하는 값이에요. PasswordAuthentication yes는 일반 사용자에게 적용돼요. root 접속을 아예 막으려면 PermitRootLogin no로 해요."
  },
  {
    id: "linux1-019", certId: "linux1", day: 7, subject: "리눅스 실무의 이해", status: "확인 완료",
    question: "내 리눅스 PC(X 윈도 사용)에서 원격 서버의 그래픽 프로그램을 열어 창을 내 화면에 띄우려고 합니다. 창 내용이 암호화되어 오고, 내 PC에 바깥에서 들어오는 포트를 새로 열지 않아야 합니다. 서버는 X11 전달을 허용합니다. 알맞은 방법은?",
    code: null,
    choices: [
      "ssh -X 사용자@서버로 접속한 뒤 프로그램을 실행한다",
      "scp -X로 프로그램을 내 PC에 복사해 실행한다",
      "telnet으로 접속한 뒤 프로그램을 실행한다",
      "내 PC에서 xhost +를 실행하고 서버의 DISPLAY를 내 PC로 정한다"
    ],
    answer: 1,
    explain: "ssh -X는 이미 연결된 SSH 통로 안으로 화면 정보를 보내 줘서 암호화되고 포트를 새로 열 필요가 없어요. xhost +는 누구나 내 화면에 접근하게 열어 주는 데다 내용도 암호화되지 않아 위험해요."
  },
  {
    id: "linux1-020", certId: "linux1", day: 7, subject: "리눅스 시스템 관리", status: "확인 완료",
    question: "sudoers에 아래 줄을 넣었습니다. ops 그룹의 사용자가 sudo로 할 수 있는 일은? (다른 규칙은 없습니다)",
    code: "%ops ALL=(root) /usr/bin/systemctl restart httpd",
    choices: [
      "systemctl로 어떤 서비스든 다시 시작할 수 있다",
      "모든 명령을 root로 실행할 수 있다",
      "httpd를 다시 시작하는 것만 할 수 있다",
      "httpd의 시작, 중지, 다시 시작을 모두 할 수 있다"
    ],
    answer: 3,
    explain: "명령 뒤에 인수까지 적으면 그 인수와 정확히 같을 때만 허용돼요. 그래서 stop httpd나 restart sshd는 거절돼요. 앞의 ALL은 명령이 아니라 '어느 컴퓨터에서든'이라는 뜻이라 헷갈리기 쉬워요."
  },
  {
    id: "linux1-021", certId: "linux1", day: 7, subject: "네트워크 및 서비스의 활용", status: "확인 완료",
    question: "웹 서버가 느려 연결 상태를 세어 보니 아래와 같았습니다. 많은 주소에서 무엇을 하고 있다고 가장 의심되나요?",
    code: "상태          개수\nESTAB          42\nSYN-RECV    3,870\nTIME-WAIT      65",
    choices: [
      "연결 요청만 보내고 마지막 확인은 보내지 않는다",
      "연결을 맺은 뒤 웹 요청을 아주 조금씩 천천히 보낸다",
      "여러 포트에 차례로 접속해 열린 포트를 찾는다",
      "연결을 맺고 비밀번호를 바꿔 가며 계속 로그인한다"
    ],
    answer: 1,
    explain: "SYN-RECV는 연결 요청(SYN)을 받고 상대의 마지막 확인(ACK)을 기다리는 상태예요. 이것만 잔뜩 쌓였으니 SYN 플러딩을 의심하고, 대기 줄이 넘쳐도 버티게 해 주는 net.ipv4.tcp_syncookies가 켜져 있는지 확인해요. 천천히 보내는 공격이나 로그인 시도라면 연결을 맺은 상태인 ESTAB이 늘어요."
  },
  {
    id: "linux1-022", certId: "linux1", day: 8, subject: "리눅스 실무의 이해", status: "확인 완료",
    question: "bash에서 파일 none이 없는 상태로 아래 두 명령을 실행했습니다. 오류 메시지는 각각 어디로 갈까요?",
    code: "ls none > a.txt 2>&1\nls none 2>&1 > b.txt",
    choices: [
      "첫 번째는 화면, 두 번째는 b.txt",
      "첫 번째는 a.txt, 두 번째는 b.txt",
      "둘 다 화면",
      "첫 번째는 a.txt, 두 번째는 화면"
    ],
    answer: 4,
    explain: "셸은 방향 바꾸기를 왼쪽부터 처리해요. 두 번째 명령은 오류(2)를 그때의 표준 출력인 화면으로 먼저 보내고, 그다음에 표준 출력만 파일로 바꿔요. 둘 다 파일에 담으려면 > 파일을 먼저 써야 해요."
  },
  {
    id: "linux1-023", certId: "linux1", day: 8, subject: "리눅스 시스템 관리", status: "확인 완료",
    question: "getfacl로 본 파일의 권한입니다. 사용자 bob(소유자가 아님)이 이 파일에 할 수 있는 일은?",
    code: "# owner: alice\n# group: dev\nuser::rw-\nuser:bob:rwx\ngroup::r--\nmask::r--\nother::---",
    choices: [
      "읽기, 쓰기, 실행",
      "읽기만",
      "읽기와 쓰기",
      "아무것도 할 수 없음"
    ],
    answer: 2,
    explain: "mask는 소유자와 그 밖의 사용자(other)를 뺀 항목들이 가질 수 있는 최대 권한이에요. bob에게 rwx를 주었어도 mask가 r--이면 실제로는 읽기만 돼요. chmod로 그룹 권한을 바꾸면 mask가 바뀔 수 있으니 함께 확인해요."
  },
  {
    id: "linux1-024", certId: "linux1", day: 8, subject: "네트워크 및 서비스의 활용", status: "확인 완료",
    question: "사내 메일 서버에서 메일을 보내는 것은 잘 되고, 받은 메일도 서버의 메일함에 쌓이는 것을 확인했습니다. 그런데 PC의 메일 프로그램이 IMAP으로 메일함을 열지 못합니다. 가장 먼저 확인할 것은?",
    code: null,
    choices: [
      "DNS의 MX 레코드",
      "Postfix 서비스와 25번 포트",
      "Dovecot 서비스와 143·993번 포트",
      "Postfix의 릴레이 허용 주소"
    ],
    answer: 3,
    explain: "메일을 주고받는 일(SMTP)은 Postfix 같은 서버가, 쌓인 메일을 PC로 보여 주는 일(IMAP·POP3)은 Dovecot 같은 서버가 맡아요. 이미 메일이 메일함까지 왔으므로 25번 포트와 MX 레코드는 제대로 움직이고 있어요."
  },
  {
    id: "linux1-025", certId: "linux1", day: 9, subject: "리눅스 실무의 이해", status: "확인 완료",
    question: "서버를 라우터처럼 쓰려고 'echo 1 > /proc/sys/net/ipv4/ip_forward'를 실행했습니다. 잘 되다가 재부팅하니 다시 0이 되었습니다. 재부팅 뒤에도 유지하고 지금 바로 적용하려면?",
    code: null,
    choices: [
      "/etc/sysctl.d/에 net.ipv4.ip_forward = 1을 적은 .conf 파일을 만들고 sysctl --system을 실행한다",
      "/etc/fstab에 net.ipv4.ip_forward = 1을 적고 mount -a를 실행한다",
      "/proc/sys/net/ipv4/ip_forward 파일의 권한을 읽기 전용으로 바꾼다",
      "echo 명령을 한 번 더 실행하고 sync로 디스크에 저장한다"
    ],
    answer: 1,
    explain: "/proc 아래의 값은 디스크 파일이 아니라 돌고 있는 커널의 상태라서 재부팅하면 처음 값으로 돌아가요. sysctl 설정 파일에 적어 두면 부팅할 때마다 다시 적용돼요. sync는 디스크에 쓸 자료를 내려 쓰는 명령이라 /proc 값에는 소용이 없어요."
  },
  {
    id: "linux1-026", certId: "linux1", day: 9, subject: "리눅스 시스템 관리", status: "확인 완료",
    question: "어젯밤 자정부터 지금까지 sshd 서비스가 남긴 기록 가운데 오류(err)와 그보다 심각한 것만 보려고 합니다. 알맞은 명령은?",
    code: null,
    choices: [
      "journalctl -u sshd -p debug --since today",
      "journalctl -u sshd -p err --since today",
      "journalctl -t err -u sshd --until today",
      "journalctl -u sshd -p err -b -1"
    ],
    answer: 2,
    explain: "-p에 등급 하나를 적으면 그 등급과 더 심각한 등급을 함께 보여 줘요. debug는 가장 가벼운 등급이라 모든 기록이 나와요. -b -1은 바로 전에 켜졌을 때(지난 부팅)의 기록을 고르는 옵션이에요."
  },
  {
    id: "linux1-027", certId: "linux1", day: 9, subject: "네트워크 및 서비스의 활용", status: "확인 완료",
    question: "DHCP 서버(ISC dhcpd)에 아래처럼 설정했습니다. 프린터를 켜면 어떤 주소를 받을까요? 프린터의 랜카드 주소는 00:1a:2b:3c:4d:5e입니다.",
    code: "subnet 192.168.5.0 netmask 255.255.255.0 {\n  range 192.168.5.100 192.168.5.149;\n}\nhost printer {\n  hardware ethernet 00:1a:2b:3c:4d:5e;\n  fixed-address 192.168.5.20;\n}",
    choices: [
      "range 밖의 주소를 적었으므로 주소를 받지 못함",
      "192.168.5.100",
      "192.168.5.100~149 가운데 비어 있는 주소",
      "192.168.5.20"
    ],
    answer: 4,
    explain: "랜카드 주소가 맞는 host 설정에 fixed-address가 있으면 언제나 그 주소를 줘요. 고정 주소는 다른 기기에 나눠 줄 range와 겹치지 않게 밖에 두는 것이 좋아서, range 밖이라고 문제가 되지 않아요."
  },
  {
    id: "linux1-028", certId: "linux1", day: 10, subject: "리눅스 실무의 이해", status: "확인 완료",
    question: "서버에 디스크를 하나 더 달고 재부팅했더니, /dev/sdb1이던 자료 디스크가 /dev/sdc1로 바뀌어 연결되지 않았습니다. 다음에 또 순서가 바뀌어도 문제가 없게 하려면 /etc/fstab을 어떻게 고쳐야 할까요?",
    code: null,
    choices: [
      "장치 이름을 /dev/sdc1로 바꾸어 적는다",
      "연결 옵션에 noauto를 넣는다",
      "장치 이름 대신 blkid로 확인한 UUID를 적는다",
      "마지막 칸(fsck 순서)을 0에서 2로 바꾼다"
    ],
    answer: 3,
    explain: "/dev/sdb 같은 이름은 디스크를 찾은 순서에 따라 바뀔 수 있지만, UUID는 파일 시스템마다 붙은 고유 번호라 그대로예요. /dev/sdc1로 고치면 지금은 되지만 다음에 순서가 바뀌면 또 실패해요."
  },
  {
    id: "linux1-029", certId: "linux1", day: 10, subject: "리눅스 시스템 관리", status: "확인 완료",
    question: "/data를 매일 tar의 증분 방식(--listed-incremental)으로 백업합니다. 첫날 전체 백업 뒤에 아래처럼 바뀌었습니다. 둘째 날 백업 파일 안에 내용이 들어 있는 일반 파일은?",
    code: "첫날   : a.txt, b.txt 있음 → 전체 백업\n둘째 날 : b.txt에 한 줄 추가, c.txt 새로 만듦, a.txt는 그대로\n        → 같은 기록 파일(snapshot)로 다시 백업",
    choices: [
      "b.txt에서 추가된 한 줄과 c.txt",
      "b.txt와 c.txt",
      "a.txt, b.txt, c.txt",
      "c.txt만"
    ],
    answer: 2,
    explain: "tar의 증분 백업은 앞 백업 뒤에 바뀌었거나 새로 생긴 파일을 파일째로 담아요. 그래서 b.txt는 추가된 한 줄이 아니라 전체가 다시 들어가고, 그대로인 a.txt의 내용은 빠져요."
  },
  {
    id: "linux1-030", certId: "linux1", day: 10, subject: "네트워크 및 서비스의 활용", status: "확인 완료",
    question: "KVM 가상화 서버에서 가상 머신 web01이 멈춰 'virsh shutdown web01'에도 반응이 없습니다. 디스크 내용을 지우지 않고 강제로 껐다가 다시 켜려고 합니다. web01은 설정이 저장된(persistent) 가상 머신입니다. 알맞은 순서는?",
    code: null,
    choices: [
      "virsh suspend web01 → virsh resume web01",
      "virsh save web01 → virsh define web01",
      "virsh undefine web01 → virsh start web01",
      "virsh destroy web01 → virsh start web01"
    ],
    answer: 4,
    explain: "destroy는 이름이 무섭지만 전원 코드를 뽑는 것과 같은 강제 종료이고, 디스크 파일은 지우지 않아요. 설정 자체를 지우는 것은 undefine이에요. 다만 저장하지 않은 자료는 잃을 수 있어서 shutdown이 안 될 때만 써요."
  }
];
