import { useState } from 'react';
import { Link, useRouterState } from '@tanstack/react-router';
import {
  Activity,
  LayoutDashboard,
  ScanLine,
  ChartNoAxesCombined,
  BookOpen,
  Settings,
  PanelLeftClose,
  PanelLeftOpen,
  ChevronRight,
  CircleHelp,
  Menu,
  Sun,
  Moon,
  Laptop,
} from 'lucide-react';
import type { ReactNode } from 'react';
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { BackendStatus } from '@/components/shared/common';
import { useSettings } from '@/hooks/useSettings';

const navigation = [
  { to: '/dashboard', label: 'Overview', icon: LayoutDashboard },
  { to: '/analyze', label: 'Analyze X-Ray', icon: ScanLine },
  { to: '/model-insights', label: 'Model Insights', icon: ChartNoAxesCombined },
  { to: '/about', label: 'About the Project', icon: BookOpen },
  { to: '/settings', label: 'Settings', icon: Settings },
] as const;

export function AppShell({ children }: { children: ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const { settings, updateSetting, effectiveTheme, notify } = useSettings();

  const cycleTheme = () => {
    const nextTheme =
      settings.theme === 'light' ? 'dark' : settings.theme === 'dark' ? 'system' : 'light';
    updateSetting('theme', nextTheme);
    notify.success('Theme preference changed', `Mode switched to ${nextTheme}.`);
  };

  const pathname = useRouterState({ select: state => state.location.pathname });
  const title = navigation.find(item => item.to === pathname)?.label || 'Overview';

  return (
    <TooltipProvider delayDuration={150}>
      <div className="app-shell">
        {mobileOpen && (
          <div
            className="mobile-backdrop"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
        )}
        <aside
          className={`sidebar ${collapsed ? 'collapsed' : ''} ${mobileOpen ? 'mobile-open' : ''}`}
          aria-label="Main navigation"
        >
          <Link
            to="/dashboard"
            className="brand"
            aria-label="MediVision AI overview"
            onClick={() => setMobileOpen(false)}
          >
            <div className="brand-icon">
              <Activity size={24} />
            </div>
            {!collapsed && (
              <div className="brand-copy">
                <div className="brand-name">
                  MediVision <span>AI</span>
                </div>
                <div className="brand-subtitle">Intelligent Imaging. Explainable AI.</div>
              </div>
            )}
          </Link>

          {!collapsed && <div className="nav-section-label">Workspace</div>}
          <nav className={`side-nav ${collapsed ? 'mt-12' : ''}`}>
            {navigation.map(item => (
              <Tooltip key={item.to}>
                <TooltipTrigger asChild>
                  <Link
                    to={item.to}
                    onClick={() => setMobileOpen(false)}
                    aria-label={item.label}
                    className={`nav-item ${pathname === item.to ? 'active' : ''}`}
                    aria-current={pathname === item.to ? 'page' : undefined}
                  >
                    <item.icon size={18} />
                    {!collapsed && <span className="nav-copy">{item.label}</span>}
                  </Link>
                </TooltipTrigger>
                <TooltipContent side="right">{item.label}</TooltipContent>
              </Tooltip>
            ))}
          </nav>
        </aside>

        <div className={`main-shell ${collapsed ? 'collapsed' : ''}`}>
          <header className="topbar">
            <div className="breadcrumb">
              <Button
                variant="ghost"
                size="icon"
                title={collapsed ? 'Expand navigation' : 'Collapse navigation'}
                aria-label={collapsed ? 'Expand navigation' : 'Collapse navigation'}
                className="hidden sm:inline-flex"
                onClick={() => setCollapsed(!collapsed)}
              >
                {collapsed ? <PanelLeftOpen /> : <PanelLeftClose />}
              </Button>
              <Button
                variant="ghost"
                size="icon"
                aria-label="Open navigation"
                className="mobile-only"
                onClick={() => {
                  setCollapsed(false);
                  setMobileOpen(!mobileOpen);
                }}
              >
                <Menu />
              </Button>
              <span className="root-crumb">Workspace</span>
              <ChevronRight size={12} className="root-crumb" />
              <strong>{title}</strong>
            </div>

            <div className="topbar-right">
              <BackendStatus />

              {/* Theme Toggle Button Cycling light -> dark -> system */}
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={cycleTheme}
                    aria-label={`Theme: ${settings.theme} (effective: ${effectiveTheme}). Click to cycle.`}
                    title={`Theme: ${settings.theme}. Click to change.`}
                  >
                    {settings.theme === 'system' ? (
                      <Laptop size={17} className="text-ai" />
                    ) : effectiveTheme === 'dark' ? (
                      <Sun size={17} className="text-ai" />
                    ) : (
                      <Moon size={17} />
                    )}
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  Theme: {settings.theme} ({effectiveTheme})
                </TooltipContent>
              </Tooltip>

              {/* Settings direct link in topbar */}
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button asChild size="icon" variant="ghost">
                    <Link to="/settings" aria-label="Settings">
                      <Settings size={17} />
                    </Link>
                  </Button>
                </TooltipTrigger>
                <TooltipContent>Settings</TooltipContent>
              </Tooltip>

              <Tooltip>
                <TooltipTrigger asChild>
                  <Button asChild size="icon" variant="ghost" className="help-button">
                    <Link to="/about" aria-label="About MediVision AI">
                      <CircleHelp size={17} />
                    </Link>
                  </Button>
                </TooltipTrigger>
                <TooltipContent>About MediVision AI</TooltipContent>
              </Tooltip>
            </div>
          </header>

          <main className="workspace">{children}</main>
        </div>
      </div>
    </TooltipProvider>
  );
}
