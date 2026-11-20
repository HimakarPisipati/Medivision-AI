import { createFileRoute } from '@tanstack/react-router';
import { SettingsPage } from '@/features/settings-page';
import { pageHead } from '@/lib/page-head';

export const Route = createFileRoute('/settings')({
  head: () =>
    pageHead(
      'Application Settings',
      'Manage appearance, prediction display preferences, notifications, and accessibility options in MediVision AI.'
    ),
  component: SettingsPage,
});

