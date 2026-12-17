import type { JSX } from 'react';
import { ComponentWithContextProps } from 'lib/component-props';
import { getChildren } from 'src/lib/event-data';
import { EmptyHint, SpeakerTile } from './EventCards';

/** The speakers below the current page. */
const EventSpeakersGrid = async ({ params, page }: ComponentWithContextProps): Promise<JSX.Element> => {
  const speakers = await getChildren('speaker', page.layout.sitecore.route?.itemId, page.locale);

  return (
    <section className={`event-section ${params?.styles || ''}`}>
      <div className="container">
        {!speakers.length && <EmptyHint>Speakers will be announced soon.</EmptyHint>}
        <div className="card-grid">
          {speakers.map((speaker) => (
            <SpeakerTile key={speaker.id} speaker={speaker} />
          ))}
        </div>
      </div>
    </section>
  );
};

export const Default = EventSpeakersGrid;
