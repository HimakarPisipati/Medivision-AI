import { useState } from 'react';
import { Link } from '@tanstack/react-router';
import {
  Palette,
  Sliders,
  Bell,
  Eye,
  Database,
  Info,
  RotateCcw,
  Trash2,
  Check,
  AlertTriangle,
  ArrowRight,
  Sun,
  Moon,
  Laptop,
  Layers,
  Sparkles,
} from 'lucide-react';
import { PageHeading, Panel, Disclaimer, PageFooter } from '@/components/shared/common';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { useSettings } from '@/hooks/useSettings';
import type { ThemeMode, FontSize } from '@/utils/settingsStorage';

export function SettingsPage() {
  const {
    settings,
    updateSetting,
    resetSettings,
    clearLocalPreferences,
    clearLocalHistory,
    notify,
  } = useSettings();

  // Dialog states for destructive actions
  const [resetDialogOpen, setResetDialogOpen] = useState(false);
  const [clearPrefsDialogOpen, setClearPrefsDialogOpen] = useState(false);
  const [clearHistoryDialogOpen, setClearHistoryDialogOpen] = useState(false);

  const handleThemeChange = (newTheme: ThemeMode) => {
    updateSetting('theme', newTheme);
    notify.success('Theme preference updated', `Interface theme set to ${newTheme}.`);
  };

  const handleFontSizeChange = (size: FontSize) => {
    updateSetting('fontSize', size);
    notify.success('Display scale updated', `Application font size set to ${size}.`);
  };

  const confirmResetSettings = () => {
    resetSettings();
    setResetDialogOpen(false);
    notify.success('Settings reset', 'All application preferences restored to default values.');
  };

  const confirmClearPreferences = () => {
    clearLocalPreferences();
    setClearPrefsDialogOpen(false);
    notify.success('Local preferences cleared', 'Saved browser preferences removed.');
  };

  const confirmClearHistory = () => {
    const cleared = clearLocalHistory();
    setClearHistoryDialogOpen(false);
    if (cleared) {
      notify.success('Local history cleared', 'Locally cached session records were removed.');
    } else {
      notify.info('Local history clean', 'No local prediction history found in this browser.');
    }
  };

  return (
    <>
      <PageHeading
        title="Application Settings"
        description="Configure appearance, prediction visualizations, notifications, and accessibility preferences."
        action={
          <Button
            variant="outline"
            size="sm"
            onClick={() => setResetDialogOpen(true)}
            className="flex items-center gap-1.5"
          >
            <RotateCcw size={14} />
            Reset to Defaults
          </Button>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* SECTION A: Appearance Settings */}
        <Panel title="Appearance" icon={Palette}>
          <div className="panel-body space-y-5">
            <div>
              <label className="text-xs font-semibold text-foreground block mb-2">
                Interface Theme
              </label>
              <p className="text-[11px] text-muted-foreground mb-3">
                Select your preferred visual theme. System Default automatically matches your OS preference.
              </p>
              <div className="grid grid-cols-3 gap-2.5">
                <Button
                  type="button"
                  variant={settings.theme === 'light' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => handleThemeChange('light')}
                  className="flex items-center justify-center gap-2 h-11 text-xs"
                >
                  <Sun size={15} />
                  Light Mode
                </Button>
                <Button
                  type="button"
                  variant={settings.theme === 'dark' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => handleThemeChange('dark')}
                  className="flex items-center justify-center gap-2 h-11 text-xs"
                >
                  <Moon size={15} />
                  Dark Mode
                </Button>
                <Button
                  type="button"
                  variant={settings.theme === 'system' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => handleThemeChange('system')}
                  className="flex items-center justify-center gap-2 h-11 text-xs"
                >
                  <Laptop size={15} />
                  System Default
                </Button>
              </div>
              <div className="mt-3 flex items-center gap-2 text-[10px] text-muted-foreground">
                <span className="font-semibold text-foreground">Current selection:</span>
                <span className="tag capitalize">{settings.theme}</span>
              </div>
            </div>
          </div>
        </Panel>

        {/* SECTION B: Prediction Preferences */}
        <Panel title="Prediction Preferences" icon={Sliders}>
          <div className="panel-body space-y-4">
            <div className="flex items-center justify-between gap-4 py-1">
              <div>
                <strong className="text-xs font-semibold text-foreground block">
                  Confidence Score Display
                </strong>
                <p className="text-[11px] text-muted-foreground mt-0.5">
                  Display model softmax confidence percentage on prediction results.
                </p>
              </div>
              <Switch
                checked={settings.confidenceDisplay}
                onCheckedChange={checked => {
                  updateSetting('confidenceDisplay', checked);
                  notify.success(
                    checked ? 'Confidence display enabled' : 'Confidence display disabled'
                  );
                }}
                aria-label="Confidence Score Display"
              />
            </div>

            <div className="border-t border-border pt-3 flex items-center justify-between gap-4">
              <div>
                <strong className="text-xs font-semibold text-foreground block">
                  All-Class Probabilities
                </strong>
                <p className="text-[11px] text-muted-foreground mt-0.5">
                  Show individual probability bars for COVID, Normal, and Viral Pneumonia.
                </p>
              </div>
              <Switch
                checked={settings.probabilityDisplay}
                onCheckedChange={checked => {
                  updateSetting('probabilityDisplay', checked);
                  notify.success(
                    checked ? 'Class probabilities shown' : 'Class probabilities hidden'
                  );
                }}
                aria-label="Class Probability Display"
              />
            </div>

            <div className="border-t border-border pt-3 flex items-center justify-between gap-4">
              <div>
                <strong className="text-xs font-semibold text-foreground block">
                  Grad-CAM Visualization
                </strong>
                <p className="text-[11px] text-muted-foreground mt-0.5">
                  Render explainable Grad-CAM heatmap overlays on analysis completions.
                </p>
              </div>
              <Switch
                checked={settings.gradcamEnabled}
                onCheckedChange={checked => {
                  updateSetting('gradcamEnabled', checked);
                  notify.success(
                    checked ? 'Grad-CAM visualizations enabled' : 'Grad-CAM visualizations hidden'
                  );
                }}
                aria-label="Grad-CAM Visualization"
              />
            </div>

            <div className="border-t border-border pt-3 flex items-center justify-between gap-4">
              <div>
                <strong className="text-xs font-semibold text-foreground block">
                  Detailed Results View
                </strong>
                <p className="text-[11px] text-muted-foreground mt-0.5">
                  Show complete metadata including timestamp, model identification, and cautionary thresholds.
                </p>
              </div>
              <Switch
                checked={settings.detailedResults}
                onCheckedChange={checked => {
                  updateSetting('detailedResults', checked);
                  notify.success(
                    checked ? 'Detailed result view active' : 'Compact result view active'
                  );
                }}
                aria-label="Detailed Results View"
              />
            </div>

            <div className="border-t border-border pt-3 flex items-center justify-between gap-4">
              <div>
                <strong className="text-xs font-semibold text-foreground block">
                  Confirm Before Replacing Analysis
                </strong>
                <p className="text-[11px] text-muted-foreground mt-0.5">
                  Prompt for confirmation before discarding an active prediction to upload a new radiograph.
                </p>
              </div>
              <Switch
                checked={settings.predictionConfirmation}
                onCheckedChange={checked => {
                  updateSetting('predictionConfirmation', checked);
                  notify.success(
                    checked ? 'Confirmation prompt enabled' : 'Confirmation prompt disabled'
                  );
                }}
                aria-label="Confirmation Before New Prediction"
              />
            </div>
          </div>
        </Panel>

        {/* SECTION C: Notification Preferences */}
        <Panel title="Notification Preferences" icon={Bell}>
          <div className="panel-body space-y-4">
            <div className="flex items-center justify-between gap-4 py-1">
              <div>
                <strong className="text-xs font-semibold text-foreground block">
                  In-App Notification System
                </strong>
                <p className="text-[11px] text-muted-foreground mt-0.5">
                  Master switch to enable or disable toast notifications across the workspace.
                </p>
              </div>
              <Switch
                checked={settings.notificationsEnabled}
                onCheckedChange={checked => {
                  updateSetting('notificationsEnabled', checked);
                  if (checked) notify.success('In-app notifications enabled');
                }}
                aria-label="In-App Notification System"
              />
            </div>

            <div className="border-t border-border pt-3 flex items-center justify-between gap-4">
              <div>
                <strong className="text-xs font-semibold text-foreground block">
                  Prediction Completion Alerts
                </strong>
                <p className="text-[11px] text-muted-foreground mt-0.5">
                  Display notifications when inference completes and findings are rendered.
                </p>
              </div>
              <Switch
                disabled={!settings.notificationsEnabled}
                checked={settings.predictionNotifications}
                onCheckedChange={checked => {
                  updateSetting('predictionNotifications', checked);
                  notify.success(
                    checked ? 'Prediction completion alerts enabled' : 'Prediction completion alerts disabled'
                  );
                }}
                aria-label="Prediction Completion Alerts"
              />
            </div>

            <div className="border-t border-border pt-3 flex items-center justify-between gap-4">
              <div>
                <strong className="text-xs font-semibold text-foreground block">
                  Success Notifications
                </strong>
                <p className="text-[11px] text-muted-foreground mt-0.5">
                  Show status confirmation alerts for report downloads and setting changes.
                </p>
              </div>
              <Switch
                disabled={!settings.notificationsEnabled}
                checked={settings.successNotifications}
                onCheckedChange={checked => {
                  updateSetting('successNotifications', checked);
                  notify.success(
                    checked ? 'Success alerts active' : 'Success alerts silenced'
                  );
                }}
                aria-label="Success Notifications"
              />
            </div>

            <div className="border-t border-border pt-3 flex items-center justify-between gap-4">
              <div>
                <strong className="text-xs font-semibold text-foreground block">
                  Warning & Caution Notifications
                </strong>
                <p className="text-[11px] text-muted-foreground mt-0.5">
                  Receive alerts when prediction confidence falls below diagnostic safety thresholds.
                </p>
              </div>
              <Switch
                disabled={!settings.notificationsEnabled}
                checked={settings.warningNotifications}
                onCheckedChange={checked => {
                  updateSetting('warningNotifications', checked);
                  notify.success(
                    checked ? 'Warning alerts enabled' : 'Warning alerts disabled'
                  );
                }}
                aria-label="Warning & Caution Notifications"
              />
            </div>
          </div>
        </Panel>

        {/* SECTION D: Accessibility Settings */}
        <Panel title="Accessibility" icon={Eye}>
          <div className="panel-body space-y-4">
            <div className="flex items-center justify-between gap-4 py-1">
              <div>
                <strong className="text-xs font-semibold text-foreground block">
                  Reduce Motion & Animations
                </strong>
                <p className="text-[11px] text-muted-foreground mt-0.5">
                  Disables page transitions, scanning lines, and continuous animations for improved comfort.
                </p>
              </div>
              <Switch
                checked={settings.reduceAnimations}
                onCheckedChange={checked => {
                  updateSetting('reduceAnimations', checked);
                  notify.success(
                    checked ? 'Reduced motion mode enabled' : 'Smooth animations restored'
                  );
                }}
                aria-label="Reduce Motion & Animations"
              />
            </div>

            <div className="border-t border-border pt-3 flex items-center justify-between gap-4">
              <div>
                <strong className="text-xs font-semibold text-foreground block">
                  High-Contrast Interface
                </strong>
                <p className="text-[11px] text-muted-foreground mt-0.5">
                  Boosts borders, panel dividers, and text contrast for enhanced visual separation.
                </p>
              </div>
              <Switch
                checked={settings.highContrast}
                onCheckedChange={checked => {
                  updateSetting('highContrast', checked);
                  notify.success(
                    checked ? 'High contrast interface enabled' : 'Standard contrast restored'
                  );
                }}
                aria-label="High-Contrast Interface"
              />
            </div>

            <div className="border-t border-border pt-3 flex items-center justify-between gap-4">
              <div>
                <strong className="text-xs font-semibold text-foreground block">
                  Increased Text Readability
                </strong>
                <p className="text-[11px] text-muted-foreground mt-0.5">
                  Optimizes paragraph tracking, character spacing, and line heights across panels.
                </p>
              </div>
              <Switch
                checked={settings.increasedReadability}
                onCheckedChange={checked => {
                  updateSetting('increasedReadability', checked);
                  notify.success(
                    checked ? 'Enhanced readability enabled' : 'Standard typography restored'
                  );
                }}
                aria-label="Increased Text Readability"
              />
            </div>

            <div className="border-t border-border pt-3">
              <label className="text-xs font-semibold text-foreground block mb-2">
                Workspace Font Size
              </label>
              <div className="grid grid-cols-3 gap-2">
                {(['compact', 'normal', 'large'] as const).map(size => (
                  <Button
                    key={size}
                    type="button"
                    variant={settings.fontSize === size ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => handleFontSizeChange(size)}
                    className="capitalize text-xs h-9"
                  >
                    {size}
                  </Button>
                ))}
              </div>
            </div>
          </div>
        </Panel>

        {/* SECTION E: Privacy and Data Management */}
        <Panel title="Privacy & Data Management" icon={Database}>
          <div className="panel-body space-y-4">
            <p className="text-[11px] text-muted-foreground leading-relaxed">
              MediVision AI processes images ephemerally on the Python FastAPI server. The controls below manage client-side state saved within your local web browser.
            </p>

            <div className="border border-border/80 rounded-md p-3.5 space-y-3 bg-secondary/30">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <strong className="text-xs font-semibold text-foreground block">
                    Clear Local Prediction History
                  </strong>
                  <p className="text-[10px] text-muted-foreground">
                    Removes cached browser session records and temporary inspection artifacts.
                  </p>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setClearHistoryDialogOpen(true)}
                  className="flex items-center gap-1.5 text-xs text-destructive hover:text-destructive"
                >
                  <Trash2 size={13} />
                  Clear History
                </Button>
              </div>

              <div className="border-t border-border/60 pt-3 flex items-center justify-between gap-3">
                <div>
                  <strong className="text-xs font-semibold text-foreground block">
                    Clear Local Preferences
                  </strong>
                  <p className="text-[10px] text-muted-foreground">
                    Erases locally saved theme, visualization, and accessibility settings.
                  </p>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setClearPrefsDialogOpen(true)}
                  className="flex items-center gap-1.5 text-xs text-destructive hover:text-destructive"
                >
                  <Trash2 size={13} />
                  Clear Preferences
                </Button>
              </div>

              <div className="border-t border-border/60 pt-3 flex items-center justify-between gap-3">
                <div>
                  <strong className="text-xs font-semibold text-foreground block">
                    Reset All Settings
                  </strong>
                  <p className="text-[10px] text-muted-foreground">
                    Restore all configuration options to their initial default values.
                  </p>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setResetDialogOpen(true)}
                  className="flex items-center gap-1.5 text-xs"
                >
                  <RotateCcw size={13} />
                  Reset Defaults
                </Button>
              </div>
            </div>

            <div className="text-[10px] text-muted-foreground bg-accent/30 p-2.5 rounded border border-border flex items-start gap-2">
              <Info size={14} className="text-primary flex-shrink-0 mt-0.5" />
              <span>
                <strong>Data isolation notice:</strong> Clearing local data does not modify server-side records or backend model files.
              </span>
            </div>
          </div>
        </Panel>

        {/* SECTION F: General Application Settings */}
        <Panel title="System & Model Information" icon={Info}>
          <div className="panel-body space-y-4">
            <dl className="definition-list">
              <div>
                <dt>Application Name</dt>
                <dd>MediVision AI</dd>
              </div>
              <div>
                <dt>Full System Title</dt>
                <dd>AI-Powered Chest X-Ray Disease Detection System</dd>
              </div>
              <div>
                <dt>Inference Backbone</dt>
                <dd className="text-primary font-bold">ResNet50 (Fine-Tuned CNN)</dd>
              </div>
              <div>
                <dt>Input Radiograph Dimensions</dt>
                <dd>224 × 224 × 3 (RGB)</dd>
              </div>
              <div>
                <dt>Supported Diagnostic Classes</dt>
                <dd>COVID, Normal, Viral Pneumonia</dd>
              </div>
              <div>
                <dt>Explainability Engine</dt>
                <dd>Grad-CAM (Layer: conv5_block3_out)</dd>
              </div>
              <div>
                <dt>Application Version</dt>
                <dd>v2.1.0-research</dd>
              </div>
            </dl>

            <div className="border-t border-border pt-4">
              <Button asChild variant="default" className="w-full flex items-center justify-center gap-2">
                <Link to="/about">
                  View Project Details & Meet the Developers
                  <ArrowRight size={14} />
                </Link>
              </Button>
            </div>
          </div>
        </Panel>
      </div>

      {/* CONFIRMATION DIALOG: Reset Settings */}
      <Dialog open={resetDialogOpen} onOpenChange={setResetDialogOpen}>
        <DialogContent className="dialog-content sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-foreground">
              <RotateCcw size={18} className="text-primary" />
              Reset All Settings to Default?
            </DialogTitle>
            <DialogDescription className="text-xs text-muted-foreground mt-2">
              This will restore all appearance, prediction, notification, and accessibility preferences to their initial factory settings. Your choice will take effect immediately.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="mt-4 flex gap-2">
            <Button variant="outline" size="sm" onClick={() => setResetDialogOpen(false)}>
              Cancel
            </Button>
            <Button variant="default" size="sm" onClick={confirmResetSettings}>
              Confirm Reset
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* CONFIRMATION DIALOG: Clear Preferences */}
      <Dialog open={clearPrefsDialogOpen} onOpenChange={setClearPrefsDialogOpen}>
        <DialogContent className="dialog-content sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-foreground">
              <AlertTriangle size={18} className="text-destructive" />
              Clear Local Application Preferences?
            </DialogTitle>
            <DialogDescription className="text-xs text-muted-foreground mt-2">
              This will remove locally stored preference keys from your browser storage and reset the UI to system defaults. Unsaved custom settings will be lost.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="mt-4 flex gap-2">
            <Button variant="outline" size="sm" onClick={() => setClearPrefsDialogOpen(false)}>
              Cancel
            </Button>
            <Button variant="destructive" size="sm" onClick={confirmClearPreferences}>
              Clear Preferences
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* CONFIRMATION DIALOG: Clear History */}
      <Dialog open={clearHistoryDialogOpen} onOpenChange={setClearHistoryDialogOpen}>
        <DialogContent className="dialog-content sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-foreground">
              <Trash2 size={18} className="text-destructive" />
              Clear Local Prediction History?
            </DialogTitle>
            <DialogDescription className="text-xs text-muted-foreground mt-2">
              This clears local client-side caches and session records from this browser. This does not alter server-side files or backend databases.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="mt-4 flex gap-2">
            <Button variant="outline" size="sm" onClick={() => setClearHistoryDialogOpen(false)}>
              Cancel
            </Button>
            <Button variant="destructive" size="sm" onClick={confirmClearHistory}>
              Confirm Clear
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Disclaimer />
      <PageFooter />
    </>
  );
}

