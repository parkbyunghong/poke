import { NavLink } from 'react-router-dom';

export const MAIN_NAV_ITEMS = [
  { to: '/auctions', label: '경매', iconSrc: '/assets/icons/a1-auction.png' },
  { to: '/my-bids', label: '내 입찰', iconSrc: '/assets/icons/a2-mybids.png' },
  { to: '/community', label: '커뮤니티', iconSrc: '/assets/icons/a3-community.png' },
  { to: '/mypage', label: '내 정보', iconSrc: '/assets/icons/a4-mypage.png' },
] as const;

export function BottomNav() {
  return (
    <nav
      aria-label="모바일 하단 메뉴"
      className="fixed bottom-0 left-0 right-0 z-40 md:hidden px-2.5 pb-[max(0.85rem,env(safe-area-inset-bottom))] pt-3"
    >
      <div
        className="mx-auto grid max-w-[560px] grid-cols-4 items-end gap-2 rounded-[32px] border-[3.5px] px-2.5 py-2.5 backdrop-blur-md shadow-[inset_0_4px_0_rgba(255,255,255,0.75),0_8px_0_var(--theme-surface-border),0_16px_30px_rgba(13,21,74,0.36)]"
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
              `flex flex-col items-center justify-center gap-1.5 rounded-[24px] transition ${
                isActive
                  ? 'theme-pill-active -mt-6 py-3 px-1 text-[15px] font-arcade'
                  : 'py-2.5 px-1 text-[13px] font-arcade text-[var(--theme-text-primary)] hover:bg-[var(--theme-surface-subtle)]'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <img
                  src={iconSrc}
                  alt=""
                  className={`object-contain drop-shadow-[0_3px_3px_rgba(22,27,71,0.28)] transition-transform ${
                    isActive ? 'h-14 w-14 scale-105' : 'h-12 w-12'
                  }`}
                />
                <span className="leading-none">{label}</span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
