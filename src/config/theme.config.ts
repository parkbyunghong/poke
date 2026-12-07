export type ThemePresetId = 'brawl-fall' | 'fall-candy' | 'brawl-arena' | 'clean-minimal';

export interface ThemeBackgroundConfig {
  /** 페이지 전체 기본 배경 (단색 또는 CSS 그라데이션) */
  pageBackground: string;
  /** 페이지 전체 배경 이미지 URL/경로 (예: '/assets/theme/page-bg.png'). 빈 문자열이면 미사용 */
  pageBackgroundImage: string;
  /** 배경 이미지 크기 (cover / contain / auto) */
  pageBackgroundSize: string;
  /** 아케이드 배경 패턴 불투명도 (0 ~ 1) */
  patternOpacity: string;
  /** 상단 헤더 배경 (단색 또는 CSS 그라데이션) */
  headerBackground: string;
  /** 상단 헤더 배너 이미지 URL/경로 (예: '/assets/theme/header-banner.png') */
  headerBackgroundImage: string;
  /** 온보딩 화면 배경 */
  onboardingBackground: string;
  /** 온보딩 화면 배경 이미지 URL/경로 */
  onboardingBackgroundImage: string;
  /** 하단 장식 이미지 URL/경로 (선택) */
  footerDecoImage: string;
}

export interface ThemeColorsConfig {
  surface: string;
  /** 카드 배경 그라데이션 (단색 또는 CSS gradient) */
  cardBackground: string;
  surfaceSubtle: string;
  surfaceBorder: string;
  /** 브롤/폴가이즈 스타일 3D 카드 하단 받침색 */
  cardLedge: string;
  surfaceShadow: string;
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  brandPrimary: string;
  brandSecondary: string;
  priceAccent: string;
  /** 메인 CTA 버튼 (노랑/골드 브롤 스타일 등) */
  ctaStart: string;
  ctaEnd: string;
  ctaBorder: string;
  ctaLedge: string;
  ctaText: string;
  /** 보조 아케이드 버튼 (폴가이즈 핑크/시안 등) */
  secondaryBtnStart: string;
  secondaryBtnEnd: string;
  secondaryBtnLedge: string;
  secondaryBtnText: string;
  navBg: string;
  navBorder: string;
  kakaoBg: string;
  kakaoLedge: string;
  kakaoText: string;
}

export interface ThemeShapeConfig {
  cardRadius: string;
  buttonRadius: string;
  cardBorderWidth: string;
  desktopMaxWidth: string;
}

export interface ThemeConfig {
  id: ThemePresetId;
  name: string;
  description: string;
  background: ThemeBackgroundConfig;
  colors: ThemeColorsConfig;
  shape: ThemeShapeConfig;
}

