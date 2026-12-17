import type { JSX } from 'react';
import { ComponentWithContextProps } from 'lib/component-props';
import { getChildren } from 'src/lib/event-data';
import { groupBy } from 'src/lib/group-by';
import { EmptyHint, SessionTile } from './EventCards';

/** The sessions below the current page, grouped by day. */
const EventSessionsGrid = async ({ params, page }: ComponentWithContextProps): Promise<JSX.Element> => {
  const sessions = await getChildren('session', page.layout.sitecore.route?.itemId, page.locale);
  const groups = groupBy(sessions, (session) => session.day?.jsonValue?.value?.trim() ?? '');

  return (
    <section className={`event-section ${params?.styles || ''}`}>
      <div className="container">
        {!sessions.length && <EmptyHint>The program will be announced soon.</EmptyHint>}
        {groups.map(([label, items]) => (
          <div className="card-group" key={label}>
            {label && <h2>{label}</h2>}
            <div className="card-grid card-grid-3">
              {items.map((session) => (
                <SessionTile key={session.id} session={session} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export const Default = EventSessionsGrid;
