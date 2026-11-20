import { createContext, useContext, useEffect, useState, useMemo, type ReactNode } from 'react';
import {
  type AppSettings,
  type ThemeMode,
  DEFAULT_SETTINGS,
  loadSettingsFromStorage,
  saveSettingsToStorage,
  clearLocalApplicationPreferences,
} from '@/utils/settingsStorage';
import { toast } from 'sonner';

interface SettingsContextType {
  settings: AppSettings;
  updateSetting: <K extends keyof AppSettings>(key: K, value: AppSettings[K]) => void;
  updateSettings: (newSettings: Partial<AppSettings>) => void;
  resetSettings: () => void;
  clearLocalPreferences: () => void;
  clearLocalHistory: () => boolean;
  effectiveTheme: 'light' | 'dark';
  notify: {
    success: (message: string, description?: string) => void;
    warning: (message: string, description?: string) => void;
    error: (message: string, description?: string) => void;
    info: (message: string, description?: string) => void;
  };
}

const SettingsContext = createContext<SettingsContextType | null>(null);

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<AppSettings>(() => loadSettingsFromStorage());
  const [systemIsDark, setSystemIsDark] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  // Listen to system theme changes
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handler = (e: MediaQueryListEvent) => {
      setSystemIsDark(e.matches);
    };

    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  const effectiveTheme: 'light' | 'dark' = useMemo(() => {
    if (settings.theme === 'system') {
      return systemIsDark ? 'dark' : 'light';
    }
    return settings.theme;
  }, [settings.theme, systemIsDark]);

  // Apply visual styling settings to <html> DOM
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const root = document.documentElement;

    // Theme class
    if (effectiveTheme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }

    // High contrast class
    if (settings.highContrast) {
      root.classList.add('high-contrast');
    } else {
      root.classList.remove('high-contrast');
    }

    // Increased readability class
    if (settings.increasedReadability) {
      root.classList.add('increased-readability');
    } else {
      root.classList.remove('increased-readability');
    }

    // Font size attribute
    root.setAttribute('data-font-size', settings.fontSize);

    // Reduce animations class
    if (settings.reduceAnimations) {
      root.classList.add('reduce-animations');
    } else {
      root.classList.remove('reduce-animations');
    }

    // Persist settings
    saveSettingsToStorage(settings);
  }, [settings, effectiveTheme]);

  const updateSetting = <K extends keyof AppSettings>(key: K, value: AppSettings[K]) => {
    setSettings(prev => {
      const next = { ...prev, [key]: value };
      return next;
    });
  };

  const updateSettings = (partial: Partial<AppSettings>) => {
    setSettings(prev => ({ ...prev, ...partial }));
  };

  const resetSettings = () => {
    setSettings(DEFAULT_SETTINGS);
    saveSettingsToStorage(DEFAULT_SETTINGS);
  };

  const clearLocalPreferences = () => {
    clearLocalApplicationPreferences();
    setSettings(DEFAULT_SETTINGS);
  };

  const clearLocalHistory = (): boolean => {
    if (typeof window === 'undefined') return false;
    let found = false;
    // Check possible local storage items for history or cache
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key && (key.includes('history') || key.includes('recent_analyses'))) {
        localStorage.removeItem(key);
        found = true;
      }
    }
    // Also clear session storage for any cached images or prediction records
    if (typeof sessionStorage !== 'undefined') {
      for (let i = 0; i < sessionStorage.length; i++) {
        const key = sessionStorage.key(i);
        if (key && (key.includes('history') || key.includes('prediction'))) {
          sessionStorage.removeItem(key);
          found = true;
        }
      }
    }
    return found;
  };

  // Safe notification dispatchers honoring user preferences
  const notify = useMemo(
    () => ({
      success: (message: string, description?: string) => {
        if (!settings.notificationsEnabled || !settings.successNotifications) return;
        toast.success(message, { description });
      },
      warning: (message: string, description?: string) => {
        if (!settings.notificationsEnabled || !settings.warningNotifications) return;
        toast.warning(message, { description });
      },
      error: (message: string, description?: string) => {
        if (!settings.notificationsEnabled) return;
        toast.error(message, { description });
      },
      info: (message: string, description?: string) => {
        if (!settings.notificationsEnabled) return;
        toast.info(message, { description });
      },
    }),
    [settings.notificationsEnabled, settings.successNotifications, settings.warningNotifications]
  );

  return (
    <SettingsContext.Provider
      value={{
        settings,
        updateSetting,
        updateSettings,
        resetSettings,
        clearLocalPreferences,
        clearLocalHistory,
        effectiveTheme,
        notify,
      }}
    >
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings(): SettingsContextType {
  const context = useContext(SettingsContext);
  if (!context) {
    throw new Error('useSettings must be used within a SettingsProvider');
  }
  return context;
}

