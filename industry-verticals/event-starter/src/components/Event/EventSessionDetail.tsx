'use client';
import type { JSX } from 'react';
import { Field, ImageField, RichText, Text, useSitecore } from '@sitecore-content-sdk/nextjs';
import { ComponentProps } from 'lib/component-props';
import { SpeakerCard } from 'src/types/event';
import { useI18n } from 'src/hooks/useI18n';
import { SpeakerTile } from './EventCards';
import EventImage from './EventImage';

type SessionFields = {
  Name?: Field<string>;
  Day?: Field<string>;
  StartTime?: Field<string>;
  EndTime?: Field<string>;
  Room?: Field<string>;
  Image?: ImageField;
  Description?: Field<string>;
};

type SessionDetailProps = ComponentProps & {
  fields: { data?: { item?: { speakers?: { targetItems?: SpeakerCard[] } } } };
};

const EventSessionDetail = ({ fields, params }: SessionDetailProps): JSX.Element => {
  const { page } = useSitecore();
  const { t } = useI18n();
  const session = (page.layout.sitecore.route?.fields ?? {}) as SessionFields;
  const speakers = fields?.data?.item?.speakers?.targetItems ?? [];

  return (
    <article className={`event-detail ${params?.styles || ''}`}>
      <div className="detail-hero">
        <div className="container">
          <EventImage field={session.Image} alt={session.Name?.value} />
          <div>
            <Text tag="h1" field={session.Name} />
            <p className="detail-facts">
              <Text tag="span" field={session.Day} />
              <Text tag="span" field={session.StartTime} />
              <Text tag="span" field={session.EndTime} />
              <Text tag="span" field={session.Room} />
            </p>
          </div>
        </div>
      </div>
      <div className="container detail-columns">
        <div>
          <h2>{t('About this session') || 'About this session'}</h2>
          <RichText className="rich-text" field={session.Description} />
        </div>
        {speakers.length > 0 && (
          <aside>
            <h2>{t('Speakers') || 'Speakers'}</h2>
            {speakers.map((speaker) => (
              <SpeakerTile key={speaker.id} speaker={speaker} />
            ))}
          </aside>
        )}
      </div>
    </article>
  );
};

export const Default = EventSessionDetail;
