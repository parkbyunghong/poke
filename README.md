# 포켓난 (PocketNan) — 반응형 경매 웹/모바일 초기 세팅

모바일 앱 뷰와 데스크톱 웹 뷰를 동시에 지원하는 React + TypeScript + Vite + Tailwind CSS 기반의 경매 프로그램 기초 프로젝트입니다.

## 실행 방법

```bash
npm install
npm run dev
```

> Windows PowerShell에서 `npm` 실행 정책 오류가 날 경우 `npm.cmd run dev`로 실행하세요.

## 프로젝트 구조

```text
├── public/assets/theme/       # 로고, 헤더 배너, 전체 배경 이미지 넣는 폴더
└── src/
    ├── config/
    │   ├── site.config.ts     # 브랜드명, 로고 경로, 계좌 안내, 기본 입찰 단위
    │   └── theme.config.ts    # 색상·배경·배너·모서리 둥글기·테마 프리셋 설정
    ├── styles/
    │   └── theme.css          # CSS 변수 기반 공통 스타일 (카드, 버튼, 배경 슬롯)
    ├── context/
    │   ├── ThemeContext.tsx   # 실시간 테마/배경 전환 및 로컬 저장
    │   └── AuctionContext.tsx # 경매/입찰/찜/응원톡 상태 관리 (추후 API/웹소켓 연동)
    ├── components/
    │   ├── common/BrandLogo.tsx
    │   └── layout/            # 반응형 헤더, 모바일 하단 탭, 퀵메뉴 드로어
    ├── pages/                 # 시안 기반 9개 주요 화면
    │   ├── OnboardingPage.tsx      # 시작 화면 (카카오로 시작하기)
    │   ├── AuctionListPage.tsx     # 경매 목록 (전체/이벤트/관심/종료)
    │   ├── AuctionDetailPage.tsx   # 경매 상세 (진행 중 + 종료/낙찰 축하)
    │   ├── MyBidsPage.tsx          # 내 입찰 (1위 유지 / 추월 시 재입찰)
    │   ├── CommunityPage.tsx       # 커뮤니티 목록 및 검색
    │   ├── MyPage.tsx              # 마이페이지
    │   ├── DealsListPage.tsx       # 진행 중인 거래 목록
    │   ├── DealDetailPage.tsx      # 거래 상세 (입금 계좌 복사)
    │   └── SettingsPage.tsx        # 앱 설정 (테마/배경 실시간 편집 + 알림 설정)
    ├── types/auction.ts       # 도메인 타입 정의
    └── data/mockData.ts       # 초기 테스트용 시안 데이터
```

## 디자인 및 배경 수정 방법

1. **코드에서 기본값 수정**: `src/config/theme.config.ts`에서 배경 그라데이션, 배경 이미지 경로(`pageBackgroundImage`, `headerBackgroundImage`, `onboardingBackgroundImage`, `footerDecoImage`), 포인트 컬러, 카드 둥글기 등을 수정합니다.
2. **이미지 교체**: `public/assets/theme/` 폴더에 이미지를 넣고 `theme.config.ts` 또는 `site.config.ts`에 경로를 지정합니다.
3. **화면에서 즉시 테스트**: 앱 실행 후 우측 상단 **테마/배경** 버튼 또는 **퀵메뉴 → 앱 설정**에서 프리셋 전환 및 배경 이미지/색상을 실시간으로 바꿔볼 수 있습니다.
