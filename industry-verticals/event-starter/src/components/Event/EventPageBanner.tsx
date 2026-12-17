'use client';
import type { JSX } from 'react';
import { Field, ImageField, Text, useSitecore } from '@sitecore-content-sdk/nextjs';
import { ComponentProps } from 'lib/component-props';
import EventImage from './EventImage';

type BannerFields = { Title?: Field<string>; Summary?: Field<string>; BannerImage?: ImageField };

/** Shows the title, summary and image of the current page. */
const EventPageBanner = ({ params }: ComponentProps): JSX.Element => {
  const { page } = useSitecore();
  const fields = page.layout.sitecore.route?.fields as BannerFields | undefined;
  const hasImage = !!fields?.BannerImage?.value?.src;

  return (
    <section className={`page-banner ${params?.styles || ''}`}>
      {(hasImage || page.mode.isEditing) && <EventImage field={fields?.BannerImage} />}
      <div className="container">
        <Text tag="h1" field={fields?.Title} />
        <Text tag="p" field={fields?.Summary} />
      </div>
    </section>
  );
};

export const Default = EventPageBanner;
