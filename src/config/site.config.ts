export interface SiteConfig {
  brandName: string;
  tagline: string;
  welcomeLine1: string;
  welcomeLine2Suffix: string;
  /** 커스텀 로고 이미지 경로 (예: '/assets/theme/logo.png'). null이면 기본 텍스트/아이콘 로고 사용 */
  logoImageUrl: string | null;
  /** 온보딩 메인 히어로 이미지 경로 (예: '/assets/theme/onboarding-hero.png'). null이면 기본 플레이스홀더 사용 */
  onboardingHeroImageUrl: string | null;
  defaultBidIncrement: number;
  bankAccount: {
    bankName: string;
    accountNumber: string;
    holderName: string;
    noticeText: string;
  };
}

export const SITE_CONFIG: SiteConfig = {
  brandName: '포켓난',
  tagline: '대한민국 풍란 경매 앱',
  welcomeLine1: '대한민국 풍란 경매 앱',
  welcomeLine2Suffix: '에 오신 것을 환영합니다!',
  logoImageUrl: '/assets/theme/header-logo.png',
  onboardingHeroImageUrl: '/assets/theme/onboarding-logo.png',
  defaultBidIncrement: 10000,
  bankAccount: {
    bankName: '예시은행',
    accountNumber: '000-000-000000',
    holderName: '본트리업',
    noticeText: '시안용 예시 계좌',
  },
};
