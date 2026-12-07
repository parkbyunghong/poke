import { ChevronRight, MessageCircle, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { SITE_CONFIG } from '@/config/site.config';
import { INITIAL_AUCTIONS } from '@/data/mockData';

export function OnboardingPage() {
  const navigate = useNavigate();
  const heroLogo = SITE_CONFIG.onboardingHeroImageUrl ?? INITIAL_AUCTIONS[0].images[0];

  return (
    <div className="theme-onboarding-bg min-h-screen flex items-center justify-center p-4">
      <div className="relative z-10 w-full max-w-[460px] flex flex-col items-center text-center py-6">
        {/* 상단 스텝 배지 */}
        <div className="mb-4">
          <span className="brawl-badge rounded-xl bg-amber-300 px-4 py-1 text-xs font-arcade text-slate-900">
            <span className="inline-flex items-center gap-1">
              <Sparkles size={13} />
              LIVE ORCHID ARENA
            </span>
          </span>
        </div>

        {/* 환영 배너 */}
        <div className="theme-card w-full px-6 py-4 mb-5 -rotate-1">
          <p className="text-sm sm:text-base font-arcade text-[var(--theme-text-secondary)]">
            {SITE_CONFIG.welcomeLine1}
          </p>
          <p className="mt-1 text-xl sm:text-2xl font-arcade text-[var(--theme-text-primary)]">
            <span className="theme-price">{SITE_CONFIG.brandName}</span>
            {SITE_CONFIG.welcomeLine2Suffix}
          </p>
        </div>

        {/* 중앙 메인 PoketOrchid 로고 */}
        <button
          type="button"
          onClick={() => navigate('/auctions')}
          className="group relative my-2 mb-7 flex items-center justify-center focus:outline-none cursor-pointer"
          aria-label="포켓난 시작하기"
        >
          <img
            src={heroLogo}
            alt="PoketOrchid 로고"
            className="w-[290px] sm:w-[340px] max-w-[85vw] h-auto object-contain drop-shadow-[0_14px_22px_rgba(13,21,74,0.45)] transition duration-200 group-hover:scale-105 group-active:scale-98"
          />
        </button>

        {/* 3D 카카오 시작 버튼 */}
        <button
          type="button"
          onClick={() => navigate('/auctions')}
          className="relative w-full flex items-center justify-center gap-3 rounded-full border-[3px] border-[var(--theme-surface-border)] px-6 py-4 text-xl font-arcade transition hover:-translate-y-0.5 active:translate-y-1 cursor-pointer"
          style={{
            backgroundColor: 'var(--theme-kakao-bg)',
            color: 'var(--theme-kakao-text)',
            boxShadow:
              'inset 0 4px 0 rgba(255,255,255,0.65), 0 6px 0 var(--theme-kakao-ledge), 0 10px 18px rgba(13,21,74,0.28)',
          }}
        >
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#191919] bg-[#3a1d1d] text-[#fee500]">
            <MessageCircle size={18} fill="currentColor" />
          </span>
          <span>카카오로 시작하기</span>
          <ChevronRight size={24} strokeWidth={3} />
        </button>

        <button
          type="button"
          onClick={() => navigate('/auctions')}
          className="mt-5 rounded-full bg-slate-950/35 px-4 py-1.5 text-xs font-extrabold text-white backdrop-blur-xs hover:bg-slate-950/50 transition cursor-pointer"
        >
          로그인 없이 구경하기 →
        </button>
      </div>
    </div>
  );
}
