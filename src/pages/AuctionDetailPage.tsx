import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Clock,
  Crown,
  Flame,
  Gavel,
  Heart,
  MessageCircle,
  Package,
  Send,
  X,
} from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { AppLayout } from '@/components/layout/AppLayout';
import { useAuction } from '@/context/AuctionContext';
import { formatCountdown, formatKRW } from '@/utils/format';

export function AuctionDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const {
    user,
    auctions,
    favoriteIds,
    myBids,
    deals,
    toggleFavorite,
    placeBid,
    addCheer,
    setAuctionDemoState,
  } = useAuction();

  const auction = auctions.find((a) => a.id === id) ?? auctions[0];
  const [photoIdx, setPhotoIdx] = useState(0);
  const [cheerInput, setCheerInput] = useState('');
  const [feedbackMsg, setFeedbackMsg] = useState<string | null>(null);
  const [stepMode, setStepMode] = useState<'10000' | '50000' | '100000' | 'custom'>('10000');
  const [customStepInput, setCustomStepInput] = useState('20000');
  const [stepPickerOpen, setStepPickerOpen] = useState(false);

  if (!auction) return null;

  const isFav = favoriteIds.includes(auction.id);
  const isEnded = auction.status === 'ended';
  const isWonByMe = Boolean(auction.isWonByMe) || auction.topBidder === user.nickname;
  const didParticipate =
    myBids.some((b) => b.auctionId === auction.id) ||
    auction.bids.some((b) => b.bidder === user.nickname);
  const endedOutcome: 'won' | 'lost' | 'ended' = isWonByMe
    ? 'won'
    : didParticipate
      ? 'lost'
      : 'ended';
  const currentDemoMode: 'ongoing' | 'won' | 'lost' | 'ended' = isEnded
    ? endedOutcome
    : 'ongoing';
  const parsedCustomStep = Math.max(0, Number(customStepInput.replace(/[^0-9]/g, '')) || 0);
  const activeIncrement =
    stepMode === 'custom' ? parsedCustomStep : Number(stepMode);
  const nextBidPrice = auction.currentPrice + activeIncrement;
  const progressPercent = Math.min(
    100,
    Math.max(
      8,
      Math.round(
        ((auction.totalDurationSeconds - auction.remainingSeconds) /
          Math.max(1, auction.totalDurationSeconds)) *
          100,
      ),
    ),
  );

  const matchingDeal = deals.find((d) => d.auctionId === auction.id) ?? deals[0];

  const handleSelectPresetStep = (mode: '10000' | '50000' | '100000') => {
    setStepMode(mode);
    setStepPickerOpen(false);
  };

  const handleBid = () => {
    const res = placeBid(auction.id, activeIncrement);
    if (res.ok && res.nextAmount) {
      setStepPickerOpen(false);
      setFeedbackMsg(`BOOM! ${formatKRW(res.nextAmount)} 입찰 성공!`);
      window.setTimeout(() => setFeedbackMsg(null), 2600);
    } else if (res.error) {
      setFeedbackMsg(res.error);
      window.setTimeout(() => setFeedbackMsg(null), 2600);
    }
  };

  const renderStepPickerContent = () => (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <span className="text-sm font-arcade text-[var(--theme-text-primary)]">
          입찰 단위 선택
        </span>
        <button
          type="button"
          onClick={() => setStepPickerOpen(false)}
          className="inline-flex h-7 w-7 items-center justify-center rounded-xl border-2 border-[var(--theme-surface-border)] bg-[var(--theme-surface-subtle)] text-[var(--theme-text-primary)] cursor-pointer"
          aria-label="닫기"
        >
          <X size={15} strokeWidth={2.8} />
        </button>
      </div>

      <div className="grid grid-cols-2 gap-2">
        {(
          [
            ['10000', '10,000원'],
            ['50000', '50,000원'],
            ['100000', '100,000원'],
          ] as const
        ).map(([val, label]) => {
          const active = stepMode === val;
          return (
            <button
              key={val}
              type="button"
              onClick={() => handleSelectPresetStep(val)}
              className={`rounded-2xl py-2.5 px-3 text-sm font-arcade transition cursor-pointer ${
                active
                  ? 'theme-pill-active'
                  : 'theme-icon-btn'
              }`}
            >
              +{label}
            </button>
          );
        })}

        <button
          type="button"
          onClick={() => setStepMode('custom')}
          className={`rounded-2xl py-2.5 px-3 text-sm font-arcade transition cursor-pointer ${
            stepMode === 'custom' ? 'theme-pill-active' : 'theme-icon-btn'
          }`}
        >
          직접입력
        </button>
      </div>

      {stepMode === 'custom' && (
        <div className="rounded-2xl theme-subtle-box p-3 flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <div className="flex flex-1 items-center rounded-xl border-[2.5px] border-[var(--theme-surface-border)] bg-white px-3 py-2">
              <span className="mr-1 text-sm font-arcade text-[var(--theme-text-muted)]">+</span>
              <input
                type="text"
                inputMode="numeric"
                value={customStepInput ? Number(customStepInput).toLocaleString('ko-KR') : ''}
                onChange={(e) => {
                  const digits = e.target.value.replace(/[^0-9]/g, '');
                  setCustomStepInput(digits);
                }}
                placeholder="금액 입력 (예: 20,000)"
                className="w-full bg-transparent text-right text-sm font-arcade text-[var(--theme-text-primary)] focus:outline-none"
              />
              <span className="ml-1 text-xs font-extrabold text-[var(--theme-text-secondary)]">
                원
              </span>
            </div>
            <button
              type="button"
              onClick={() => setStepPickerOpen(false)}
              className="theme-secondary-btn px-4 py-2 text-sm font-arcade shrink-0 cursor-pointer"
            >
              적용
            </button>
          </div>
          <p className="text-right text-xs font-extrabold text-[var(--theme-text-secondary)]">
            다음 입찰가:{' '}
            <span className="theme-price font-arcade text-sm">{formatKRW(nextBidPrice)}</span>
          </p>
        </div>
      )}
    </div>
  );

  const handleCheerSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!cheerInput.trim()) return;
    addCheer(auction.id, cheerInput);
    setCheerInput('');
  };

  const safePhotoIdx = photoIdx % auction.images.length;

  return (
    <AppLayout
      sectionLabel="경매 상세"
      showBackButton
      hideBottomNav={!isEnded}
      rightAction={
        <button
          type="button"
          onClick={() => toggleFavorite(auction.id)}
          className="theme-icon-btn inline-flex h-11 w-11 items-center justify-center cursor-pointer"
          aria-label={isFav ? '관심 해제' : '관심 등록'}
        >
          <Heart
            size={20}
            strokeWidth={2.6}
            className={isFav ? 'fill-rose-500 text-rose-500' : 'text-[var(--theme-text-primary)]'}
          />
        </button>
      }
    >
      {/* 상단 상태 배지 + 시안 검수 전환 버튼 */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <span className="brawl-badge rounded-xl bg-white px-4 py-1 text-sm font-arcade text-[var(--theme-text-primary)]">
          <span>{isEnded ? 'ROUND CLEAR · 경매 종료' : 'LIVE ARENA · 진행 중'}</span>
        </span>
        <div className="flex flex-wrap items-center gap-1.5 rounded-2xl border-2 border-[var(--theme-surface-border)] bg-white/90 p-1 shadow-sm">
          {(
            [
              ['ongoing', '진행 중'],
              ['won', '낙찰'],
              ['lost', '낙찰 실패'],
              ['ended', '미참여 종료'],
            ] as const
          ).map(([mode, label]) => (
            <button
              key={mode}
              type="button"
              onClick={() => setAuctionDemoState(auction.id, mode)}
              className={`rounded-xl px-2.5 py-1 text-xs font-arcade transition cursor-pointer ${
                currentDemoMode === mode
                  ? 'theme-pill-active'
                  : 'text-[var(--theme-text-primary)] hover:bg-[var(--theme-surface-subtle)]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {feedbackMsg && (
        <div className="mb-4 rounded-2xl border-[3px] border-[var(--theme-surface-border)] bg-gradient-to-r from-emerald-400 to-teal-500 px-4 py-3 text-center text-base font-arcade text-white shadow-[0_5px_0_var(--theme-surface-border)]">
          {feedbackMsg}
        </div>
      )}

      {/* 반응형 2컬럼(데스크톱) / 1컬럼(모바일) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* 좌측 7칸 */}
        <div className="lg:col-span-7 flex flex-col gap-5">
          {/* 메인 상품 카드 */}
          <section className="theme-card p-4 sm:p-5">
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
              {/* 이미지 슬라이더 */}
              <div className="sm:col-span-5 relative aspect-[4/3] w-full overflow-hidden rounded-2xl border-[3px] border-[var(--theme-surface-border)] bg-slate-100 shadow-[0_5px_0_var(--theme-surface-border)]">
                <img
                  src={auction.images[safePhotoIdx]}
                  alt={auction.title}
                  className="h-full w-full object-cover"
                />
                {auction.images.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setPhotoIdx(
                          (prev) => (prev - 1 + auction.images.length) % auction.images.length,
                        )
                      }
                      className="theme-icon-btn absolute left-2 top-1/2 -translate-y-1/2 inline-flex h-9 w-9 items-center justify-center cursor-pointer"
                      aria-label="이전 사진"
                    >
                      <ChevronLeft size={18} strokeWidth={2.8} />
                    </button>
                    <button
                      type="button"
                      onClick={() => setPhotoIdx((prev) => (prev + 1) % auction.images.length)}
                      className="theme-icon-btn absolute right-2 top-1/2 -translate-y-1/2 inline-flex h-9 w-9 items-center justify-center cursor-pointer"
                      aria-label="다음 사진"
                    >
                      <ChevronRight size={18} strokeWidth={2.8} />
                    </button>
                  </>
                )}
                <div className="absolute bottom-2 left-2 rounded-xl border-2 border-[var(--theme-surface-border)] bg-slate-900/85 px-2.5 py-0.5 text-xs font-arcade text-white">
                  {safePhotoIdx + 1} / {auction.images.length}
                </div>
              </div>

              {/* 가격 및 카운트다운 */}
              <div className="sm:col-span-7 flex flex-col">
                <h1 className="text-2xl sm:text-3xl font-arcade text-[var(--theme-text-primary)]">
                  {auction.title}
                </h1>

                {isEnded ? (
                  <div className="mt-3 flex items-center justify-center gap-2 rounded-2xl border-[3px] border-[var(--theme-surface-border)] bg-amber-200 py-3 text-xl font-arcade text-[var(--theme-text-primary)] shadow-[0_4px_0_var(--theme-surface-border)]">
                    <Gavel size={22} />
                    <span>경매 종료!</span>
                  </div>
                ) : (
                  <div className="mt-3 rounded-2xl border-[3px] border-[var(--theme-surface-border)] bg-amber-50 p-3 shadow-[inset_0_3px_0_#ffffff]">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 text-sm font-arcade text-[var(--theme-text-secondary)]">
                        <Clock size={16} className="theme-price" strokeWidth={2.6} />
                        남은 시간
                      </span>
                      <span className="theme-price text-2xl font-arcade tabular-nums">
                        {formatCountdown(auction.remainingSeconds)}
                      </span>
                    </div>
                    {/* 브롤·폴가이즈 캔디 스트라이프 게이지 바 */}
                    <div className="mt-2.5 h-4 w-full rounded-full border-2 border-[var(--theme-surface-border)] bg-slate-200 overflow-hidden p-0.5">
                      <div
                        className="candy-stripe-bar h-full rounded-full bg-gradient-to-r from-amber-400 via-orange-500 to-rose-500 transition-all duration-500"
                        style={{ width: `${progressPercent}%` }}
                      />
                    </div>
                    <div className="mt-1.5 flex items-center justify-end gap-1 text-xs font-extrabold text-orange-600">
                      <Flame size={13} />
                      마감 게이지 {progressPercent}%
                    </div>
                  </div>
                )}

                <div className="mt-4 flex items-baseline gap-2.5">
                  <span className="text-sm font-extrabold text-[var(--theme-text-secondary)]">
                    {isEnded ? '낙찰가' : '현재가'}
                  </span>
                  <span className="theme-price text-4xl font-arcade leading-none">
                    {formatKRW(auction.currentPrice)}
                  </span>
                </div>

                <div className="mt-3 flex flex-wrap items-center gap-3 border-t-2 border-dashed border-[var(--theme-surface-border)]/20 pt-2.5 text-sm font-bold text-[var(--theme-text-secondary)]">
                  <span>
                    {isEnded ? '낙찰자' : '최고 입찰자'}{' '}
                    <strong className="font-arcade text-base text-[var(--theme-text-primary)]">
                      {auction.topBidder ?? '없음'}
                    </strong>
                  </span>
                  <span>|</span>
                  <span>입찰 {auction.bidCount}회</span>
                </div>
              </div>
            </div>

            <p className="mt-4 rounded-2xl theme-subtle-box p-3.5 text-sm font-medium leading-relaxed text-[var(--theme-text-secondary)]">
              {auction.description}
            </p>
          </section>

          {/* 최근 입찰 (1등 / 2등 / 3등 순위) */}
          <section className="theme-card p-4 sm:p-5">
            <h2 className="mb-3 flex items-center gap-2 text-xl font-arcade text-[var(--theme-text-primary)]">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl border-2 border-[var(--theme-surface-border)] bg-amber-300 text-slate-900">
                <Gavel size={17} strokeWidth={2.6} />
              </span>
              최근 입찰
            </h2>
            <div className="flex flex-col gap-2.5">
              {(() => {
                const seen = new Set<string>();
                const uniqueTopBids = [...auction.bids]
                  .sort((a, b) => b.amount - a.amount)
                  .filter((bid) => {
                    if (seen.has(bid.bidder)) return false;
                    seen.add(bid.bidder);
                    return true;
                  })
                  .slice(0, 3);

                return uniqueTopBids.map((bid, idx) => {
                  const rank = idx + 1;
                  const isEndedWinner = isEnded && rank === 1;

                  const rankBadgeClass =
                    rank === 1
                      ? isEndedWinner
                        ? 'bg-gradient-to-b from-amber-300 to-orange-400 text-slate-900 shadow-[0_2px_0_var(--theme-surface-border)]'
                        : 'bg-amber-300 text-slate-900'
                      : rank === 2
                        ? 'bg-slate-200 text-slate-800'
                        : 'bg-amber-700/20 text-amber-900';

                  const rowClass = isEndedWinner
                    ? 'border-[3px] border-[var(--theme-surface-border)] bg-gradient-to-r from-amber-300 via-yellow-200 to-amber-300 px-4 py-3.5 shadow-[inset_0_3px_0_rgba(255,255,255,0.8),0_5px_0_var(--theme-surface-border),0_10px_22px_rgba(245,158,11,0.38)] ring-2 ring-amber-400/70'
                    : rank === 1
                      ? 'border-2 border-[var(--theme-surface-border)] bg-amber-100/90 px-4 py-2.5 shadow-[0_3px_0_var(--theme-surface-border)]'
                      : 'border-2 border-[var(--theme-surface-border)] bg-[var(--theme-surface-subtle)] px-4 py-2.5';

                  return (
                    <div
                      key={bid.id}
                      className={`flex items-center justify-between gap-2 rounded-2xl text-sm font-bold transition ${rowClass}`}
                    >
                      <span className="flex items-center gap-2.5 min-w-0 text-[var(--theme-text-primary)]">
                        <span
                          className={`inline-flex shrink-0 items-center gap-1 rounded-xl border-2 border-[var(--theme-surface-border)] px-2.5 py-0.5 text-xs font-arcade ${rankBadgeClass}`}
                        >
                          {isEndedWinner && (
                            <Crown size={13} className="fill-amber-600 text-slate-900" />
                          )}
                          {rank}등
                        </span>
                        <span
                          className={`truncate font-arcade ${
                            isEndedWinner ? 'text-lg sm:text-xl' : 'text-base'
                          }`}
                        >
                          {bid.bidder}
                        </span>
                        {isEndedWinner && (
                          <span className="inline-flex shrink-0 items-center rounded-full border-2 border-[var(--theme-surface-border)] bg-rose-500 px-2 py-0.5 text-[11px] font-arcade leading-none text-white">
                            낙찰
                          </span>
                        )}
                      </span>

                      <div className="flex shrink-0 items-center gap-3">
                        <span
                          className={`theme-price font-arcade ${
                            isEndedWinner ? 'text-lg sm:text-xl' : 'text-base'
                          }`}
                        >
                          {formatKRW(bid.amount)}
                        </span>
                        <span
                          className={`text-xs font-extrabold ${
                            isEndedWinner
                              ? 'text-amber-900/80'
                              : 'text-[var(--theme-text-muted)]'
                          }`}
                        >
                          {isEndedWinner ? '최종 낙찰' : bid.timeAgo}
                        </span>
                      </div>
                    </div>
                  );
                });
              })()}
            </div>
          </section>
        </div>

        {/* 우측 5칸 */}
        <div className="lg:col-span-5 flex flex-col gap-5">
          {isEnded ? (
            <section className="theme-card p-6 sm:p-8 flex flex-col items-center text-center">
              {endedOutcome === 'won' && (
                <>
                  <img
                    src="/assets/icons/result-won.png"
                    alt="낙찰을 축하해요!"
                    className="mb-4 w-44 sm:w-52 h-auto object-contain drop-shadow-[0_10px_18px_rgba(13,21,74,0.28)]"
                  />
                  <span className="brawl-badge mb-3 rounded-xl bg-gradient-to-b from-pink-400 to-rose-500 px-4 py-1 text-xs font-arcade text-white">
                    <span>WINNER!</span>
                  </span>
                  <p className="text-2xl sm:text-3xl font-arcade text-[var(--theme-text-primary)] mb-6">
                    낙찰을 축하해요!
                  </p>
                  <button
                    type="button"
                    onClick={() => navigate(`/deals/${matchingDeal.id}`)}
                    className="theme-cta-btn w-full flex items-center justify-center gap-2.5 py-4 text-xl font-arcade cursor-pointer"
                  >
                    <Package size={22} strokeWidth={2.6} />
                    내 거래 보기
                  </button>
                </>
              )}

              {endedOutcome === 'lost' && (
                <>
                  <img
                    src="/assets/icons/result-lost.png"
                    alt="아쉽게도 낙찰되지 않았어요"
                    className="mb-4 w-44 sm:w-52 h-auto object-contain drop-shadow-[0_10px_18px_rgba(13,21,74,0.28)]"
                  />
                  <span className="brawl-badge mb-3 rounded-xl bg-indigo-500 px-4 py-1 text-xs font-arcade text-white">
                    <span>NEXT TIME!</span>
                  </span>
                  <p className="text-2xl sm:text-[26px] font-arcade text-[var(--theme-text-primary)]">
                    아쉽게도 낙찰되지 않았어요
                  </p>
                  <p className="mt-2 mb-6 text-sm font-bold text-[var(--theme-text-secondary)]">
                    다른 진행 중인 풍란 경매에 다시 도전해 보세요!
                  </p>
                  <button
                    type="button"
                    onClick={() => navigate('/auctions')}
                    className="theme-cta-btn w-full flex items-center justify-center gap-2 py-3.5 text-lg font-arcade cursor-pointer"
                  >
                    다른 경매 보러가기
                  </button>
                </>
              )}

              {endedOutcome === 'ended' && (
                <>
                  <img
                    src="/assets/icons/result-ended.png"
                    alt="종료된 경매"
                    className="mb-4 w-44 sm:w-52 h-auto object-contain drop-shadow-[0_10px_18px_rgba(13,21,74,0.24)]"
                  />
                  <span className="brawl-badge mb-3 rounded-xl bg-slate-700 px-4 py-1 text-xs font-arcade text-white">
                    <span>CLOSED</span>
                  </span>
                  <p className="text-2xl sm:text-3xl font-arcade text-[var(--theme-text-primary)]">
                    종료된 경매
                  </p>
                  <p className="mt-2 mb-6 text-sm font-bold text-[var(--theme-text-secondary)]">
                    이미 마감된 경매입니다.
                  </p>
                  <button
                    type="button"
                    onClick={() => navigate('/auctions')}
                    className="theme-secondary-btn w-full flex items-center justify-center gap-2 py-3.5 text-lg font-arcade cursor-pointer"
                  >
                    진행 중인 경매 보기
                  </button>
                </>
              )}
            </section>
          ) : (
            <>
              {/* 데스크톱 입찰 카드 */}
              <section className="hidden lg:block theme-card p-5">
                <div className="flex items-center justify-between gap-3 mb-4 rounded-2xl theme-subtle-box p-3.5">
                  <div>
                    <p className="text-xs font-extrabold text-[var(--theme-text-muted)]">현재가</p>
                    <p className="text-xl font-arcade text-[var(--theme-text-primary)]">
                      {formatKRW(auction.currentPrice)}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-extrabold text-[var(--theme-text-muted)]">
                      다음 입찰가
                    </p>
                    <p className="theme-price text-2xl font-arcade">{formatKRW(nextBidPrice)}</p>
                  </div>
                </div>

                {stepPickerOpen && (
                  <div className="mb-3 rounded-2xl border-[3px] border-[var(--theme-surface-border)] bg-white p-3.5 shadow-[0_5px_0_var(--theme-surface-border)]">
                    {renderStepPickerContent()}
                  </div>
                )}

                <div className="flex items-stretch gap-2.5">
                  <button
                    type="button"
                    onClick={() => setStepPickerOpen((prev) => !prev)}
                    className="theme-icon-btn flex shrink-0 flex-col items-center justify-center px-3.5 py-2 cursor-pointer"
                  >
                    <span className="inline-flex items-center gap-0.5 text-[11px] font-black text-[var(--theme-text-muted)]">
                      입찰 단위
                      {stepPickerOpen ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
                    </span>
                    <span className="theme-price text-base font-arcade leading-tight">
                      +{formatKRW(activeIncrement)}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={handleBid}
                    className="theme-cta-btn flex-1 flex items-center justify-center gap-2 py-3.5 px-3 text-lg font-arcade cursor-pointer"
                  >
                    <img
                      src="/assets/icons/a1-auction.png"
                      alt=""
                      className="h-8 w-8 shrink-0 object-contain drop-shadow-[0_2px_2px_rgba(22,27,71,0.28)]"
                    />
                    <span>입찰하기 ({formatKRW(nextBidPrice)})</span>
                  </button>
                </div>
              </section>

              {/* 실시간 응원톡 */}
              <section className="theme-card p-4 sm:p-5 flex flex-col">
                <h2 className="mb-3 flex items-center gap-2 text-xl font-arcade text-[var(--theme-text-primary)]">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl border-2 border-[var(--theme-surface-border)] bg-sky-400 text-white">
                    <MessageCircle size={17} strokeWidth={2.6} />
                  </span>
                  실시간 응원톡
                </h2>

                <div className="flex flex-col gap-2.5 max-h-64 overflow-y-auto pr-1 mb-4">
                  {auction.cheers.length === 0 ? (
                    <p className="py-4 text-center text-xs font-bold text-[var(--theme-text-muted)]">
                      첫 번째 응원 메시지를 남겨보세요!
                    </p>
                  ) : (
                    auction.cheers.map((cheer) => (
                      <div key={cheer.id} className="flex items-center gap-2.5 text-sm">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border-2 border-[var(--theme-surface-border)] bg-amber-100 text-sm">
                          {cheer.avatarEmoji}
                        </span>
                        <span className="shrink-0 font-arcade text-base text-[var(--theme-text-primary)]">
                          {cheer.author}
                        </span>
                        <span className="rounded-2xl border-2 border-[var(--theme-surface-border)] bg-sky-100 px-3 py-1 font-bold text-slate-900">
                          {cheer.message}
                        </span>
                      </div>
                    ))
                  )}
                </div>

                <form onSubmit={handleCheerSubmit} className="flex items-center gap-2">
                  <input
                    type="text"
                    value={cheerInput}
                    onChange={(e) => setCheerInput(e.target.value)}
                    placeholder="한마디 남기기"
                    className="flex-1 rounded-2xl border-[3px] border-[var(--theme-surface-border)] bg-white px-4 py-2.5 text-sm font-bold text-[var(--theme-text-primary)] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="theme-secondary-btn inline-flex h-11 w-11 shrink-0 items-center justify-center cursor-pointer"
                    aria-label="응원 메시지 전송"
                  >
                    <Send size={18} strokeWidth={2.6} />
                  </button>
                </form>
              </section>
            </>
          )}
        </div>
      </div>

      {/* 모바일/태블릿 하단 고정 아케이드 입찰 바 */}
      {!isEnded && (
        <>
          {stepPickerOpen && (
            <div
              className="fixed inset-0 z-30 bg-slate-950/35 lg:hidden"
              onClick={() => setStepPickerOpen(false)}
            />
          )}

          <div className="fixed bottom-0 left-0 right-0 z-40 lg:hidden px-3 pb-[max(0.85rem,env(safe-area-inset-bottom))] pt-2">
            <div className="mx-auto max-w-[540px] flex flex-col gap-2.5">
              {/* 입찰 단위 선택 팝오버 */}
              {stepPickerOpen && (
                <div className="theme-card p-4">{renderStepPickerContent()}</div>
              )}

              {/* 하단 고정 바 */}
              <div className="theme-card flex items-stretch justify-between gap-2.5 px-3 py-2.5">
                <button
                  type="button"
                  onClick={() => setStepPickerOpen((prev) => !prev)}
                  className="theme-icon-btn flex shrink-0 flex-col items-center justify-center px-3 py-1.5 cursor-pointer"
                >
                  <span className="inline-flex items-center gap-0.5 text-[11px] font-black text-[var(--theme-text-muted)]">
                    입찰 단위
                    {stepPickerOpen ? <ChevronDown size={13} /> : <ChevronUp size={13} />}
                  </span>
                  <span className="theme-price text-base font-arcade leading-tight">
                    +{formatKRW(activeIncrement)}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={handleBid}
                  className="theme-cta-btn flex-1 flex items-center justify-center gap-2 py-2.5 px-3 text-base sm:text-lg font-arcade cursor-pointer"
                >
                  <img
                    src="/assets/icons/a1-auction.png"
                    alt=""
                    className="h-8 w-8 shrink-0 object-contain drop-shadow-[0_2px_2px_rgba(22,27,71,0.28)]"
                  />
                  <span>입찰하기 ({formatKRW(nextBidPrice)})</span>
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </AppLayout>
  );
}
