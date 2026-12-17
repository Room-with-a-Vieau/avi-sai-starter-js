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
import { RegisterButton } from './EventSettingsContext';

type CallToActionProps = ComponentProps & {
  fields: { Title?: Field<string>; Text?: Field<string>; Image?: ImageField };
};

const EventCallToAction = ({ fields, params }: CallToActionProps): JSX.Element => (
  <section className={`event-cta ${params?.styles || ''}`}>
    <EventImage field={fields.Image} />
    <div className="container">
      <div className="cta-card">
        <Text tag="h2" field={fields.Title} />
        <RichText className="rich-text" field={fields.Text} />
        <RegisterButton />
      </div>
    </div>
  </section>
);

export const Default = withDatasourceCheck()<CallToActionProps>(EventCallToAction);
