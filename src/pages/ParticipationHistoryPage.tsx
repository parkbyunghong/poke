import { ChevronRight, ClipboardList, Package } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppLayout } from '@/components/layout/AppLayout';
import { useAuction } from '@/context/AuctionContext';
import { formatKRW } from '@/utils/format';

type HistoryFilter = 'all' | 'won' | 'lost';

export function ParticipationHistoryPage() {
  const navigate = useNavigate();
  const { user, auctions, myBids, deals } = useAuction();
  const [filter, setFilter] = useState<HistoryFilter>('all');

  const participatedEndedItems = useMemo(() => {
    return auctions
      .filter((item) => {
        if (item.status !== 'ended') return false;
        const participated =
          Boolean(item.isWonByMe) ||
          item.topBidder === user.nickname ||
          item.bids.some((b) => b.bidder === user.nickname) ||
          myBids.some((b) => b.auctionId === item.id);
        return participated;
      })
      .map((item) => {
        const isWon = Boolean(item.isWonByMe) || item.topBidder === user.nickname;
        const myBidPrices = item.bids
          .filter((b) => b.bidder === user.nickname)
          .map((b) => b.amount);
        const myBidEntry = myBids.find((b) => b.auctionId === item.id);
        const myHighestBid = Math.max(
          myBidEntry?.myBidAmount ?? 0,
          ...myBidPrices,
          isWon ? item.currentPrice : 0,
        );
        const matchingDeal = deals.find((d) => d.auctionId === item.id);
        return { item, isWon, myHighestBid, matchingDeal };
      });
  }, [auctions, user.nickname, myBids, deals]);

  const wonCount = participatedEndedItems.filter((e) => e.isWon).length;
  const lostCount = participatedEndedItems.length - wonCount;

  const filteredItems = useMemo(() => {
    return participatedEndedItems.filter((entry) => {
      if (filter === 'won') return entry.isWon;
      if (filter === 'lost') return !entry.isWon;
      return true;
    });
  }, [participatedEndedItems, filter]);

  const filterTabs: { id: HistoryFilter; label: string; count: number }[] = [
    { id: 'all', label: '전체', count: participatedEndedItems.length },
    { id: 'won', label: '낙찰', count: wonCount },
    { id: 'lost', label: '미낙찰', count: lostCount },
  ];

  return (
    <AppLayout sectionLabel="지난 참여 이력" showBackButton>
      <div className="mx-auto max-w-[860px]">
        {/* 페이지 헤더 */}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <h1 className="inline-flex items-center gap-2 rounded-2xl border-[3px] border-[var(--theme-surface-border)] bg-white/95 px-4 py-2 text-xl font-arcade text-[var(--theme-text-primary)] shadow-[0_4px_0_var(--theme-surface-border)]">
            <ClipboardList size={20} className="text-sky-500" strokeWidth={2.6} />
            지난 참여 이력
          </h1>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-full border-2 border-[var(--theme-surface-border)] bg-amber-300 px-3 py-1 text-xs font-arcade text-slate-900">
              낙찰 {wonCount}건
            </span>
            <span className="inline-flex items-center gap-1 rounded-full border-2 border-[var(--theme-surface-border)] bg-slate-200 px-3 py-1 text-xs font-arcade text-slate-700">
              미낙찰 {lostCount}건
            </span>
          </div>
        </div>

        {/* 필터 탭 (전체 / 낙찰 / 미낙찰) */}
        <div className="theme-card mb-5 grid grid-cols-3 gap-2 p-2">
          {filterTabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`rounded-2xl py-2.5 text-base sm:text-lg font-arcade transition cursor-pointer ${
                filter === tab.id
                  ? 'theme-pill-active'
                  : 'text-[var(--theme-text-primary)] hover:bg-[var(--theme-surface-subtle)]'
              }`}
            >
              {tab.label} ({tab.count})
            </button>
          ))}
        </div>

        {/* 목록 */}
        {filteredItems.length === 0 ? (
          <div className="theme-card p-10 text-center">
            <p className="text-lg font-arcade text-[var(--theme-text-secondary)]">
              해당하는 참여 이력이 없습니다.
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
            {filteredItems.map(({ item, isWon, myHighestBid, matchingDeal }) => {
              const priceGap = Math.max(0, item.currentPrice - myHighestBid);
              return (
                <article
                  key={item.id}
                  onClick={() => navigate(`/auctions/${item.id}`)}
                  className={`theme-card theme-card-interactive overflow-hidden flex flex-col cursor-pointer ${
                    isWon ? 'theme-card-won' : 'theme-card-lost'
                  }`}
                >
                  {/* 상단 결과 구분 배너 스트립 */}
                  <div
                    className={`flex items-center justify-between px-4 py-2 border-b-[2.5px] border-[var(--theme-surface-border)] ${
                      isWon
                        ? 'bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-300 text-slate-900'
                        : 'bg-gradient-to-r from-slate-600 to-slate-500 text-white'
                    }`}
                  >
                    <span className="inline-flex items-center gap-2 text-sm sm:text-base font-arcade">
                      <img
                        src={
                          isWon ? '/assets/icons/result-won.png' : '/assets/icons/result-lost.png'
                        }
                        alt=""
                        className="h-7 w-7 object-contain drop-shadow-[0_1px_1px_rgba(0,0,0,0.25)]"
                      />
                      {isWon ? '낙찰 성공!' : '아쉽게도 미낙찰'}
                    </span>

                    <span
                      className={`rounded-full border-2 border-[var(--theme-surface-border)] px-2.5 py-0.5 text-[11px] font-arcade leading-none ${
                        isWon ? 'bg-rose-500 text-white' : 'bg-slate-800 text-slate-200'
                      }`}
                    >
                      {isWon ? 'WINNER' : '종료'}
                    </span>
                  </div>

                  {/* 본문 */}
                  <div className="p-4 flex flex-col gap-3.5">
                    <div className="flex items-center gap-4">
                      <div className="relative h-24 w-24 sm:h-28 sm:w-28 shrink-0 overflow-hidden rounded-2xl border-[3px] border-[var(--theme-surface-border)] bg-slate-100 shadow-[0_4px_0_var(--theme-surface-border)]">
                        <img
                          src={item.images[0]}
                          alt={item.title}
                          className={`h-full w-full object-cover ${
                            isWon ? '' : 'grayscale-[40%] opacity-85'
                          }`}
                        />
                        {!isWon && (
                          <span className="absolute inset-x-0 bottom-0 border-t-2 border-[var(--theme-surface-border)] bg-slate-900/80 py-0.5 text-center text-[11px] font-arcade text-slate-200">
                            미낙찰
                          </span>
                        )}
                      </div>

                      <div className="min-w-0 flex-1">
                        <h2
                          className={`truncate text-xl font-arcade ${
                            isWon ? 'text-[var(--theme-text-primary)]' : 'text-slate-700'
                          }`}
                        >
                          {item.title}
                        </h2>

                        <div className="mt-2.5 space-y-1.5 text-sm font-bold">
                          <div className="flex items-center justify-between">
                            <span className="text-[var(--theme-text-secondary)]">내 최고 입찰가</span>
                            <span
                              className={`font-arcade text-base ${
                                isWon ? 'text-[var(--theme-text-primary)]' : 'text-slate-600'
                              }`}
                            >
                              {formatKRW(myHighestBid)}
                            </span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-[var(--theme-text-secondary)]">최종 낙찰가</span>
                            <span
                              className={`font-arcade text-lg ${
                                isWon ? 'theme-price' : 'text-slate-700'
                              }`}
                            >
                              {formatKRW(item.currentPrice)}
                            </span>
                          </div>
                        </div>

                        {!isWon && priceGap > 0 && (
                          <p className="mt-2 inline-block rounded-lg bg-slate-300/75 px-2.5 py-0.5 text-xs font-extrabold text-slate-700">
                            낙찰가와 {formatKRW(priceGap)} 차이
                          </p>
                        )}
                      </div>

                      <ChevronRight
                        size={20}
                        strokeWidth={2.8}
                        className={isWon ? 'shrink-0 text-[var(--theme-text-primary)]' : 'shrink-0 text-slate-500'}
                      />
                    </div>

                    {isWon && matchingDeal && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          navigate(`/deals/${matchingDeal.id}`);
                        }}
                        className="theme-cta-btn w-full flex items-center justify-center gap-2 py-2.5 text-sm font-arcade cursor-pointer"
                      >
                        <Package size={16} strokeWidth={2.6} />
                        내 거래 상세 보기
                      </button>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </AppLayout>
  );
}
