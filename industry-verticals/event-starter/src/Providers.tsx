'use client';
import React from 'react';
import { Page, SitecoreProvider } from '@sitecore-content-sdk/nextjs';
import scConfig from 'sitecore.config';
import components from '.sitecore/component-map.client';
import { EventSettings } from 'src/lib/event-settings';
import { PageLink } from 'src/types/event';
import { EventSettingsProvider } from 'components/Event/EventSettingsContext';

export default function Providers({
  children,
  page,
  site = { settings: {}, pages: [] },
}: {
  children: React.ReactNode;
  page: Page;
  site?: { settings: EventSettings; pages: PageLink[] };
}) {
  return (
    <SitecoreProvider
      api={scConfig.api}
      componentMap={components}
      page={page}
      loadImportMap={() => import('.sitecore/import-map.client')}
    >
      <EventSettingsProvider site={site}>{children}</EventSettingsProvider>
    </SitecoreProvider>
  );
}
