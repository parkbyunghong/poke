import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  DEFAULT_THEME_PRESET,
  THEME_PRESETS,
  type ThemeConfig,
  type ThemePresetId,
} from '@/config/theme.config';

export interface ThemeOverrides {
  pageBackground?: string;
  pageBackgroundImage?: string;
  headerBackground?: string;
  headerBackgroundImage?: string;
  surface?: string;
  priceAccent?: string;
  cardRadius?: string;
}

interface ThemeContextValue {
  presetId: ThemePresetId;
  theme: ThemeConfig;
  overrides: ThemeOverrides;
  setPresetId: (id: ThemePresetId) => void;
  updateOverrides: (patch: ThemeOverrides) => void;
  resetTheme: () => void;
}

const STORAGE_PRESET_KEY = 'pocketnan.theme.preset.v2';
const STORAGE_OVERRIDES_KEY = 'pocketnan.theme.overrides.v2';

const ThemeContext = createContext<ThemeContextValue | null>(null);

function loadStoredPreset(): ThemePresetId {
  try {
    const saved = localStorage.getItem(STORAGE_PRESET_KEY) as ThemePresetId | null;
    if (saved && saved in THEME_PRESETS) return saved;
  } catch {
    // ignore storage errors
  }
  return DEFAULT_THEME_PRESET;
}

function loadStoredOverrides(): ThemeOverrides {
  try {
    const raw = localStorage.getItem(STORAGE_OVERRIDES_KEY);
    if (raw) return JSON.parse(raw) as ThemeOverrides;
  } catch {
    // ignore storage errors
  }
  return {};
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [presetId, setPresetIdState] = useState<ThemePresetId>(loadStoredPreset);
  const [overrides, setOverrides] = useState<ThemeOverrides>(loadStoredOverrides);

  const theme = useMemo<ThemeConfig>(() => {
    const base = THEME_PRESETS[presetId];
    return {
      ...base,
      background: {
        ...base.background,
        ...(overrides.pageBackground ? { pageBackground: overrides.pageBackground } : {}),
        ...(overrides.pageBackgroundImage !== undefined
          ? { pageBackgroundImage: overrides.pageBackgroundImage }
          : {}),
        ...(overrides.headerBackground ? { headerBackground: overrides.headerBackground } : {}),
        ...(overrides.headerBackgroundImage !== undefined
          ? { headerBackgroundImage: overrides.headerBackgroundImage }
          : {}),
      },
      colors: {
        ...base.colors,
        ...(overrides.surface ? { surface: overrides.surface } : {}),
        ...(overrides.priceAccent ? { priceAccent: overrides.priceAccent } : {}),
      },
      shape: {
        ...base.shape,
        ...(overrides.cardRadius ? { cardRadius: overrides.cardRadius } : {}),
      },
    };
  }, [presetId, overrides]);

  useEffect(() => {
    const root = document.documentElement;
    const { background, colors, shape } = theme;

    root.style.setProperty('--theme-page-bg', background.pageBackground);
    root.style.setProperty(
      '--theme-page-bg-image',
      background.pageBackgroundImage ? `url("${background.pageBackgroundImage}")` : 'none',
    );
    root.style.setProperty('--theme-page-bg-size', background.pageBackgroundSize);
    root.style.setProperty('--theme-pattern-opacity', background.patternOpacity);
    root.style.setProperty('--theme-header-bg', background.headerBackground);
    root.style.setProperty(
      '--theme-header-bg-image',
      background.headerBackgroundImage ? `url("${background.headerBackgroundImage}")` : 'none',
    );
    root.style.setProperty('--theme-onboarding-bg', background.onboardingBackground);
    root.style.setProperty(
      '--theme-onboarding-bg-image',
      background.onboardingBackgroundImage
        ? `url("${background.onboardingBackgroundImage}")`
        : 'none',
    );

    root.style.setProperty('--theme-surface', colors.surface);
    root.style.setProperty('--theme-card-bg', colors.cardBackground);
    root.style.setProperty('--theme-surface-subtle', colors.surfaceSubtle);
    root.style.setProperty('--theme-surface-border', colors.surfaceBorder);
    root.style.setProperty('--theme-card-ledge', colors.cardLedge);
    root.style.setProperty('--theme-surface-shadow', colors.surfaceShadow);
    root.style.setProperty('--theme-text-primary', colors.textPrimary);
    root.style.setProperty('--theme-text-secondary', colors.textSecondary);
    root.style.setProperty('--theme-text-muted', colors.textMuted);
    root.style.setProperty('--theme-brand-primary', colors.brandPrimary);
    root.style.setProperty('--theme-brand-secondary', colors.brandSecondary);
    root.style.setProperty('--theme-price-accent', colors.priceAccent);
    root.style.setProperty('--theme-cta-start', colors.ctaStart);
    root.style.setProperty('--theme-cta-end', colors.ctaEnd);
    root.style.setProperty('--theme-cta-border', colors.ctaBorder);
    root.style.setProperty('--theme-cta-ledge', colors.ctaLedge);
    root.style.setProperty('--theme-cta-text', colors.ctaText);
    root.style.setProperty('--theme-sec-btn-start', colors.secondaryBtnStart);
    root.style.setProperty('--theme-sec-btn-end', colors.secondaryBtnEnd);
    root.style.setProperty('--theme-sec-btn-ledge', colors.secondaryBtnLedge);
    root.style.setProperty('--theme-sec-btn-text', colors.secondaryBtnText);
    root.style.setProperty('--theme-nav-bg', colors.navBg);
    root.style.setProperty('--theme-nav-border', colors.navBorder);
    root.style.setProperty('--theme-kakao-bg', colors.kakaoBg);
    root.style.setProperty('--theme-kakao-ledge', colors.kakaoLedge);
    root.style.setProperty('--theme-kakao-text', colors.kakaoText);

    root.style.setProperty('--theme-card-radius', shape.cardRadius);
    root.style.setProperty('--theme-button-radius', shape.buttonRadius);
    root.style.setProperty('--theme-card-border-width', shape.cardBorderWidth);
    root.style.setProperty('--theme-desktop-max-width', shape.desktopMaxWidth);
  }, [theme]);

  const setPresetId = (id: ThemePresetId) => {
    setPresetIdState(id);
    try {
      localStorage.setItem(STORAGE_PRESET_KEY, id);
    } catch {
      // ignore
    }
  };

  const updateOverrides = (patch: ThemeOverrides) => {
    setOverrides((prev) => {
      const next = { ...prev, ...patch };
      try {
        localStorage.setItem(STORAGE_OVERRIDES_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const resetTheme = () => {
    setPresetIdState(DEFAULT_THEME_PRESET);
    setOverrides({});
    try {
      localStorage.removeItem(STORAGE_PRESET_KEY);
      localStorage.removeItem(STORAGE_OVERRIDES_KEY);
    } catch {
      // ignore
    }
  };

  return (
    <ThemeContext.Provider
      value={{
        presetId,
        theme,
        overrides,
        setPresetId,
        updateOverrides,
        resetTheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider');
  return ctx;
}
