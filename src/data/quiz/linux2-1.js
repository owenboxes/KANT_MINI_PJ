// 1~10일 차 (난이도 하). 직접 만든 문제예요. 칸 설명은 index.js에 있어요.
// 검증(정답을 가리고 풀기, 해설 확인)을 통과하면 status를 "확인 완료"로 바꿔요.
export default [
  {
    id: "linux2-001", certId: "linux2", day: 1, subject: "리눅스 일반", status: "확인 완료",
    question: "/home/mina 안에 docs와 music이라는 디렉터리가 있습니다. 아래 명령을 차례로 실행하면 마지막에 무엇이 나올까요?",
    code: "cd /home/mina/docs\ncd ../music\npwd",
    choices: [
      "/home/music",
      "/home/mina/docs/music",
      "/home/mina/music",
      "/music"
    ],
    answer: 3,
    explain: "..은 한 단계 위 디렉터리를 뜻해서, docs에서 ../music은 /home/mina로 올라갔다가 music으로 들어가라는 말이에요. pwd는 지금 있는 곳을 보여 줘요. /home/mina/docs/music은 ..을 빼고 그냥 cd music을 했을 때의 경로예요."
  },
  {
    id: "linux2-002", certId: "linux2", day: 1, subject: "리눅스 운영 및 관리", status: "확인 완료",
    question: "파일에 아래처럼 권한을 주었습니다. 파일의 소유 그룹에 속한 사용자(소유자는 아님)가 할 수 있는 일은?",
    code: "$ chmod 754 report.sh",
    choices: [
      "읽기와 쓰기",
      "읽기, 쓰기, 실행",
      "읽기만",
      "읽기와 실행"
    ],
    answer: 4,
    explain: "754는 앞에서부터 소유자 7, 그룹 5, 그 밖의 사용자 4예요. 읽기는 4, 쓰기는 2, 실행은 1이므로 그룹의 5는 4+1, 곧 읽기와 실행이에요. 읽기만 되는 것은 마지막 자리 4에 해당하는 그 밖의 사용자예요."
  },
  {
    id: "linux2-003", certId: "linux2", day: 1, subject: "리눅스 활용", status: "확인 완료",
    question: "서버 관리자가 원격 접속(SSH) 포트를 22번에서 2222번으로 바꾸었습니다. 사용자 mina로 server.example.com에 접속하는 명령은?",
    code: null,
    choices: [
      "ssh -p 2222 mina@server.example.com",
      "ssh mina@server.example.com 2222",
      "ssh -l 2222 mina@server.example.com",
      "ssh -P 2222 mina@server.example.com"
    ],
    answer: 1,
    explain: "ssh는 소문자 -p로 포트를 정해요. 주소 뒤에 그냥 2222를 쓰면 원격 서버에서 실행할 명령으로 여겨요. 파일을 복사하는 scp는 대문자 -P를 쓰므로 헷갈리지 마세요."
  },
  {
    id: "linux2-004", certId: "linux2", day: 2, subject: "리눅스 일반", status: "확인 완료",
    question: "어느 회사가 GPL(자유 소프트웨어 사용 허가) 2판으로 공개된 프로그램을 고친 뒤, 실행 파일을 고객에게 팔려고 합니다. 꼭 지켜야 할 일은?",
    code: null,
    choices: [
      "돈을 받지 않고 무료로만 나누어 준다",
      "실행 파일을 받은 고객이 고친 소스 코드도 얻을 수 있게 한다",
      "원래 만든 사람에게 판매 허락을 새로 받는다",
      "고친 부분은 빼고 원래 소스 코드만 공개한다"
    ],
    answer: 2,
    explain: "GPL 프로그램은 고쳐서 팔아도 되지만, 실행 파일을 나눠 줄 때는 고친 부분을 포함한 소스 코드를 받을 길도 함께 주어야 해요. '자유'는 공짜라는 뜻이 아니므로 돈을 받는 것 자체는 금지되지 않아요."
  },
  {
    id: "linux2-005", certId: "linux2", day: 2, subject: "리눅스 운영 및 관리", status: "확인 완료",
    question: "셸에서 아래 명령을 차례로 실행했습니다. CITY라는 변수는 전에 만든 적이 없습니다. 두 번의 출력은 각각 무엇일까요?",
    code: "CITY=Seoul\nbash -c 'echo \"[$CITY]\"'\nexport CITY\nbash -c 'echo \"[$CITY]\"'",
    choices: [
      "[] 다음에 [Seoul]",
      "[] 다음에 []",
      "[Seoul] 다음에 []",
      "[Seoul] 다음에 [Seoul]"
    ],
    answer: 1,
    explain: "그냥 만든 변수는 지금 셸 안에서만 쓰이고, export를 해야 새로 실행한 프로그램에도 전해져요. 그래서 첫 번째는 비어 있고 두 번째부터 값이 보여요. 첫 번째부터 값이 보이려면 export를 먼저 해야 해요."
  },
  {
    id: "linux2-006", certId: "linux2", day: 2, subject: "리눅스 활용", status: "확인 완료",
    question: "내 리눅스 PC에서 원격 서버의 그림 편집 프로그램을 실행했더니, 창이 내 PC 화면에 나타났습니다. X 윈도 시스템의 구분으로 맞는 것은?",
    code: null,
    choices: [
      "내 PC와 원격 서버가 모두 X 서버이다",
      "내 PC에는 창 관리자만 있고, X 서버는 원격 서버에 있다",
      "내 PC가 X 클라이언트이고, 원격의 편집 프로그램이 X 서버이다",
      "내 PC가 X 서버이고, 원격의 편집 프로그램이 X 클라이언트이다"
    ],
    answer: 4,
    explain: "X 윈도에서는 화면과 키보드, 마우스를 맡은 쪽이 X 서버이고, 화면에 그려 달라고 부탁하는 프로그램이 X 클라이언트예요. 멀리 있는 컴퓨터를 '서버'라고 부르는 습관 때문에 거꾸로 생각하기 쉬워요."
  },
  {
    id: "linux2-007", certId: "linux2", day: 3, subject: "리눅스 일반", status: "확인 완료",
    question: "numbers.txt에는 1부터 10까지 한 줄에 하나씩 적혀 있습니다. 아래 명령의 결과는?",
    code: "head -n 5 numbers.txt | tail -n 2",
    choices: [
      "5와 6",
      "9와 10",
      "4와 5",
      "1과 2"
    ],
    answer: 3,
    explain: "head가 앞의 다섯 줄(1~5)을 고르고, 파이프(|)로 그 결과를 넘겨받은 tail이 마지막 두 줄을 골라 4와 5가 남아요. 9와 10은 tail만 원래 파일에 썼을 때의 결과예요."
  },
  {
    id: "linux2-008", certId: "linux2", day: 3, subject: "리눅스 운영 및 관리", status: "확인 완료",
    question: "내가 실행한 프로그램이 응답하지 않습니다. 프로세스 번호(PID)는 4120입니다. 정리하고 끝낼 기회를 먼저 주고, 그래도 안 끝날 때만 강제로 끝내려면 어떤 순서로 해야 할까요?",
    code: null,
    choices: [
      "kill 4120 → 안 되면 kill -9 4120",
      "kill -9 4120 → 안 되면 kill -1 4120",
      "kill -9 4120 → 안 되면 kill 4120",
      "kill -19 4120 → 안 되면 kill -18 4120"
    ],
    answer: 1,
    explain: "kill만 쓰면 15번(TERM) 신호를 보내서 프로그램이 파일을 저장하고 스스로 끝낼 수 있어요. 9번(KILL)은 정리할 틈 없이 바로 끝내므로 마지막 방법이에요. PC에서 쓰는 x86 리눅스에서 19번은 잠시 멈춤, 18번은 다시 시작이에요."
  },
  {
    id: "linux2-009", certId: "linux2", day: 3, subject: "리눅스 활용", status: "확인 완료",
    question: "회사 안에서만 쓰는 컴퓨터에 사설 IP 주소를 주려고 합니다. 사설 주소 범위에 들어가는 것은?",
    code: null,
    choices: [
      "11.0.0.8",
      "172.20.5.4",
      "192.169.0.7",
      "172.32.5.4"
    ],
    answer: 2,
    explain: "사설 주소는 10으로 시작하는 주소, 172.16~172.31로 시작하는 주소, 192.168로 시작하는 주소예요. 172.20은 범위 안이지만 172.32는 밖이고, 192.169도 192.168과 비슷해 보일 뿐 사설 주소가 아니에요."
  },
  {
    id: "linux2-010", certId: "linux2", day: 4, subject: "리눅스 일반", status: "확인 완료",
    question: "서버에서 접속 기록이 갑자기 불어나 디스크가 가득 차자, 루트(/) 전체가 멈췄습니다. 새로 설치할 때 이런 피해를 줄이는 파티션 구성은?",
    code: null,
    choices: [
      "/usr를 따로 떼어 파티션을 만든다",
      "/boot를 따로 떼어 파티션을 만든다",
      "/var를 따로 떼어 파티션을 만든다",
      "스왑 영역을 두 배로 늘린다"
    ],
    answer: 3,
    explain: "기록(로그) 파일은 보통 /var/log에 쌓이므로 /var를 나누면 그 공간이 가득 차도 루트까지 채우지 않아요. /boot에는 부팅에 쓰는 커널 파일이 있어서 기록이 불어나는 문제와 관계가 없어요."
  },
  {
    id: "linux2-011", certId: "linux2", day: 4, subject: "리눅스 운영 및 관리", status: "확인 완료",
    question: "vim으로 아래 다섯 줄짜리 파일을 열고, 커서를 두 번째 줄(B)에 두었습니다. 명령 모드에서 2dd 다음에 소문자 p를 누르면 줄 순서는 어떻게 될까요?",
    code: "A\nB\nC\nD\nE",
    choices: [
      "B C A D E",
      "A D E B C",
      "A B C D E",
      "A D B C E"
    ],
    answer: 4,
    explain: "2dd는 커서부터 두 줄(B, C)을 잘라 내고, 커서는 D로 가요. 소문자 p는 커서가 있는 줄의 아래에 붙여 넣으므로 D 다음에 B, C가 와요. A B C D E로 돌아가려면 위에 붙이는 대문자 P를 써야 해요."
  },
  {
    id: "linux2-012", certId: "linux2", day: 4, subject: "리눅스 활용", status: "확인 완료",
    question: "서버 192.168.0.20에 글자 화면으로 접속해 아래처럼 입력했습니다. 192.168.0.10의 X 서버는 192.168.0.20에서 오는 접속을 허용합니다. 시계 프로그램(xclock)의 창은 어디로 보내질까요?",
    code: "$ export DISPLAY=192.168.0.10:1.0\n$ xclock",
    choices: [
      "192.168.0.10의 1번 디스플레이, 0번 스크린",
      "192.168.0.10의 0번 디스플레이, 1번 스크린",
      "192.168.0.20의 1번 디스플레이, 0번 스크린",
      "192.168.0.20의 0번 디스플레이, 1번 스크린"
    ],
    answer: 1,
    explain: "DISPLAY는 '컴퓨터:디스플레이 번호.스크린 번호' 순서로 적어요. 디스플레이는 키보드와 마우스를 함께 쓰는 화면 묶음이고, 스크린은 그 안의 화면이에요. 프로그램은 192.168.0.20에서 돌지만 창은 DISPLAY에 적힌 컴퓨터로 가요."
  },
  {
    id: "linux2-013", certId: "linux2", day: 5, subject: "리눅스 일반", status: "확인 완료",
    question: "현재 디렉터리에 bak은 없고, 파일이 들어 있는 디렉터리 site가 있습니다. 아래 명령의 결과는?",
    code: "cp site bak",
    choices: [
      "site의 이름이 bak으로 바뀐다",
      "site와 안의 파일이 모두 bak으로 복사된다",
      "site를 복사하지 않고 건너뛰었다는 안내가 나온다",
      "빈 디렉터리 bak만 만들어진다"
    ],
    answer: 3,
    explain: "cp로 디렉터리를 통째로 복사하려면 안쪽까지 따라가는 -r(또는 -a) 옵션이 필요해요. 옵션이 없으면 디렉터리를 건너뛰고 bak은 만들어지지 않아요. 이름을 바꾸는 명령은 mv예요."
  },
  {
    id: "linux2-014", certId: "linux2", day: 5, subject: "리눅스 운영 및 관리", status: "확인 완료",
    question: "인터넷에서 받은 app.tar.gz를 풀기 전에, 안에 어떤 파일이 들어 있는지만 보려고 합니다. 알맞은 명령은?",
    code: null,
    choices: [
      "tar czf app.tar.gz",
      "tar tzf app.tar.gz",
      "tar xzf app.tar.gz",
      "tar rzf app.tar.gz"
    ],
    answer: 2,
    explain: "tar에서 t는 목록 보기, x는 풀기, c는 새로 만들기예요. czf 뒤에 묶을 디렉터리까지 적으면 받은 파일을 덮어쓰니 조심해야 해요. z는 gzip 압축, f는 파일 이름을 뜻해요."
  },
  {
    id: "linux2-015", certId: "linux2", day: 5, subject: "리눅스 활용", status: "확인 완료",
    question: "웹 서버의 방화벽을 모두 막은 뒤, 암호화된 웹 접속(HTTPS)과 관리자의 SSH 접속만 기본 포트로 열려고 합니다. 열어야 할 TCP 포트는?",
    code: null,
    choices: [
      "22번과 80번",
      "21번과 80번",
      "23번과 443번",
      "22번과 443번"
    ],
    answer: 4,
    explain: "SSH는 22번, HTTPS는 443번을 기본으로 써요. 80번은 암호화하지 않는 HTTP, 23번은 내용이 그대로 보이는 텔넷이라 이 조건에 맞지 않아요."
  },
  {
    id: "linux2-016", certId: "linux2", day: 6, subject: "리눅스 일반", status: "확인 완료",
    question: "/etc/passwd에서 아래 줄을 보았습니다. 이 계정에 대해 맞는 판단은?",
    code: "webapp:x:1050:1050:Web App:/srv/webapp:/sbin/nologin",
    choices: [
      "서비스 실행에는 쓸 수 있지만 셸로 로그인할 수는 없다",
      "비밀번호가 x라서 누구나 로그인할 수 있다",
      "홈 디렉터리가 /home/webapp이라서 로그인할 수 있다",
      "사용자 번호가 1050이라서 관리자(root)와 같은 권한이 있다"
    ],
    answer: 1,
    explain: "마지막 칸은 로그인할 때 쓰는 셸인데, /sbin/nologin이면 안내만 나오고 로그인이 끝나요. x는 비밀번호를 /etc/shadow에 따로 보관한다는 표시이지 비밀번호가 아니에요. 관리자의 사용자 번호는 0이에요."
  },
  {
    id: "linux2-017", certId: "linux2", day: 6, subject: "리눅스 운영 및 관리", status: "확인 완료",
    question: "아래처럼 실행해 새 파일을 만들었습니다. memo.txt의 권한은? (touch는 원래 666 권한으로 파일을 만들려고 합니다)",
    code: "umask 027\ntouch memo.txt",
    choices: [
      "027",
      "640",
      "666",
      "750"
    ],
    answer: 2,
    explain: "umask는 새 파일에서 뺄 권한이에요. 666에서 그룹의 쓰기와 그 밖의 사용자의 모든 권한이 빠져 640이 돼요. 750은 777에서 시작하는 새 디렉터리의 권한이에요."
  },
  {
    id: "linux2-018", certId: "linux2", day: 6, subject: "리눅스 활용", status: "확인 완료",
    question: "리눅스 서버에서 숫자 주소로는 바깥과 통신이 되는데 이름으로는 안 됩니다. DNS 서버를 8.8.8.8로 직접 지정하는 /etc/resolv.conf의 줄로 맞는 것은? (이 파일을 직접 관리하는 서버입니다)",
    code: null,
    choices: [
      "dns=8.8.8.8",
      "8.8.8.8 localhost",
      "server 8.8.8.8",
      "nameserver 8.8.8.8"
    ],
    answer: 4,
    explain: "resolv.conf는 nameserver 뒤에 DNS 서버의 주소를 적어요. '주소 이름' 차례로 적는 것은 이름과 주소를 직접 짝지어 두는 /etc/hosts 파일의 방식이에요."
  },
  {
    id: "linux2-019", certId: "linux2", day: 7, subject: "리눅스 일반", status: "확인 완료",
    question: "Rocky Linux 8 서버에서 부팅 메뉴가 기다리는 시간을 늘리려고 /etc/default/grub 파일의 GRUB_TIMEOUT=5를 20으로 고쳐 저장했습니다. 바로 재부팅했는데 여전히 5초만 기다립니다. 까닭은?",
    code: null,
    choices: [
      "시간은 초가 아니라 1/1000초 단위로 적어야 해서",
      "/etc/default/grub 파일에 실행 권한을 주지 않아서",
      "grub2-mkconfig로 grub.cfg를 다시 만들지 않아서",
      "grub2-install로 부트 로더를 다시 설치하지 않아서"
    ],
    answer: 3,
    explain: "부트 로더인 GRUB은 켜질 때 /etc/default/grub이 아니라 grub.cfg를 읽어요. 그래서 설정을 고친 뒤 grub2-mkconfig로 grub.cfg를 새로 만들어야 해요. grub2-install은 부트 로더 프로그램을 디스크에 심는 명령이라 메뉴 설정을 새로 만들지 않아요."
  },
  {
    id: "linux2-020", certId: "linux2", day: 7, subject: "리눅스 운영 및 관리", status: "확인 완료",
    question: "터미널에서 오래 걸리는 복사 명령을 실행했더니 다른 명령을 칠 수 없습니다. 복사를 처음부터 다시 하지 않고, 같은 터미널의 뒤쪽(백그라운드)에서 이어 가게 하려면?",
    code: null,
    choices: [
      "Ctrl+D를 누른 뒤 jobs를 실행한다",
      "Ctrl+Z를 누른 뒤 bg를 실행한다",
      "Ctrl+Z를 누른 뒤 fg를 실행한다",
      "Ctrl+C를 누른 뒤 bg를 실행한다"
    ],
    answer: 2,
    explain: "Ctrl+Z로 작업을 잠시 멈춘 뒤 bg를 치면 뒤쪽에서 이어서 실행돼요. Ctrl+C는 작업을 끝내 버리는 키라 이어 갈 것이 없고, fg는 작업을 다시 앞쪽으로 가져와요."
  },
  {
    id: "linux2-021", certId: "linux2", day: 7, subject: "리눅스 활용", status: "확인 완료",
    question: "개발자가 리눅스 서버 한 대에서 작은 웹 프로그램 열 개를 서로 나누어 실행하려고 합니다. 모두 같은 리눅스 커널에서 움직이며, 빨리 켜지고 메모리를 적게 써야 합니다. 프로그램마다 필요한 라이브러리 버전도 다릅니다. 가장 알맞은 방법은?",
    code: null,
    choices: [
      "프로그램마다 컨테이너를 만든다",
      "프로그램마다 사용자 계정만 따로 만든다",
      "프로그램마다 디스크 파티션을 나눈다",
      "프로그램마다 가상 머신을 만든다"
    ],
    answer: 1,
    explain: "컨테이너는 서버의 커널을 함께 쓰므로 빨리 켜지고 가벼워요. 가상 머신은 안에 운영체제를 통째로 하나씩 두어서 더 무겁지만, 다른 운영체제가 필요할 때 알맞아요. 계정만 나누면 서버에 설치된 라이브러리는 그대로 함께 써요."
  },
  {
    id: "linux2-022", certId: "linux2", day: 8, subject: "리눅스 일반", status: "확인 완료",
    question: "memo 파일에는 hello라고 적혀 있습니다. 아래를 차례로 실행한 뒤 hard와 soft를 cat으로 읽으면 어떻게 될까요?",
    code: "ln memo hard\nln -s memo soft\nrm memo",
    choices: [
      "hard와 soft 모두 hello가 나온다",
      "hard는 hello가 나오고, soft는 파일이 없다는 오류가 난다",
      "hard와 soft 모두 파일이 없다는 오류가 난다",
      "hard는 파일이 없다는 오류가 나고, soft는 hello가 나온다"
    ],
    answer: 2,
    explain: "하드 링크는 같은 내용을 가리키는 또 하나의 이름이라 원래 이름을 지워도 내용이 남아요. 심볼릭 링크(ln -s)는 memo라는 이름을 가리키는 바로가기여서, 그 이름이 없어지면 길을 잃어요."
  },
  {
    id: "linux2-023", certId: "linux2", day: 8, subject: "리눅스 운영 및 관리", status: "확인 완료",
    question: "회사에서 받은 tool.rpm을 'rpm -ivh tool.rpm'으로 설치하니, 먼저 필요한 다른 패키지가 없다는 오류가 났습니다. 저장소(패키지 창고)는 정상으로 연결되어 있고 필요한 패키지도 거기에 있습니다. 가장 알맞은 방법은? (Rocky Linux 8 기준)",
    code: null,
    choices: [
      "dnf makecache를 실행한 뒤 rpm -ivh tool.rpm을 다시 실행한다",
      "rpm -Uvh tool.rpm으로 설치한다",
      "dnf install ./tool.rpm으로 설치한다",
      "rpm -ivh --nodeps tool.rpm으로 설치한다"
    ],
    answer: 3,
    explain: "dnf install은 파일을 설치하면서 필요한 패키지를 저장소에서 찾아 함께 설치해 줘요. dnf makecache는 저장소의 목록만 새로 받을 뿐 패키지를 설치하지 않아서 rpm은 같은 오류를 내요. --nodeps는 확인만 건너뛰므로 설치되어도 프로그램이 실행되지 않을 수 있어요."
  },
  {
    id: "linux2-024", certId: "linux2", day: 8, subject: "리눅스 활용", status: "확인 완료",
    question: "wget으로 큰 파일을 받다가 절반쯤에서 연결이 끊겼습니다. 받은 부분은 현재 디렉터리에 남아 있고, 서버는 이어받기를 지원합니다. 남은 부분부터 이어받는 명령은?",
    code: null,
    choices: [
      "wget -b 주소",
      "wget -i 주소",
      "wget -r 주소",
      "wget -c 주소"
    ],
    answer: 4,
    explain: "-c(continue)는 남아 있는 파일의 크기를 보고 그다음 부분부터 받아요. -b는 뒤쪽(백그라운드)에서 받는 옵션이고, -r은 링크를 따라가며 여러 파일을 받는 옵션이에요."
  },
  {
    id: "linux2-025", certId: "linux2", day: 9, subject: "리눅스 일반", status: "확인 완료",
    question: "작업 디렉터리에 아래와 같은 파일과 디렉터리가 있습니다. 맨 아래 명령의 결과에 나오는 것은?",
    code: "./a.log          (파일)\n./c.txt          (파일)\n./E.LOG          (파일)\n./b.log/         (디렉터리)\n./old/d.log      (파일)\n\n$ find . -name \"*.log\" -type f",
    choices: [
      "./a.log만",
      "./a.log, ./b.log, ./old/d.log",
      "./a.log와 ./old/d.log",
      "./a.log, ./E.LOG, ./old/d.log"
    ],
    answer: 3,
    explain: "find는 아래쪽 디렉터리까지 찾아 들어가고, -type f는 일반 파일만 골라요. 그래서 이름이 맞아도 디렉터리인 b.log는 빠져요. -name은 대소문자를 구별하므로 E.LOG까지 찾으려면 -iname을 써야 해요."
  },
  {
    id: "linux2-026", certId: "linux2", day: 9, subject: "리눅스 운영 및 관리", status: "확인 완료",
    question: "/var가 있는 디스크가 거의 다 찼습니다. /var 바로 아래에서 어느 디렉터리가 공간을 많이 쓰는지 작은 것부터 큰 것 순서로 보려면?",
    code: null,
    choices: [
      "du -sh /var/* | sort",
      "du -sh /var/* | sort -h",
      "df -h /var/* | sort -h",
      "ls -l /var/* | sort -h"
    ],
    answer: 2,
    explain: "du는 디렉터리 안에 든 파일 크기를 모두 더해 주고, sort -h는 900K보다 2M이 크다는 단위까지 알아요. 옵션 없는 sort는 글자 순서로 늘어놓아 크기 순서가 어긋나요. df는 디스크 전체의 남은 공간을 보는 명령이에요."
  },
  {
    id: "linux2-027", certId: "linux2", day: 9, subject: "리눅스 활용", status: "확인 완료",
    question: "내 PC의 site 디렉터리를 통째로 서버(10.0.0.5)의 /srv/www 안에 복사하려고 합니다. 내 PC에서 실행할 명령은?",
    code: null,
    choices: [
      "scp -r site mina@10.0.0.5:/srv/www/",
      "scp -r mina@10.0.0.5:/srv/www/ site",
      "scp site mina@10.0.0.5:/srv/www/",
      "scp -r site mina@10.0.0.5"
    ],
    answer: 1,
    explain: "scp는 '보낼 것, 받을 곳' 순서로 쓰고 디렉터리에는 -r이 필요해요. 순서를 바꾸면 서버 것을 내 PC로 가져와요. 주소 뒤에 쌍점(:)이 없으면 서버가 아니라 내 PC에 'mina@10.0.0.5'라는 이름으로 복사돼요."
  },
  {
    id: "linux2-028", certId: "linux2", day: 10, subject: "리눅스 일반", status: "확인 완료",
    question: "fruit.txt의 내용이 아래와 같습니다. 가장 많이 나온 과일과 그 횟수를 한 줄로 보여 주는 명령은?",
    code: "apple\nbanana\napple\ncherry\nbanana\napple",
    choices: [
      "uniq -c fruit.txt | sort -nr | head -n 1",
      "sort -r fruit.txt | uniq | head -n 1",
      "sort fruit.txt | uniq -c | sort -n | head -n 1",
      "sort fruit.txt | uniq -c | sort -nr | head -n 1"
    ],
    answer: 4,
    explain: "uniq -c는 바로 이어진 같은 줄만 세므로 먼저 sort로 같은 과일을 모아야 해요. 그다음 숫자가 큰 순서(-nr)로 늘어놓고 첫 줄을 골라요. 처음 sort를 빼면 이 파일에서는 줄마다 1번으로 세어져요."
  },
  {
    id: "linux2-029", certId: "linux2", day: 10, subject: "리눅스 운영 및 관리", status: "확인 완료",
    question: "USB를 /mnt/usb에 연결해 작업한 뒤 떼어 내려는데 아래 오류가 났습니다. 다른 프로그램은 USB를 쓰지 않습니다. 가장 먼저 할 일은?",
    code: "[root@srv usb]# pwd\n/mnt/usb\n[root@srv usb]# umount /mnt/usb\numount: /mnt/usb: target is busy.",
    choices: [
      "cd /를 실행한 뒤 다시 umount한다",
      "chmod 777 /mnt/usb로 권한을 준다",
      "rm -r /mnt/usb로 디렉터리를 지운다",
      "mount /mnt/usb로 한 번 더 연결한다"
    ],
    answer: 1,
    explain: "지금 셸이 /mnt/usb 안에 있어서 스스로 USB를 쓰고 있는 상태예요. 다른 디렉터리로 나오면 떼어 낼 수 있어요. rm -r은 USB에 든 파일까지 지울 수 있어 아주 위험해요."
  },
  {
    id: "linux2-030", certId: "linux2", day: 10, subject: "리눅스 활용", status: "확인 완료",
    question: "서버의 경로 표(라우팅 테이블)가 아래와 같습니다. 이 서버가 10.1.5.7로 보내는 데이터는 어디로 먼저 갈까요?",
    code: "$ ip route\ndefault via 192.168.0.1 dev eth0\n10.1.0.0/16 via 192.168.0.254 dev eth0\n192.168.0.0/24 dev eth0 scope link",
    choices: [
      "192.168.0.0",
      "192.168.0.254",
      "192.168.0.1",
      "10.1.0.0"
    ],
    answer: 2,
    explain: "10.1.5.7은 10.1.0.0/16에 들어가므로 그 줄에 적힌 192.168.0.254로 보내요. default는 맞는 줄이 하나도 없을 때 쓰는 길이에요. 192.168.0.0과 10.1.0.0은 장비가 아니라 네트워크를 나타내는 주소예요."
  }
];
