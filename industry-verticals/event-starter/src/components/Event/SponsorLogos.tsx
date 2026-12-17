import type { JSX } from 'react';
import { Field, RichText, Text } from '@sitecore-content-sdk/nextjs';
import { ComponentWithContextProps } from 'lib/component-props';
import { getAllInSite } from 'src/lib/event-data';
import { EmptyHint, SponsorTile } from './EventCards';

type SponsorLogosProps = ComponentWithContextProps & {
  fields?: { Title?: Field<string>; Text?: Field<string> };
};

/** Every sponsor of the event. */
const SponsorLogos = async ({ fields, params, page }: SponsorLogosProps): Promise<JSX.Element> => {
  const sponsors = await getAllInSite('sponsor', page.layout.sitecore.route?.itemId, page.locale);

  if (!sponsors.length && !page.mode.isEditing) {
    return <></>;
  }

  return (
    <section className={`event-section ${params?.styles || ''}`}>
      <div className="container">
        <Text tag="h2" field={fields?.Title} />
        <RichText className="section-intro rich-text" field={fields?.Text} />
        {!sponsors.length && <EmptyHint>Add sponsors below the Sponsors page.</EmptyHint>}
        <div className="card-grid">
          {sponsors.map((sponsor) => (
            <SponsorTile key={sponsor.id} sponsor={sponsor} />
          ))}
        </div>
      </div>
    </section>
  );
};

export const Default = SponsorLogos;
