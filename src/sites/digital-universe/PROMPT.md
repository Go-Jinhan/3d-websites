# Digital Universe

> A cinematic sci-fi scroll journey through 8 surreal digital worlds.

- **ID**: `digital-universe`
- **Route**: `/sites/digital-universe`
- **Created**: 2026-06-11
- **Stack**: Three.js · React Three Fiber · Drei · @react-three/postprocessing · Framer Motion · Tailwind CSS v4

---

## 원본 프롬프트 (Original prompt)

> Create an immersive sci-fi inspired website with floating holographic interfaces,
> cinematic particle simulations, abstract 3D environments and experimental UI
> interactions that feel like a next-gen digital universe.
>
> - Use WebGL/Three.js inspired visuals with fluid motion systems and glowing particle
>   effects to create a surreal atmosphere
> - Use floating glassmorphism cards + layered depth animations to make the interface
>   feel alive and interactive
> - The dark cinematic aesthetic mixed with neon gradients and immersive transitions
>   creates a futuristic gaming/movie intro vibe
> - Experimental motion, abstract compositions and smooth camera-like transitions make
>   the whole experience feel unreal

## 후속 요청 (Iterations)

1. **스크롤 시네마틱화** — "스크롤을 계속 내렸을 때 마치 영화가 진행되는 것과 같이
   계속 화면이 바뀌면서 움직이게." → 스크롤 진행률에 따라 가상 카메라가 깊은 공간을
   웨이포인트 경로로 비행하도록 재설계.
2. **여정 확장** — "여기서 더 확장해서 스크롤할 때 이러한 느낌으로 계속 진행되게." →
   환경을 5개에서 8개로 늘리고(디지털 파동 지형 · 나선 은하 · 하이퍼스페이스 점프 추가),
   카메라 경로를 8 웨이포인트로 확장.

---

## 구현 개요 (How it works)

- **스크롤 = 시간축**: `window.scrollY` 진행률(0→1)을 `ref`로 추적하여 매 프레임
  리렌더 없이 카메라에 전달.
- **카메라 비행**: `CameraRig`가 8개 웨이포인트 사이를 `smoothstep` 보간으로 비행하며,
  미세한 드리프트 + 마우스 패럴렉스로 핸드헬드 카메라 느낌을 더함.
- **순차 환경**: 모든 3D 환경을 `-Z` 축을 따라 길게 배치하고 카메라가 통과.
- **HTML 오버레이**: 각 섹션 텍스트는 `framer-motion`의 `whileInView`로 스크롤 시 등장,
  좌/우/중앙 정렬을 번갈아 시네마틱 리듬을 만듦.
- **포스트 프로세싱**: Bloom + Chromatic Aberration + Vignette.

## 여정 구간 (Journey)

| # | 환경 | 컴포넌트 | 설명 |
|---|------|----------|------|
| 1 | Digital Universe | `CentralGeometry` | Torus Knot 코어 + 궤도 링 (히어로) |
| 2 | Quantum Flow | `DataTunnel` | 빛나는 링들의 데이터 터널 |
| 3 | Crystalline | `CrystalField` | 떠다니는 추상 결정체 필드 |
| 4 | Neon Metropolis | `NeonCity` | 81개 네온 타워의 디지털 도시 |
| 5 | Digital Ocean | `EnergyTerrain` | 사인파로 출렁이는 와이어프레임 미러 지형 |
| 6 | Spiral Galaxy | `GalaxySpiral` | 14,000개 별의 나선 은하 |
| 7 | Hyperspace Jump | `HyperspaceJump` | 광속 라이트 스트릭 |
| 8 | The Portal | `Portal` | 빛나는 최종 관문 |

배경 전체에는 `ParticleField`(9,000개 커스텀 셰이더 파티클)가 깔려 입체감을 유지.
