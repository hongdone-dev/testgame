# Codex Breakout Lab

SDS 컨설팅팀의 Codex 바이브코딩 교육용 고전게임 프로젝트입니다. JavaScript 초급자가 1시간 안에 Codex, gstack, Superpowers 흐름을 실습할 수 있도록 벽돌깨기(Breakout) MVP만 담았습니다.

## 실행 방법

브라우저에서 `src/index.html`을 직접 엽니다.

로컬 서버로 보고 싶다면 다음 명령을 사용할 수 있습니다.

```bash
python -m http.server 8080 -d src
```

그 다음 `http://localhost:8080`을 엽니다.

## 조작

- 왼쪽 이동: 왼쪽 방향키 또는 A
- 오른쪽 이동: 오른쪽 방향키 또는 D
- 시작/재시작: 화면 버튼 또는 Space

## 프로젝트 구조

```text
classic-game/
├── AGENTS.md
├── README.md
├── src/
│   ├── index.html
│   ├── style.css
│   └── game.js
├── tests/
│   └── game.test.js
├── docs/
│   ├── requirements.md
│   ├── architecture.md
│   ├── design.md
│   ├── tasks.md
│   └── testing.md
└── scripts/
    ├── test.sh
    └── verify.sh
```

## 검증

Node.js가 설치되어 있다면 다음을 실행합니다.

```bash
sh scripts/test.sh
sh scripts/verify.sh
```

Windows PowerShell에서 `sh`가 PATH에 없다면 Git Bash로 실행하거나 직접 Node 테스트를 실행합니다.

```powershell
node --test tests\game.test.js
```

브라우저에서는 게임 화면을 열고 시작, 패들 이동, 벽돌 제거, 게임오버, 재시작 흐름을 확인합니다.
