'use client';
import type { JSX } from 'react';
import {
  DateField,
  Field,
  ImageField,
  RichText,
  Text,
  useSitecore,
} from '@sitecore-content-sdk/nextjs';
import { ComponentProps } from 'lib/component-props';
import { formatEventDates } from 'src/lib/event-dates';
import { QueryField, SiteLookup } from 'src/types/event';
import { useI18n } from 'src/hooks/useI18n';
import EventImage from './EventImage';
import { RegisterButton } from './EventSettingsContext';

type HeroProps = ComponentProps & {
  fields: {
    data?: {
      datasource?: {
        eyebrow?: QueryField<Field<string>>;
        text?: QueryField<Field<string>>;
        image?: QueryField<ImageField>;
      };
      item?: {
        site?: SiteLookup<{
          settings?: {
            results?: {
              eventName?: QueryField<Field<string>>;
              tagline?: QueryField<Field<string>>;
              startDate?: QueryField<Field<string>>;
              endDate?: QueryField<Field<string>>;
              venue?: QueryField<Field<string>>;
            }[];
          };
        }>;
      };
    };
  };
};

const EventHero = ({ fields, params }: HeroProps): JSX.Element => {
  const { page } = useSitecore();
  const { t } = useI18n();
  const hero = fields?.data?.datasource;
  const settings = (fields?.data?.item?.site?.[0]?.children?.results ?? []).flatMap(
    (folder) => folder.settings?.results ?? []
  )[0];
  const start = settings?.startDate?.jsonValue;
  const end = settings?.endDate?.jsonValue;
  const dates =
    formatEventDates(start?.value, end?.value, page.locale) ||
    t('Dates to be announced') ||
    'Dates to be announced';

  return (
    <section className={`event-hero ${params?.styles || ''}`}>
      <EventImage field={hero?.image?.jsonValue} />
      <div className="container">
        <div className="hero-card">
          <Text tag="p" className="hero-eyebrow" field={hero?.eyebrow?.jsonValue} />
          <Text tag="h1" field={settings?.eventName?.jsonValue} />
          <Text tag="p" className="hero-tagline" field={settings?.tagline?.jsonValue} />
          <p className="hero-facts">
            {page.mode.isEditing && start ? (
              <>
                <DateField tag="span" field={start} render={() => dates} />
                {end && <DateField tag="span" field={end} render={() => ' (end date)'} />}
              </>
            ) : (
              <span>{dates}</span>
            )}
            <Text tag="span" field={settings?.venue?.jsonValue} />
          </p>
          <RichText className="rich-text" field={hero?.text?.jsonValue} />
          <RegisterButton />
        </div>
      </div>
    </section>
  );
};

export const Default = EventHero;
