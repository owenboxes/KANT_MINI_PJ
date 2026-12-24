# KANT_MINI_PJ

따자go: 비전공자가 자신의 조건과 관심 분야에 맞는 IT 자격증을 같은 형식으로 비교하고, 준비를 시작하도록 돕는 가이드 사이트예요. (팀 FLEX)

- 문제 정의: 비전공자는 자격증 정보가 여러 곳에 흩어져 있고 난이도·준비 기간 기준도 불명확해서, 자신이 응시할 수 있는 자격증과 준비 순서를 판단하기 어려워요. (자세한 내용은 [PRD.md](PRD.md))
- 화면 6개: 메인, 홈, 목록, 상세, 2차에 추가된 마이페이지, 연습 문제 (자세한 내용은 [PRD.md](PRD.md), 2차는 [PRD_2차.md](PRD_2차.md))

## 팀

| 이름 | 담당 | 브랜치 |
|---|---|---|
| 영성 | 팀 리더, QA, 문서, 발표 | `develop`, `main` 관리 |
| 나래 | 기획, 요구사항 | `fe/narae-작업` (2차), `be/narae-작업` |
| 태호 | 개발환경, 데이터 | `fe/taeho-작업` (2차), `be/taeho-작업` |
| 민규 | 컴포넌트, 스타일링 | `fe/mingyu-작업` |
| 진홍 | 라우팅 | `fe/jinhong-작업` |

## 시작하기

```
git clone https://github.com/owenboxes/KANT_MINI_PJ.git
cd KANT_MINI_PJ
```

실행 방법 (Node.js와 npm이 필요해요. Node.js는 20.19 이상 또는 22.12 이상, `node -v`로 확인):

```
npm install      # 처음 한 번, 또는 package.json이 바뀐 뒤
npm run dev      # 개발 서버 실행 후 터미널에 나온 주소를 브라우저로 열기
npm run build    # 배포용 파일 만들기 (오류가 없는지 확인할 때도 사용)
npm run preview  # build 결과를 미리 보기
```

사용 도구: React(Vite), React Router. 주소는 `/`(index), `/home`, `/certs`, `/detail?id=값`, `/mypage`, `/practice`(뒤의 두 개는 2차).
`node_modules`와 `dist` 폴더는 GitHub에 올리지 않아요.

## 브랜치

개인 브랜치 → PR → `feature(FE)` / `feature(BE)` → `develop` → `main`

```
git switch "feature(FE)"
git pull
git switch -c fe/이름-작업
```

2차 코드 작업은 나래, 태호를 포함해 모두 `feature(FE)`에서 시작하고 PR도 `feature(FE)`로 올려요.

## 커밋 규칙

`종류: 한 일` (`feat` 기능, `fix` 오류, `style` 모양, `docs` 문서, `chore` 설정)

## 파일 안내

| 파일 | 역할 |
|---|---|
| `AGENTS.md` | AI와 팀이 함께 지키는 규칙 |
| `CLAUDE.md`, `.claude/settings.json` | Claude 설정 |
| `.codex/config.toml` | Codex 설정 |
| `PRD.md` | 무엇을 만드는지 |
| `PRD_2차.md` | 2차에서 무엇을 만드는지, 업무 분담 |
| `package.json`, `vite.config.js` | React·Vite 설정 |
| `src/` | 화면 코드 (`pages` 화면, `components` 부품(`common` 공통, `index` 첫 화면, `home` 홈, `certs` 추천 목록, `character` 캐릭터), `data` 자격증 데이터, `lib` 필터 계산, `styles` 스타일) |
| `docs/` | 팀 지침, QA 체크리스트 |
