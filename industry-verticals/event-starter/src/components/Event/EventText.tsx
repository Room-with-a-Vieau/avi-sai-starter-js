'use client';
import type { JSX } from 'react';
import { Field, RichText, Text, withDatasourceCheck } from '@sitecore-content-sdk/nextjs';
import { ComponentProps } from 'lib/component-props';

type TextProps = ComponentProps & {
  fields: { Title?: Field<string>; Text?: Field<string> };
};

const EventText = ({ fields, params }: TextProps): JSX.Element => (
  <section className={`event-section event-text ${params?.styles || ''}`}>
    <div className="container">
      <Text tag="h2" field={fields.Title} />
      <RichText className="rich-text" field={fields.Text} />
    </div>
  </section>
);

export const Default = withDatasourceCheck()<TextProps>(EventText);
