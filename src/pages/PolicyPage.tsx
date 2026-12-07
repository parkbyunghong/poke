import { Building2, Calendar, FileText, RotateCcw, ShieldCheck } from 'lucide-react';
import { AppLayout } from '@/components/layout/AppLayout';
import { POLICY_DOCUMENTS } from '@/data/policies';

interface PolicyPageProps {
  type: 'terms' | 'privacy' | 'refund';
}

const ICON_META = {
  terms: { icon: FileText, iconBg: 'bg-amber-300 text-slate-900' },
  privacy: { icon: ShieldCheck, iconBg: 'bg-emerald-400 text-slate-900' },
  refund: { icon: RotateCcw, iconBg: 'bg-sky-300 text-slate-900' },
} as const;

export function PolicyPage({ type }: PolicyPageProps) {
  const doc = POLICY_DOCUMENTS[type];
  const { icon: Icon, iconBg } = ICON_META[type];

  return (
    <AppLayout sectionLabel={doc.title} showBackButton hideBottomNav>
      <div className="mx-auto max-w-[800px]">
        <article className="theme-card p-5 sm:p-7 flex flex-col gap-5">
          {/* 헤더 */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-dashed border-[var(--theme-surface-border)]/20 pb-4">
            <div className="flex items-center gap-3">
              <span
                className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border-[2.5px] border-[var(--theme-surface-border)] shadow-[0_3px_0_var(--theme-surface-border)] ${iconBg}`}
              >
                <Icon size={21} strokeWidth={2.6} />
              </span>
              <div>
                <h1 className="text-xl sm:text-2xl font-arcade text-[var(--theme-text-primary)]">
                  {doc.title}
                </h1>
                <p className="text-xs font-extrabold text-[var(--theme-text-muted)]">
                  {doc.subtitle}
                </p>
              </div>
            </div>

            {doc.effectiveDate && (
              <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-[var(--theme-surface-border)] bg-[var(--theme-surface-subtle)] px-3 py-1 text-xs font-arcade text-[var(--theme-text-primary)]">
                <Calendar size={13} />
                시행일 {doc.effectiveDate}
              </span>
            )}
          </div>

          {/* 조항 본문 */}
          <div className="flex flex-col gap-3.5">
            {doc.sections.map((sec) => (
              <section key={sec.heading} className="theme-subtle-box rounded-2xl p-4 sm:p-5">
                <h2 className="text-base sm:text-lg font-arcade text-[var(--theme-text-primary)]">
                  {sec.heading}
                </h2>
                <div className="mt-2 space-y-2.5">
                  {sec.paragraphs.map((paragraph, idx) => (
                    <p
                      key={idx}
                      className="text-sm leading-relaxed font-medium text-[var(--theme-text-secondary)] whitespace-pre-line"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </section>
            ))}
          </div>

          {/* 운영자 및 연락처 */}
          {doc.operatorInfo && doc.operatorInfo.length > 0 && (
            <section className="rounded-2xl border-[2.5px] border-[var(--theme-surface-border)] bg-white/90 p-4 sm:p-5">
              <h2 className="mb-3 flex items-center gap-2 text-base sm:text-lg font-arcade text-[var(--theme-text-primary)]">
                <Building2 size={18} strokeWidth={2.5} />
                운영자 및 연락처
              </h2>
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
                {doc.operatorInfo.map((row) => (
                  <div
                    key={row.label}
                    className="theme-subtle-box rounded-xl px-3.5 py-2.5 flex flex-col gap-0.5"
                  >
                    <dt className="text-xs font-extrabold text-[var(--theme-text-muted)]">
                      {row.label}
                    </dt>
                    <dd className="font-bold text-[var(--theme-text-primary)]">{row.value}</dd>
                  </div>
                ))}
              </dl>
            </section>
          )}
        </article>
      </div>
    </AppLayout>
  );
}
