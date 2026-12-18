'use client';

import { JSX } from 'react';
import { Field, Text, Link, LinkField, RichText, RichTextField, useSitecore } from '@sitecore-content-sdk/nextjs';
import Head from 'next/head';
import { avuClass, hasLink, hasText, AvuArrowLink } from 'lib/avu';

interface Fields {
  Eyebrow: Field<string>;
  Heading: Field<string>;
  Text: Field<string>;
  Link: LinkField;
  /** AndrewVieauniversity derived template only: formatted body (links inside the text); shown instead of Text */
  Body?: RichTextField;
}

export type HeadingCtaProps = {
  params: { [key: string]: string };
  fields: Fields;
};

export const Default = (props: HeadingCtaProps): JSX.Element => {
  const id = props.params.RenderingIdentifier;
  const { page } = useSitecore();
  const isPageEditing = page.mode.isEditing;
  const sxaStyles = `${props.params?.styles || ''}`;

  return (
    <div className={`component heading-cta ${sxaStyles}`} id={id ? id : undefined}>
      <div className="container">
        <div className="row gx-5">
          <div className="col">
            <div className="heading-content-wrapper">
              <h6 className="eyebrow-accent">
                <Text field={props.fields?.Eyebrow} />
              </h6>
              <h2 className="display-4 fw-bold">
                <Text field={props.fields?.Heading} />
              </h2>
              <p>
                <Text field={props.fields?.Text} />
              </p>
            </div>
          </div>
          <div className="col-12 pt-lg-5 col-lg-auto">
            {(isPageEditing || props.fields?.Link?.value?.href) && (
              <Link field={props.fields.Link} className="button button-main" />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export const Compact = (props: HeadingCtaProps): JSX.Element => {
  const id = props.params.RenderingIdentifier;
  const { page } = useSitecore();
  const isPageEditing = page.mode.isEditing;
  const sxaStyles = `${props.params?.styles || ''}`;

  return (
    <div className={`component heading-cta compact ${sxaStyles}`} id={id ? id : undefined}>
      <div className="container">
        <div className="row">
          <div className="col">
            <div className="heading-content-wrapper">
              <h6 className="eyebrow-accent">
                <Text field={props.fields?.Eyebrow} />
              </h6>
              <h2 className="display-6 fw-bold">
                <Text field={props.fields?.Heading} />
              </h2>
              <p>
                <Text field={props.fields?.Text} />
              </p>
            </div>
            {(isPageEditing || props.fields?.Link?.value?.href) && (
              <Link field={props.fields.Link} className="button button-main" />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export const PageHeading = (props: HeadingCtaProps): JSX.Element => {
  const id = props.params.RenderingIdentifier;
  const { page } = useSitecore();
  const isPageEditing = page.mode.isEditing;
  const sxaStyles = `${props.params?.styles || ''}`;

  return (
    <>
      <Head>
        <meta property="og:description" content={props.fields?.Text.value} />
        <meta property="og:name" content={props.fields?.Heading?.value} />
        <meta property="og:title" content={props.fields?.Heading?.value} />
        <meta property="og:type" content="page" />
      </Head>
      <div className={`component heading-cta ${sxaStyles}`} id={id ? id : undefined}>
        <div className="container container-wide">
          <div className="row gx-5">
            <div className="col">
              <div className="heading-content-wrapper">
                <h6 className="eyebrow-accent">
                  <Text field={props.fields?.Eyebrow} />
                </h6>
                <h1 className="display-1 fw-bold">
                  <Text field={props.fields?.Heading} />
                </h1>
                <p>
                  <Text field={props.fields?.Text} />
                </p>
              </div>
            </div>
            <div className="col-12 pt-lg-5 col-lg-auto">
              {(isPageEditing || props.fields?.Link?.value?.href) && (
                <Link field={props.fields.Link} className="button button-main" />
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export const Centered = (props: HeadingCtaProps): JSX.Element => {
  const id = props.params.RenderingIdentifier;
  const { page } = useSitecore();
  const isPageEditing = page.mode.isEditing;
  const sxaStyles = `${props.params?.styles || ''}`;

  return (
    <div className={`component heading-cta ${sxaStyles}`} id={id ? id : undefined}>
      <div className="container">
        <div className="heading-content-wrapper mx-auto text-center">
          <h6 className="eyebrow-accent">
            <Text field={props.fields?.Eyebrow} />
          </h6>
          <h2 className="display-4 fw-bold">
            <Text field={props.fields?.Heading} />
          </h2>
          <p>
            <Text field={props.fields?.Text} />
          </p>
          {(isPageEditing || props.fields?.Link?.value?.href) && (
            <Link field={props.fields.Link} className="button button-main" />
          )}
        </div>
      </div>
    </div>
  );
};

/* AndrewVieauniversity variants: measured on the live site.
   Section heading: serif 54.6px, left (cl 40), optional 20px text and a red button.
   Hero: centred 80px display heading over 20px text and a red button (max 660-900px).
   TwoColumn: heading left, long text (one paragraph per line) and button right.
   Card: 24px sans heading with arrow link and 16px muted text, in a ruled row.
   Red: red band (#7a0000), white heading/text. */
const HeadingCtaAvu = ({ props, look }: { props: HeadingCtaProps; look: string }): JSX.Element => {
  const id = props.params.RenderingIdentifier;
  const { page } = useSitecore();
  const isEditing = page.mode.isEditing;
  const f = props.fields;
  const showEyebrow = isEditing || hasText(f?.Eyebrow);
  const showText = isEditing || hasText(f?.Text);
  const showLink = isEditing || hasLink(f?.Link);
  const paragraphs = (f?.Text?.value || '').split(/\n+/).filter(Boolean);
  const band = look === 'red' ? ' avu-band-red avu-pad' : look === 'two-column' ? ' avu-pad-sm' : '';
  const hClass = look === 'hero' ? 'avu-h-display' : look === 'card' ? 'avu-h-card avu-h-card-lg' : 'avu-h-section';
  const HeadingTag = look === 'hero' ? 'h1' : 'h2';

  // a formatted Body (derived template) replaces the plain Text when it is present on the datasource
  const hasBody = f?.Body !== undefined && (isEditing || hasText(f?.Body));
  const text = hasBody ? (
    <RichText field={f?.Body} className="avu-lead avu-rich" />
  ) : showText ? (
    look === 'two-column' && !isEditing && paragraphs.length > 1 ? (
      <div className="avu-lead">
        {paragraphs.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>
    ) : (
      <Text field={f?.Text} tag="p" className={look === 'card' ? 'avu-small' : 'avu-lead'} />
    )
  ) : null;

  return (
    <div className={`${avuClass('heading-cta', look, props.params?.styles)}${band}`} id={id || undefined}>
      <div className="avu-wrap">
        {look === 'two-column' ? (
          <div className="avu-hc-two">
            <div>
              {showEyebrow && <Text field={f?.Eyebrow} tag="p" className="avu-eyebrow" />}
              <Text field={f?.Heading} tag="h2" className={hClass} />
            </div>
            <div>
              {text}
              {showLink && <Link field={f.Link} className="avu-btn" />}
            </div>
          </div>
        ) : look === 'card' ? (
          <div className="avu-hc-card">
            <div>
              <Text field={f?.Heading} tag="h3" className={hClass} />
              {showLink && <AvuArrowLink field={f.Link} />}
            </div>
            <div>{text}</div>
          </div>
        ) : (
          <div className={`avu-hc-inner${look === 'hero' ? ' avu-narrow' : ''}`}>
            {showEyebrow && <Text field={f?.Eyebrow} tag="p" className="avu-eyebrow" />}
            <Text field={f?.Heading} tag={HeadingTag} className={hClass} />
            {text}
            {showLink && <Link field={f.Link} className="avu-btn" />}
          </div>
        )}
      </div>
    </div>
  );
};

export const AndrewVieauniversity = (props: HeadingCtaProps): JSX.Element => <HeadingCtaAvu props={props} look="section" />;
export const AndrewVieauniversityHero = (props: HeadingCtaProps): JSX.Element => <HeadingCtaAvu props={props} look="hero" />;
export const AndrewVieauniversityTwoColumn = (props: HeadingCtaProps): JSX.Element => <HeadingCtaAvu props={props} look="two-column" />;
export const AndrewVieauniversityCard = (props: HeadingCtaProps): JSX.Element => <HeadingCtaAvu props={props} look="card" />;
export const AndrewVieauniversityRed = (props: HeadingCtaProps): JSX.Element => <HeadingCtaAvu props={props} look="red" />;
