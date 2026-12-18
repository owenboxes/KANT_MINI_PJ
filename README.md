# KANT_MINI_PJ

[주제 한 줄 소개]

- 문제 정의: [누가] 는 [어떤 상황]에서 [불편]을 겪어요.
- 화면: 메인, 목록, 상세 (자세한 내용은 [PRD.md](PRD.md))

## 팀

| 이름 | 담당 | 브랜치 |
|---|---|---|
| 영성 | 팀 리더, QA, 문서, 발표 | `develop`, `main` 관리 |
| 나래 | 기획, 요구사항 | `be/narae-작업` |
| 태호 | 개발환경, 데이터 | `be/taeho-작업` |
| 민규 | 컴포넌트, 스타일링 | `fe/mingyu-작업` |
| 진홍 | 라우팅 | `fe/jinhong-작업` |

## 시작하기

```
git clone https://github.com/owenboxes/KANT_MINI_PJ.git
cd KANT_MINI_PJ
```

실행 방법 (Node.js 필요):

```
npm install      # 처음 한 번
npm run dev      # 개발 서버 실행 후 터미널에 나온 주소를 브라우저로 열기
```

사용 도구: React(Vite), React Router. 주소는 `/`(index), `/certs`, `/detail?id=값`, `/home`(팀 확인 전).

## 브랜치

개인 브랜치 → PR → `feature(FE)` / `feature(BE)` → `develop` → `main`

```
git switch "feature(FE)"      # BE는 "feature(BE)"
git pull
git switch -c fe/이름-작업     # BE는 be/이름-작업
```

## 커밋 규칙

`종류: 한 일` (`feat` 기능, `fix` 오류, `style` 모양, `docs` 문서, `chore` 설정)

## 파일 안내

| 파일 | 역할 |
|---|---|
| `AGENTS.md` | AI와 팀이 함께 지키는 규칙 |
| `CLAUDE.md`, `.claude/settings.json` | Claude 설정 |
| `.codex/config.toml` | Codex 설정 |
| `PRD.md` | 무엇을 만드는지 |
| `package.json`, `vite.config.js` | React·Vite 설정 |
| `src/` | 화면 코드 (`pages` 화면, `components` 부품, `data` 자격증 데이터, `lib` 필터 계산, `styles` 스타일) |