export const THEME_PRESETS: Record<ThemePresetId, ThemeConfig> = {
  'brawl-fall': {
    id: 'brawl-fall',
    name: '브롤·폴가이즈 난실 (기본)',
    description: '햇살 가득한 풍란 난실 배경 + 두꺼운 아웃라인·3D 입체 아케이드 버튼 테마',
    background: {
      pageBackground: 'linear-gradient(180deg, #1cb5ff 0%, #2484ff 52%, #3b5bff 100%)',
      pageBackgroundImage: '/assets/theme/greenhouse-bg-v2.jpg',
      pageBackgroundSize: 'cover',
      patternOpacity: '0',
      headerBackground: 'linear-gradient(180deg, rgba(22, 27, 71, 0.72) 0%, rgba(30, 64, 175, 0.58) 100%)',
      headerBackgroundImage: '',
      onboardingBackground: 'linear-gradient(180deg, #38bdf8 0%, #6366f1 55%, #ec4899 100%)',
      onboardingBackgroundImage: '/assets/theme/greenhouse-bg-v2.jpg',
      footerDecoImage: '',
    },
    colors: {
      surface: '#ffffff',
      cardBackground:
        'linear-gradient(145deg, rgba(255, 255, 255, 0.96) 0%, rgba(224, 242, 254, 0.94) 55%, rgba(254, 243, 199, 0.92) 100%)',
      surfaceSubtle: '#eef4ff',
      surfaceBorder: '#161b47',
      cardLedge: '#161b47',
      surfaceShadow: '0 10px 24px rgba(13, 21, 74, 0.24)',
      textPrimary: '#161b47',
      textSecondary: '#3b4578',
      textMuted: '#64709e',
      brandPrimary: '#161b47',
      brandSecondary: '#ff2e93',
      priceAccent: '#ff4b1f',
      ctaStart: '#ffe838',
      ctaEnd: '#ff9900',
      ctaBorder: '#161b47',
      ctaLedge: '#c85a00',
      ctaText: '#161b47',
      secondaryBtnStart: '#ff52b7',
      secondaryBtnEnd: '#ff1f8e',
      secondaryBtnLedge: '#a80859',
      secondaryBtnText: '#ffffff',
      navBg: 'rgba(255, 255, 255, 0.72)',
      navBorder: '#161b47',
      kakaoBg: '#fee500',
      kakaoLedge: '#bfa000',
      kakaoText: '#191919',
    },
    shape: {
      cardRadius: '24px',
      buttonRadius: '18px',
      cardBorderWidth: '3px',
      desktopMaxWidth: '1160px',
    },
  },
  'fall-candy': {
    id: 'fall-candy',
    name: '폴가이즈 캔디 팝',
    description: '버블검 핑크·바이올렛 배경과 젤리처럼 쫀득한 민트·골드 버튼 테마',
    background: {
      pageBackground: 'linear-gradient(180deg, #ff5db1 0%, #a855f7 52%, #38bdf8 100%)',
      pageBackgroundImage: '',
      pageBackgroundSize: 'cover',
      patternOpacity: '0.18',
      headerBackground: 'linear-gradient(180deg, #ff3b9a 0%, #ff6ec4 100%)',
      headerBackgroundImage: '',
      onboardingBackground: 'linear-gradient(180deg, #ff6ec4 0%, #a855f7 55%, #38bdf8 100%)',
      onboardingBackgroundImage: '',
      footerDecoImage: '',
    },
    colors: {
      surface: '#fffdfd',
      cardBackground:
        'linear-gradient(155deg, rgba(255, 255, 255, 0.97) 0%, rgba(255, 240, 250, 0.94) 58%, rgba(235, 249, 255, 0.94) 100%)',
      surfaceSubtle: '#fdf0ff',
      surfaceBorder: '#2a1454',
      cardLedge: '#2a1454',
      surfaceShadow: '0 10px 24px rgba(42, 20, 84, 0.24)',
      textPrimary: '#2a1454',
      textSecondary: '#5b3a8c',
      textMuted: '#7f62ad',
      brandPrimary: '#2a1454',
      brandSecondary: '#00c9a7',
      priceAccent: '#ff2e7a',
      ctaStart: '#49f5c4',
      ctaEnd: '#00c996',
      ctaBorder: '#2a1454',
      ctaLedge: '#008262',
      ctaText: '#172838',
      secondaryBtnStart: '#ffe640',
      secondaryBtnEnd: '#ffaa00',
      secondaryBtnLedge: '#c46f00',
      secondaryBtnText: '#2a1454',
      navBg: 'rgba(255, 255, 255, 0.72)',
      navBorder: '#2a1454',
      kakaoBg: '#fee500',
      kakaoLedge: '#bfa000',
      kakaoText: '#191919',
    },
    shape: {
      cardRadius: '26px',
      buttonRadius: '9999px',
      cardBorderWidth: '3px',
      desktopMaxWidth: '1160px',
    },
  },
  'brawl-arena': {
    id: 'brawl-arena',
    name: '브롤 아레나 네이비',
    description: '진한 아케이드 로열블루 배경에 형광 골드·시안으로 강조된 게임 로비 테마',
    background: {
      pageBackground: 'linear-gradient(180deg, #1b2a78 0%, #1e3a9a 52%, #2c1e6e 100%)',
      pageBackgroundImage: '',
      pageBackgroundSize: 'cover',
      patternOpacity: '0.14',
      headerBackground: 'linear-gradient(180deg, #121c56 0%, #1d318a 100%)',
      headerBackgroundImage: '',
      onboardingBackground: 'linear-gradient(180deg, #142268 0%, #2b3fb8 60%, #4c1d95 100%)',
      onboardingBackgroundImage: '',
      footerDecoImage: '',
    },
    colors: {
      surface: '#ffffff',
      cardBackground:
        'linear-gradient(155deg, rgba(255, 255, 255, 0.97) 0%, rgba(236, 243, 255, 0.95) 100%)',
      surfaceSubtle: '#edf2ff',
      surfaceBorder: '#0b102c',
      cardLedge: '#0b102c',
      surfaceShadow: '0 12px 26px rgba(5, 8, 28, 0.42)',
      textPrimary: '#111638',
      textSecondary: '#374178',
      textMuted: '#6671a3',
      brandPrimary: '#111638',
      brandSecondary: '#00b4ff',
      priceAccent: '#ff3b30',
      ctaStart: '#ffea3d',
      ctaEnd: '#ff9d00',
      ctaBorder: '#0b102c',
      ctaLedge: '#b85a00',
      ctaText: '#111638',
      secondaryBtnStart: '#38d2ff',
      secondaryBtnEnd: '#0084ff',
      secondaryBtnLedge: '#004ca3',
      secondaryBtnText: '#ffffff',
      navBg: 'rgba(255, 255, 255, 0.72)',
      navBorder: '#0b102c',
      kakaoBg: '#fee500',
      kakaoLedge: '#bfa000',
      kakaoText: '#191919',
    },
    shape: {
      cardRadius: '20px',
      buttonRadius: '14px',
      cardBorderWidth: '3px',
      desktopMaxWidth: '1160px',
    },
  },
  'clean-minimal': {
    id: 'clean-minimal',
    name: '클린 라이트 (심플 비교용)',
    description: '게임 느낌을 빼고 깔끔한 기본 커머스 스타일로 비교할 때 사용하는 테마',
    background: {
      pageBackground: '#f4f6f9',
      pageBackgroundImage: '',
      pageBackgroundSize: 'cover',
      patternOpacity: '0',
      headerBackground: '#ffffff',
      headerBackgroundImage: '',
      onboardingBackground: 'linear-gradient(180deg, #f8fafc 0%, #e2e8f0 100%)',
      onboardingBackgroundImage: '',
      footerDecoImage: '',
    },
    colors: {
      surface: '#ffffff',
      cardBackground: 'linear-gradient(180deg, #ffffff 0%, #f8fafc 100%)',
      surfaceSubtle: '#f1f5f9',
      surfaceBorder: '#cbd5e1',
      cardLedge: '#cbd5e1',
      surfaceShadow: '0 4px 12px rgba(15, 23, 42, 0.06)',
      textPrimary: '#0f172a',
      textSecondary: '#334155',
      textMuted: '#64748b',
      brandPrimary: '#0f172a',
      brandSecondary: '#2563eb',
      priceAccent: '#e11d48',
      ctaStart: '#2563eb',
      ctaEnd: '#1d4ed8',
      ctaBorder: '#1e3a8a',
      ctaLedge: '#1e3a8a',
      ctaText: '#ffffff',
      secondaryBtnStart: '#334155',
      secondaryBtnEnd: '#1e293b',
      secondaryBtnLedge: '#0f172a',
      secondaryBtnText: '#ffffff',
      navBg: 'rgba(255, 255, 255, 0.72)',
      navBorder: '#cbd5e1',
      kakaoBg: '#fee500',
      kakaoLedge: '#bfa000',
      kakaoText: '#191919',
    },
    shape: {
      cardRadius: '14px',
      buttonRadius: '12px',
      cardBorderWidth: '1.5px',
      desktopMaxWidth: '1160px',
    },
  },
};

export const DEFAULT_THEME_PRESET: ThemePresetId = 'brawl-fall';
