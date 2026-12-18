'use client';

import { JSX } from 'react';
import { Field, ImageField, Link, LinkField, NextImage, RichText, Text, useSitecore } from '@sitecore-content-sdk/nextjs';
import { CountUp } from 'components/non-sitecore/CountUp';
import { DottedAccent } from 'components/non-sitecore/DottedAccent';
import { avuClass, hasLink, hasText } from 'lib/avu';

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

/** Extra fields of the demo's derived datasource template (StatsCounterAndrewVieauniversity): an intro and stats 4-5. */
interface AvuFields extends Fields {
  Title?: Field<string>;
  Text?: Field<string>;
  Link?: LinkField;
  Prefix1?: Field<string>;
  Value4?: Field<string>;
  Symbol4?: Field<string>;
  Caption4?: Field<string>;
  Value5?: Field<string>;
  Symbol5?: Field<string>;
  Caption5?: Field<string>;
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

/* AndrewVieauniversity variant: a #111111 panel with 12px corners inside the page gutter (72/64 padding), the figures in
   56px/500 white Source Sans centred over a 20px white caption, up to three across. */
/* AndrewVieauniversity "Dark" look: a dark rounded panel of stat cards. With intro text or a link the intro sits left and the
   stats right (2 then 3 per row); otherwise an optional heading sits above one row of stat cards. */
/** "7300" → "7,300" as the live site shows it; anything that is not a plain number is shown as authored. */
const formatStat = (v?: string): string =>
  /^\d+$/.test(String(v ?? '').trim()) ? Number(v).toLocaleString('en-US') : String(v ?? '');

const StatsCounterAvu = ({ props, look }: { props: StatsCounterProps; look: string }): JSX.Element => {
  const id = props.params.RenderingIdentifier;
  const { page } = useSitecore();
  const isEditing = page.mode.isEditing;
  const f = props.fields as AvuFields;
  const stats = [1, 2, 3, 4, 5]
    .map((n) => ({
      prefix: n === 1 ? f?.Prefix1 : undefined,
      value: f?.[`Value${n}` as 'Value1'],
      symbol: f?.[`Symbol${n}` as 'Symbol1'],
      caption: f?.[`Caption${n}` as 'Caption1'],
    }))
    .filter((s) => isEditing || hasText(s.value));
  const split = hasText(f?.Text) || hasLink(f?.Link);
  const showTitle = isEditing || hasText(f?.Title);
  return (
    <div className={`${avuClass('stats-counter', look, props.params?.styles)} avu-pad-sm`} id={id || undefined}>
      <div className="avu-wrap">
        <div className={`avu-stats-panel${split ? ' avu-stats-split' : ''}`}>
          {(showTitle || split) && (
            <div className="avu-stats-intro">
              {showTitle && <Text field={f?.Title} tag="h2" className="avu-stats-title" />}
              {(isEditing || hasText(f?.Text)) && <RichText field={f?.Text} className="avu-stats-text" />}
              {(isEditing || hasLink(f?.Link)) && <Link field={f?.Link as LinkField} className="avu-btn" />}
            </div>
          )}
          <div className="avu-stats" style={{ ['--stats' as string]: stats.length }}>
            {stats.map((s, i) => (
              <div className="avu-stat" key={i}>
                <p className="avu-stat-value">
                  {s.prefix && (isEditing || hasText(s.prefix)) && <Text field={s.prefix} />}
                  {isEditing ? <Text field={s.value} /> : formatStat(s.value?.value)}
                  {(isEditing || hasText(s.symbol)) && <Text field={s.symbol} />}
                </p>
                <Text field={s.caption} tag="p" className="avu-stat-caption" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export const AndrewVieauniversity = (props: StatsCounterProps): JSX.Element => <StatsCounterAvu props={props} look="dark" />;
export const AndrewVieauniversityDark = (props: StatsCounterProps): JSX.Element => <StatsCounterAvu props={props} look="dark" />;
