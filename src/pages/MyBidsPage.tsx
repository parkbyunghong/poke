import { ChevronRight, Clock, Crown, Heart } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { AppLayout } from '@/components/layout/AppLayout';
import { useAuction } from '@/context/AuctionContext';
import { formatCountdown, formatKRW } from '@/utils/format';

export function MyBidsPage() {
  const navigate = useNavigate();
  const { auctions, myBids, favoriteIds, toggleFavorite } = useAuction();

  const items = myBids
    .map((entry) => {
      const auction = auctions.find((a) => a.id === entry.auctionId);
      if (!auction) return null;
      return { entry, auction };
    })
    .filter((v): v is NonNullable<typeof v> => v !== null);

  return (
    <AppLayout sectionLabel="내 입찰">
      {items.length === 0 ? (
        <div className="theme-card p-10 text-center">
          <p className="text-lg font-arcade text-[var(--theme-text-secondary)]">
            아직 입찰에 참여한 경매가 없습니다.
          </p>
          <button
            type="button"
            onClick={() => navigate('/auctions')}
            className="theme-cta-btn mt-4 px-6 py-3 text-base font-arcade cursor-pointer"
          >
            진행 중인 경매 보러가기
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {items.map(({ entry, auction }) => {
            const isLeading = entry.status === 'leading';
            const isFav = favoriteIds.includes(auction.id);
            const isUrgent = auction.status === 'ongoing' && auction.remainingSeconds <= 300;

            return (
              <article
                key={auction.id}
                className={`theme-card p-4 flex flex-col gap-4 ${
                  isUrgent ? 'theme-card-urgent' : ''
                }`}
              >
                <div className="flex items-start gap-4">
                  <button
                    type="button"
                    onClick={() => navigate(`/auctions/${auction.id}`)}
                    className="h-28 w-28 shrink-0 overflow-hidden rounded-2xl border-[3px] border-[var(--theme-surface-border)] bg-slate-100 shadow-[0_4px_0_var(--theme-surface-border)] cursor-pointer"
                  >
                    <img
                      src={auction.images[0]}
                      alt={auction.title}
                      className="h-full w-full object-cover"
                    />
                  </button>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h2
                          onClick={() => navigate(`/auctions/${auction.id}`)}
                          className="text-xl font-arcade text-[var(--theme-text-primary)] cursor-pointer hover:underline"
                        >
                          {auction.title}
                        </h2>
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleFavorite(auction.id)}
                        className="theme-icon-btn inline-flex h-9 w-9 items-center justify-center cursor-pointer"
                        aria-label="관심 토글"
                      >
                        <Heart
                          size={18}
                          strokeWidth={2.6}
                          className={
                            isFav
                              ? 'fill-rose-500 text-rose-500'
                              : 'text-[var(--theme-text-primary)]'
                          }
                        />
                      </button>
                    </div>

                    {/* 브롤 스타일 1위 / 추월 배지 */}
                    <div className="mt-2.5">
                      {isLeading ? (
                        <span className="brawl-badge rounded-xl bg-gradient-to-b from-yellow-300 to-amber-400 px-3 py-1 text-xs font-arcade text-slate-900">
                          <span className="inline-flex items-center gap-1.5">
                            <Crown size={14} className="fill-amber-600 text-slate-900" />
                            현재 1위예요!
                          </span>
                        </span>
                      ) : (
                        <span className="brawl-badge rounded-xl bg-gradient-to-b from-rose-400 to-pink-600 px-3 py-1 text-xs font-arcade text-white">
                          <span className="inline-flex items-center gap-1.5">
                            <Crown size={14} />
                            방금 1위를 내줬어요!
                          </span>
                        </span>
                      )}
                    </div>

                    {/* 입찰가 / 현재가 / 남은시간 */}
                    <div className="mt-3 space-y-1.5 text-sm font-bold">
                      <div className="flex items-center justify-between border-b-2 border-dashed border-[var(--theme-surface-border)]/15 pb-1">
                        <span className="text-[var(--theme-text-secondary)]">내 입찰가</span>
                        <span className="theme-price text-base font-arcade">
                          {formatKRW(entry.myBidAmount)}
                        </span>
                      </div>
                      <div className="flex items-center justify-between border-b-2 border-dashed border-[var(--theme-surface-border)]/15 pb-1">
                        <span className="text-[var(--theme-text-secondary)]">현재가</span>
                        <span className="theme-price text-base font-arcade">
                          {formatKRW(auction.currentPrice)}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-1 text-[var(--theme-text-secondary)]">
                          <Clock size={14} className="theme-price" />
                          남은 시간
                        </span>
                        <span className="theme-price text-base font-arcade tabular-nums">
                          {auction.status === 'ended'
                            ? '마감됨'
                            : formatCountdown(auction.remainingSeconds)}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {!isLeading && auction.status === 'ongoing' && (
                  <button
                    type="button"
                    onClick={() => navigate(`/auctions/${auction.id}`)}
                    className="theme-cta-btn w-full flex items-center justify-center gap-2 py-3 text-lg font-arcade cursor-pointer"
                  >
                    <img
                      src="/assets/icons/a1-auction.png"
                      alt=""
                      className="h-7 w-7 object-contain drop-shadow-[0_2px_2px_rgba(22,27,71,0.28)]"
                    />
                    <span>다시 입찰하러 가기</span>
                    <ChevronRight size={20} strokeWidth={2.8} />
                  </button>
                )}
              </article>
            );
          })}
        </div>
      )}
    </AppLayout>
  );
}
