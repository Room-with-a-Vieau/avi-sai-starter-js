'use client';
import { createContext, JSX, PropsWithChildren, useContext } from 'react';
import Link from 'next/link';
import { EventSettings } from 'src/lib/event-settings';
import { PageLink } from 'src/types/event';
import { useI18n } from 'src/hooks/useI18n';

type EventSite = { settings: EventSettings; pages: PageLink[] };

const EventSettingsContext = createContext<EventSite>({ settings: {}, pages: [] });

export const EventSettingsProvider = ({
  site,
  children,
}: PropsWithChildren<{ site: EventSite }>): JSX.Element => (
  <EventSettingsContext.Provider value={site}>{children}</EventSettingsContext.Provider>
);

/** The event settings and the pages below Home. */
export const useEventSite = (): EventSite => useContext(EventSettingsContext);

/** Opens the registration link of the event settings, or the Register page when none is set. */
export const RegisterButton = ({ className = 'btn-main' }: { className?: string }): JSX.Element => {
  const { RegistrationLink, RegistrationLabel } = useEventSite().settings;
  const { t } = useI18n();
  const { href, target } = RegistrationLink?.value ?? {};

  return (
    <Link
      href={href || '/register'}
      target={target || undefined}
      rel={target === '_blank' ? 'noopener noreferrer' : undefined}
      className={className}
    >
      {RegistrationLabel?.value || t('Register') || 'Register'}
    </Link>
  );
};
