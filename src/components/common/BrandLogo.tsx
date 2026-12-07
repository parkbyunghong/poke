import { Flower2 } from 'lucide-react';
import { SITE_CONFIG } from '@/config/site.config';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
  onClick?: () => void;
}

export function BrandLogo({ size = 'md', onClick }: BrandLogoProps) {
  if (SITE_CONFIG.logoImageUrl) {
    const heightClass = size === 'lg' ? 'h-20' : size === 'sm' ? 'h-14 sm:h-16' : 'h-14 lg:h-16';
    return (
      <button
        type="button"
        onClick={onClick}
        className="inline-flex items-center focus:outline-none cursor-pointer transition hover:scale-105 active:scale-95"
        aria-label={SITE_CONFIG.brandName}
      >
        <img
          src={SITE_CONFIG.logoImageUrl}
          alt={SITE_CONFIG.brandName}
          className={`${heightClass} w-auto max-w-[240px] sm:max-w-[300px] object-contain drop-shadow-[0_4px_5px_rgba(13,21,74,0.48)]`}
        />
      </button>
    );
  }

  const textClass =
    size === 'lg'
      ? 'text-4xl sm:text-5xl font-arcade-heavy'
      : size === 'sm'
        ? 'text-xl font-arcade-heavy'
        : 'text-2xl font-arcade-heavy';

  const iconSize = size === 'lg' ? 32 : size === 'sm' ? 18 : 22;

  return (
    <button
      type="button"
      onClick={onClick}
      className="group inline-flex items-center gap-2 rounded-2xl border-[3px] border-[var(--theme-surface-border)] bg-white px-3.5 py-1.5 shadow-[inset_0_3px_0_#ffffff,0_5px_0_var(--theme-surface-border)] transition hover:-translate-y-0.5 active:translate-y-1 active:shadow-[0_1px_0_var(--theme-surface-border)] cursor-pointer -rotate-1 hover:rotate-0"
    >
      <span className="inline-flex items-center justify-center rounded-xl border-2 border-[var(--theme-surface-border)] bg-gradient-to-b from-pink-300 to-pink-500 p-1 text-white shadow-[0_2px_0_var(--theme-surface-border)]">
        <Flower2 size={iconSize} />
      </span>
      <span
        className={`${textClass} leading-none tracking-tight`}
        style={{ color: 'var(--theme-brand-primary)' }}
      >
        {SITE_CONFIG.brandName}
      </span>
    </button>
  );
}
