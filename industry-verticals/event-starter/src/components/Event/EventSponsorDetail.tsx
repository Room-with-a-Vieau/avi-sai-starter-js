'use client';
import type { JSX } from 'react';
import {
  Field,
  ImageField,
  Link,
  LinkField,
  RichText,
  Text,
  useSitecore,
} from '@sitecore-content-sdk/nextjs';
import { ComponentProps } from 'lib/component-props';
import { useI18n } from 'src/hooks/useI18n';
import EventImage from './EventImage';

type SponsorFields = {
  Name?: Field<string>;
  Level?: Field<string>;
  Logo?: ImageField;
  Description?: Field<string>;
  Website?: LinkField;
};

const EventSponsorDetail = ({ params }: ComponentProps): JSX.Element => {
  const { page } = useSitecore();
  const { t } = useI18n();
  const sponsor = (page.layout.sitecore.route?.fields ?? {}) as SponsorFields;

  return (
    <article className={`event-detail ${params?.styles || ''}`}>
      <div className="detail-hero">
        <div className="container">
          <EventImage field={sponsor.Logo} alt={sponsor.Name?.value} kind="logo" />
          <div>
            <Text tag="h1" field={sponsor.Name} />
            <Text tag="p" field={sponsor.Level} />
            <div className="detail-links">
              {(sponsor.Website?.value?.href || page.mode.isEditing) && (
                <Link field={sponsor.Website} />
              )}
            </div>
          </div>
        </div>
      </div>
      <div className="container detail-columns">
        <div>
          <h2>{t('About this sponsor') || 'About this sponsor'}</h2>
          <RichText className="rich-text" field={sponsor.Description} />
        </div>
      </div>
    </article>
  );
};

export const Default = EventSponsorDetail;
