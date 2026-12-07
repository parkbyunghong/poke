import React, { useState } from 'react';
import { ArrowLeft, Bell, Menu, Palette } from 'lucide-react';
import { NavLink, useNavigate } from 'react-router-dom';
import { BrandLogo } from '@/components/common/BrandLogo';
import { BottomNav, MAIN_NAV_ITEMS } from '@/components/layout/BottomNav';
import { QuickMenuDrawer } from '@/components/layout/QuickMenuDrawer';
import { useTheme } from '@/context/ThemeContext';

interface AppLayoutProps {
  children: React.ReactNode;
  sectionLabel?: string;
  showBackButton?: boolean;
  rightAction?: React.ReactNode;
  hideBottomNav?: boolean;
}

export function AppLayout({
  children,
  showBackButton = false,
  rightAction,
  hideBottomNav = false,
}: AppLayoutProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const { theme } = useTheme();

  return (
    <div className="theme-page-bg min-h-screen flex flex-col">
      {/* 상단 게임 로비 스타일 헤더 */}
      <header className="theme-header-bg sticky top-0 z-30">
        <div className="theme-container flex items-center justify-between gap-2.5 px-4 py-3.5">
          {/* Left: Back or Hamburger + Logo (Desktop) */}
          <div className="flex items-center gap-3">
            {showBackButton ? (
              <button
                type="button"
                onClick={() => navigate(-1)}
                className="theme-icon-btn inline-flex h-11 w-11 items-center justify-center cursor-pointer"
                aria-label="뒤로가기"
              >
                <ArrowLeft size={21} strokeWidth={2.8} />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setMenuOpen(true)}
                className="theme-icon-btn inline-flex h-11 w-11 items-center justify-center cursor-pointer"
                aria-label="퀵메뉴 열기"
              >
                <Menu size={21} strokeWidth={2.8} />
              </button>
            )}

            <div className="hidden md:flex items-center gap-3">
              <BrandLogo size="md" onClick={() => navigate('/auctions')} />
            </div>
          </div>

          {/* Center: Mobile Logo / Desktop Arcade Tab Dock */}
          <div className="md:hidden">
            <BrandLogo size="sm" onClick={() => navigate('/auctions')} />
          </div>

          <nav
            aria-label="데스크톱 메인 메뉴"
            className="hidden md:flex items-center gap-1.5 rounded-2xl border-[3px] p-1.5 backdrop-blur-md shadow-[inset_0_3px_0_rgba(255,255,255,0.75),0_5px_0_var(--theme-surface-border)]"
            style={{
              backgroundColor: 'var(--theme-nav-bg)',
              borderColor: 'var(--theme-nav-border)',
            }}
          >
            {MAIN_NAV_ITEMS.map(({ to, label, iconSrc }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  `inline-flex items-center gap-2 rounded-xl px-4 py-1.5 text-[15px] font-arcade transition ${
                    isActive
                      ? 'theme-pill-active'
                      : 'text-[var(--theme-text-primary)] hover:bg-[var(--theme-surface-subtle)]'
                  }`
                }
              >
                <img
                  src={iconSrc}
                  alt=""
                  className="h-8 w-8 object-contain drop-shadow-[0_2px_2px_rgba(22,27,71,0.24)]"
                />
                <span>{label}</span>
              </NavLink>
            ))}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => navigate('/settings')}
              className="theme-secondary-btn hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-arcade cursor-pointer"
              title="테마 및 배경 설정"
            >
              <Palette size={16} strokeWidth={2.5} />
              <span className="hidden lg:inline">테마/배경</span>
            </button>

            {rightAction ?? (
              <button
                type="button"
                onClick={() => navigate('/settings?section=notifications')}
                className="theme-icon-btn inline-flex h-11 w-11 items-center justify-center cursor-pointer"
                aria-label="알림 설정"
              >
                <Bell size={20} strokeWidth={2.6} />
              </button>
            )}
          </div>
        </div>
      </header>

      {/* 본문 영역 */}
      <main
        className={`relative z-10 theme-container flex-1 px-4 pt-5 ${
          hideBottomNav ? 'pb-40 md:pb-14' : 'pb-40 md:pb-14'
        }`}
      >
        {children}
      </main>

      {/* 하단 장식 배너 슬롯 */}
      {theme.background.footerDecoImage && (
        <div className="pointer-events-none w-full overflow-hidden">
          <img
            src={theme.background.footerDecoImage}
            alt=""
            className="w-full max-h-24 object-cover"
          />
        </div>
      )}

      {/* 모바일 하단 게임 도크 */}
      {!hideBottomNav && <BottomNav />}

      {/* 퀵메뉴 드로어 */}
      <QuickMenuDrawer open={menuOpen} onClose={() => setMenuOpen(false)} />
    </div>
  );
}
