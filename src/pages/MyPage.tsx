import {
  ChevronRight,
  ClipboardList,
  Gavel,
  MapPin,
  MessageCircle,
  Settings,
} from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppLayout } from '@/components/layout/AppLayout';
import { useAuction } from '@/context/AuctionContext';

export function MyPage() {
  const navigate = useNavigate();
  const { user, auctions, myBids, deals, updateNickname } = useAuction();
  const [editing, setEditing] = useState(false);
  const [draftName, setDraftName] = useState(user.nickname);

  const participatedEndedCount = auctions.filter(
    (item) =>
      item.status === 'ended' &&
      (Boolean(item.isWonByMe) ||
        item.topBidder === user.nickname ||
        item.bids.some((b) => b.bidder === user.nickname) ||
        myBids.some((b) => b.auctionId === item.id)),
  ).length;

  const saveProfile = () => {
    updateNickname(draftName);
    setEditing(false);
  };

  const menuCards = [
    {
      label: '진행 중인 거래',
      countText: `${deals.length}건`,
      icon: Gavel,
      iconBg: 'bg-amber-300 text-slate-900',
      onClick: () => navigate('/deals'),
    },
    {
      label: '지난 참여 이력',
      countText: `${participatedEndedCount}건`,
      icon: ClipboardList,
      iconBg: 'bg-sky-400 text-white',
      onClick: () => navigate('/history'),
    },
    {
      label: '배송지 관리',
      countText: '',
      icon: MapPin,
      iconBg: 'bg-emerald-400 text-slate-900',
      onClick: () => navigate('/addresses'),
    },
    {
      label: '설정',
      countText: '',
      icon: Settings,
      iconBg: 'bg-violet-500 text-white',
      onClick: () => navigate('/settings'),
    },
  ];

  return (
    <AppLayout sectionLabel="내 정보">
      <div className="mx-auto max-w-[780px] flex flex-col gap-4">
        {/* 프로필 카드 */}
        <section className="theme-card p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-3xl border-[3px] border-[var(--theme-surface-border)] bg-gradient-to-b from-emerald-400 to-green-600 text-3xl font-arcade text-white shadow-[0_5px_0_var(--theme-surface-border)] -rotate-2">
              {user.avatarText}
            </div>
            <div>
              <p className="text-xs font-extrabold text-[var(--theme-text-muted)]">플레이어 닉네임</p>
              {editing ? (
                <div className="mt-1 flex items-center gap-2">
                  <input
                    type="text"
                    value={draftName}
                    onChange={(e) => setDraftName(e.target.value)}
                    className="w-36 rounded-xl border-[2.5px] border-[var(--theme-surface-border)] px-3 py-1 text-base font-bold focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={saveProfile}
                    className="theme-cta-btn px-3.5 py-1 text-xs font-arcade cursor-pointer"
                  >
                    저장
                  </button>
                </div>
              ) : (
                <h1 className="text-2xl sm:text-3xl font-arcade text-[var(--theme-text-primary)]">
                  {user.nickname}
                </h1>
              )}

              {user.kakaoConnected && (
                <span
                  className="mt-2 inline-flex items-center gap-1.5 rounded-full border-2 border-[var(--theme-surface-border)] px-3 py-0.5 text-xs font-black shadow-[0_2px_0_var(--theme-surface-border)]"
                  style={{
                    backgroundColor: 'var(--theme-kakao-bg)',
                    color: 'var(--theme-kakao-text)',
                  }}
                >
                  <MessageCircle size={13} fill="currentColor" />
                  카카오 연결됨
                </span>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              setDraftName(user.nickname);
              setEditing((prev) => !prev);
            }}
            className="theme-icon-btn px-4 py-2 text-sm font-arcade cursor-pointer"
          >
            {editing ? '취소' : '정보 수정'}
          </button>
        </section>

        {/* 메뉴 카드 리스트 (4개 메뉴: 진행 중인 거래 / 지난 참여 이력 / 배송지 관리 / 설정) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {menuCards.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.label}
                type="button"
                onClick={item.onClick}
                className="theme-card theme-card-interactive flex items-center justify-between p-4 sm:p-5 text-left cursor-pointer"
              >
                <span className="flex items-center gap-3.5">
                  <span
                    className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl border-[2.5px] border-[var(--theme-surface-border)] shadow-[0_3px_0_var(--theme-surface-border)] ${item.iconBg}`}
                  >
                    <Icon size={22} strokeWidth={2.6} />
                  </span>
                  <span className="text-lg font-arcade text-[var(--theme-text-primary)]">
                    {item.label}
                  </span>
                </span>
                <span className="flex items-center gap-1.5">
                  {item.countText && (
                    <span className="theme-price text-xl font-arcade">{item.countText}</span>
                  )}
                  <ChevronRight
                    size={21}
                    strokeWidth={2.8}
                    className="text-[var(--theme-text-primary)]"
                  />
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </AppLayout>
  );
}
