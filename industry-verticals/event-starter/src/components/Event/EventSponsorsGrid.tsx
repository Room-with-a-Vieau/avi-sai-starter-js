import type { JSX } from 'react';
import { ComponentWithContextProps } from 'lib/component-props';
import { getChildren } from 'src/lib/event-data';
import { groupBy } from 'src/lib/group-by';
import { EmptyHint, SponsorTile } from './EventCards';

/** The sponsors below the current page, grouped by level. */
const EventSponsorsGrid = async ({ params, page }: ComponentWithContextProps): Promise<JSX.Element> => {
  const sponsors = await getChildren('sponsor', page.layout.sitecore.route?.itemId, page.locale);
  const groups = groupBy(sponsors, (sponsor) => sponsor.level?.jsonValue?.value?.trim() ?? '');

  return (
    <section className={`event-section ${params?.styles || ''}`}>
      <div className="container">
        {!sponsors.length && <EmptyHint>Sponsors will be announced soon.</EmptyHint>}
        {groups.map(([label, items]) => (
          <div className="card-group" key={label}>
            {label && <h2>{label}</h2>}
            <div className="card-grid">
              {items.map((sponsor) => (
                <SponsorTile key={sponsor.id} sponsor={sponsor} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export const Default = EventSponsorsGrid;
