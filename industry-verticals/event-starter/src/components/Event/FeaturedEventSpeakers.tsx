import type { JSX } from 'react';
import { Field, RichText, Text } from '@sitecore-content-sdk/nextjs';
import { ComponentWithContextProps } from 'lib/component-props';
import { getAllInSite } from 'src/lib/event-data';
import { EmptyHint, SpeakerTile } from './EventCards';

type FeaturedEventSpeakersProps = ComponentWithContextProps & {
  fields?: { Title?: Field<string>; Text?: Field<string> };
};

/** The speakers ticked as Featured. */
const FeaturedEventSpeakers = async ({
  fields,
  params,
  page,
}: FeaturedEventSpeakersProps): Promise<JSX.Element> => {
  const speakers = (
    await getAllInSite('speaker', page.layout.sitecore.route?.itemId, page.locale)
  ).filter((speaker) => speaker.featured?.value === '1');

  if (!speakers.length && !page.mode.isEditing) {
    return <></>;
  }

  return (
    <section className={`event-section event-section-dark ${params?.styles || ''}`}>
      <div className="container">
        <Text tag="h2" field={fields?.Title} />
        <RichText className="section-intro rich-text" field={fields?.Text} />
        {!speakers.length && <EmptyHint>Tick Featured on a speaker to show them here.</EmptyHint>}
        <div className="card-grid card-grid-3">
          {speakers.map((speaker) => (
            <SpeakerTile key={speaker.id} speaker={speaker} />
          ))}
        </div>
      </div>
    </section>
  );
};

export const Default = FeaturedEventSpeakers;
