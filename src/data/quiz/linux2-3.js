// 21~30일 차 (난이도 상). 직접 만든 문제예요. 칸 설명은 index.js에 있어요.
// 검증(정답을 가리고 풀기, 해설 확인)을 통과하면 status를 "확인 완료"로 바꿔요.
export default [
  {
    id: "linux2-061", certId: "linux2", day: 21, subject: "리눅스 일반", status: "확인 완료",
    question: "웹 접속 기록 access.log의 칸은 차례로 주소, 응답 번호, 경로이고 빈칸 하나로 나뉘어 있습니다. 맨 아래 명령의 결과는?",
    code: "10.0.0.5 200 /\n10.0.0.7 404 /a\n10.0.0.5 200 /b\n10.0.0.9 500 /c\n10.0.0.7 404 /d\n10.0.0.5 403 /e\n10.0.0.5 200 /\n$ grep -v ' 200 ' access.log | cut -d' ' -f1 | sort | uniq -c | sort -nr | head -n 1",
    choices: [
      "1 10.0.0.9",
      "2 10.0.0.7",
      "3 10.0.0.5",
      "4 10.0.0.5"
    ],
    answer: 2,
    explain: "grep -v는 200이 든 줄을 빼므로 오류가 난 네 줄만 남아요. 거기서 주소만 잘라 세면 10.0.0.7이 2번, 나머지는 1번씩이에요. 전체에서는 10.0.0.5가 4번으로 가장 많지만, 그 가운데 3번은 200이라 먼저 빠졌어요."
  },
  {
    id: "linux2-062", certId: "linux2", day: 21, subject: "리눅스 운영 및 관리", status: "확인 완료",
    question: "mina의 기본 그룹은 mina이고, team 그룹에도 들어 있습니다. mina가 아래 디렉터리에서 umask 027인 상태로 touch plan을 실행했습니다. 새 파일의 그룹과 권한은?",
    code: "$ ls -ld /srv/team\ndrwxrwsr-x 2 root team 4096 Dec 24 09:00 /srv/team",
    choices: [
      "그룹 mina, 권한 640",
      "그룹 mina, 권한 664",
      "그룹 team, 권한 664",
      "그룹 team, 권한 640"
    ],
    answer: 4,
    explain: "그룹 자리의 s는 setgid라서, 이 안에 만든 파일은 만든 사람의 기본 그룹이 아니라 디렉터리의 그룹 team을 물려받아요. 하지만 권한은 물려받지 않고 666에서 umask 027을 빼 640이 돼요. 팀원이 함께 고치게 하려면 umask도 002로 맞춰야 해요."
  },
  {
    id: "linux2-063", certId: "linux2", day: 21, subject: "리눅스 활용", status: "확인 완료",
    question: "SSH로 서버 세 대에 접속하다가 저마다 다른 오류를 만났습니다. 서버는 모두 켜져 있고 주소와 포트도 맞습니다. 먼저 살펴볼 것을 차례로 짝지은 것은?",
    code: "서버 1   Connection refused\n서버 2   Connection timed out\n서버 3   Permission denied (publickey,password).",
    choices: [
      "SSH 서비스가 켜졌는지, 방화벽이 막는지, 계정과 키가 맞는지",
      "방화벽이 막는지, SSH 서비스가 켜졌는지, 계정과 키가 맞는지",
      "계정과 키가 맞는지, 방화벽이 막는지, SSH 서비스가 켜졌는지",
      "SSH 서비스가 켜졌는지, 계정과 키가 맞는지, 방화벽이 막는지"
    ],
    answer: 1,
    explain: "refused는 서버까지 갔는데 그 포트를 듣는 프로그램이 없다고 바로 거절당한 거예요. timed out은 답이 아예 없는 것이라 방화벽이 조용히 버리는지 봐요. Permission denied는 SSH와 이야기까지 했으니 서비스와 방화벽은 정상이고 계정, 비밀번호, 키를 확인해요."
  },
  {
    id: "linux2-064", certId: "linux2", day: 22, subject: "리눅스 일반", status: "확인 완료",
    question: "/home은 LVM 볼륨 /dev/vg0/home에 있고 꽉 찼습니다. 새 디스크의 파티션 /dev/sdc1을 더해, 지금 있는 자료를 지우지 않고 /home을 넓히려고 합니다. 알맞은 차례는?",
    code: "가  lvextend -r -L +50G /dev/vg0/home\n나  vgextend vg0 /dev/sdc1\n다  pvcreate /dev/sdc1\n라  mkfs.xfs -f /dev/vg0/home",
    choices: [
      "나 → 다 → 가",
      "다 → 나 → 가 → 라",
      "다 → 나 → 가",
      "다 → 나 → 라 → 가"
    ],
    answer: 3,
    explain: "파티션을 LVM용(PV)으로 만들고, 볼륨 그룹에 더한 다음, 볼륨을 늘려요. lvextend의 -r은 볼륨과 함께 안의 파일 시스템도 넓혀 주므로 더 할 일이 없어요. mkfs는 파일 시스템을 새로 만드는 명령이라 어디에 넣든 /home의 자료가 사라져요."
  },
  {
    id: "linux2-065", certId: "linux2", day: 22, subject: "리눅스 운영 및 관리", status: "확인 완료",
    question: "서비스로 등록하지 않고 nohup으로 띄운 프로그램이 아래와 같습니다. 관리자가 kill -9 900을 실행하면 worker 두 개는 어떻게 될까요?",
    code: " PID   PPID   CMD\n 900      1   run.sh\n 910    900   worker\n 911    900   worker",
    choices: [
      "900번과 함께 바로 끝난다",
      "끝나지 않고, PPID는 900 그대로 남는다",
      "끝나지 않고, PPID가 1로 바뀐다",
      "끝난 뒤 좀비 상태로 남는다"
    ],
    answer: 3,
    explain: "kill은 적은 번호의 프로세스에만 신호를 보내요. 부모가 끝나면 남은 자식은 1번 프로세스(systemd)가 맡아서 PPID가 1이 되고 계속 돌아요. 좀비는 거꾸로 자식이 먼저 끝났는데 부모가 확인하지 않을 때 생겨요."
  },
  {
    id: "linux2-066", certId: "linux2", day: 22, subject: "리눅스 활용", status: "확인 완료",
    question: "서버에서 바깥 인터넷이 전혀 안 됩니다. 같은 네트워크의 공유기(192.168.0.1)에는 ping이 됩니다. 아래 결과를 보고 고르면 알맞은 조치는?",
    code: "$ ip -4 addr show eth0\n    inet 192.168.0.20/24 scope global eth0\n$ ip route\n192.168.0.0/24 dev eth0 proto kernel scope link src 192.168.0.20\n$ cat /etc/resolv.conf\nnameserver 192.168.0.1\n$ ping 8.8.8.8\nping: connect: Network is unreachable",
    choices: [
      "ip route add default via 192.168.0.1을 실행한다",
      "/etc/resolv.conf에 nameserver 8.8.8.8을 더한다",
      "ip route add default via 192.168.0.20을 실행한다",
      "ip addr add 8.8.8.1/24 dev eth0을 실행한다"
    ],
    answer: 1,
    explain: "경로 표에 바깥으로 나가는 기본 경로(default)가 없어서 숫자 주소 8.8.8.8조차 보낼 곳이 없다고 나와요. 나가는 문은 공유기인 192.168.0.1이고, 192.168.0.20은 서버 자신이에요. DNS는 이름을 바꿀 때만 쓰여서 이 오류와 상관없어요."
  },
  {
    id: "linux2-067", certId: "linux2", day: 23, subject: "리눅스 일반", status: "확인 완료",
    question: "사용자 번호가 가장 큰 mina(1003)를 userdel mina로 지웠습니다. -r은 붙이지 않았습니다. 바로 이어 useradd joon으로 새 사용자를 만들었더니 joon의 번호가 1003이 되었습니다. ls -ld /home/mina로 보면 어떻게 될까요?",
    code: null,
    choices: [
      "디렉터리가 없다는 오류가 나온다",
      "주인이 숫자 1003으로 나온다",
      "주인이 mina로 나온다",
      "주인이 joon으로 나온다"
    ],
    answer: 4,
    explain: "-r이 없으면 홈 디렉터리는 남아요. 파일에는 이름이 아니라 번호 1003이 적혀 있으므로, 그 번호를 새로 받은 joon이 주인으로 보이고 mina의 옛 파일도 열 수 있어요. joon을 만들기 전이었다면 이름을 찾지 못해 숫자 1003이 나왔을 거예요."
  },
  {
    id: "linux2-068", certId: "linux2", day: 23, subject: "리눅스 운영 및 관리", status: "확인 완료",
    question: "crontab에 아래 줄을 넣었습니다. 6월 1일이 화요일이고 30일까지 있는 해의 6월에, 이 작업은 모두 몇 번 실행될까요?",
    code: "30 2 10,20 * 5 /opt/backup.sh",
    choices: [
      "0번",
      "2번",
      "4번",
      "6번"
    ],
    answer: 4,
    explain: "칸은 분, 시, 일, 월, 요일 차례예요. 일과 요일을 둘 다 적으면 '10일이나 20일이면서 금요일'이 아니라 '그 날짜이거나 금요일'일 때 실행돼요. 10일과 20일에 두 번, 금요일인 4, 11, 18, 25일에 네 번으로 모두 6번이에요."
  },
  {
    id: "linux2-069", certId: "linux2", day: 23, subject: "리눅스 활용", status: "확인 완료",
    question: "내 PC에서 ssh -X로 서버에 접속한 뒤 아래처럼 확인했습니다. 여기서 xclock을 실행하면 창은 어디에 나타나고, 화면 데이터는 어떤 길로 갈까요?",
    code: "[mina@server ~]$ echo $DISPLAY\nlocalhost:10.0",
    choices: [
      "내 PC에 나타나고, SSH의 암호화된 길로 간다",
      "서버의 모니터에 나타나고, SSH의 암호화된 길로 간다",
      "서버의 모니터에 나타나고, 암호화되지 않은 길로 간다",
      "내 PC에 나타나고, 암호화되지 않은 길로 간다"
    ],
    answer: 1,
    explain: "ssh -X는 서버 안에 localhost:10.0이라는 가짜 화면을 만들고, 거기로 온 창을 SSH 연결에 실어 내 PC로 보내요. localhost라는 글자만 보고 서버의 모니터로 생각하기 쉬워요. 이 값을 내 PC의 주소로 손수 바꾸면 SSH를 거치지 않아 암호화되지 않아요."
  },
  {
    id: "linux2-070", certId: "linux2", day: 24, subject: "리눅스 일반", status: "확인 완료",
    question: "/etc/fstab을 잘못 고쳐 서버가 부팅하다 응급 화면(emergency mode)에 멈췄습니다. root로 들어갔더니 / 가 읽기 전용으로 연결되어 있습니다. 고치는 차례로 알맞은 것은?",
    code: "가  vi로 /etc/fstab을 고쳐 저장한다\n나  mount -o remount,rw / 를 실행한다\n다  mount -a로 오류가 없는지 확인한다\n라  서버를 다시 시작한다",
    choices: [
      "가 → 나 → 다 → 라",
      "나 → 다 → 가 → 라",
      "나 → 가 → 다 → 라",
      "라 → 나 → 가 → 다"
    ],
    answer: 3,
    explain: "/ 가 읽기 전용이면 고친 내용을 저장할 수 없으니 먼저 쓸 수 있게 다시 연결해요. 고친 뒤에는 mount -a로 fstab의 줄을 모두 시험해 보고, 오류가 없을 때 다시 시작해야 또 멈추지 않아요. 확인을 건너뛰면 같은 화면으로 돌아올 수 있어요."
  },
  {
    id: "linux2-071", certId: "linux2", day: 24, subject: "리눅스 운영 및 관리", status: "확인 완료",
    question: "vim으로 아래 네 줄짜리 파일을 열고 커서를 첫 줄에 둔 채, 명령 모드에서 표의 차례대로 눌렀습니다. 마지막 줄 순서는?",
    code: "A\nB\nC\nD\n\nyy    G    p    2G    dd    u    3G    P",
    choices: [
      "A A B C D A",
      "A B B C D A",
      "A B C B D A",
      "A C B D A"
    ],
    answer: 2,
    explain: "yy, G, p로 맨 끝에 A가 붙어 A B C D A가 되고, 2G와 dd로 지운 B는 u로 되살아나요. 이때 마지막에 잘라 둔 줄은 A가 아니라 B예요. u는 글만 되돌리고 잘라 둔 내용은 되돌리지 않아서, 3G와 대문자 P로 셋째 줄 위에 B가 들어가요."
  },
  {
    id: "linux2-072", certId: "linux2", day: 24, subject: "리눅스 활용", status: "확인 완료",
    question: "서버의 경로 표가 아래와 같습니다. 10.2.8.9와 10.2.9.9로 보내는 데이터는 차례로 어느 주소로 먼저 갈까요?",
    code: "default via 192.168.0.1 dev eth0\n10.2.0.0/16 via 192.168.0.2 dev eth0\n10.2.8.0/24 via 192.168.0.4 dev eth0 metric 50\n10.2.8.0/24 via 192.168.0.3 dev eth0 metric 100",
    choices: [
      "192.168.0.3, 192.168.0.2",
      "192.168.0.4, 192.168.0.1",
      "192.168.0.2, 192.168.0.2",
      "192.168.0.4, 192.168.0.2"
    ],
    answer: 4,
    explain: "먼저 / 뒤의 숫자가 큰, 더 자세한 경로를 고르고, 그것이 같으면 metric이 작은 쪽을 써요. 10.2.8.9는 /24 두 개가 맞아 metric 50인 192.168.0.4로 가요. 10.2.9.9는 /24에는 들지 않지만 /16에는 들어서 기본 경로까지 가지 않아요."
  },
  {
    id: "linux2-073", certId: "linux2", day: 25, subject: "리눅스 일반", status: "확인 완료",
    question: "/data에 새 파일을 만들면 'No space left on device'라는 오류가 납니다. 살펴본 결과가 아래와 같을 때 알맞은 조치는?",
    code: "$ df -h /data\nFilesystem   Size  Used  Avail  Use%  Mounted on\n/dev/sdb1    100G   41G    59G   41%  /data\n$ df -i /data\nFilesystem    Inodes   IUsed  IFree  IUse%  Mounted on\n/dev/sdb1    6553600  6553600     0   100%  /data",
    choices: [
      "가장 큰 동영상 파일 하나를 지운다",
      "디렉터리에 쓰기 권한을 준다",
      "스왑 영역을 더 늘린다",
      "쓸모없는 작은 파일 여러 개를 지운다"
    ],
    answer: 4,
    explain: "용량은 59G가 남았지만 파일마다 하나씩 쓰는 관리 칸(inode)이 0개예요. 큰 파일 하나를 지우면 inode도 하나만 돌아오므로, 임시 파일이나 옛 세션처럼 수가 많은 작은 파일을 지워야 해요. 권한이 문제라면 Permission denied라고 나와요."
  },
  {
    id: "linux2-074", certId: "linux2", day: 25, subject: "리눅스 운영 및 관리", status: "확인 완료",
    question: "프로그램의 소스 app-1.0.tar.gz를 풀고 그 디렉터리에서 make를 실행했더니 아래와 같이 나왔습니다. 디렉터리에는 configure와 Makefile.in이 있습니다. 다음에 할 일은?",
    code: "make: *** No targets specified and no makefile found.  Stop.",
    choices: [
      "make install을 실행한다",
      "./configure를 실행한 뒤 make를 다시 실행한다",
      "make clean을 실행한 뒤 make를 다시 실행한다",
      "tar로 다시 풀고 make를 실행한다"
    ],
    answer: 2,
    explain: "make는 Makefile에 적힌 대로 일하는데 아직 이 파일이 없어요. configure가 내 시스템을 조사해 Makefile.in으로 Makefile을 만들어 줘요. 소스 설치는 보통 풀기, configure, make, make install 차례이고, 마지막 단계도 Makefile이 있어야 움직여요."
  },
  {
    id: "linux2-075", certId: "linux2", day: 25, subject: "리눅스 활용", status: "확인 완료",
    question: "인터넷에 공개된 서버에서 웹(HTTPS)과 SSH만 바깥에 서비스하기로 했습니다. 웹 프로그램은 같은 서버의 데이터베이스를 씁니다. 열린 포트를 살펴본 결과가 아래와 같을 때 꺼야 할 것은?",
    code: "$ ss -tlnp\nLocal Address:Port    Process\n0.0.0.0:22            sshd\n0.0.0.0:23            telnetd\n0.0.0.0:443           nginx\n127.0.0.1:3306        mysqld",
    choices: [
      "telnetd",
      "mysqld",
      "telnetd, mysqld",
      "sshd, telnetd"
    ],
    answer: 1,
    explain: "0.0.0.0은 바깥에서도 접속할 수 있다는 뜻이고 127.0.0.1은 이 서버 안에서만 쓸 수 있다는 뜻이에요. mysqld는 바깥에 열려 있지 않고 웹 프로그램에 필요하니 그대로 둬요. 23번 텔넷은 바깥에 열려 있고 비밀번호도 암호화하지 않아 꺼야 해요."
  },
  {
    id: "linux2-076", certId: "linux2", day: 26, subject: "리눅스 일반", status: "확인 완료",
    question: "디렉터리에 b.log와, 이름 가운데 빈칸이 있는 'my b.log' 두 파일이 있습니다. 아래 명령을 실행한 뒤 남는 파일은?",
    code: "find . -name 'my*.log' | xargs rm -f",
    choices: [
      "my b.log",
      "b.log",
      "b.log, my b.log",
      "아무것도 남지 않는다"
    ],
    answer: 1,
    explain: "xargs는 빈칸을 기준으로 나눠 rm에 './my'와 'b.log'를 넘겨요. 그래서 지우려던 파일은 남고 엉뚱한 b.log가 지워져요. 빈칸이 든 이름까지 안전하게 넘기려면 find의 -print0과 xargs의 -0을 함께 쓰거나, find의 -delete를 써요."
  },
  {
    id: "linux2-077", certId: "linux2", day: 26, subject: "리눅스 운영 및 관리", status: "확인 완료",
    question: "bash에서 아래를 차례로 실행하면 마지막에 나오는 것은?",
    code: "A=3\nB='$A'\nC=\"$A\"\nA=5\necho \"$B $C $A\"",
    choices: [
      "3 3 5",
      "$A 3 5",
      "5 5 5",
      "$A 5 5"
    ],
    answer: 2,
    explain: "작은따옴표는 안의 글자를 그대로 담아 B는 '$A'라는 두 글자예요. 큰따옴표는 그 순간의 값으로 바꿔 담으므로 C는 3이고, 나중에 A를 5로 바꿔도 따라 바뀌지 않아요. echo에서 $B를 꺼낼 때도 그 안의 $A를 한 번 더 풀지는 않아요."
  },
  {
    id: "linux2-078", certId: "linux2", day: 26, subject: "리눅스 활용", status: "확인 완료",
    question: "리눅스 서버 한 대에서 세 가지 일을 하려고 합니다. 차례로 알맞은 방법은?",
    code: "1. Windows에서만 돌아가는 회계 프로그램을 실행한다\n2. 같은 웹 프로그램을 몇 초 만에 스무 개로 늘렸다가 줄인다\n3. 시험용 리눅스에서 커널을 직접 바꿔 가며 실험한다",
    choices: [
      "가상 머신, 컨테이너, 가상 머신",
      "컨테이너, 컨테이너, 가상 머신",
      "가상 머신, 컨테이너, 컨테이너",
      "가상 머신, 가상 머신, 컨테이너"
    ],
    answer: 1,
    explain: "컨테이너는 서버의 리눅스 커널을 함께 쓰므로 빨리 켜지고 가볍지만, 다른 운영체제를 돌리거나 커널을 따로 바꿀 수 없어요. 가상 머신은 저마다 운영체제와 커널을 가져요. 3번도 리눅스라 컨테이너로 될 것 같지만, 커널을 바꾸는 실험이라 가상 머신이 필요해요."
  },
  {
    id: "linux2-079", certId: "linux2", day: 27, subject: "리눅스 일반", status: "확인 완료",
    question: "지금 디렉터리에는 bye라고 적힌 파일 a와, 디렉터리 d가 있습니다. d 안에는 hi라고 적힌 파일 a가 있습니다. 아래를 차례로 실행하면 마지막에 나오는 것은?",
    code: "ln -s a d/link\ncat d/link\nmv d/link .\ncat link",
    choices: [
      "hi",
      "hi와 bye 두 줄",
      "그런 파일이 없다는 오류",
      "bye"
    ],
    answer: 4,
    explain: "심볼릭 링크에는 'a'라는 글자만 적혀 있고, 링크가 있는 곳을 기준으로 a를 찾아요. d 안에 있을 때는 d/a의 hi를 가리켰지만, 옮긴 뒤에는 지금 디렉터리의 a를 가리켜 bye가 나와요. 여기에 a가 없었다면 끊어진 링크가 되어 오류가 났을 거예요."
  },
  {
    id: "linux2-080", certId: "linux2", day: 27, subject: "리눅스 운영 및 관리", status: "확인 완료",
    question: "운영 중인 웹 서버(httpd)에서 안 쓰는 것 같은 패키지를 지우려고 dnf remove apr를 실행했더니 아래처럼 물어봅니다. 웹 서비스를 멈추지 않으려면 어떻게 해야 할까요?",
    code: "Removing:\n apr           x86_64\nRemoving dependent packages:\n httpd         x86_64\nIs this ok [y/N]:",
    choices: [
      "y를 눌러 지운 뒤 httpd만 다시 켠다",
      "N을 누르고 rpm -e --nodeps apr로 지운다",
      "N을 누르고 apr를 그대로 둔다",
      "y를 눌러 지운 뒤 rpm -q httpd로 확인한다"
    ],
    answer: 3,
    explain: "아래쪽 목록은 apr가 없으면 돌아가지 못해 함께 지워질 패키지예요. httpd가 apr를 쓰고 있으니 지우면 안 돼요. --nodeps로 억지로 지우면 httpd 패키지는 남아 있어도 필요한 라이브러리가 없어 다음에 켜지지 않을 수 있어요."
  },
  {
    id: "linux2-081", certId: "linux2", day: 27, subject: "리눅스 활용", status: "확인 완료",
    question: "새로 만든 웹 서버(192.168.0.30)가 다른 PC에서 열리지 않습니다. 시험한 결과가 아래와 같습니다. 가장 먼저 살펴볼 곳은?",
    code: "서버 안에서    curl -I http://127.0.0.1       HTTP/1.1 200 OK\n서버 안에서    ss -tln                        0.0.0.0:80 LISTEN\n다른 PC에서    ping 192.168.0.30              응답 있음\n다른 PC에서    curl -I http://192.168.0.30    Connection timed out",
    choices: [
      "웹 서버 프로그램이 켜져 있는지",
      "웹 서버가 받는 주소가 127.0.0.1로만 되어 있는지",
      "서버의 방화벽이 80번 포트를 막는지",
      "다른 PC의 DNS 서버 주소가 맞는지"
    ],
    answer: 3,
    explain: "서버 안에서 200이 나오고 0.0.0.0:80에서 듣고 있으니 웹 서버와 받는 주소는 정상이에요. 숫자 주소로 접속하니 DNS와도 상관없어요. 다른 PC에서 ping은 되는데 80번만 답이 없으므로, 방화벽이 이 포트로 온 데이터를 버리는지 확인해요."
  },
  {
    id: "linux2-082", certId: "linux2", day: 28, subject: "리눅스 일반", status: "확인 완료",
    question: "한 시간 전까지 잘되던 서비스가 멈췄습니다. 누군가 /etc 안의 설정 파일을 고친 것 같습니다. 최근 60분 안에 내용이 바뀐 파일만 찾는 명령은?",
    code: null,
    choices: [
      "find /etc -type f -mtime -60",
      "find /etc -type f -mmin +60",
      "find /etc -type d -mmin -60",
      "find /etc -type f -mmin -60"
    ],
    answer: 4,
    explain: "-mmin은 분, -mtime은 하루 단위예요. 앞의 -는 '그보다 최근', +는 '그보다 오래전'이에요. -mtime -60은 60일 안에 바뀐 파일을 모두 보여 줘 너무 많고, -type d는 파일이 아니라 디렉터리만 찾아요."
  },
  {
    id: "linux2-083", certId: "linux2", day: 28, subject: "리눅스 운영 및 관리", status: "확인 완료",
    question: "현재 디렉터리에 ok1과 ok2라는 파일은 있고 none이라는 파일은 없습니다. 아래 두 명령이 화면에 보여 주는 수는 차례로? (오류는 한 줄로 나옵니다)",
    code: "ls ok1 ok2 none 2>&1 | wc -l\nls ok1 ok2 none 2>&1 > out.txt | wc -l",
    choices: [
      "3, 1",
      "2, 1",
      "3, 0",
      "2, 0"
    ],
    answer: 1,
    explain: "첫 명령은 파일 이름 두 줄과 오류 한 줄이 모두 파이프로 가서 3이에요. 둘째 명령에서는 2>&1을 만난 때 1번(보통 출력)이 파이프라서 오류도 파이프로 가고, 그다음 > out.txt로 1번만 파일로 바뀌어요. 그래서 파이프에는 오류 한 줄만 남아 1이에요."
  },
  {
    id: "linux2-084", certId: "linux2", day: 28, subject: "리눅스 활용", status: "확인 완료",
    question: "site 디렉터리에는 index.html이 있고 /backup은 비어 있습니다. 아래 두 명령을 차례로 실행한 뒤 index.html이 있는 곳은?",
    code: "rsync -a site  /backup/\nrsync -a site/ /backup/",
    choices: [
      "/backup/index.html",
      "/backup/index.html, /backup/site/index.html",
      "/backup/site/index.html",
      "/backup/site/index.html, /backup/site/site/index.html"
    ],
    answer: 2,
    explain: "원본 이름 끝에 /가 없으면 site 디렉터리째 복사하고, /가 있으면 site 안의 내용만 복사해요. 그래서 첫 명령은 /backup/site/index.html을, 둘째 명령은 /backup/index.html을 만들어요. 백업할 때는 늘 같은 모양으로 적어야 같은 자료가 두 벌 쌓이지 않아요."
  },
  {
    id: "linux2-085", certId: "linux2", day: 29, subject: "리눅스 일반", status: "확인 완료",
    question: "MBR 방식의 디스크 /dev/sda에 자료를 담을 파티션 여섯 개를 만들려고 합니다. 주 파티션을 가능한 한 많이 쓰고 나머지는 논리 파티션으로 만듭니다. 앞에서부터 만들 때 여섯 번째 자료 파티션의 이름은?",
    code: null,
    choices: [
      "/dev/sda5",
      "/dev/sda6",
      "/dev/sda7",
      "/dev/sda8"
    ],
    answer: 3,
    explain: "MBR은 주 파티션과 확장 파티션을 합쳐 네 개까지예요. 그래서 자료용 주 파티션 sda1~sda3과, 논리 파티션을 담을 확장 파티션 sda4를 만들어요. 논리 파티션은 언제나 5번부터라 sda5, sda6, sda7이 되고, 자료를 담는 여섯 번째는 sda7이에요."
  },
  {
    id: "linux2-086", certId: "linux2", day: 29, subject: "리눅스 운영 및 관리", status: "확인 완료",
    question: "사진 파일이 들어 있던 /data 디렉터리에 새 디스크를 연결했더니(mount /dev/sdb1 /data) 사진이 하나도 보이지 않습니다. 새 디스크는 비어 있습니다. 사진을 다시 보려면?",
    code: null,
    choices: [
      "사진이 지워졌으니 백업에서 되살린다",
      "umount /data를 실행한다",
      "fsck /dev/sdb1로 파일 시스템을 고친다",
      "mount -o remount,rw /data를 실행한다"
    ],
    answer: 2,
    explain: "디렉터리에 디스크를 연결하면 원래 있던 파일은 지워지지 않고 가려질 뿐이라, 연결을 풀면 다시 보여요. 사진을 새 디스크에서 쓰려면 풀어 둔 상태에서 새 디스크를 다른 곳에 연결해 사진을 옮긴 뒤 /data에 연결해요. remount는 새 디스크의 연결 옵션만 바꿔요."
  },
  {
    id: "linux2-087", certId: "linux2", day: 29, subject: "리눅스 활용", status: "확인 완료",
    question: "늘 접속하던 서버에 SSH로 들어가려니 아래 경고가 나옵니다. 관리자가 어제 서버를 새로 설치했다고 알려 왔습니다. 가장 안전한 방법은?",
    code: "WARNING: REMOTE HOST IDENTIFICATION HAS CHANGED!\nOffending key in /home/mina/.ssh/known_hosts:7",
    choices: [
      "known_hosts를 통째로 지우고 다시 접속한다",
      "StrictHostKeyChecking=no를 붙여 다시 접속한다",
      "내 SSH 키 한 쌍을 새로 만들어 서버에 등록한다",
      "새 서버 키의 지문을 관리자와 맞춰 본 뒤 7번째 줄의 옛 키만 지운다"
    ],
    answer: 4,
    explain: "이 경고는 예전에 적어 둔 서버의 키와 지금 키가 다르다는 뜻이에요. 새로 설치하면 키가 바뀌지만, 누군가 가운데서 서버인 척할 때도 똑같이 나와요. 그래서 지문을 확인하고 ssh-keygen -R로 그 서버의 키만 지워요."
  },
  {
    id: "linux2-088", certId: "linux2", day: 30, subject: "리눅스 일반", status: "확인 완료",
    question: "설정 파일 app.conf의 내용이 아래와 같습니다. 넷째 줄은 빈칸 두 개로 시작합니다. 맨 아래 명령의 결과는?",
    code: "# 접속 포트\nPort 22\n\n  # 관리자 설정\n#Root no\nUser mina\n$ grep -v '^#' app.conf | grep -v '^$' | wc -l",
    choices: [
      "2",
      "3",
      "4",
      "5"
    ],
    answer: 2,
    explain: "'^#'은 줄의 맨 앞이 #인 줄만 뜻해서, 빈칸으로 시작하는 넷째 줄은 빠지지 않아요. 그래서 Port, 넷째 줄, User의 3줄이 남아요. 빈칸 뒤의 #까지 빼려면 '^ *#'처럼 앞에 빈칸이 몇 개든 있을 수 있다고 적어요."
  },
  {
    id: "linux2-089", certId: "linux2", day: 30, subject: "리눅스 운영 및 관리", status: "확인 완료",
    question: "웹 서버 프로그램(사용자 nginx)이 /home/mina/site/index.html을 읽지 못합니다. nginx는 mina 그룹에 들어 있지 않습니다. 파일을 옮기지 않고 필요한 만큼만 권한을 열려면?",
    code: "$ namei -l /home/mina/site/index.html\ndrwxr-xr-x root root /\ndrwxr-xr-x root root home\ndrwx------ mina mina mina\ndrwxr-xr-x mina mina site\n-rw-r--r-- mina mina index.html",
    choices: [
      "chmod o+r /home/mina",
      "chmod o+x /home/mina",
      "chmod 755 /home/mina/site/index.html",
      "chmod 777 /home/mina/site"
    ],
    answer: 2,
    explain: "파일을 열려면 지나가는 모든 디렉터리에 실행(x) 권한이 있어야 하는데, /home/mina만 다른 사용자에게 닫혀 있어요. o+x면 지나갈 수만 있고 안의 목록은 볼 수 없어 필요한 만큼만 열려요. 읽기(r)만 주면 이름은 보여도 지나갈 수 없어요."
  },
  {
    id: "linux2-090", certId: "linux2", day: 30, subject: "리눅스 활용", status: "확인 완료",
    question: "세 서비스의 상태가 아래와 같습니다. httpd와 mariadb는 지금도, 재부팅한 뒤에도 켜져 있어야 합니다. smb는 지금 쓰는 사람이 있어 끄면 안 되지만, 재부팅한 뒤에는 켜지지 않아야 합니다. 실행할 명령 세 개는?",
    code: "서비스     systemctl is-active   systemctl is-enabled\nhttpd      active                disabled\nmariadb    inactive              enabled\nsmb        active                enabled",
    choices: [
      "start httpd, enable mariadb, stop smb",
      "enable httpd, enable mariadb, disable smb",
      "restart httpd, start mariadb, stop smb",
      "enable httpd, start mariadb, disable smb"
    ],
    answer: 4,
    explain: "start와 stop은 지금 상태만, enable과 disable은 부팅할 때의 설정만 바꿔요. httpd는 이미 켜져 있으니 부팅 설정만, mariadb는 부팅 설정이 되어 있으니 지금 켜기만 하면 돼요. smb는 disable만 하면 지금 쓰는 사람은 끊기지 않아요. 둘을 한 번에 하려면 enable --now처럼 적어요."
  }
];
