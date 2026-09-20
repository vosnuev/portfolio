# Lunacy 편집용 페이지

현재 HTML을 1440px 데스크톱 기준으로 옮긴 SVG입니다. 각 문장, 카드, 선, 차트는 SVG 객체로 구성되어 Lunacy에서 선택하고 수정할 수 있습니다. 프로젝트 화면의 실제 이미지만 원본 래스터 이미지로 포함했습니다.

1. `home.svg` — 홈, 대표 프로젝트 2개, 소개, 역량, 추가 프로젝트, 연락처
2. `cozy.svg` — COZY 상세
3. `agent.svg` — 옆집손주 상세
4. `churn.svg` — 고객 이탈 예측 상세
5. `parking.svg` — 주차장 검색·수급 분석 상세

웹 내용을 바꾼 뒤에는 로컬 서버를 실행한 상태에서 아래 명령으로 다시 만들 수 있습니다.

```bash
NODE_PATH=/Users/vosnuevo/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules node lunacy-pages/generate.cjs
```

웹과 SVG는 자동 동기화되지 않습니다. HTML의 내용은 `projects.js`, 화면 구성은 `index.html`, 연결 기능은 `app.js`, 디자인은 `styles.css`에서 수정합니다.
