import {
  Bell,
  ChevronRight,
  FileText,
  Gavel,
  Heart,
  LogOut,
  Menu,
  RotateCcw,
  Settings,
  ShieldCheck,
  User,
  X,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuction } from '@/context/AuctionContext';

interface QuickMenuDrawerProps {
  open: boolean;
  onClose: () => void;
}

export function QuickMenuDrawer({ open, onClose }: QuickMenuDrawerProps) {
  const navigate = useNavigate();
  const { user, favoriteIds } = useAuction();

  if (!open) return null;

  const go = (path: string) => {
    onClose();
    navigate(path);
  };

  const menuItems = [
    { label: '내 정보', icon: User, path: '/mypage', iconBg: 'bg-sky-400 text-white' },
    { label: '내 입찰', icon: Gavel, path: '/my-bids', iconBg: 'bg-amber-400 text-slate-900' },
    {
      label: '관심 경매',
      icon: Heart,
      path: '/auctions?tab=favorite',
      iconBg: 'bg-pink-500 text-white',
      badge: `${favoriteIds.length}`,
    },
    {
      label: '알림 설정',
      icon: Bell,
      path: '/settings?section=notifications',
      iconBg: 'bg-yellow-400 text-slate-900',
    },
    {
      label: '앱 설정 (테마/배경)',
      icon: Settings,
      path: '/settings',
      iconBg: 'bg-violet-500 text-white',
    },
  ];

  return (
    <div className="fixed inset-0 z-50 flex" role="dialog" aria-modal="true" aria-label="퀵메뉴">
      <div
        className="fixed inset-0 bg-slate-950/55 backdrop-blur-[2px] transition-opacity"
        onClick={onClose}
      />

      <aside className="relative z-10 flex h-full w-[84%] max-w-[340px] flex-col bg-[var(--theme-surface)] border-r-[4px] border-[var(--theme-surface-border)] rounded-r-[32px] shadow-[8px_0_0_rgba(13,21,74,0.35)] p-5">
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border-[3px] border-[var(--theme-surface-border)] bg-gradient-to-b from-sky-400 to-blue-600 text-white shadow-[0_3px_0_var(--theme-surface-border)]">
              <Menu size={20} strokeWidth={2.8} />
            </span>
            <h2 className="text-2xl font-arcade text-[var(--theme-text-primary)]">퀵메뉴</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="theme-icon-btn inline-flex h-10 w-10 items-center justify-center cursor-pointer"
            aria-label="메뉴 닫기"
          >
            <X size={20} strokeWidth={2.8} />
          </button>
        </div>

        {/* 유저 플레이어 배지 */}
        <button
          type="button"
          onClick={() => go('/mypage')}
          className="mb-5 flex items-center gap-3.5 rounded-2xl border-[3px] border-[var(--theme-surface-border)] bg-gradient-to-r from-indigo-100 via-sky-100 to-pink-100 p-3.5 text-left shadow-[inset_0_3px_0_rgba(255,255,255,0.8),0_5px_0_var(--theme-surface-border)] transition hover:-translate-y-0.5 active:translate-y-0.5 cursor-pointer"
        >
          <div className="flex h-13 w-13 items-center justify-center rounded-2xl border-[3px] border-[var(--theme-surface-border)] bg-gradient-to-b from-violet-400 to-indigo-600 text-xl font-arcade text-white shadow-[0_3px_0_var(--theme-surface-border)]">
            {user.avatarText}
          </div>
          <div>
            <p className="text-xl font-arcade text-[var(--theme-text-primary)] leading-tight">
              {user.nickname}
            </p>
            <span className="mt-0.5 inline-block rounded-full border-2 border-[var(--theme-surface-border)] bg-amber-300 px-2 py-0.5 text-[11px] font-black text-slate-900">
              VIP 컬렉터
            </span>
          </div>
        </button>

        {/* 아케이드 3D 메뉴 버튼 리스트 */}
        <nav className="flex flex-col gap-3 flex-1 overflow-y-auto pb-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => go(item.path)}
                className="flex items-center justify-between rounded-2xl border-[3px] border-[var(--theme-surface-border)] bg-white px-3.5 py-3 text-left font-arcade text-base text-[var(--theme-text-primary)] shadow-[inset_0_3px_0_#ffffff,0_4px_0_var(--theme-surface-border)] transition hover:-translate-y-0.5 active:translate-y-0.5 active:shadow-[0_1px_0_var(--theme-surface-border)] cursor-pointer"
              >
                <span className="flex items-center gap-3">
                  <span
                    className={`inline-flex h-9 w-9 items-center justify-center rounded-xl border-2 border-[var(--theme-surface-border)] shadow-[0_2px_0_var(--theme-surface-border)] ${item.iconBg}`}
                  >
                    <Icon size={18} strokeWidth={2.6} />
                  </span>
                  <span>{item.label}</span>
                </span>
                <span className="flex items-center gap-1.5">
                  {item.badge && (
                    <span className="rounded-full border-2 border-[var(--theme-surface-border)] bg-rose-500 px-2 py-0.5 text-xs font-black text-white">
                      {item.badge}
                    </span>
                  )}
                  <ChevronRight size={20} strokeWidth={2.8} className="text-[var(--theme-text-primary)]" />
                </span>
              </button>
            );
          })}
        </nav>

        <div className="mt-3 pt-3 border-t-2 border-dashed border-[var(--theme-surface-border)]/25 flex flex-col gap-2">
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => go('/terms')}
              className="theme-icon-btn flex items-center justify-center gap-1.5 py-2.5 px-2 text-xs font-arcade cursor-pointer"
            >
              <FileText size={14} strokeWidth={2.6} />
              이용약관
            </button>
            <button
              type="button"
              onClick={() => go('/privacy')}
              className="theme-icon-btn flex items-center justify-center gap-1.5 py-2.5 px-2 text-xs font-arcade cursor-pointer"
            >
              <ShieldCheck size={14} strokeWidth={2.6} />
              개인정보 처리방침
            </button>
          </div>

          <button
            type="button"
            onClick={() => go('/refund-policy')}
            className="theme-icon-btn flex w-full items-center justify-center gap-1.5 py-2.5 px-3 text-xs font-arcade cursor-pointer"
          >
            <RotateCcw size={14} strokeWidth={2.6} />
            취소·환불 및 분쟁처리 정책
          </button>

          <button
            type="button"
            onClick={() => go('/onboarding')}
            className="theme-secondary-btn flex w-full items-center justify-center gap-2 py-2.5 text-sm font-arcade cursor-pointer"
          >
            <LogOut size={16} strokeWidth={2.6} />
            로그아웃
          </button>
        </div>
      </aside>
    </div>
  );
}
