'use client';

import { JSX } from 'react';
import { Field, Text, Link, LinkField, useSitecore } from '@sitecore-content-sdk/nextjs';
import Head from 'next/head';

interface Fields {
  Eyebrow: Field<string>;
  Heading: Field<string>;
  Text: Field<string>;
  Link: LinkField;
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

/* ---------------- ISACA variants (measured from isaca.org) ---------------- */

type IsacaLook = 'light' | 'gradient' | 'dark' | 'prompt' | 'notice' | 'tabs';

const IsacaIcon = ({ kind }: { kind: 'person' | 'warning' }): JSX.Element =>
  kind === 'person' ? (
    <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true">
      <circle cx="12" cy="8" r="4" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7" fill="none" stroke="currentColor" strokeWidth="2" />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true">
      <path d="M12 3 2 21h20L12 3z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <path d="M12 10v5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <circle cx="12" cy="18" r="1.2" fill="currentColor" />
    </svg>
  );

const IsacaHeadingCta = ({ props, look }: { props: HeadingCtaProps; look: IsacaLook }): JSX.Element => {
  const id = props.params?.RenderingIdentifier;
  const { page } = useSitecore();
  const isEditing = page.mode.isEditing;
  const styles = `${props.params?.styles || ''}`;
  const f = props.fields;
  const show = (v?: { value?: unknown }) => !!v?.value || isEditing;
  const hasLink = !!f?.Link?.value?.href || isEditing;
  // Link2 exists only on the derived template HeadingCtaIsaca (a second text link next to the button)
  const link2 = (f as { Link2?: LinkField } | undefined)?.Link2;
  const hasLink2 = !!link2?.value?.href || (isEditing && !!link2);

  if (look === 'tabs') {
    // Step bar (Learn & Prep · Register · Schedule · Certify): the first step is the link, the active tab
    const steps = (f?.Text?.value || '').split('·').map((t) => t.trim()).filter(Boolean);
    return (
      <div className={`component heading-cta isaca-hcta isaca-hcta--tabs ${styles}`} id={id || undefined}>
        <div className="isaca-hcta__tabs">
          {isEditing ? (
            <>
              <Link field={f?.Link} className="isaca-hcta__tab is-active" />
              <Text tag="span" className="isaca-hcta__tab" field={f?.Text} />
            </>
          ) : (
            steps.map((label, i) =>
              i === 0 && f?.Link?.value?.href ? (
                <Link key={label} field={f.Link} className="isaca-hcta__tab is-active">
                  {label}
                </Link>
              ) : (
                <a key={label} href={`#${label.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`} className="isaca-tab">
                  {label}
                </a>
              )
            )
          )}
        </div>
      </div>
    );
  }

  if (look === 'prompt' || look === 'notice') {
    return (
      <div className={`component heading-cta isaca-hcta isaca-hcta--${look} ${styles}`} id={id || undefined}>
        <div className="container">
          <div className="isaca-hcta__box">
            <div className="isaca-hcta__icon">
              <span>
                <IsacaIcon kind={look === 'prompt' ? 'person' : 'warning'} />
              </span>
            </div>
            <div className="isaca-hcta__body">
              {show(f?.Heading) && <Text tag="h2" className="isaca-hcta__heading" field={f?.Heading} />}
              {show(f?.Text) && <Text tag="p" className="isaca-hcta__text" field={f?.Text} />}
              {hasLink && <Link field={f?.Link} className="isaca-hcta__more isaca-cta" />}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`component heading-cta isaca-hcta isaca-hcta--${look} ${styles}`} id={id || undefined}>
      <div className="container">
        <div className="isaca-hcta__inner">
          <div className="isaca-hcta__copy">
            {show(f?.Heading) && <Text tag="h2" className="isaca-hcta__heading" field={f?.Heading} />}
            {show(f?.Text) && <Text tag="p" className="isaca-hcta__text" field={f?.Text} />}
          </div>
          {hasLink && (
            <div className="isaca-hcta__action">
              <Link
                field={f?.Link}
                className={look === 'dark' && !f?.Heading?.value ? 'isaca-more' : 'isaca-btn'}
              />
            </div>
          )}
          {hasLink2 && <Link field={link2} className="isaca-more isaca-secondary-link" />}
        </div>
      </div>
    </div>
  );
};

/* Isaca: centered heading and text on white, slate button */
export const Isaca = (props: HeadingCtaProps): JSX.Element => <IsacaHeadingCta props={props} look="light" />;

/* IsacaGradient: centered white heading and text on the dark blue gradient, white button */
export const IsacaGradient = (props: HeadingCtaProps): JSX.Element => (
  <IsacaHeadingCta props={props} look="gradient" />
);

/* IsacaDark: solid navy band, heading and text left, outlined button right */
export const IsacaDark = (props: HeadingCtaProps): JSX.Element => <IsacaHeadingCta props={props} look="dark" />;

/* IsacaMemberPrompt: boxed prompt with a blue icon column (person icon drawn in code) */
export const IsacaMemberPrompt = (props: HeadingCtaProps): JSX.Element => (
  <IsacaHeadingCta props={props} look="prompt" />
);

/* IsacaNotice: boxed notice with a navy icon column (warning icon drawn in code) */
export const IsacaNotice = (props: HeadingCtaProps): JSX.Element => <IsacaHeadingCta props={props} look="notice" />;

/* IsacaGrey: slate step bar, the first step active */
export const IsacaGrey = (props: HeadingCtaProps): JSX.Element => <IsacaHeadingCta props={props} look="tabs" />;
