// 11~20일 차 (난이도 중). 직접 만든 문제예요. 칸 설명은 index.js에 있어요.
// 검증(정답을 가리고 풀기, 해설 확인)을 통과하면 status를 "확인 완료"로 바꿔요.
export default [
  {
    id: "linux2-031", certId: "linux2", day: 11, subject: "리눅스 일반", status: "확인 완료",
    question: "디렉터리에 아래 파일이 있습니다. ls note?.txt를 실행하면 나오는 것은?",
    code: "note1.txt   note2.txt   note10.txt   noteA.txt   notes.txt",
    choices: [
      "note1.txt, note2.txt",
      "note1.txt, note2.txt, noteA.txt, notes.txt",
      "note1.txt, note2.txt, note10.txt",
      "다섯 개 모두"
    ],
    answer: 2,
    explain: "?는 숫자든 글자든 아무 글자 딱 하나를 뜻해요. 그래서 A와 s도 맞고, 두 글자인 10은 맞지 않아요. 숫자 하나만 고르려면 note[0-9].txt처럼 적고, 몇 글자든 고르려면 *를 써요."
  },
  {
    id: "linux2-032", certId: "linux2", day: 11, subject: "리눅스 운영 및 관리", status: "확인 완료",
    question: "box 디렉터리의 권한에서 joon에게 해당하는 것은 읽기(r)뿐이고 쓰기와 실행은 없습니다. 안에는 누구나 읽을 수 있는 a.txt가 있습니다. joon이 'ls box'와 'cat box/a.txt'를 실행하면?",
    code: null,
    choices: [
      "파일 이름도 보이고, 내용도 읽힌다",
      "파일 이름은 안 보이지만, 내용은 읽힌다",
      "파일 이름도 안 보이고, 내용도 읽히지 않는다",
      "파일 이름은 보이지만, 내용은 읽히지 않는다"
    ],
    answer: 4,
    explain: "디렉터리의 읽기 권한은 안의 이름 목록을 보는 것이고, 안으로 들어가 파일을 여는 데에는 실행(x) 권한이 필요해요. 그래서 a.txt 자체의 권한이 열려 있어도 읽지 못해요. 반대로 x만 있으면 목록은 못 봐도 이름을 아는 파일은 열 수 있어요."
  },
  {
    id: "linux2-033", certId: "linux2", day: 11, subject: "리눅스 활용", status: "확인 완료",
    question: "Rocky Linux 8 서버가 켜질 때마다 글자 화면으로 시작합니다. 그래픽 환경은 이미 설치되어 있습니다. 다음 부팅부터 늘 그래픽 로그인 화면으로 시작하게 하는 명령은?",
    code: null,
    choices: [
      "systemctl set-default graphical.target",
      "systemctl isolate graphical.target",
      "systemctl isolate multi-user.target",
      "systemctl set-default multi-user.target"
    ],
    answer: 1,
    explain: "set-default는 부팅할 때 쓸 기본 상태를 정하고, isolate는 지금 이 순간의 상태만 바꿔요. 그래서 isolate로 그래픽 화면을 띄워도 다시 켜면 글자 화면으로 돌아가요. multi-user.target은 글자 화면으로 여러 사용자가 쓰는 상태예요."
  },
  {
    id: "linux2-034", certId: "linux2", day: 12, subject: "리눅스 일반", status: "확인 완료",
    question: "users.txt의 내용이 아래와 같을 때, 맨 아래 명령을 실행하면 어떤 차례로 나올까요?",
    code: "joon:20\nara:500\nmina:1003\n$ sort -t: -k2 users.txt",
    choices: [
      "joon, ara, mina",
      "ara, joon, mina",
      "mina, joon, ara",
      "mina, ara, joon"
    ],
    answer: 3,
    explain: "-t:은 칸을 나누는 글자를, -k2는 둘째 칸부터 견주라는 뜻이에요. 하지만 숫자로 견주는 -n이 없어서 글자처럼 첫 글자부터 비교해 1003, 20, 500 차례가 돼요. 작은 수부터 보려면 sort -t: -k2 -n이라고 해야 해요."
  },
  {
    id: "linux2-035", certId: "linux2", day: 12, subject: "리눅스 운영 및 관리", status: "확인 완료",
    question: "현재 디렉터리에 logs라는 디렉터리가 이미 있습니다. 아래 한 줄을 실행하면 echo가 화면에 보여 주는 것은? (오류 안내 글자는 빼고 봅니다)",
    code: "mkdir logs && echo 만듦 || echo 실패 ; echo 끝",
    choices: [
      "끝",
      "실패",
      "실패, 끝",
      "만듦, 끝"
    ],
    answer: 3,
    explain: "이미 있는 디렉터리라 mkdir이 실패해요. &&는 앞이 성공할 때만, ||는 실패할 때만 다음 명령을 실행하므로 '실패'가 나와요. ;는 앞의 결과와 상관없이 다음을 실행하니 '끝'도 이어서 나와요."
  },
  {
    id: "linux2-036", certId: "linux2", day: 12, subject: "리눅스 활용", status: "확인 완료",
    question: "curl http://www.example.com/guide 로 안내문을 받으려는데 빈 화면만 나옵니다. curl -I로 응답의 머리글만 보니 아래와 같았습니다. 안내문까지 한 번에 받으려면?",
    code: "HTTP/1.1 301 Moved Permanently\nLocation: https://www.example.com/help/guide\nContent-Length: 0",
    choices: [
      "curl -L http://www.example.com/guide",
      "curl -I http://www.example.com/guide",
      "curl -o guide http://www.example.com/guide",
      "curl -v http://www.example.com/guide"
    ],
    answer: 1,
    explain: "301은 주소가 Location에 적힌 곳으로 옮겨졌다는 뜻이고, curl은 따로 시키지 않으면 따라가지 않아요. -L을 붙이면 새 주소로 다시 요청해요. -o는 받은 내용을 파일에 저장할 뿐이라 빈 파일이 생기고, -v는 주고받는 과정을 자세히 보여 줄 뿐이에요."
  },
  {
    id: "linux2-037", certId: "linux2", day: 13, subject: "리눅스 일반", status: "확인 완료",
    question: "서버에 새 디스크 /dev/sdb를 달았습니다. 파티션 하나를 만들어 /data에서 쓰려고 합니다. /data 디렉터리는 아직 없습니다. 알맞은 차례는?",
    code: "가  mkfs.xfs /dev/sdb1\n나  mount /dev/sdb1 /data\n다  fdisk /dev/sdb (파티션 만들기)\n라  mkdir /data",
    choices: [
      "가 → 다 → 라 → 나",
      "다 → 라 → 나 → 가",
      "라 → 나 → 다 → 가",
      "다 → 가 → 라 → 나"
    ],
    answer: 4,
    explain: "파티션(sdb1)을 만들어야 그 안에 파일 시스템을 만들 수 있고, 파일 시스템과 연결할 디렉터리가 모두 있어야 mount할 수 있어요. mkfs를 나중에 하면 mount가 파일 시스템을 알아보지 못해요. 부팅할 때마다 연결하려면 /etc/fstab에도 적어요."
  },
  {
    id: "linux2-038", certId: "linux2", day: 13, subject: "리눅스 운영 및 관리", status: "확인 완료",
    question: "/etc/fstab에 아래 줄이 있습니다. 이 설정에 대해 맞는 것은?",
    code: "/dev/sdb1   /backup   xfs   noauto   0 0",
    choices: [
      "부팅 때 저절로 연결되고, 사람은 연결할 수 없다",
      "부팅 때 연결되지 않고, mount /backup만 쳐도 연결된다",
      "부팅 때 저절로 연결되고, 읽기만 할 수 있다",
      "부팅 때 연결되지 않고, 장치 이름까지 모두 적어야 연결된다"
    ],
    answer: 2,
    explain: "넷째 칸의 noauto는 부팅할 때 자동으로 연결하지 말라는 뜻이에요. 그래도 장치와 디렉터리의 짝이 fstab에 적혀 있으니, 관리자가 mount /backup이라고만 해도 나머지는 여기서 읽어 와요. 읽기 전용으로 하려면 ro를 적어요."
  },
  {
    id: "linux2-039", certId: "linux2", day: 13, subject: "리눅스 활용", status: "확인 완료",
    question: "두 곳에 리눅스 서버 여러 대를 묶은 클러스터를 만들려고 합니다. 차례로 알맞은 종류는?",
    code: "1. 연구소   큰 날씨 계산을 잘게 나눠 여러 대가 함께 푼다\n2. 쇼핑몰   결제 서버가 멈추면 기다리던 다른 서버가 바로 이어받는다",
    choices: [
      "고성능 계산 클러스터, 고가용성 클러스터",
      "부하 분산 클러스터, 고가용성 클러스터",
      "고가용성 클러스터, 고성능 계산 클러스터",
      "고성능 계산 클러스터, 부하 분산 클러스터"
    ],
    answer: 1,
    explain: "계산을 나눠 빨리 푸는 것은 고성능 계산(HPC), 한 대가 멈춰도 서비스가 이어지게 대기 서버를 두는 것은 고가용성(HA) 클러스터예요. 부하 분산은 많은 접속을 여러 대가 동시에 나눠 받는 구성이라, 평소에 한 대가 기다리기만 하는 2번과는 달라요."
  },
  {
    id: "linux2-040", certId: "linux2", day: 14, subject: "리눅스 일반", status: "확인 완료",
    question: "mina를 docker 그룹에 넣으려고 관리자가 아래 명령을 실행했습니다. 실행 뒤 mina가 들어 있는 그룹은?",
    code: "$ id mina\nuid=1001(mina) gid=1001(mina) groups=1001(mina),10(wheel),1005(dev)\n# usermod -G docker mina",
    choices: [
      "mina, wheel, dev, docker",
      "docker",
      "mina, docker",
      "wheel, dev, docker"
    ],
    answer: 3,
    explain: "-G는 보조 그룹의 목록을 새로 정하는 옵션이라, 적지 않은 wheel과 dev에서는 빠져요. 기본 그룹(gid)인 mina는 그대로예요. 지금 그룹에 더하기만 하려면 -a를 붙여 usermod -aG docker mina라고 해야 해요."
  },
  {
    id: "linux2-041", certId: "linux2", day: 14, subject: "리눅스 운영 및 관리", status: "확인 완료",
    question: "관리자가 아닌 사용자 mina가 자기 프로세스의 우선순위를 바꾸려고 아래 두 명령을 차례로 실행했습니다. 프로세스의 처음 nice 값은 0이고, 시스템 설정은 처음 그대로입니다. 마지막 nice 값은?",
    code: "renice -n 10 -p 4120\nrenice -n 5 -p 4120",
    choices: [
      "0",
      "5",
      "10",
      "15"
    ],
    answer: 3,
    explain: "일반 사용자는 자기 프로세스의 nice 값을 올려 남에게 양보할 수만 있고, 다시 낮출 수는 없어요. 그래서 첫 명령으로 10이 되고, 둘째 명령은 거부돼요. nice 값은 클수록 CPU를 덜 차지하며, 낮추는 일은 관리자(root)가 할 수 있어요."
  },
  {
    id: "linux2-042", certId: "linux2", day: 14, subject: "리눅스 활용", status: "확인 완료",
    question: "리눅스 서버의 주소가 10.0.1.200/22입니다. 이 서버가 게이트웨이를 거치지 않고 바로 통신하는 주소는?",
    code: null,
    choices: [
      "10.0.4.9",
      "10.0.7.1",
      "10.1.1.200",
      "10.0.3.7"
    ],
    answer: 4,
    explain: "/22는 셋째 자리를 4개씩 묶어요. 1은 0~3 묶음이라 10.0.0.0부터 10.0.3.255까지가 같은 네트워크예요. 10.0.4.9는 바로 다음 묶음이라 셋째 자리가 비슷해 보여도 게이트웨이를 거쳐야 해요."
  },
  {
    id: "linux2-043", certId: "linux2", day: 15, subject: "리눅스 일반", status: "확인 완료",
    question: "서버의 메모리를 살펴보니 아래와 같습니다. 알맞은 판단은?",
    code: "$ free -h\n        total   used   free   shared   buff/cache   available\nMem:    7.7Gi   2.1Gi  0.3Gi  0.1Gi    5.3Gi        5.2Gi\nSwap:   2.0Gi   0B     2.0Gi",
    choices: [
      "남은 메모리가 0.3Gi뿐이라 메모리를 바로 늘려야 한다",
      "캐시가 5.3Gi를 붙잡고 있어 새 프로그램을 켤 수 없다",
      "스왑을 전혀 쓰지 않으니 스왑 설정이 고장 났다",
      "새 프로그램이 5Gi쯤 더 쓸 수 있어 메모리는 넉넉하다"
    ],
    answer: 4,
    explain: "리눅스는 노는 메모리를 파일 캐시로 쓰다가 프로그램이 필요하면 돌려줘요. 그래서 여유는 free가 아니라 available을 봐야 해요. 스왑은 메모리가 모자랄 때 쓰는 곳이라 0B인 것은 오히려 넉넉하다는 뜻이에요."
  },
  {
    id: "linux2-044", certId: "linux2", day: 15, subject: "리눅스 운영 및 관리", status: "확인 완료",
    question: "vim으로 아래 두 줄짜리 파일을 열고 :%s/cat/cow/ 를 실행했습니다. 결과는?",
    code: "cat cat dog\ncat",
    choices: [
      "첫 줄 cow cow dog, 둘째 줄 cow",
      "첫 줄 cow cat dog, 둘째 줄 cow",
      "첫 줄 cow cat dog, 둘째 줄 cat",
      "첫 줄 cow cow dog, 둘째 줄 cat"
    ],
    answer: 2,
    explain: "%는 파일의 모든 줄을 뜻해서 두 줄 모두 바뀌어요. 하지만 끝에 g가 없으면 줄마다 처음 나온 것 하나만 바뀌어 첫 줄의 둘째 cat은 남아요. 모두 바꾸려면 :%s/cat/cow/g라고 적어요."
  },
  {
    id: "linux2-045", certId: "linux2", day: 15, subject: "리눅스 활용", status: "확인 완료",
    question: "사무실 PC와 휴대전화, 집의 노트북에서 회사 메일을 봅니다. 한 기기에서 읽거나 폴더로 옮긴 것이 다른 기기에도 똑같이 보여야 합니다. 메일을 받는 프로토콜과 메일이 놓이는 곳으로 알맞은 것은?",
    code: null,
    choices: [
      "POP3 — 메일을 서버에 두고 상태를 함께 쓴다",
      "POP3 — 메일을 기기로 내려받아 따로 정리한다",
      "IMAP — 메일을 서버에 두고 상태를 함께 쓴다",
      "IMAP — 메일을 기기로 내려받아 따로 정리한다"
    ],
    answer: 3,
    explain: "IMAP은 메일과 폴더, 읽음 표시를 서버에 두고 여러 기기가 함께 봐요. POP3는 메일을 기기로 내려받는 방식이라, 폴더나 읽음 표시가 기기마다 따로 놀아요. 메일을 보낼 때는 둘 다 SMTP를 써요."
  },
  {
    id: "linux2-046", certId: "linux2", day: 16, subject: "리눅스 일반", status: "확인 완료",
    question: "app.log의 내용이 아래와 같을 때, 맨 아래 명령의 결과는?",
    code: "ERROR disk error\nINFO start\nerror net\nWARN no errors found\n$ grep -ci error app.log",
    choices: [
      "1",
      "2",
      "3",
      "4"
    ],
    answer: 3,
    explain: "-i는 대문자와 소문자를 가리지 않고, -c는 맞는 줄의 수를 세요. 첫째, 셋째, 넷째 줄이 맞아 3이에요. 첫 줄에는 error가 두 번 나오지만 줄로 세니 한 번이고, errors처럼 글자가 더 붙어도 그 안에 error가 있으면 맞는 줄이에요."
  },
  {
    id: "linux2-047", certId: "linux2", day: 16, subject: "리눅스 운영 및 관리", status: "확인 완료",
    question: "Rocky Linux 서버에 /usr/bin/convert라는 실행 파일이 있는데, 어느 rpm 패키지가 설치한 것인지 알고 싶습니다. 알맞은 명령은?",
    code: null,
    choices: [
      "rpm -ql /usr/bin/convert",
      "rpm -qf /usr/bin/convert",
      "rpm -qi /usr/bin/convert",
      "rpm -qa /usr/bin/convert"
    ],
    answer: 2,
    explain: "-q는 조회이고, f는 파일(file)의 주인 패키지를 찾아요. -ql은 패키지 이름을 주면 그 안의 파일 목록을, -qi는 패키지의 설명을, -qa는 설치된 모든 패키지를 보여 줘요. 파일에서 패키지로 가는지, 패키지에서 파일로 가는지 방향을 구별하면 돼요."
  },
  {
    id: "linux2-048", certId: "linux2", day: 16, subject: "리눅스 활용", status: "확인 완료",
    question: "서버 192.168.0.20에서 돌린 그래픽 프로그램의 창을 내 PC(192.168.0.10) 화면에 띄우려고 합니다. 서버의 DISPLAY는 내 PC로 바르게 정했는데 접속이 거부됩니다. 화면 접속을 허락하는 명령과 실행할 곳은?",
    code: null,
    choices: [
      "내 PC에서 xhost +192.168.0.20",
      "서버에서 xhost +192.168.0.10",
      "서버에서 xhost +192.168.0.20",
      "내 PC에서 xhost +192.168.0.10"
    ],
    answer: 1,
    explain: "창을 보여 주는 쪽이 X 서버이므로 화면을 가진 내 PC에서, 접속해 올 상대인 192.168.0.20을 허락해요. 주소 없이 xhost +만 치면 누구나 내 화면에 접속할 수 있어 위험해요. 요즘은 이 방법 대신 암호화되는 ssh -X를 많이 써요."
  },
  {
    id: "linux2-049", certId: "linux2", day: 17, subject: "리눅스 일반", status: "확인 완료",
    question: "서버를 새 컴퓨터로 옮기려고 합니다. 프로그램은 새로 설치하고, 프로그램 설정, 사용자들의 개인 파일, 메일과 기록만 옮깁니다. 차례로 옮길 디렉터리는?",
    code: null,
    choices: [
      "/usr, /home, /tmp",
      "/etc, /root, /usr",
      "/boot, /home, /var",
      "/etc, /home, /var"
    ],
    answer: 4,
    explain: "/etc에는 설정, /home에는 사용자 파일, /var에는 메일과 기록처럼 자꾸 바뀌는 자료가 있어요. /usr은 설치한 프로그램이 있는 곳이라 새로 설치하면 채워지고, /tmp는 지워져도 되는 임시 파일, /boot는 커널과 부팅 파일을 두는 곳이에요."
  },
  {
    id: "linux2-050", certId: "linux2", day: 17, subject: "리눅스 운영 및 관리", status: "확인 완료",
    question: "mina가 긴 문서를 잘못 인쇄했습니다. 인쇄 대기열이 아래와 같을 때, 다른 작업은 두고 이 문서만 취소하는 명령은?",
    code: "$ lpq\nRank    Owner   Job   File(s)        Total Size\nactive  joon    11    report.pdf     20480 bytes\n1st     mina    12    manual.pdf     9216000 bytes\n2nd     mina    13    ticket.pdf     10240 bytes",
    choices: [
      "lprm -",
      "lprm 1",
      "lprm 12",
      "lpr 12"
    ],
    answer: 3,
    explain: "lprm은 대기열의 작업을 지우는 명령이고, 순서(Rank)가 아니라 작업 번호(Job)를 적어요. manual.pdf의 번호는 12예요. lprm -는 내 작업을 모두 지워 ticket.pdf까지 없어지고, lpr은 새로 인쇄하는 명령이에요."
  },
  {
    id: "linux2-051", certId: "linux2", day: 17, subject: "리눅스 활용", status: "확인 완료",
    question: "Rocky Linux 8 서버에서 아래 명령으로 주소를 하나 더 주었고 통신도 잘 되었습니다. 그런데 재부팅하니 이 주소만 사라졌습니다. 까닭은?",
    code: "ip addr add 192.168.0.50/24 dev eth0",
    choices: [
      "한 랜카드에는 주소를 하나만 줄 수 있어서",
      "서브넷 마스크를 255.255.255.0으로 적지 않아서",
      "지금 돌고 있는 커널에만 적용하고 파일에는 남기지 않아서",
      "주소를 준 다음 랜카드를 껐다가 켜지 않아서"
    ],
    answer: 3,
    explain: "ip 명령은 지금 상태만 바꾸므로 다시 켜면 설정 파일에 있는 주소만 돌아와요. 계속 쓰려면 nmcli connection modify로 연결 설정에 저장해야 해요. /24는 255.255.255.0과 같은 뜻이고, 한 랜카드에 주소를 여러 개 줄 수도 있어요."
  },
  {
    id: "linux2-052", certId: "linux2", day: 18, subject: "리눅스 일반", status: "확인 완료",
    question: "백업 디렉터리에서 아래 명령을 실행했습니다. 파일마다 마지막으로 고친 뒤 지난 시간이 표와 같을 때 지워지는 것은?",
    code: "a.tar    6일 12시간\nb.tar    7일 12시간\nc.tar    8일 12시간\nd.tar    30일\n$ find . -name \"*.tar\" -mtime +7 -delete",
    choices: [
      "d.tar",
      "b.tar, c.tar, d.tar",
      "a.tar, b.tar",
      "c.tar, d.tar"
    ],
    answer: 4,
    explain: "-mtime은 지난 시간을 하루 단위로 자르고 나머지를 버려요. b.tar는 7이 되는데 +7은 7보다 큰 것만 고르니 빠지고, 8이 된 c.tar부터 지워져요. -delete는 되돌릴 수 없으니 먼저 빼고 실행해 목록을 확인하면 좋아요."
  },
  {
    id: "linux2-053", certId: "linux2", day: 18, subject: "리눅스 운영 및 관리", status: "확인 완료",
    question: "mina가 alias ll='ls -l'을 만들어 두었습니다. 터미널에서 bash를 새로 열어도 ll이 늘 되게 하려면 어느 파일에 적어야 할까요? (~/.bash_profile에는 ~/.bashrc를 불러오는 줄이 있습니다)",
    code: null,
    choices: [
      "~/.bashrc",
      "~/.bash_history",
      "~/.bash_logout",
      "~/.bash_profile"
    ],
    answer: 1,
    explain: "별명(alias)은 새로 연 셸로 전해지지 않아서, 셸이 열릴 때마다 읽는 ~/.bashrc에 적어야 해요. ~/.bash_profile은 로그인할 때 한 번만 읽으므로, 이미 로그인한 상태에서 bash를 새로 열면 적용되지 않아요. .bash_history는 친 명령의 기록, .bash_logout은 나갈 때 할 일이에요."
  },
  {
    id: "linux2-054", certId: "linux2", day: 18, subject: "리눅스 활용", status: "확인 완료",
    question: "리눅스 서버의 폴더를 사무실의 Windows PC들이 탐색기에서 네트워크 드라이브처럼 쓰게 하려고 합니다. PC마다 프로그램을 더 설치하지 않으려면 서버에 무엇을 설치해야 할까요?",
    code: null,
    choices: [
      "NFS 서버",
      "삼바(Samba) 서버",
      "FTP 서버",
      "텔넷 서버"
    ],
    answer: 2,
    explain: "삼바는 Windows가 파일을 나눠 쓸 때 쓰는 SMB 방식으로 리눅스의 폴더를 내줘요. 그래서 Windows에서는 다른 Windows PC의 공유 폴더처럼 보여요. NFS는 주로 리눅스와 유닉스끼리 폴더를 나눌 때 쓰고, FTP는 파일을 올리고 내려받는 서비스예요."
  },
  {
    id: "linux2-055", certId: "linux2", day: 19, subject: "리눅스 일반", status: "확인 완료",
    question: "아래 명령을 차례로 실행했습니다. 마지막 ls -l b의 권한 바로 뒤에 나오는 숫자(링크 수)는?",
    code: "echo hi > a\nln a b\nln a c\nln -s a d\nrm a\nls -l b",
    choices: [
      "1",
      "2",
      "3",
      "4"
    ],
    answer: 2,
    explain: "하드 링크는 같은 자료에 붙인 이름이라 a, b, c로 3개가 되었다가, a를 지워 b와 c의 2개가 남아요. 심볼릭 링크 d는 따로 만든 파일이라 세지 않아요. 이 수가 0이 되고 파일을 연 프로그램도 없을 때 자료가 정말 지워져요."
  },
  {
    id: "linux2-056", certId: "linux2", day: 19, subject: "리눅스 운영 및 관리", status: "확인 완료",
    question: "모두가 함께 쓰는 /share의 상태가 아래와 같습니다. 이 안에 mina가 만든 plan.txt를 지울 수 있는 사용자는? (mina와 joon은 일반 사용자입니다)",
    code: "$ ls -ld /share\ndrwxrwxrwt 2 root root 4096 Dec 24 09:00 /share",
    choices: [
      "root",
      "mina, root",
      "joon, root",
      "mina, joon, root"
    ],
    answer: 2,
    explain: "권한 끝의 t는 스티키 비트예요. 이것이 있으면 누구나 쓸 수 있는 디렉터리라도 파일의 주인, 디렉터리의 주인, 관리자만 파일을 지울 수 있어요. t가 없었다면 디렉터리에 쓰기 권한이 있는 joon도 남의 파일을 지울 수 있어요."
  },
  {
    id: "linux2-057", certId: "linux2", day: 19, subject: "리눅스 활용", status: "확인 완료",
    question: "비밀번호 대신 SSH 키로 서버에 로그인하려고 내 PC에서 키 한 쌍을 만들었습니다. 서버의 내 계정에 해야 할 일은?",
    code: null,
    choices: [
      "개인 키의 내용을 ~/.ssh/authorized_keys에 넣는다",
      "개인 키의 내용을 ~/.ssh/known_hosts에 넣는다",
      "공개 키의 내용을 ~/.ssh/known_hosts에 넣는다",
      "공개 키의 내용을 ~/.ssh/authorized_keys에 넣는다"
    ],
    answer: 4,
    explain: "authorized_keys는 로그인을 허락할 공개 키의 목록이에요. 개인 키는 내 PC에만 두고 누구에게도 주면 안 돼요. known_hosts는 거꾸로 내가 접속해 본 서버들의 키를 내 PC에 적어 두는 파일이에요."
  },
  {
    id: "linux2-058", certId: "linux2", day: 20, subject: "리눅스 일반", status: "확인 완료",
    question: "Rocky Linux 서버에 설치할 프로그램을 받았더니 파일 이름이 viewer.deb였습니다. 가장 알맞은 방법은?",
    code: null,
    choices: [
      "파일 이름을 viewer.rpm으로 바꿔 dnf로 설치한다",
      "파일에 실행 권한을 주고 ./viewer.deb로 설치한다",
      "같은 프로그램의 rpm 파일을 새로 받아 dnf로 설치한다",
      "파일을 /usr/bin에 복사한 뒤 rpm -ivh로 설치한다"
    ],
    answer: 3,
    explain: "deb는 데비안과 우분투 계열, rpm은 레드햇 계열인 Rocky Linux가 쓰는 패키지 형식이에요. 파일 이름만 바꿔도 속의 형식은 그대로라 설치되지 않아요. 배포판마다 리눅스 커널은 같아도 패키지 도구가 다르다는 점을 확인해야 해요."
  },
  {
    id: "linux2-059", certId: "linux2", day: 20, subject: "리눅스 운영 및 관리", status: "확인 완료",
    question: "사용자마다 디스크 사용량의 약한 한도(soft)를 1,000MB, 강한 한도(hard)를 1,200MB로 정하고, 약한 한도를 넘긴 뒤 7일을 봐줍니다. 지금 새 파일 10MB를 저장할 수 없는 사용자는?",
    code: "사용자   사용량      약한 한도를 넘긴 뒤 지난 날\nmina     1,100MB    3일\njoon     1,050MB    8일\nara      980MB      넘은 적 없음",
    choices: [
      "mina",
      "joon",
      "mina, joon",
      "mina, joon, ara"
    ],
    answer: 2,
    explain: "약한 한도는 유예 기간 7일 동안 넘겨도 되지만, 기간이 지나면 줄이기 전에는 더 쓸 수 없어요. 그래서 mina보다 적게 쓴 joon이 막혀요. 강한 한도 1,200MB는 유예 기간과 상관없이 한순간도 넘을 수 없어요."
  },
  {
    id: "linux2-060", certId: "linux2", day: 20, subject: "리눅스 활용", status: "확인 완료",
    question: "작은 팀이 직접 만든 웹 프로그램의 코드만 올리면 바로 서비스되길 원합니다. 서버의 운영체제 업데이트와 실행 환경 관리는 맡기고 싶고, 프로그램은 스스로 고쳐야 합니다. 알맞은 클라우드 서비스는?",
    code: null,
    choices: [
      "IaaS",
      "SaaS",
      "DaaS",
      "PaaS"
    ],
    answer: 4,
    explain: "PaaS는 운영체제와 실행 환경을 서비스 회사가 돌보고, 사용자는 자기 코드만 관리해요. IaaS는 가상 서버를 받아 운영체제부터 직접 관리하고, SaaS는 이미 만들어진 프로그램을 쓰기만 하는 것이라 자기 코드를 올릴 수 없어요. DaaS는 원격 바탕화면을 빌려 쓰는 서비스예요."
  }
];
