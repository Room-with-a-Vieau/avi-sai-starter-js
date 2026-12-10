'use client';

import { JSX } from 'react';
import {
  Field,
  ImageField,
  LinkField,
  Link,
  Text,
  RichTextField,
  RichText,
  NextImage,
  useSitecore,
} from '@sitecore-content-sdk/nextjs';

interface Fields {
  Image1: ImageField;
  Title1: Field<string>;
  Text1: RichTextField;
  Title2: Field<string>;
  Text2: RichTextField;
  Title3: Field<string>;
  Text3: RichTextField;
  Title4: Field<string>;
  Text4: RichTextField;
  Copyright: Field<string>;
  Link1: LinkField;
  Link2: LinkField;
  SocialsTitle: Field<string>;
  SocialLink1: LinkField;
  SocialIcon1: ImageField;
  SocialLink2: LinkField;
  SocialIcon2: ImageField;
  SocialLink3: LinkField;
  SocialIcon3: ImageField;
}

export type FooterProps = {
  params: { [key: string]: string };
  fields: Fields;
};

export const Default = (props: FooterProps): JSX.Element => {
  const id = props.params.RenderingIdentifier;
  const sxaStyles = `${props.params?.styles || ''}`;

  return (
    <div className={`component component-spaced footer ${sxaStyles}`} id={id ? id : undefined}>
      <div className="container">
        <div className="content">
          <div className="logo">
            <NextImage
              field={props.fields?.Image1}
              width={200}
              height={200}
              className="img-fluid"
            />
          </div>
          <div className="row row-cols-1 row-cols-sm-2 row-cols-xl-4 row-gap-5 gx-5">
            <div className="col">
              <div className="title">
                <Text field={props.fields?.Title1} />
              </div>
              <div className="links">
                <RichText field={props.fields?.Text1} />
              </div>
            </div>
            <div className="col">
              <div className="title">
                <Text field={props.fields?.Title2} />
              </div>
              <div className="links">
                <RichText field={props.fields?.Text2} />
              </div>
            </div>
            <div className="col">
              <div className="title">
                <Text field={props.fields?.Title3} />
              </div>
              <div className="links">
                <RichText field={props.fields?.Text3} />
              </div>
            </div>
            <div className="col">
              <div className="title">
                <Text field={props.fields?.Title4} />
              </div>
              <div className="links">
                <RichText field={props.fields?.Text4} />
              </div>
            </div>
          </div>
        </div>
        <hr />
        <div className="footnote">
          <Text field={props.fields?.Copyright} />
          <div className="privacy-links">
            <Link field={props.fields?.Link1} />
            <Link field={props.fields?.Link2} />
          </div>
        </div>
      </div>
    </div>
  );
};

export const WithSocials = (props: FooterProps): JSX.Element => {
  const id = props.params.RenderingIdentifier;
  const sxaStyles = `${props.params?.styles || ''}`;

  return (
    <div
      className={`component component-spaced footer with-socials ${sxaStyles}`}
      id={id ? id : undefined}
    >
      <div className="container">
        <div className="content">
          <div className="logo">
            <NextImage
              field={props.fields?.Image1}
              width={200}
              height={200}
              className="img-fluid"
            />
          </div>
          <div className="row row-cols-1 row-cols-md-3 row-gap-5 gx-5">
            <div className="col">
              <div className="title eyebrow-accent">
                <Text field={props.fields?.Title1} />
              </div>
              <div className="links">
                <RichText field={props.fields?.Text1} />
              </div>
            </div>
            <div className="col">
              <div className="title eyebrow-accent">
                <Text field={props.fields?.Title2} />
              </div>
              <div className="links">
                <RichText field={props.fields?.Text2} />
              </div>
            </div>
            <div className="col">
              <div className="title eyebrow-accent">
                <Text field={props.fields?.SocialsTitle} />
              </div>
              <div className="links links-socials">
                <Link field={props.fields?.SocialLink1}>
                  <NextImage field={props.fields?.SocialIcon1} width={16} height={16} />
                </Link>
                <Link field={props.fields?.SocialLink2}>
                  <NextImage field={props.fields?.SocialIcon2} width={16} height={16} />
                </Link>
                <Link field={props.fields?.SocialLink3}>
                  <NextImage field={props.fields?.SocialIcon3} width={16} height={16} />
                </Link>
              </div>
            </div>
          </div>
        </div>
        <hr />
        <div className="footnote">
          <Text field={props.fields?.Copyright} />
          <div className="privacy-links">
            <Link field={props.fields?.Link1} />
            <Link field={props.fields?.Link2} />
          </div>
        </div>
      </div>
    </div>
  );
};


