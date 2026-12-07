import { Clock, Flame, Heart, Sparkles } from 'lucide-react';
import { useMemo } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { AppLayout } from '@/components/layout/AppLayout';
import { useAuction } from '@/context/AuctionContext';
import type { AuctionCategory } from '@/types/auction';
import { formatCountdown, formatKRW } from '@/utils/format';

const TABS: { id: AuctionCategory; label: string }[] = [
  { id: 'all', label: '전체' },
  { id: 'event', label: '이벤트' },
  { id: 'favorite', label: '관심' },
  { id: 'ended', label: '종료' },
];

export function AuctionListPage() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const { auctions, favoriteIds, toggleFavorite } = useAuction();

  const rawTab = searchParams.get('tab') as AuctionCategory | null;
  const activeTab: AuctionCategory =
    rawTab && TABS.some((t) => t.id === rawTab) ? rawTab : 'all';

  const setActiveTab = (tab: AuctionCategory) => {
    setSearchParams(tab === 'all' ? {} : { tab });
  };

  const filteredAuctions = useMemo(() => {
    return auctions.filter((item) => {
      if (activeTab === 'event') return Boolean(item.isEvent) && item.status === 'ongoing';
      if (activeTab === 'favorite') return favoriteIds.includes(item.id);
      if (activeTab === 'ended') return item.status === 'ended';
      return item.status === 'ongoing';
    });
  }, [auctions, favoriteIds, activeTab]);

  return (
    <AppLayout sectionLabel="경매">
      {/* 브롤·폴가이즈 스타일 3D 필터 탭 바 */}
      <div className="theme-card mb-6 grid grid-cols-4 gap-2 p-2">
        {TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`rounded-2xl py-3 text-base sm:text-lg md:text-xl font-arcade transition cursor-pointer ${
                isActive
                  ? 'theme-pill-active'
                  : 'text-[var(--theme-text-primary)] hover:bg-[var(--theme-surface-subtle)]'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* 반응형 컬렉터블 게임 카드 그리드 */}
      {filteredAuctions.length === 0 ? (
        <div className="theme-card p-10 text-center">
          <p className="text-lg font-arcade text-[var(--theme-text-secondary)]">
            해당 조건의 경매 물품이 없습니다.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filteredAuctions.map((item) => {
            const isFav = favoriteIds.includes(item.id);
            const isEnded = item.status === 'ended';
            const isUrgent = !isEnded && item.remainingSeconds <= 300;

            return (
              <article
                key={item.id}
                onClick={() => navigate(`/auctions/${item.id}`)}
                className={`theme-card theme-card-interactive group relative flex items-center gap-4 p-3.5 sm:p-4 cursor-pointer ${
                  isUrgent ? 'theme-card-urgent' : item.isEvent ? 'theme-card-event' : ''
                }`}
              >
                {/* 상품 썸네일 프레임 */}
                <div className="relative h-28 w-28 sm:h-32 sm:w-32 shrink-0 overflow-hidden rounded-2xl border-[3px] border-[var(--theme-surface-border)] bg-slate-100 shadow-[0_4px_0_var(--theme-surface-border)]">
                  <img
                    src={item.images[0]}
                    alt={item.title}
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                  />
                  {isEnded ? (
                    <span className="absolute inset-x-0 bottom-0 border-t-2 border-[var(--theme-surface-border)] bg-slate-900/85 py-1 text-center text-xs font-arcade text-white">
                      경매 종료
                    </span>
                  ) : isUrgent ? (
                    <span className="absolute left-1.5 top-1.5 inline-flex items-center gap-0.5 rounded-lg border-2 border-[var(--theme-surface-border)] bg-rose-500 px-1.5 py-0.5 text-[10px] font-arcade text-white shadow">
                      <Flame size={11} />
                      마감임박
                    </span>
                  ) : null}
                </div>

                {/* 우측 상품 정보 */}
                <div className="flex min-w-0 flex-1 flex-col">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="min-w-0 truncate pt-[2px] pb-[1px] text-xl sm:text-2xl font-arcade leading-[1.15] text-[var(--theme-text-primary)]">
                      {item.title}
                    </h2>

                    <div className="flex shrink-0 items-center gap-2">
                      {item.isEvent && (
                        <span className="inline-flex h-[24px] sm:h-[26px] shrink-0 items-center gap-1 rounded-full border-2 border-[var(--theme-surface-border)] bg-gradient-to-b from-pink-400 to-rose-500 px-2.5 text-[11px] sm:text-xs font-arcade leading-none text-white shadow-[inset_0_1.5px_0_rgba(255,255,255,0.45)]">
                          <Sparkles size={11} strokeWidth={2.6} />
                          <span className="translate-y-[0.5px]">이벤트</span>
                        </span>
                      )}

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleFavorite(item.id);
                        }}
                        className="theme-icon-btn inline-flex h-10 w-10 shrink-0 items-center justify-center cursor-pointer"
                        aria-label={isFav ? '관심 해제' : '관심 등록'}
                      >
                        <Heart
                          size={19}
                          strokeWidth={2.6}
                          className={
                            isFav
                              ? 'fill-rose-500 text-rose-500 scale-110 transition'
                              : 'text-[var(--theme-text-primary)]'
                          }
                        />
                      </button>
                    </div>
                  </div>

                  {/* 현재가 강조 */}
                  <div className="mt-2 flex items-baseline gap-2">
                    <span className="text-xs font-extrabold text-[var(--theme-text-secondary)]">
                      {isEnded ? '낙찰가' : '현재가'}
                    </span>
                    <span className="theme-price text-2xl sm:text-[26px] font-arcade leading-none">
                      {formatKRW(item.currentPrice)}
                    </span>
                  </div>

                  {/* 남은 시간 & 입찰자 칩 */}
                  <div className="mt-3 flex flex-wrap items-center gap-2 border-t-2 border-dashed border-[var(--theme-surface-border)]/15 pt-2.5 text-xs font-extrabold">
                    <span
                      className={`inline-flex items-center gap-1 rounded-full border-2 border-[var(--theme-surface-border)] px-2.5 py-0.5 tabular-nums ${
                        isUrgent
                          ? 'bg-rose-100 text-rose-600'
                          : 'bg-amber-100 text-amber-900'
                      }`}
                    >
                      <Clock size={13} strokeWidth={2.6} />
                      {isEnded ? '마감됨' : formatCountdown(item.remainingSeconds)}
                    </span>
                    <span className="text-[var(--theme-text-secondary)]">
                      {item.topBidder ? `${item.topBidder} · ` : ''}
                      입찰 {item.bidCount}회
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </AppLayout>
  );
}
