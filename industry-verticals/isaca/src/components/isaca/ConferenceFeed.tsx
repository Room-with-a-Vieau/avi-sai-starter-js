'use client';

import { JSX, useEffect, useState } from 'react';
import { Field, Text, RichText, useSitecore } from '@sitecore-content-sdk/nextjs';

interface ConferenceFeedFields {
  Title?: Field<string>;
  Text?: Field<string>;
  MaxItems?: Field<number | string>;
}

export type ConferenceFeedProps = {
  params: { [key: string]: string };
  fields: ConferenceFeedFields;
};

interface Conference {
  id: string;
  type: string;
  title: string;
  summary: string;
  dates: string;
  image: string;
  url: string;
}

// Demo stand-in for the events API (CoreAPI): the cards are read at render time, nothing is synced into Sitecore.
const FEED_URL = process.env.NEXT_PUBLIC_CONFERENCE_FEED_URL || '/demo-feeds/conferences.json';

const ConferenceFeedView = ({
  props,
  client,
}: {
  props: ConferenceFeedProps;
  client: boolean;
}): JSX.Element => {
  const { page } = useSitecore();
  const isEditing = page.mode.isEditing;
  const [items, setItems] = useState<Conference[] | null>(null);
  const [failed, setFailed] = useState(false);
  const id = props.params?.RenderingIdentifier;
  const styles = props.params?.styles || '';
  const f = props.fields;
  const max = Number(f?.MaxItems?.value) || 6;

  useEffect(() => {
    let active = true;
    fetch(FEED_URL, { cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((d: { items?: Conference[] }) => active && setItems(d.items ?? []))
      .catch(() => active && setFailed(true));
    return () => {
      active = false;
    };
  }, []);

  return (
    <div
      className={`component conference-feed ${client ? 'conference-feed--isaca' : ''} ${styles}`}
      id={id || undefined}
    >
      <div className="container">
        {(f?.Title?.value || isEditing) && (
          <Text tag="h2" className="conference-feed__title" field={f?.Title} />
        )}
        {(f?.Text?.value || isEditing) && (
          <RichText className="conference-feed__text" field={f?.Text} />
        )}
        {isEditing && (
          <p className="conference-feed__note">
            Cards come from the events feed at render time (showing up to {max}).
          </p>
        )}
        {failed && <p className="conference-feed__empty">Events are not available right now.</p>}
        <div className="conference-feed__items">
          {(items ?? []).slice(0, max).map((c) => (
            <div key={c.id} className="conference-feed__card">
              <a className="conference-feed__link" href={c.url}>
              <span className="conference-feed__media">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={c.image} alt={c.title} loading="lazy" />
              </span>
              <span className="conference-feed__body">
                <span className="conference-feed__eyebrow">{c.type}</span>
                <span className="conference-feed__card-title">{c.title}</span>
                <span className="conference-feed__summary">{c.summary}</span>
                <span className="conference-feed__dates">{c.dates}</span>
              </span>
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export const Default = (props: ConferenceFeedProps): JSX.Element => (
  <ConferenceFeedView props={props} client={false} />
);

export const Isaca = (props: ConferenceFeedProps): JSX.Element => (
  <ConferenceFeedView props={props} client={true} />
);
