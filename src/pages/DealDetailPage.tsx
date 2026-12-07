import {
  Check,
  CheckCircle2,
  Copy,
  Hourglass,
  Landmark,
  MapPin,
  Package,
  PackageCheck,
  PenLine,
  Truck,
  User,
} from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { AppLayout } from '@/components/layout/AppLayout';
import { SITE_CONFIG } from '@/config/site.config';
import { useAuction } from '@/context/AuctionContext';
import { DEAL_STATUS_STEPS } from '@/pages/DealsListPage';
import type { DealStatus } from '@/types/auction';
import { formatKRW } from '@/utils/format';

const STATUS_INDEX: Record<DealStatus, number> = {
  awaiting_payment: 0,
  checking_payment: 1,
  preparing: 2,
  shipping: 3,
  delivered: 4,
  completed: 5,
};

const STATUS_LABEL: Record<DealStatus, string> = {
  awaiting_payment: '입금 대기',
  checking_payment: '입금 확인 중',
  preparing: '상품 준비 중',
  shipping: '배송 중',
  delivered: '배송 완료',
  completed: '거래 완료',
};

export function DealDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { deals, addresses, submitDealPayment, confirmDealReceipt } = useAuction();
  const [copied, setCopied] = useState(false);

  const deal = deals.find((d) => d.id === id) ?? deals[0];
  const selectedAddress =
    (deal?.shippingAddressId
      ? addresses.find((a) => a.id === deal.shippingAddressId)
      : undefined) ??
    addresses.find((a) => a.isDefault) ??
    addresses[0] ??
    null;

  const [depositorInput, setDepositorInput] = useState(deal?.depositorName ?? '');
  const [bannerMsg, setBannerMsg] = useState<string | null>(null);

  useEffect(() => {
    if (deal) {
      setDepositorInput(deal.depositorName);
    }
  }, [deal?.id, deal?.depositorName]);

  if (!deal) return null;

  const currentStepIdx = STATUS_INDEX[deal.status];
  const isAwaitingPayment = deal.status === 'awaiting_payment';
  const isDelivered = deal.status === 'delivered';
  const canChangeAddress =
    deal.status === 'awaiting_payment' || deal.status === 'checking_payment';
  const showDepositorInfo =
    deal.status === 'awaiting_payment' || deal.status === 'checking_payment';

  const handleConfirmPayment = (e: FormEvent) => {
    e.preventDefault();
    const ok = submitDealPayment(deal.id, depositorInput);
    if (ok) {
      setBannerMsg('입금 완료가 접수되었습니다! 입금 확인 중 단계로 전환되었어요.');
      window.setTimeout(() => setBannerMsg(null), 3500);
    }
  };

  const handleConfirmReceipt = () => {
    confirmDealReceipt(deal.id);
    setBannerMsg('구매 확정이 완료되었습니다! 예쁜 풍란과 행복한 난실 생활 되세요 🌱');
    window.setTimeout(() => setBannerMsg(null), 3500);
  };

  const copyAccount = async () => {
    try {
      await navigator.clipboard.writeText(deal.accountNumber);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  const StatusIcon =
    deal.status === 'delivered'
      ? PackageCheck
      : deal.status === 'shipping'
        ? Truck
        : deal.status === 'preparing'
          ? Package
          : Hourglass;

  return (
    <AppLayout sectionLabel="거래 상세" showBackButton hideBottomNav>
      <div className="mx-auto max-w-[680px] flex flex-col gap-3.5 sm:gap-5">
        {bannerMsg && (
          <div className="rounded-2xl border-[3px] border-[var(--theme-surface-border)] bg-gradient-to-r from-emerald-400 to-teal-500 px-4 py-3 text-center text-sm sm:text-base font-arcade text-white shadow-[0_5px_0_var(--theme-surface-border)]">
            {bannerMsg}
          </div>
        )}

        {/* 거래 요약 카드 (모바일 컴팩트 가로 배치 / 웹 여유로운 배치) */}
        <section className="theme-card p-3.5 sm:p-5">
          <div className="mb-2.5 sm:mb-4 flex items-center justify-between gap-2">
            <h1 className="text-base sm:text-xl font-arcade text-[var(--theme-text-primary)]">
              거래 상세
            </h1>
            <span className="theme-cta-btn inline-flex items-center gap-1.5 px-3 py-1 sm:px-4 sm:py-1.5 text-xs sm:text-sm font-arcade">
              <StatusIcon size={14} strokeWidth={2.6} />
              {STATUS_LABEL[deal.status]}
            </span>
          </div>

          <div className="flex flex-row items-center gap-3.5 sm:gap-5">
            <img
              src={deal.thumbnail}
              alt={deal.title}
              className="h-20 w-20 sm:h-28 sm:w-32 shrink-0 rounded-2xl border-[3px] border-[var(--theme-surface-border)] object-cover shadow-[0_4px_0_var(--theme-surface-border)]"
            />
            <div className="min-w-0 flex-1">
              <p className="truncate text-lg sm:text-2xl font-arcade text-[var(--theme-text-primary)]">
                {deal.title}
              </p>
              <div className="mt-1 flex items-baseline gap-1.5 sm:gap-2">
                <span className="text-xs sm:text-sm font-extrabold text-[var(--theme-text-secondary)]">
                  낙찰가
                </span>
                <span className="theme-price text-xl sm:text-3xl font-arcade">
                  {formatKRW(deal.winningPrice)}
                </span>
              </div>
              {isDelivered && deal.deliveredAt && (
                <p className="mt-1 text-[11px] sm:text-xs font-extrabold text-emerald-700">
                  수령 완료 · {deal.deliveredAt}
                </p>
              )}
            </div>
          </div>

          {/* 5단계 컴팩트 진행 스텝 바 */}
          <div className="mt-3 sm:mt-4 border-t-2 border-dashed border-[var(--theme-surface-border)]/15 pt-3 sm:pt-4">
            <div className="grid grid-cols-5 gap-1 sm:gap-2 text-center">
              {DEAL_STATUS_STEPS.map((step, idx) => {
                const reached = idx <= currentStepIdx;
                const isCurrent = idx === currentStepIdx;
                return (
                  <div key={step.status} className="flex flex-col items-center gap-1">
                    <span
                      className={`inline-flex h-6 w-6 sm:h-8 sm:w-8 items-center justify-center rounded-full border-2 border-[var(--theme-surface-border)] text-[11px] sm:text-xs font-arcade transition ${
                        isCurrent
                          ? `${step.badgeClass} scale-105 shadow-[0_2px_0_var(--theme-surface-border)]`
                          : reached
                            ? 'bg-emerald-400 text-slate-900'
                            : 'bg-slate-100 text-slate-400'
                      }`}
                    >
                      {idx < currentStepIdx || (isDelivered && deal.purchaseConfirmed) ? (
                        <Check size={12} strokeWidth={3} />
                      ) : (
                        idx + 1
                      )}
                    </span>
                    <span
                      className={`text-[10px] sm:text-xs font-arcade leading-tight ${
                        isCurrent
                          ? 'text-[var(--theme-text-primary)]'
                          : reached
                            ? 'text-[var(--theme-text-secondary)]'
                            : 'text-[var(--theme-text-muted)]'
                      }`}
                    >
                      <span className="sm:hidden">{step.shortLabel}</span>
                      <span className="hidden sm:inline">{step.label}</span>
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 입금 확인 중 가이드 안내 카드 */}
        {deal.status === 'checking_payment' && (
          <section className="theme-card p-4 sm:p-5">
            <div className="flex items-start gap-3.5 rounded-2xl border-2 border-[var(--theme-surface-border)] bg-sky-100/90 p-3.5 sm:p-4">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border-2 border-[var(--theme-surface-border)] bg-sky-400 text-white shadow-[0_2px_0_var(--theme-surface-border)]">
                <Hourglass size={20} strokeWidth={2.6} />
              </span>
              <div className="min-w-0">
                <p className="text-base sm:text-lg font-arcade text-[var(--theme-text-primary)]">
                  입금 확인 중입니다
                </p>
                <p className="mt-1 text-sm font-bold leading-relaxed text-[var(--theme-text-secondary)]">
                  고객님의 입금정보를 확인하고 있습니다. 확인 후 상품을 준비합니다.
                </p>
              </div>
            </div>
          </section>
        )}

        {/* 배송 완료 전용 안내 및 구매 확정 카드 */}
        {isDelivered && (
          <section className="theme-card theme-card-won p-4 sm:p-5 flex flex-col gap-3.5">
            <div className="flex items-start gap-3.5 rounded-2xl border-2 border-[var(--theme-surface-border)] bg-white/85 p-3.5 sm:p-4">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border-2 border-[var(--theme-surface-border)] bg-pink-500 text-white shadow-[0_2px_0_var(--theme-surface-border)]">
                <PackageCheck size={20} strokeWidth={2.6} />
              </span>
              <div className="min-w-0">
                <p className="text-base sm:text-lg font-arcade text-[var(--theme-text-primary)]">
                  {deal.purchaseConfirmed
                    ? '거래가 모두 완료되었어요!'
                    : '배송이 안전하게 완료 되었습니다!'}
                </p>
                {deal.purchaseConfirmed ? (
                  <p className="mt-1 text-sm font-bold leading-relaxed text-[var(--theme-text-secondary)]">
                    구매 확정이 완료되었습니다. 커뮤니티에 멋진 풍란 사진도 자랑해 보세요!
                  </p>
                ) : (
                  <ul className="mt-1.5 space-y-1 text-xs sm:text-sm font-bold leading-relaxed text-[var(--theme-text-secondary)]">
                    <li>- 물품을 정상적으로 받으셨을 경우 구매확정 버튼을 눌러주세요.</li>
                    <li>- 배송완료 7일 후에 자동으로 구매확정이 됩니다.</li>
                  </ul>
                )}
              </div>
            </div>

            {deal.courierName && (
              <div className="theme-subtle-box flex flex-wrap items-center justify-between gap-2 rounded-2xl px-4 py-3 text-sm font-bold">
                <span className="text-[var(--theme-text-secondary)]">배송 완료 정보</span>
                <span className="font-arcade text-sm sm:text-base text-[var(--theme-text-primary)] tabular-nums">
                  {deal.courierName} · {deal.trackingNumber}
                </span>
              </div>
            )}

            {deal.purchaseConfirmed ? (
              <button
                type="button"
                onClick={() => navigate('/community/write')}
                className="theme-secondary-btn w-full flex items-center justify-center gap-2 py-3.5 text-base sm:text-lg font-arcade cursor-pointer"
              >
                <PenLine size={19} strokeWidth={2.6} />
                커뮤니티에 풍란 자랑하기
              </button>
            ) : (
              <button
                type="button"
                onClick={handleConfirmReceipt}
                className="theme-cta-btn w-full flex items-center justify-center gap-2 py-3.5 text-lg sm:text-xl font-arcade cursor-pointer"
              >
                <CheckCircle2 size={21} strokeWidth={2.6} />
                상품 잘 받았어요 (구매 확정)
              </button>
            )}
          </section>
        )}

        {/* 배송 정보 (상품 준비 중 / 배송 중) */}
        {(deal.status === 'preparing' || deal.status === 'shipping') && (
          <section className="theme-card p-4 sm:p-5">
            <h2 className="mb-3 flex items-center gap-2 text-lg sm:text-xl font-arcade text-[var(--theme-text-primary)]">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl border-2 border-[var(--theme-surface-border)] bg-emerald-400 text-slate-900">
                <Truck size={18} strokeWidth={2.6} />
              </span>
              배송 안내
            </h2>
            <div className="flex flex-col gap-2.5 text-sm sm:text-base font-bold">
              <div className="theme-subtle-box flex items-center justify-between gap-2 rounded-2xl px-4 py-3">
                <span className="text-[var(--theme-text-secondary)] shrink-0">진행 상태</span>
                <span className="font-arcade text-sm sm:text-base text-right text-[var(--theme-text-primary)]">
                  {deal.status === 'preparing'
                    ? '안전 포장 및 발송 준비 중입니다'
                    : '택배사로 인계되어 배송 중입니다'}
                </span>
              </div>
              {deal.courierName && (
                <div className="theme-subtle-box flex items-center justify-between gap-2 rounded-2xl px-4 py-3">
                  <span className="text-[var(--theme-text-secondary)] shrink-0">택배사 / 운송장</span>
                  <span className="font-arcade text-sm sm:text-base text-[var(--theme-text-primary)] tabular-nums">
                    {deal.courierName} · {deal.trackingNumber}
                  </span>
                </div>
              )}
            </div>
          </section>
        )}

        {/* 배송받을 주소 카드 */}
        <section className="theme-card p-4 sm:p-5">
          <div className="mb-3 flex items-center justify-between gap-2">
            <h2 className="flex items-center gap-2 text-lg sm:text-xl font-arcade text-[var(--theme-text-primary)]">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl border-2 border-[var(--theme-surface-border)] bg-emerald-400 text-slate-900">
                <MapPin size={18} strokeWidth={2.6} />
              </span>
              {isDelivered ? '배송 완료된 주소' : '배송받을 주소'}
            </h2>
            {canChangeAddress ? (
              <button
                type="button"
                onClick={() => navigate(`/deals/${deal.id}/address`)}
                className="theme-icon-btn px-3 py-1.5 text-xs font-arcade cursor-pointer"
              >
                배송지 변경
              </button>
            ) : (
              <span className="rounded-full border-2 border-[var(--theme-surface-border)]/30 bg-slate-100 px-3 py-1 text-xs font-extrabold text-slate-500">
                {isDelivered ? '배송 완료' : '배송지 변경 불가'}
              </span>
            )}
          </div>

          {selectedAddress ? (
            <div className="theme-subtle-box rounded-2xl p-3.5 sm:p-4 text-sm sm:text-base font-bold space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-arcade text-base text-[var(--theme-text-primary)]">
                  {selectedAddress.label}
                </span>
                {selectedAddress.isDefault && (
                  <span className="rounded-full border-2 border-[var(--theme-surface-border)] bg-emerald-300 px-2 py-0.5 text-[11px] font-arcade text-slate-900">
                    기본 배송지
                  </span>
                )}
              </div>
              <p className="text-[var(--theme-text-primary)]">
                {selectedAddress.recipient} · {selectedAddress.phone}
              </p>
              <p className="text-[var(--theme-text-secondary)]">
                ({selectedAddress.zipCode}) {selectedAddress.address} {selectedAddress.detailAddress}
              </p>
            </div>
          ) : (
            <div className="theme-subtle-box rounded-2xl p-4 text-center">
              <p className="text-sm font-bold text-[var(--theme-text-secondary)]">
                등록된 배송지가 없습니다.
              </p>
              <button
                type="button"
                onClick={() => navigate(`/deals/${deal.id}/address`)}
                className="theme-cta-btn mt-2.5 px-4 py-2 text-xs font-arcade cursor-pointer"
              >
                배송지 선택 / 등록하기
              </button>
            </div>
          )}
        </section>

        {/* 입금 안내 카드 (입금 대기 상태에서만 표시) */}
        {isAwaitingPayment && (
          <section className="theme-card p-4 sm:p-5">
            <h2 className="mb-3 flex items-center gap-2 text-lg sm:text-xl font-arcade text-[var(--theme-text-primary)]">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl border-2 border-[var(--theme-surface-border)] bg-amber-300 text-slate-900">
                <Landmark size={18} strokeWidth={2.6} />
              </span>
              입금 안내
            </h2>

            <div className="flex flex-col gap-2 text-sm sm:text-base font-bold">
              <div className="theme-subtle-box flex items-center justify-between rounded-2xl px-4 py-2.5 sm:py-3">
                <span className="text-[var(--theme-text-secondary)]">입금 금액</span>
                <span className="theme-price text-lg sm:text-xl font-arcade">
                  {formatKRW(deal.winningPrice)}
                </span>
              </div>

              <div className="theme-subtle-box flex items-center justify-between rounded-2xl px-4 py-2.5 sm:py-3">
                <span className="text-[var(--theme-text-secondary)]">은행</span>
                <span className="font-arcade text-base sm:text-lg text-[var(--theme-text-primary)]">
                  {deal.bankName}
                </span>
              </div>

              <div className="theme-subtle-box flex items-center justify-between gap-2 rounded-2xl px-4 py-2">
                <span className="text-[var(--theme-text-secondary)] shrink-0">계좌번호</span>
                <div className="flex items-center gap-2">
                  <span className="font-arcade text-base sm:text-lg text-[var(--theme-text-primary)] tabular-nums">
                    {deal.accountNumber}
                  </span>
                  <button
                    type="button"
                    onClick={copyAccount}
                    className="theme-icon-btn inline-flex items-center gap-1 px-3 py-1.5 text-xs font-arcade cursor-pointer"
                  >
                    {copied ? <Check size={14} className="text-emerald-600" /> : <Copy size={14} />}
                    {copied ? '복사됨!' : '복사'}
                  </button>
                </div>
              </div>

              <div className="theme-subtle-box flex items-center justify-between rounded-2xl px-4 py-2.5 sm:py-3">
                <span className="text-[var(--theme-text-secondary)]">예금주</span>
                <span className="font-arcade text-base sm:text-lg text-[var(--theme-text-primary)]">
                  {deal.accountHolder}
                </span>
              </div>
            </div>
          </section>
        )}

        {/* 입금자 정보 카드 (입금 대기 / 입금 확인 중 상태에서만 표시) */}
        {showDepositorInfo && (
          <section className="theme-card p-4 sm:p-5">
            <h2 className="mb-3 flex items-center gap-2 text-lg sm:text-xl font-arcade text-[var(--theme-text-primary)]">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl border-2 border-[var(--theme-surface-border)] bg-sky-400 text-white">
                <User size={18} strokeWidth={2.6} />
              </span>
              입금자 정보
            </h2>

            {isAwaitingPayment ? (
              <form onSubmit={handleConfirmPayment} className="flex flex-col gap-3">
                <label className="flex flex-col gap-1.5">
                  <span className="text-sm font-extrabold text-[var(--theme-text-secondary)]">
                    입금자명
                  </span>
                  <input
                    type="text"
                    value={depositorInput}
                    onChange={(e) => setDepositorInput(e.target.value)}
                    placeholder="실제 입금하신 분 성함을 입력해 주세요"
                    required
                    className="w-full rounded-2xl border-[3px] border-[var(--theme-surface-border)] bg-white px-4 py-2.5 sm:py-3 text-base font-arcade text-[var(--theme-text-primary)] focus:outline-none"
                  />
                </label>

                <button
                  type="submit"
                  className="theme-cta-btn w-full flex items-center justify-center gap-2 py-3.5 sm:py-4 text-lg sm:text-xl font-arcade cursor-pointer"
                >
                  <CheckCircle2 size={21} strokeWidth={2.6} />
                  입금 했어요!
                </button>
              </form>
            ) : (
              <div className="theme-subtle-box flex items-center justify-between rounded-2xl px-4 py-3 text-sm sm:text-base font-bold">
                <span className="text-[var(--theme-text-secondary)]">입금자명</span>
                <span className="font-arcade text-lg text-[var(--theme-text-primary)]">
                  {deal.depositorName}
                </span>
              </div>
            )}
          </section>
        )}

        {isAwaitingPayment && (
          <div className="flex justify-center">
            <span className="rounded-full bg-slate-950/45 px-4 py-1.5 text-xs font-bold text-white backdrop-blur-xs">
              {SITE_CONFIG.bankAccount.noticeText}
            </span>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
