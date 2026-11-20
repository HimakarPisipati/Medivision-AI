import { describe, it, expect, beforeEach } from 'vitest';
import {
  DEFAULT_SETTINGS,
  loadSettingsFromStorage,
  saveSettingsToStorage,
  clearLocalApplicationPreferences,
  SETTINGS_STORAGE_KEY,
} from '@/utils/settingsStorage';
import { DEVELOPERS } from '@/config/developers';

describe('Settings Storage & Preferences Utility', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('loads default settings when localStorage is empty', () => {
    const settings = loadSettingsFromStorage();
    expect(settings).toEqual(DEFAULT_SETTINGS);
    expect(settings.theme).toBe('system');
    expect(settings.confidenceDisplay).toBe(true);
    expect(settings.gradcamEnabled).toBe(true);
  });

  it('saves and restores modified settings correctly', () => {
    const custom = {
      ...DEFAULT_SETTINGS,
      theme: 'dark' as const,
      confidenceDisplay: false,
      gradcamEnabled: false,
      reduceAnimations: true,
      highContrast: true,
      fontSize: 'large' as const,
    };
    saveSettingsToStorage(custom);

    const loaded = loadSettingsFromStorage();
    expect(loaded.theme).toBe('dark');
    expect(loaded.confidenceDisplay).toBe(false);
    expect(loaded.gradcamEnabled).toBe(false);
    expect(loaded.reduceAnimations).toBe(true);
    expect(loaded.highContrast).toBe(true);
    expect(loaded.fontSize).toBe('large');
  });

  it('handles corrupted localStorage values safely', () => {
    localStorage.setItem(SETTINGS_STORAGE_KEY, '{invalid_json}');
    const loaded = loadSettingsFromStorage();
    expect(loaded).toEqual(DEFAULT_SETTINGS);
  });

  it('clears local preferences successfully', () => {
    saveSettingsToStorage({ ...DEFAULT_SETTINGS, theme: 'light' });
    clearLocalApplicationPreferences();
    expect(localStorage.getItem(SETTINGS_STORAGE_KEY)).toBeNull();
    expect(localStorage.getItem('theme')).toBeNull();
  });
});

describe('Developer Profiles Configuration', () => {
  it('contains exactly two developer profiles with precise names', () => {
    expect(DEVELOPERS).toHaveLength(2);
    expect(DEVELOPERS[0].name).toBe('P.V.S.R.S.HIMAKAR');
    expect(DEVELOPERS[1].name).toBe('PARTH PATHAK');
  });

  it('provides required professional roles', () => {
    expect(DEVELOPERS[0].role).toContain('Computer Vision');
    expect(DEVELOPERS[1].role).toContain('Computer Vision');
  });

  it('has valid non-broken links configuration structure', () => {
    DEVELOPERS.forEach(dev => {
      expect(dev.links).toBeDefined();
      expect(typeof dev.links.github).toBe('string');
      expect(typeof dev.links.linkedin).toBe('string');
      // If a link is configured, ensure it is a valid URL starting with http
      if (dev.links.github) {
        expect(dev.links.github).toMatch(/^https?:\/\//);
      }
    });
  });
});

