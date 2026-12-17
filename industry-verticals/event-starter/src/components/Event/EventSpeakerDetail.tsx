import type { JSX } from 'react';
import { Field, ImageField, Link, LinkField, RichText, Text } from '@sitecore-content-sdk/nextjs';
import { ComponentWithContextProps } from 'lib/component-props';
import { getAllInSite } from 'src/lib/event-data';
import { SessionTile } from './EventCards';
import EventImage from './EventImage';
import Phrase from './Phrase';

type SpeakerFields = {
  Name?: Field<string>;
  JobTitle?: Field<string>;
  Company?: Field<string>;
  Picture?: ImageField;
  Description?: Field<string>;
  Website?: LinkField;
  LinkedIn?: LinkField;
};

const normalizeId = (id?: string): string => (id ?? '').replace(/[^0-9a-f]/gi, '').toLowerCase();

const EventSpeakerDetail = async ({ params, page }: ComponentWithContextProps): Promise<JSX.Element> => {
  const { route } = page.layout.sitecore;
  const speaker = (route?.fields ?? {}) as SpeakerFields;
  const allSessions = await getAllInSite('session', route?.itemId, page.locale);
  const sessions = allSessions.filter((session) =>
    session.speakers?.targetItems?.some(
      (target) => normalizeId(target.id) === normalizeId(route?.itemId)
    )
  );

  return (
    <article className={`event-detail ${params?.styles || ''}`}>
      <div className="detail-hero">
        <div className="container">
          <EventImage field={speaker.Picture} alt={speaker.Name?.value} kind="person" />
          <div>
            <Text tag="h1" field={speaker.Name} />
            <Text tag="p" field={speaker.JobTitle} />
            <Text tag="p" field={speaker.Company} />
            <div className="detail-links">
              {[speaker.Website, speaker.LinkedIn].map(
                (link, index) =>
                  (link?.value?.href || page.mode.isEditing) && <Link key={index} field={link} />
              )}
            </div>
          </div>
        </div>
      </div>
      <div className="container detail-columns">
        <div>
          <h2>
            <Phrase>Biography</Phrase>
          </h2>
          <RichText className="rich-text" field={speaker.Description} />
        </div>
        {sessions.length > 0 && (
          <aside>
            <h2>
              <Phrase>Sessions</Phrase>
            </h2>
            {sessions.map((session) => (
              <SessionTile key={session.id} session={session} />
            ))}
          </aside>
        )}
      </div>
    </article>
  );
};

export const Default = EventSpeakerDetail;
