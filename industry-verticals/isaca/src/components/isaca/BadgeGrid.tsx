'use client';

import { JSX } from 'react';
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

interface BadgeItem {
  id: string;
  image?: JsonValue<ImageField>;
  title?: JsonValue<Field<string>>;
  link?: JsonValue<LinkField>;
}

interface BadgeGridFields {
  data?: {
    datasource?: {
      title?: JsonValue<Field<string>>;
      text?: JsonValue<Field<string>>;
      children?: { results?: BadgeItem[] };
    };
  };
}

export type BadgeGridProps = {
  params: { [key: string]: string };
  fields: BadgeGridFields;
};

type Look = 'tiles' | 'icon-list';

const BadgeGridView = ({
  props,
  look,
  client,
}: {
  props: BadgeGridProps;
  look: Look;
  client: boolean;
}): JSX.Element => {
  const { page } = useSitecore();
  const isEditing = page.mode.isEditing;
  const id = props.params?.RenderingIdentifier;
  const styles = props.params?.styles || '';
  const ds = props.fields?.data?.datasource;
  const items = ds?.children?.results ?? [];
  const hasTitle = !!ds?.title?.jsonValue?.value || isEditing;
  const hasText = !!ds?.text?.jsonValue?.value || isEditing;

  if (!ds) {
    return (
      <div className={`component badge-grid ${styles}`} id={id || undefined}>
        <div className="container">{isEditing ? 'Badge Grid: choose a datasource' : null}</div>
      </div>
    );
  }

  return (
    <div
      className={`component badge-grid badge-grid--${look} ${client ? 'badge-grid--isaca' : ''} ${styles}`}
      id={id || undefined}
    >
      <div className="container">
        {(hasTitle || hasText) && (
          <div className="badge-grid__intro">
            {hasTitle && <Text tag="h2" className="badge-grid__title" field={ds.title?.jsonValue} />}
            {hasText && <RichText className="badge-grid__text" field={ds.text?.jsonValue} />}
          </div>
        )}
        <ul className="badge-grid__items">
          {items.map((item) => {
            const hasHref = !!item.link?.jsonValue?.value?.href;
            const label = <Text tag="span" className="badge-grid__label" field={item.title?.jsonValue} />;
            const img = (item.image?.jsonValue?.value?.src || isEditing) && (
              <span className="badge-grid__media">
                <Image field={item.image?.jsonValue} className="badge-grid__image" />
              </span>
            );
            return (
              <li key={item.id} className="badge-grid__item">
                {isEditing ? (
                  <div className="badge-grid__card">
                    {img}
                    {label}
                    <Link field={item.link?.jsonValue as LinkField} className="badge-grid__edit-link" />
                  </div>
                ) : hasHref ? (
                  <Link field={item.link?.jsonValue as LinkField} className="badge-grid__card">
                    {img}
                    {label}
                  </Link>
                ) : (
                  <div className="badge-grid__card">
                    {img}
                    {label}
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
};

export const Default = (props: BadgeGridProps): JSX.Element => (
  <BadgeGridView props={props} look="tiles" client={false} />
);

export const Isaca = (props: BadgeGridProps): JSX.Element => (
  <BadgeGridView props={props} look="tiles" client={true} />
);

export const IsacaIconList = (props: BadgeGridProps): JSX.Element => (
  <BadgeGridView props={props} look="icon-list" client={true} />
);