/* ---------------- ISACA footer ---------------- */
const SocialGlyph = ({ name }: { name: string }): JSX.Element => {
  const n = name.toLowerCase();
  if (n.includes('linkedin'))
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M5 8h3v11H5zM6.5 3.5a1.75 1.75 0 110 3.5 1.75 1.75 0 010-3.5zM10 8h2.9v1.5h.1c.4-.8 1.4-1.7 3-1.7 3.1 0 3.7 2 3.7 4.7V19h-3v-5.6c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9V19H10z" />
      </svg>
    );
  if (n.includes('facebook'))
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M13.5 21v-7.5H16l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.5V4.4c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8v2.4H8.1v3h2.5V21z" />
      </svg>
    );
  if (n.includes('youtube'))
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M21.6 7.2a2.5 2.5 0 00-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 002.4 7.2 26 26 0 002 12a26 26 0 00.4 4.8 2.5 2.5 0 001.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 001.8-1.8A26 26 0 0022 12a26 26 0 00-.4-4.8zM10 15V9l5.2 3z" />
      </svg>
    );
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="4" y="4" width="16" height="16" rx="5" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="12" cy="12" r="3.5" fill="none" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
};

/* Isaca: dark navy footer; logo, address and round social buttons on the left, four link columns, copyright row */
export const Isaca = (props: FooterProps): JSX.Element => {
  const id = props.params?.RenderingIdentifier;
  const { page } = useSitecore();
  const isEditing = page.mode.isEditing;
  const f = props.fields;
  const cols = [
    { title: f?.Title1, text: f?.Text1 },
    { title: f?.Title2, text: f?.Text2 },
    { title: f?.Title3, text: f?.Text3 },
    { title: f?.Title4, text: f?.Text4 },
  ].filter((c) => c.title?.value || c.text?.value || isEditing);
  const socials = [
    { link: f?.SocialLink1, icon: f?.SocialIcon1 },
    { link: f?.SocialLink2, icon: f?.SocialIcon2 },
    { link: f?.SocialLink3, icon: f?.SocialIcon3 },
  ].filter((x) => x.link?.value?.href || isEditing);

  return (
    <footer className={`component footer isaca-footer ${props.params?.styles || ''}`} id={id || undefined}>
      <div className="container">
        <div className="isaca-footer__top">
          <div className="isaca-footer__brand">
            {(f?.Image1?.value?.src || isEditing) && (
              <NextImage field={f?.Image1} width={100} height={26} className="isaca-footer__logo" />
            )}
            {(f?.SocialsTitle?.value || isEditing) && (
              <Text tag="p" className="isaca-footer__address" field={f?.SocialsTitle} />
            )}
            <div className="isaca-footer__socials">
              {socials.map((x, i) => (
                <Link key={i} field={x.link} className="isaca-footer__social" aria-label={x.link?.value?.text}>
                  {x.icon?.value?.src ? (
                    <NextImage field={x.icon} width={16} height={16} />
                  ) : (
                    <SocialGlyph name={`${x.link?.value?.text || ''}`} />
                  )}
                  <span className="visually-hidden">{x.link?.value?.text}</span>
                </Link>
              ))}
            </div>
          </div>
          {cols.map((c, i) => (
            <div key={i} className="isaca-footer__col">
              {(c.title?.value || isEditing) && <Text tag="p" className="isaca-footer__title" field={c.title} />}
              {(c.text?.value || isEditing) && <RichText className="isaca-footer__links" field={c.text} />}
            </div>
          ))}
        </div>
        <div className="isaca-footer__bottom">
          {(f?.Copyright?.value || isEditing) && <Text tag="span" field={f?.Copyright} />}
          <div className="isaca-footer__legal">
            {(f?.Link1?.value?.href || isEditing) && <Link field={f?.Link1} />}
            {(f?.Link2?.value?.href || isEditing) && <Link field={f?.Link2} />}
          </div>
        </div>
      </div>
    </footer>
  );
};
