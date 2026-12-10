'use client';

import { JSX, useState } from 'react';
import {
  Field,
  ImageField,
  LinkField,
  Text,
  RichText,
  Image,
  Link,
  useSitecore,
} from '@sitecore-content-sdk/nextjs';

type JsonValue<T> = { jsonValue: T };

interface CardItem {
  id: string;
  image?: JsonValue<ImageField>;
  eyebrow?: JsonValue<Field<string>>;
  title?: JsonValue<Field<string>>;
  text?: JsonValue<Field<string>>;
  link?: JsonValue<LinkField>;
}

interface CardGridFields {
  data?: {
    datasource?: {
      title?: JsonValue<Field<string>>;
      text?: JsonValue<Field<string>>;
      // the domains look reads its side card, list heading and buttons from this list (Edge refuses more named fields in one query)
      extra?: { name: string; jsonValue: unknown }[];
      children?: { results?: CardItem[] };
    };
  };
}

export type CardGridProps = {
  params: { [key: string]: string };
  fields: CardGridFields;
};

type Look = 'cards' | 'icons' | 'rows' | 'slate' | 'domains';

const PAGE_SIZE: Record<Look, number> = { cards: 8, icons: 99, rows: 99, slate: 99, domains: 99 };

const CardGridView = ({
  props,
  look,
  client,
}: {
  props: CardGridProps;
  look: Look;
  client: boolean;
}): JSX.Element => {
  const { page } = useSitecore();
  const isEditing = page.mode.isEditing;
  const [current, setCurrent] = useState(0);
  const id = props.params?.RenderingIdentifier;
  const styles = props.params?.styles || '';
  const ds = props.fields?.data?.datasource;
  const items = ds?.children?.results ?? [];

  if (!ds) {
    return (
      <div className={`component card-grid ${styles}`} id={id || undefined}>
        <div className="container">{isEditing ? 'Card Grid: choose a datasource' : null}</div>
      </div>
    );
  }

  const size = PAGE_SIZE[look];
  // the prospect's card titles are links / plain text, not headings: only the section title is a heading in the client looks
  const TitleTag = client && look !== 'rows' ? 'div' : 'h3';
  const pages = Math.max(1, Math.ceil(items.length / size));
  const shown = items.slice(current * size, current * size + size);
  const has = (v?: { value?: unknown }) => !!v?.value || isEditing;

  if (look === 'domains') {
    const pick = <T,>(name: string) =>
      ({ jsonValue: ds.extra?.find((f) => f.name === name)?.jsonValue as T | undefined });
    const x = {
      asideTitle: pick<Field<string>>('AsideTitle'),
      stat1Value: pick<Field<string>>('Stat1Value'),
      stat1Label: pick<Field<string>>('Stat1Label'),
      stat2Value: pick<Field<string>>('Stat2Value'),
      stat2Label: pick<Field<string>>('Stat2Label'),
      asideImage: pick<ImageField>('AsideImage'),
      listTitle: pick<Field<string>>('ListTitle'),
      link: pick<LinkField>('Link'),
      link2: pick<LinkField>('Link2'),
    };
    const stats = [
      [x.stat1Value, x.stat1Label],
      [x.stat2Value, x.stat2Label],
    ] as const;
    return (
      <div className={`component card-grid card-grid--domains card-grid--isaca ${styles}`} id={id || undefined}>
        <div className="container">
          {(has(ds.title?.jsonValue) || has(ds.text?.jsonValue)) && (
            <div className="card-grid__intro">
              {has(ds.title?.jsonValue) && <Text tag="h2" className="card-grid__title" field={ds.title?.jsonValue} />}
              {has(ds.text?.jsonValue) && <RichText className="card-grid__text" field={ds.text?.jsonValue} />}
            </div>
          )}
          <div className="card-grid__split">
            <aside className="card-grid__aside">
              {has(x.asideTitle.jsonValue) && (
                <Text tag="h3" className="card-grid__aside-title" field={x.asideTitle.jsonValue} />
              )}
              {stats.map(([value, label], i) =>
                has(value?.jsonValue) || has(label?.jsonValue) ? (
                  <div className="card-grid__stat" key={i}>
                    {has(value?.jsonValue) && <Text tag="p" className="card-grid__stat-value" field={value?.jsonValue} />}
                    {has(label?.jsonValue) && <Text tag="p" className="card-grid__stat-label" field={label?.jsonValue} />}
                  </div>
                ) : null
              )}
              {(x.asideImage.jsonValue?.value?.src || isEditing) && (
                <Image field={x.asideImage.jsonValue} className="card-grid__aside-image" />
              )}
            </aside>
            <div className="card-grid__main">
              {has(x.listTitle.jsonValue) && (
                <Text tag="h3" className="card-grid__list-title" field={x.listTitle.jsonValue} />
              )}
              <div className="card-grid__items">
                {items.map((item) => (
                  <div key={item.id} className="card-grid__domain">
                    {(item.image?.jsonValue?.value?.src || isEditing) && (
                      <Image field={item.image?.jsonValue} className="card-grid__domain-icon" />
                    )}
                    {item.link?.jsonValue?.value?.href || isEditing ? (
                      <Link field={item.link?.jsonValue as LinkField} className="card-grid__domain-link" />
                    ) : (
                      <Text tag="span" className="card-grid__domain-link" field={item.title?.jsonValue} />
                    )}
                  </div>
                ))}
              </div>
              {(x.link.jsonValue?.value?.href || x.link2.jsonValue?.value?.href || isEditing) && (
                <div className="card-grid__actions">
                  {(x.link.jsonValue?.value?.href || isEditing) && (
                    <Link field={x.link.jsonValue as LinkField} className="isaca-btn isaca-btn--solid" />
                  )}
                  {(x.link2.jsonValue?.value?.href || isEditing) && (
                    <Link field={x.link2.jsonValue as LinkField} className="isaca-btn isaca-btn--outline" />
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`component card-grid card-grid--${look} ${client ? 'card-grid--isaca' : ''} ${styles}`}
      id={id || undefined}
    >
      <div className="container">
        {(has(ds.title?.jsonValue) || has(ds.text?.jsonValue)) && (
          <div className="card-grid__intro">
            {has(ds.title?.jsonValue) && (
              <Text tag="h2" className="card-grid__title" field={ds.title?.jsonValue} />
            )}
            {has(ds.text?.jsonValue) && (
              <RichText className="card-grid__text" field={ds.text?.jsonValue} />
            )}
          </div>
        )}
        <div className="card-grid__items">
          {shown.map((item) => {
            const link = item.link?.jsonValue;
            // A link without text makes the whole card clickable (the title carries the link).
            const wholeCard = !isEditing && !!link?.value?.href && !link?.value?.text;
            const tintedRow = look === 'rows' && (!link?.value?.href || (items.length >= 3 && items.length <= 5));
            return (
            <article
              key={item.id}
              className={`card-grid__card ${wholeCard ? 'card-grid__card--linked' : ''} ${tintedRow ? 'card-grid__card--tinted' : ''}`}
            >
              {(item.image?.jsonValue?.value?.src || isEditing) && (
                <div className="card-grid__media">
                  <Image field={item.image?.jsonValue} className="card-grid__image" />
                </div>
              )}
              <div className="card-grid__body">
                {look !== 'icons' && has(item.eyebrow?.jsonValue) && (
                  <Text tag="span" className="card-grid__eyebrow" field={item.eyebrow?.jsonValue} />
                )}
                {has(item.title?.jsonValue) &&
                  (wholeCard ? (
                    <TitleTag className="card-grid__card-title">
                      <Link field={link as LinkField} className="card-grid__card-link">
                        <Text field={item.title?.jsonValue} />
                      </Link>
                    </TitleTag>
                  ) : (
                    <Text tag={TitleTag} className="card-grid__card-title" field={item.title?.jsonValue} />
                  ))}
                {has(item.text?.jsonValue) && (
                  <RichText className="card-grid__card-text" field={item.text?.jsonValue} />
                )}
                {!wholeCard && (link?.value?.href || isEditing) && (
                  <Link
                    field={item.link?.jsonValue as LinkField}
                    className={look === 'rows' ? 'button button-main card-grid__button' : 'card-grid__link isaca-cta'}
                  />
                )}
              </div>
            </article>
            );
          })}
        </div>
        {pages > 1 && (
          <nav className="card-grid__pager" aria-label="Pages">
            {Array.from({ length: pages }, (_, i) => (
              <button
                key={i}
                type="button"
                className={`card-grid__page ${i === current ? 'is-active' : ''}`}
                aria-current={i === current ? 'page' : undefined}
                onClick={() => setCurrent(i)}
              >
                {i + 1}
              </button>
            ))}
          </nav>
        )}
      </div>
    </div>
  );
};

export const Default = (props: CardGridProps): JSX.Element => (
  <CardGridView props={props} look="cards" client={false} />
);

export const Isaca = (props: CardGridProps): JSX.Element => (
  <CardGridView props={props} look="cards" client={true} />
);

export const IsacaIcons = (props: CardGridProps): JSX.Element => (
  <CardGridView props={props} look="icons" client={true} />
);

export const IsacaRows = (props: CardGridProps): JSX.Element => (
  <CardGridView props={props} look="rows" client={true} />
);


/* IsacaSlate: three photo cards with title, text and a text link, white on the slate band */
export const IsacaSlate = (props: CardGridProps): JSX.Element => (
  <CardGridView props={props} look="slate" client={true} />
);

/* IsacaDomains: a grey side card (title, two stats, a badge) beside a list heading, icon links in two columns and two buttons */
export const IsacaDomains = (props: CardGridProps): JSX.Element => (
  <CardGridView props={props} look="domains" client={true} />
);
