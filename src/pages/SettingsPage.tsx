import { Bell, Image, Palette, RotateCcw } from 'lucide-react';
import { AppLayout } from '@/components/layout/AppLayout';
import { THEME_PRESETS, type ThemePresetId } from '@/config/theme.config';
import { useAuction } from '@/context/AuctionContext';
import { useTheme } from '@/context/ThemeContext';

export function SettingsPage() {
  const { presetId, theme, overrides, setPresetId, updateOverrides, resetTheme } = useTheme();
  const { notifications, updateNotificationPref } = useAuction();

  const presetList = Object.values(THEME_PRESETS);

  return (
    <AppLayout sectionLabel="앱 설정" showBackButton>
      <div className="mx-auto max-w-[840px] flex flex-col gap-5">
        {/* 1. 테마 프리셋 선택 */}
        <section className="theme-card p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <h1 className="flex items-center gap-2 text-xl font-arcade text-[var(--theme-text-primary)]">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl border-2 border-[var(--theme-surface-border)] bg-pink-500 text-white">
                <Palette size={17} strokeWidth={2.6} />
              </span>
              디자인 테마 프리셋
            </h1>
            <button
              type="button"
              onClick={resetTheme}
              className="theme-icon-btn inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-arcade cursor-pointer"
            >
              <RotateCcw size={14} />
              기본값 복원
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {presetList.map((preset) => {
              const selected = presetId === preset.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => setPresetId(preset.id as ThemePresetId)}
                  className={`rounded-2xl border-[3px] p-3 text-left transition cursor-pointer ${
                    selected
                      ? 'border-[var(--theme-surface-border)] bg-amber-100 shadow-[0_4px_0_var(--theme-surface-border)] -translate-y-0.5'
                      : 'border-[var(--theme-surface-border)]/40 bg-white hover:bg-slate-50'
                  }`}
                >
                  <div
                    className="mb-2.5 h-12 w-full rounded-xl border-2 border-[var(--theme-surface-border)] bg-cover bg-center"
                    style={{
                      background: preset.background.pageBackground,
                      backgroundImage: preset.background.pageBackgroundImage
                        ? `url("${preset.background.pageBackgroundImage}")`
                        : preset.background.pageBackground,
                    }}
                  />
                  <p className="text-sm font-arcade text-[var(--theme-text-primary)]">
                    {preset.name}
                  </p>
                  <p className="mt-1 text-[11px] font-medium text-[var(--theme-text-muted)] leading-snug">
                    {preset.description}
                  </p>
                </button>
              );
            })}
          </div>
        </section>

        {/* 2. 배경 및 세부 디자인 실시간 수정 */}
        <section className="theme-card p-5">
          <h2 className="mb-1.5 flex items-center gap-2 text-xl font-arcade text-[var(--theme-text-primary)]">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl border-2 border-[var(--theme-surface-border)] bg-sky-400 text-white">
              <Image size={17} strokeWidth={2.6} />
            </span>
            배경 · 세부 디자인 커스터마이즈
          </h2>
          <p className="mb-4 text-xs font-bold text-[var(--theme-text-muted)]">
            현재 기본 배경 이미지는{' '}
            <code className="rounded bg-slate-100 px-1.5 py-0.5 text-[var(--theme-text-primary)]">
              /assets/theme/greenhouse-bg.jpg
            </code>{' '}
            이며, 아래 입력칸이나{' '}
            <code className="rounded bg-slate-100 px-1.5 py-0.5 text-[var(--theme-text-primary)]">
              src/config/theme.config.ts
            </code>
            에서 언제든 교체할 수 있습니다.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <label className="flex flex-col gap-1.5 text-sm font-extrabold">
              <span>전체 배경 이미지 URL / 경로</span>
              <input
                type="text"
                value={overrides.pageBackgroundImage ?? theme.background.pageBackgroundImage}
                onChange={(e) => updateOverrides({ pageBackgroundImage: e.target.value })}
                placeholder="예: /assets/theme/greenhouse-bg.jpg"
                className="rounded-2xl border-[2.5px] border-[var(--theme-surface-border)] bg-white px-3.5 py-2 text-sm font-bold focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-1.5 text-sm font-extrabold">
              <span>상단 헤더 배너 이미지 URL / 경로</span>
              <input
                type="text"
                value={overrides.headerBackgroundImage ?? theme.background.headerBackgroundImage}
                onChange={(e) => updateOverrides({ headerBackgroundImage: e.target.value })}
                placeholder="예: /assets/theme/header-banner.png"
                className="rounded-2xl border-[2.5px] border-[var(--theme-surface-border)] bg-white px-3.5 py-2 text-sm font-bold focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-1.5 text-sm font-extrabold">
              <span>전체 배경 CSS (이미지 비울 때 적용)</span>
              <input
                type="text"
                value={overrides.pageBackground ?? theme.background.pageBackground}
                onChange={(e) => updateOverrides({ pageBackground: e.target.value })}
                className="rounded-2xl border-[2.5px] border-[var(--theme-surface-border)] bg-white px-3.5 py-2 text-sm font-bold focus:outline-none"
              />
            </label>

            <div className="grid grid-cols-2 gap-3">
              <label className="flex flex-col gap-1.5 text-sm font-extrabold">
                <span>가격 포인트 컬러</span>
                <div className="flex items-center gap-2 rounded-2xl border-[2.5px] border-[var(--theme-surface-border)] bg-white px-2.5 py-1.5">
                  <input
                    type="color"
                    value={overrides.priceAccent ?? theme.colors.priceAccent}
                    onChange={(e) => updateOverrides({ priceAccent: e.target.value })}
                    className="h-7 w-10 cursor-pointer border-0 bg-transparent"
                  />
                  <span className="text-xs font-mono font-bold">
                    {overrides.priceAccent ?? theme.colors.priceAccent}
                  </span>
                </div>
              </label>

              <label className="flex flex-col gap-1.5 text-sm font-extrabold">
                <span>카드 모서리 둥글기</span>
                <select
                  value={overrides.cardRadius ?? theme.shape.cardRadius}
                  onChange={(e) => updateOverrides({ cardRadius: e.target.value })}
                  className="rounded-2xl border-[2.5px] border-[var(--theme-surface-border)] bg-white px-3 py-2 text-sm font-bold focus:outline-none"
                >
                  <option value="12px">각진 아케이드 (12px)</option>
                  <option value="20px">브롤 스타일 (20px)</option>
                  <option value="24px">기본 라운드 (24px)</option>
                  <option value="30px">폴가이즈 버블 (30px)</option>
                </select>
              </label>
            </div>
          </div>
        </section>

        {/* 3. 알림 설정 */}
        <section className="theme-card p-5">
          <h2 className="mb-3 flex items-center gap-2 text-xl font-arcade text-[var(--theme-text-primary)]">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl border-2 border-[var(--theme-surface-border)] bg-amber-300 text-slate-900">
              <Bell size={17} strokeWidth={2.6} />
            </span>
            알림 설정
          </h2>
          <div className="flex flex-col gap-2.5">
            {(
              [
                ['outbidAlert', '상위 입찰(1위 추월) 알림'],
                ['endingSoonAlert', '관심 경매 마감 임박 알림'],
                ['winningAlert', '낙찰 및 입금 안내 알림'],
                ['communityReplyAlert', '커뮤니티 댓글 알림'],
              ] as const
            ).map(([key, label]) => (
              <label
                key={key}
                className="theme-subtle-box flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-extrabold cursor-pointer"
              >
                <span>{label}</span>
                <input
                  type="checkbox"
                  checked={notifications[key]}
                  onChange={(e) => updateNotificationPref(key, e.target.checked)}
                  className="h-5 w-5 accent-[var(--theme-brand-secondary)] cursor-pointer"
                />
              </label>
            ))}
          </div>
        </section>
      </div>
    </AppLayout>
  );
}
