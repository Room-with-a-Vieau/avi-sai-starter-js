'use client';
import type { JSX } from 'react';
import {
  Field,
  ImageField,
  RichText,
  Text,
  withDatasourceCheck,
} from '@sitecore-content-sdk/nextjs';
import { ComponentProps } from 'lib/component-props';
import EventImage from './EventImage';

type HighlightsProps = ComponentProps & {
  fields: {
    Title?: Field<string>;
    Text?: Field<string>;
    Image1?: ImageField;
    Title1?: Field<string>;
    Text1?: Field<string>;
    Image2?: ImageField;
    Title2?: Field<string>;
    Text2?: Field<string>;
    Image3?: ImageField;
    Title3?: Field<string>;
    Text3?: Field<string>;
  };
};

const EventHighlights = ({ fields, params }: HighlightsProps): JSX.Element => {
  const columns = [
    { image: fields.Image1, title: fields.Title1, text: fields.Text1 },
    { image: fields.Image2, title: fields.Title2, text: fields.Text2 },
    { image: fields.Image3, title: fields.Title3, text: fields.Text3 },
  ];

  return (
    <section className={`event-section event-highlights ${params?.styles || ''}`}>
      <div className="container">
        <Text tag="h2" field={fields.Title} />
        <RichText className="section-intro rich-text" field={fields.Text} />
        <div className="highlight-columns">
          {columns.map((column, index) => (
            <div key={index}>
              <EventImage field={column.image} />
              <Text tag="h3" field={column.title} />
              <Text tag="p" field={column.text} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export const Default = withDatasourceCheck()<HighlightsProps>(EventHighlights);
