import { ChevronRight } from 'lucide-react';
import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppLayout } from '@/components/layout/AppLayout';
import { useAuction } from '@/context/AuctionContext';
import type { DealStatus } from '@/types/auction';
import { formatKRW } from '@/utils/format';

export const DEAL_STATUS_STEPS: {
  status: Exclude<DealStatus, 'completed'>;
  label: string;
  shortLabel: string;
  badgeClass: string;
}[] = [
  {
    status: 'awaiting_payment',
    label: '입금 대기',
    shortLabel: '입금대기',
    badgeClass: 'bg-amber-300 text-slate-900',
  },
  {
    status: 'checking_payment',
    label: '입금 확인 중',
    shortLabel: '입금확인',
    badgeClass: 'bg-sky-300 text-slate-900',
  },
  {
    status: 'preparing',
    label: '상품 준비 중',
    shortLabel: '상품준비',
    badgeClass: 'bg-violet-300 text-slate-900',
  },
  {
    status: 'shipping',
    label: '배송 중',
    shortLabel: '배송중',
    badgeClass: 'bg-emerald-300 text-slate-900',
  },
  {
    status: 'delivered',
    label: '배송 완료',
    shortLabel: '배송완료',
    badgeClass: 'bg-pink-400 text-white',
  },
];

const STATUS_META: Record<DealStatus, { label: string; order: number; badgeClass: string }> = {
  awaiting_payment: { label: '입금 대기', order: 0, badgeClass: 'bg-amber-300 text-slate-900' },
  checking_payment: { label: '입금 확인 중', order: 1, badgeClass: 'bg-sky-300 text-slate-900' },
  preparing: { label: '상품 준비 중', order: 2, badgeClass: 'bg-violet-300 text-slate-900' },
  shipping: { label: '배송 중', order: 3, badgeClass: 'bg-emerald-300 text-slate-900' },
  delivered: { label: '배송 완료', order: 4, badgeClass: 'bg-pink-400 text-white' },
  completed: { label: '거래 완료', order: 5, badgeClass: 'bg-slate-200 text-slate-700' },
};

export function DealsListPage() {
  const navigate = useNavigate();
  const { deals } = useAuction();

  const sortedDeals = useMemo(() => {
    return [...deals].sort((a, b) => STATUS_META[a.status].order - STATUS_META[b.status].order);
  }, [deals]);

  return (
    <AppLayout sectionLabel="내 정보" showBackButton>
      <div className="mx-auto max-w-[820px]">
        {/* 상단 타이틀 필 */}
        <div className="mb-4 flex justify-center">
          <div className="theme-cta-btn px-9 py-2 text-lg sm:text-2xl font-arcade">
            진행 중인 거래
          </div>
        </div>

        {/* 5단계 거래 진행 안내 바 */}
        <div className="theme-card mb-5 px-2.5 py-3">
          <div className="grid grid-cols-5 gap-1 text-center">
            {DEAL_STATUS_STEPS.map((step, idx) => (
              <div key={step.status} className="flex flex-col items-center gap-1">
                <span
                  className={`inline-flex h-6 w-6 items-center justify-center rounded-full border-2 border-[var(--theme-surface-border)] text-xs font-arcade ${step.badgeClass}`}
                >
                  {idx + 1}
                </span>
                <span className="text-[10px] sm:text-xs font-arcade text-[var(--theme-text-primary)] leading-tight">
                  <span className="sm:hidden">{step.shortLabel}</span>
                  <span className="hidden sm:inline">{step.label}</span>
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          {sortedDeals.map((deal) => {
            const meta = STATUS_META[deal.status];
            return (
              <article
                key={deal.id}
                onClick={() => navigate(`/deals/${deal.id}`)}
                className="theme-card theme-card-interactive flex items-center gap-4 p-4 cursor-pointer"
              >
                <img
                  src={deal.thumbnail}
                  alt={deal.title}
                  className="h-24 w-24 sm:h-28 sm:w-28 shrink-0 rounded-2xl border-[3px] border-[var(--theme-surface-border)] object-cover shadow-[0_4px_0_var(--theme-surface-border)]"
                />
                <div className="min-w-0 flex-1">
                  <h2 className="truncate text-xl font-arcade text-[var(--theme-text-primary)]">
                    {deal.title}
                  </h2>
                  <div className="mt-1.5 flex items-baseline gap-1.5">
                    <span className="text-xs font-extrabold text-[var(--theme-text-secondary)]">
                      낙찰가
                    </span>
                    <span className="theme-price text-2xl font-arcade">
                      {formatKRW(deal.winningPrice)}
                    </span>
                  </div>
                  <div className="mt-2.5 flex flex-wrap items-center gap-1.5 border-t-2 border-dashed border-[var(--theme-surface-border)]/15 pt-2">
                    <span
                      className={`inline-flex items-center rounded-full border-2 border-[var(--theme-surface-border)] px-3 py-0.5 text-xs font-arcade ${meta.badgeClass}`}
                    >
                      {meta.label}
                    </span>
                    {deal.status === 'delivered' && deal.purchaseConfirmed && (
                      <span className="inline-flex items-center rounded-full border-2 border-[var(--theme-surface-border)] bg-emerald-300 px-2.5 py-0.5 text-[11px] font-arcade text-slate-900">
                        구매확정
                      </span>
                    )}
                  </div>
                </div>
                <ChevronRight
                  size={22}
                  strokeWidth={2.8}
                  className="shrink-0 text-[var(--theme-text-primary)]"
                />
              </article>
            );
          })}
        </div>
      </div>
    </AppLayout>
  );
}
