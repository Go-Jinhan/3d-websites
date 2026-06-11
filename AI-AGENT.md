# AI-AGENT.md

> 이 파일은 AI 에이전트가 **세션을 넘어 이 프로젝트를 계속 참고**하기 위한 가이드다.
> 새 작업을 시작하기 전에 항상 이 파일을 먼저 읽는다.

## 프로젝트 개요

여러 개의 **3D 웹 experience(사이트)** 를 하나의 SPA 안에 모아두는 갤러리형 프로젝트.
랜딩 페이지(`/`)에서 각 3D 사이트로 들어가는 링크 박스를 한눈에 보여주고,
각 사이트는 `/sites/<id>` 라우트에서 독립적으로 동작한다.

- **목적**: 다양한 몰입형 WebGL/Three.js 실험을 한 저장소에 누적
- **GitHub**: `Go-Jinhan/3d-websites` (private)

## 기술 스택

| 영역 | 사용 |
|------|------|
| 빌드 | Vite 8 + React 19 + TypeScript |
| 3D | Three.js · @react-three/fiber · @react-three/drei · @react-three/postprocessing |
| 애니메이션 | Framer Motion |
| 스타일 | Tailwind CSS v4 (`@tailwindcss/vite`) |
| 라우팅 | react-router-dom v7 |

## 디렉토리 구조

```
src/
├── App.tsx                 # 라우터 — 랜딩 + 사이트 라우트를 레지스트리에서 자동 생성
├── main.tsx                # BrowserRouter 진입점
├── index.css               # Tailwind import + 전역 리셋
├── data/
│   ├── sites.ts            # ★ 사이트 레지스트리 (단일 소스 오브 트루스)
│   └── landingThemes.ts    # 랜딩 페이지 고급 테마 3종 (Luxury/Minimal/Mono)
├── pages/
│   └── Landing.tsx         # 갤러리(랜딩) 페이지 — sites 레지스트리를 .map()
├── lib/
│   └── prng.ts             # 결정론적 시드 PRNG (mulberry32) — 공유 유틸
└── sites/
    └── <site-id>/
        ├── <SiteName>.tsx   # 사이트 루트 컴포넌트 (default export)
        ├── PROMPT.md        # ★ 이 사이트를 만든 프롬프트 기록
        └── components/      # 이 사이트 전용 3D/UI 컴포넌트
```

## ★ 새 3D 사이트 추가하는 법

1. `src/sites/<your-id>/` 폴더 생성
2. `<YourSite>.tsx` 작성 — **반드시 `export default`** 로 페이지 컴포넌트 내보내기
   - 랜딩으로 돌아가는 `<Link to="/">` 버튼을 포함하면 좋다 (digital-universe 참고)
3. 이 사이트 전용 컴포넌트는 `src/sites/<your-id>/components/`에 둔다
4. `src/sites/<your-id>/PROMPT.md` 작성 — 사용된 프롬프트와 구현 개요를 기록
5. `src/data/sites.ts`의 `sites` 배열에 항목 추가:
   ```ts
   {
     id: 'your-id',
     title: 'YOUR TITLE',
     tagline: '한 줄 설명',
     description: '카드 본문에 들어갈 긴 설명',
     path: '/sites/your-id',
     accent: 'linear-gradient(135deg, #..., #...)',
     tags: ['Three.js', 'R3F', ...],
     createdAt: 'YYYY-MM-DD',
     component: lazy(() => import('../sites/your-id/YourSite')),
   }
   ```
   → **라우트와 랜딩 갤러리 카드가 자동으로 생성된다.** App.tsx를 수정할 필요 없음.
6. 이 `AI-AGENT.md`의 "현재 사이트 목록" 표에 한 줄 추가

## 랜딩 페이지 테마

랜딩(`pages/Landing.tsx`)은 우상단 점 토글로 **9가지 테마**를 즉시 전환한다.
정의는 `data/landingThemes.ts`에 있으며, 테마 전환 시 본문 배경과 **파비콘이 동적으로** 바뀐다.

고급 세트:
- **Luxury** (기본): 딥 블랙 + 샴페인 골드, 우아한 세리프
- **Minimal**: 아이보리 + 차콜, 절제된 라이트
- **Mono**: 블랙 + 실버, 무채색

그 외 무드:
- **Neon**: 블랙 + 사이안/퍼플, 사이버 (Space Grotesk + Space Mono)
- **Vapor**: 퍼플 + 핑크/시안 베이퍼웨이브
- **Brutal**: 흰 배경 + 검정 각진 보더 + 레드, 모노스페이스
- **Pop**: 크림 + 핑크/블루, 둥근 Poppins
- **Earth**: 다크 어스톤 + 세이지/테라코타
- **Terminal**: 블랙 + 그린 모노스페이스 (해커 콘솔)

테마 토큰: 색 외에 `radius`(모서리), `headingItalic`, `headingUpper`, `fontHeading/Body`로 무드를 차별화.
폰트는 `index.html`에서 Google Fonts 로드 (Cormorant Garamond · Inter · Space Grotesk · Space Mono · Poppins).
파비콘은 와이어프레임 다이아몬드(3D + 보석 모티프), 기본값은 `public/favicon.svg`(골드).
새 테마를 추가하려면 `landingThemes` 배열에 항목만 추가하면 토글에 자동 반영된다.

## 코딩 규칙 / 주의사항

- **React 19 purity lint**: 렌더 중 `Math.random()`, `new Date()` 등 비순수 함수 호출 금지.
  - 난수는 `lib/prng.ts`의 `mulberry32(seed)`를 `useMemo` 안에서 사용 (결정론적).
  - `new Date()` 같은 값은 **모듈 레벨 상수**로 빼서 사용.
- **React 19 immutability lint**: `useMemo`/`useRef` 등 훅이 반환한 값을 `useFrame`에서
  직접 수정 금지. → 머티리얼/유니폼은 JSX `ref`로 attach 후 `ref.current`를 통해 수정.
- **성능**: 스크롤/마우스 값은 `state`가 아니라 `ref`로 관리하여 프레임마다 리렌더 방지.
- 새 사이트의 무거운 코드는 `data/sites.ts`에서 `lazy(() => import(...))`로 불러와
  **코드 스플리팅** — 랜딩 초기 로딩을 가볍게 유지한다.

## 명령어

```bash
npm run dev       # 개발 서버 (http://localhost:5173)
npm run build     # 프로덕션 빌드 (tsc -b && vite build)
npm run preview   # 빌드 결과 미리보기
npm run lint      # ESLint
npx tsc --noEmit  # 타입체크
```

## 현재 사이트 목록

| ID | 제목 | 생성일 | 프롬프트 기록 |
|----|------|--------|----------------|
| `digital-universe` | Digital Universe — 8개 환경 시네마틱 스크롤 여정 | 2026-06-11 | [PROMPT.md](src/sites/digital-universe/PROMPT.md) |
