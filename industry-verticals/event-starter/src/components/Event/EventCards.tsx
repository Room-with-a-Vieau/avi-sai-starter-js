'use client';
import type { JSX } from 'react';
import Link from 'next/link';
import { Text } from '@sitecore-content-sdk/nextjs';
import { SessionCard, SpeakerCard, SponsorCard } from 'src/types/event';
import EventImage from './EventImage';

export const SpeakerTile = ({ speaker }: { speaker: SpeakerCard }): JSX.Element => (
  <Link href={speaker.url.path} className="speaker-card">
    <EventImage
      field={speaker.picture?.jsonValue}
      alt={speaker.name?.jsonValue?.value}
      kind="person"
    />
    <Text tag="p" className="card-title" field={speaker.name?.jsonValue} />
    <Text tag="p" field={speaker.jobTitle?.jsonValue} />
    <Text tag="p" className="card-note" field={speaker.company?.jsonValue} />
  </Link>
);

export const SessionTile = ({ session }: { session: SessionCard }): JSX.Element => {
  const time = [session.startTime, session.endTime]
    .map((field) => field?.jsonValue?.value)
    .filter(Boolean)
    .join(' – ');
  const speakers = session.speakers?.targetItems ?? [];

  return (
    <Link href={session.url.path} className="session-card">
      <p className="card-note">
        {[session.day?.jsonValue?.value, time].filter(Boolean).join(' · ')}
      </p>
      <Text tag="p" className="card-title" field={session.name?.jsonValue} />
      {speakers.length > 0 && (
        <p>{speakers.map((speaker) => speaker.name?.jsonValue?.value).join(', ')}</p>
      )}
      <Text tag="p" className="card-note" field={session.room?.jsonValue} />
    </Link>
  );
};

export const SponsorTile = ({ sponsor }: { sponsor: SponsorCard }): JSX.Element => (
  <Link href={sponsor.url.path} className="sponsor-card">
    <EventImage field={sponsor.logo?.jsonValue} alt={sponsor.name?.jsonValue?.value} kind="logo" />
    <Text tag="p" field={sponsor.name?.jsonValue} />
  </Link>
);

export const EmptyHint = ({ children }: { children: string }): JSX.Element => (
  <p className="empty-hint">{children}</p>
);
