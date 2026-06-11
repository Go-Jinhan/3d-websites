# 3D Web Lab

여러 개의 몰입형 **3D 웹 experience**를 한 저장소에 모아두는 갤러리형 SPA.
랜딩 페이지에서 각 사이트로 들어가는 카드를 한눈에 보여주고, 각 사이트는
`/sites/<id>` 라우트에서 독립적으로 동작한다.

> 🤖 AI 에이전트로 작업 시 [`AI-AGENT.md`](AI-AGENT.md)를 먼저 읽으세요 —
> 구조, 새 사이트 추가법, 코딩 규칙이 정리되어 있습니다.

## 기술 스택

Vite · React 19 · TypeScript · Three.js · React Three Fiber · Drei ·
@react-three/postprocessing · Framer Motion · Tailwind CSS v4 · react-router-dom

## 시작하기

```bash
npm install
npm run dev      # http://localhost:5173
```

## 사이트 목록

| 사이트 | 설명 | 프롬프트 |
|--------|------|----------|
| **Digital Universe** | 8개 환경을 스크롤로 비행하는 시네마틱 사이파이 여정 | [PROMPT.md](src/sites/digital-universe/PROMPT.md) |

## 구조

```
src/
├── data/sites.ts        # 사이트 레지스트리 (라우트·갤러리 자동 생성)
├── pages/Landing.tsx    # 갤러리 랜딩 페이지
├── sites/<id>/          # 각 3D 사이트 (컴포넌트 + PROMPT.md)
└── lib/                 # 공유 유틸
```

새 사이트를 추가하려면 [`AI-AGENT.md`](AI-AGENT.md)의 "새 3D 사이트 추가하는 법"을 참고.
