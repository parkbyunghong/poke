# 테마 & 배경 이미지 교체 가이드

이 폴더(`public/assets/theme/`)에 커스텀 디자인 에셋을 넣고 `src/config/theme.config.ts` 또는 `src/config/site.config.ts`에 경로를 지정하면 즉시 반영됩니다.

## 권장 파일명 예시
- `logo.png` — 상단/온보딩 브랜드 로고 (`site.config.ts` -> `logoImageUrl: '/assets/theme/logo.png'`)
- `header-banner.png` — 상단 헤더 배경 배너 (`theme.config.ts` -> `headerBackgroundImage: '/assets/theme/header-banner.png'`)
- `page-bg.png` — 페이지 전체 배경 (`theme.config.ts` -> `pageBackgroundImage: '/assets/theme/page-bg.png'`)
- `onboarding-bg.png` — 시작 화면 배경 (`theme.config.ts` -> `onboardingBackgroundImage: '/assets/theme/onboarding-bg.png'`)
- `onboarding-hero.png` — 시작 화면 메인 일러스트/사진 (`site.config.ts` -> `onboardingHeroImageUrl: '/assets/theme/onboarding-hero.png'`)
- `footer-deco.png` — 하단 장식 배너 (`theme.config.ts` -> `footerDecoImage: '/assets/theme/footer-deco.png'`)
