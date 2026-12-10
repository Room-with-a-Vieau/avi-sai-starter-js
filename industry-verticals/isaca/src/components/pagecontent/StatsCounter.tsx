'use client';

import { JSX } from 'react';
import { Field, ImageField, NextImage, RichText, Text, useSitecore } from '@sitecore-content-sdk/nextjs';
import { CountUp } from 'components/non-sitecore/CountUp';
import { DottedAccent } from 'components/non-sitecore/DottedAccent';

interface Fields {
  Image1: ImageField;
  Image2: ImageField;
  Value1: Field<string>;
  Symbol1: Field<string>;
  Caption1: Field<string>;
  Value2: Field<string>;
  Symbol2: Field<string>;
  Caption2: Field<string>;
  Value3: Field<string>;
  Symbol3: Field<string>;
  Caption3: Field<string>;
}

export type StatsCounterProps = {
  params: { [key: string]: string };
  fields: Fields;
};

export const Default = (props: StatsCounterProps): JSX.Element => {
  const id = props.params.RenderingIdentifier;
  const { page } = useSitecore();
  const isPageEditing = page.mode.isEditing;
  const sxaStyles = `${props.params?.styles || ''}`;

  return (
    <div
      className={`component stats-counter component-spaced ${sxaStyles}`}
      id={id ? id : undefined}
    >
      <div className="container container-wide-fluid">
        <NextImage field={props.fields?.Image1} className="image-left" width={300} height={300} />
        <div className="container">
          <DottedAccent className="dotted-accent-top" />
          <div className="row gx-0">
            <div className="col-lg-4">
              <p className="display-6 fw-bold">
                <span>
                  {isPageEditing ? (
                    <Text field={props.fields?.Value1} />
                  ) : (
                    <CountUp value={parseInt(props.fields?.Value1.value)} />
                  )}
                </span>
                <span>
                  <Text field={props.fields?.Symbol1} />
                </span>
              </p>
              <p className="fs-5 mb-0">
                <Text field={props.fields?.Caption1} />
              </p>
            </div>
            <div className="col-lg-4">
              <p className="display-6 fw-bold">
                <span>
                  {isPageEditing ? (
                    <Text field={props.fields?.Value2} />
                  ) : (
                    <CountUp value={parseInt(props.fields?.Value2.value)} />
                  )}
                </span>
                <span>
                  <Text field={props.fields?.Symbol2} />
                </span>
              </p>
              <p className="fs-5 mb-0">
                <Text field={props.fields?.Caption2} />
              </p>
            </div>
            <div className="col-lg-4">
              <p className="display-6 fw-bold">
                <span>
                  {isPageEditing ? (
                    <Text field={props.fields?.Value3} />
                  ) : (
                    <CountUp value={parseInt(props.fields?.Value3.value)} />
                  )}
                </span>
                <span>
                  <Text field={props.fields?.Symbol3} />
                </span>
              </p>
              <p className="fs-5 mb-0">
                <Text field={props.fields?.Caption3} />
              </p>
            </div>
          </div>
          <DottedAccent className="dotted-accent-bottom" />
        </div>
        <NextImage field={props.fields?.Image2} className="image-right" width={300} height={300} />
      </div>
    </div>
  );
};


/* Isaca variant: centered heading and intro (extra fields of the derived template StatsCounterIsaca),
   then three numbers in Roboto Condensed 52/700 teal with uppercase slate captions */
type IsacaStatsFields = Fields & { Heading?: Field<string>; Intro?: Field<string> };

export const Isaca = (props: StatsCounterProps): JSX.Element => {
  const id = props.params?.RenderingIdentifier;
  const { page } = useSitecore();
  const isEditing = page.mode.isEditing;
  const f = props.fields as IsacaStatsFields;
  const stats = [
    { value: f?.Value1, symbol: f?.Symbol1, caption: f?.Caption1 },
    { value: f?.Value2, symbol: f?.Symbol2, caption: f?.Caption2 },
    { value: f?.Value3, symbol: f?.Symbol3, caption: f?.Caption3 },
  ].filter((x) => x.value?.value || isEditing);

  return (
    <div className={`component stats-counter isaca-stats ${props.params?.styles || ''}`} id={id || undefined}>
      <div className="container">
        {(f?.Heading?.value || f?.Intro?.value || isEditing) && (
          <div className="isaca-stats__intro">
            {(f?.Heading?.value || isEditing) && <Text tag="h2" className="isaca-stats__heading" field={f?.Heading} />}
            {(f?.Intro?.value || isEditing) && <RichText className="isaca-stats__text" field={f?.Intro} />}
          </div>
        )}
        <div className="isaca-stats__row">
          {stats.map((x, i) => (
            <div key={i} className="isaca-stats__item">
              <p className="isaca-stats__value">
                {isEditing ? (
                  <Text field={x.value} />
                ) : (
                  <CountUp value={parseInt(x.value?.value || '0', 10)} />
                )}
                <Text field={x.symbol} />
              </p>
              {(x.caption?.value || isEditing) && <Text tag="p" className="isaca-stats__caption" field={x.caption} />}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
