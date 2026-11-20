export type ThemeMode = 'light' | 'dark' | 'system';
export type FontSize = 'normal' | 'compact' | 'large';

export interface AppSettings {
  // Appearance
  theme: ThemeMode;
  
  // Prediction Preferences
  confidenceDisplay: boolean;
  probabilityDisplay: boolean;
  gradcamEnabled: boolean;
  detailedResults: boolean;
  predictionConfirmation: boolean;

  // Notification Preferences
  notificationsEnabled: boolean;
  predictionNotifications: boolean;
  warningNotifications: boolean;
  successNotifications: boolean;

  // Accessibility Settings
  reduceAnimations: boolean;
  increasedReadability: boolean;
  highContrast: boolean;
  fontSize: FontSize;
}

export const DEFAULT_SETTINGS: AppSettings = {
  theme: 'system',
  confidenceDisplay: true,
  probabilityDisplay: true,
  gradcamEnabled: true,
  detailedResults: true,
  predictionConfirmation: false,
  notificationsEnabled: true,
  predictionNotifications: true,
  warningNotifications: true,
  successNotifications: true,
  reduceAnimations: false,
  increasedReadability: false,
  highContrast: false,
  fontSize: 'normal',
};

export const SETTINGS_STORAGE_KEY = 'medivision_app_settings';

export function loadSettingsFromStorage(): AppSettings {
  if (typeof window === 'undefined') return DEFAULT_SETTINGS;

  try {
    const raw = localStorage.getItem(SETTINGS_STORAGE_KEY);
    if (!raw) {
      // Check legacy theme setting if present
      const legacyTheme = localStorage.getItem('theme');
      if (legacyTheme === 'light' || legacyTheme === 'dark') {
        return { ...DEFAULT_SETTINGS, theme: legacyTheme };
      }
      return DEFAULT_SETTINGS;
    }

    const parsed = JSON.parse(raw);
    if (typeof parsed !== 'object' || parsed === null) return DEFAULT_SETTINGS;

    return {
      theme: ['light', 'dark', 'system'].includes(parsed.theme) ? parsed.theme : DEFAULT_SETTINGS.theme,
      confidenceDisplay: typeof parsed.confidenceDisplay === 'boolean' ? parsed.confidenceDisplay : DEFAULT_SETTINGS.confidenceDisplay,
      probabilityDisplay: typeof parsed.probabilityDisplay === 'boolean' ? parsed.probabilityDisplay : DEFAULT_SETTINGS.probabilityDisplay,
      gradcamEnabled: typeof parsed.gradcamEnabled === 'boolean' ? parsed.gradcamEnabled : DEFAULT_SETTINGS.gradcamEnabled,
      detailedResults: typeof parsed.detailedResults === 'boolean' ? parsed.detailedResults : DEFAULT_SETTINGS.detailedResults,
      predictionConfirmation: typeof parsed.predictionConfirmation === 'boolean' ? parsed.predictionConfirmation : DEFAULT_SETTINGS.predictionConfirmation,
      notificationsEnabled: typeof parsed.notificationsEnabled === 'boolean' ? parsed.notificationsEnabled : DEFAULT_SETTINGS.notificationsEnabled,
      predictionNotifications: typeof parsed.predictionNotifications === 'boolean' ? parsed.predictionNotifications : DEFAULT_SETTINGS.predictionNotifications,
      warningNotifications: typeof parsed.warningNotifications === 'boolean' ? parsed.warningNotifications : DEFAULT_SETTINGS.warningNotifications,
      successNotifications: typeof parsed.successNotifications === 'boolean' ? parsed.successNotifications : DEFAULT_SETTINGS.successNotifications,
      reduceAnimations: typeof parsed.reduceAnimations === 'boolean' ? parsed.reduceAnimations : DEFAULT_SETTINGS.reduceAnimations,
      increasedReadability: typeof parsed.increasedReadability === 'boolean' ? parsed.increasedReadability : DEFAULT_SETTINGS.increasedReadability,
      highContrast: typeof parsed.highContrast === 'boolean' ? parsed.highContrast : DEFAULT_SETTINGS.highContrast,
      fontSize: ['normal', 'compact', 'large'].includes(parsed.fontSize) ? parsed.fontSize : DEFAULT_SETTINGS.fontSize,
    };
  } catch (err) {
    console.error('Failed to parse settings from localStorage, restoring defaults:', err);
    return DEFAULT_SETTINGS;
  }
}

export function saveSettingsToStorage(settings: AppSettings): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(settings));
    // Also keep legacy 'theme' key updated for backwards compatibility
    if (settings.theme === 'system') {
      const isSystemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      localStorage.setItem('theme', isSystemDark ? 'dark' : 'light');
    } else {
      localStorage.setItem('theme', settings.theme);
    }
  } catch (err) {
    console.error('Failed to save settings to localStorage:', err);
  }
}

export function clearLocalApplicationPreferences(): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.removeItem(SETTINGS_STORAGE_KEY);
    localStorage.removeItem('theme');
  } catch (err) {
    console.error('Failed to clear application preferences:', err);
  }
}

