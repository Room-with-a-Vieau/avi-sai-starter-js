'use client';

import { JSX } from 'react';
import { Field, Text, useSitecore } from '@sitecore-content-sdk/nextjs';
import { CountUp } from 'components/non-sitecore/CountUp';
import { avuClass, hasText, AvuIntro, IntroFields } from 'lib/avu';

interface Fields {
  Title1: Field<string>;
  Amount1: Field<string>;
  Currency1: Field<string>;
  Subtitle1: Field<string>;
  Value1: Field<string>;
  Amount2: Field<string>;
  Currency2: Field<string>;
  Subtitle2: Field<string>;
}

export type RichTextProps = {
  params: { [key: string]: string };
  fields: Fields;
};

export const Default = (props: RichTextProps): JSX.Element => {
  const id = props.params.RenderingIdentifier;
  const { page } = useSitecore();
  const isPageEditing = page.mode.isEditing;
  const sxaStyles = `${props.params?.styles || ''}`;

  return (
    <div className={`component comparison ${sxaStyles}`} id={id ? id : undefined}>
      <div className="title">
        <Text field={props.fields?.Title1} />
      </div>
      <div className="d-flex justify-content-around">
        <div className="item">
          <div className="value">
            <span className="amount">
              {isPageEditing ? (
                <Text field={props.fields?.Amount1} />
              ) : (
                <CountUp value={parseInt(props.fields?.Amount1.value)} />
              )}
            </span>{' '}
            <span className="currency">
              <Text field={props.fields?.Currency1} />
            </span>
          </div>
          <span className="subtitle">
            <Text field={props.fields?.Subtitle1} />
          </span>
        </div>
        <div className="operator">
          <Text field={props.fields?.Value1} />
        </div>
        <div className="item">
          <div className="value">
            <span className="amount">
              {isPageEditing ? (
                <Text field={props.fields?.Amount2} />
              ) : (
                <CountUp value={parseInt(props.fields?.Amount2.value)} />
              )}
            </span>{' '}
            <span className="currency">
              <Text field={props.fields?.Currency2} />
            </span>
          </div>
          <span className="subtitle">
            <Text field={props.fields?.Subtitle2} />
          </span>
        </div>
      </div>
    </div>
  );
};

/* AndrewVieauniversity variants. WithIntro: intro (serif heading, text, red button) above a two-column fact table on a
   #eaeaea card: a 20px/500 title row, then each column's figure (Amount + Currency) and its 16px caption (Subtitle). */
type ComparisonAvuProps = RichTextProps & { fields: RichTextProps['fields'] & IntroFields };

const ComparisonAvu = ({ props, look }: { props: ComparisonAvuProps; look: string }): JSX.Element => {
  const id = props.params.RenderingIdentifier;
  const { page } = useSitecore();
  const isEditing = page.mode.isEditing;
  const f = props.fields;
  const cols = [1, 2].map((n) => ({
    amount: f?.[`Amount${n}` as 'Amount1'],
    currency: f?.[`Currency${n}` as 'Currency1'],
    subtitle: f?.[`Subtitle${n}` as 'Subtitle1'],
  }));
  return (
    <div className={`${avuClass('comparison', look, props.params?.styles)} avu-pad`} id={id || undefined}>
      <div className="avu-wrap">
        <AvuIntro fields={f} isEditing={isEditing} />
        <div className="avu-card avu-rounded avu-compare">
          {(isEditing || hasText(f?.Title1)) && <Text field={f?.Title1} tag="h3" className="avu-h-card avu-compare-title" />}
          <div className="avu-grid avu-grid-2">
            {cols.map((c, i) => (
              <div className="avu-compare-col" key={i}>
                {(isEditing || hasText(c.amount)) && (
                  <p className="avu-compare-figure">
                    {(isEditing || hasText(c.currency)) && <Text field={c.currency} />}
                    <Text field={c.amount} />
                  </p>
                )}
                {(isEditing || hasText(c.subtitle)) && <Text field={c.subtitle} tag="p" className="avu-lead" />}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export const AndrewVieauniversity = (props: ComparisonAvuProps): JSX.Element => <ComparisonAvu props={props} look="with-intro" />;
export const AndrewVieauniversityWithIntro = (props: ComparisonAvuProps): JSX.Element => <ComparisonAvu props={props} look="with-intro" />;
