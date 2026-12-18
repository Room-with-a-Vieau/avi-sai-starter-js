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
import { hasImage, hasText } from 'lib/avu-utils';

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

/* AndrewVieauniversity variant (FooterAndrewVieauniversity fields): a #8c1515 footer. Six link columns (Title1-6 16px over
   Text1-6 link lists in 14px), the serif wordmark right (Title7; Image1 when no wordmark text), three darker arches drawn in CSS,
   then the bottom links (17px/600), the legal links (16px) and the copyright (13px), all white. */
type FooterAvuProps = FooterProps & {
  fields: FooterProps['fields'] & {
    Title5?: Field<string>;
    Text5?: RichTextField;
    Title6?: Field<string>;
    Text6?: RichTextField;
    Title7?: Field<string>;
    BottomLinks?: RichTextField;
    LegalLinks?: RichTextField;
  };
};

export const AndrewVieauniversity = (props: FooterAvuProps): JSX.Element => {
  const id = props.params.RenderingIdentifier;
  const { page } = useSitecore();
  const isEditing = page.mode.isEditing;
  const f = props.fields;
  const cols: { title?: Field<string>; text?: RichTextField }[] = [
    { title: f?.Title1, text: f?.Text1 },
    { title: f?.Title2, text: f?.Text2 },
    { title: f?.Title3, text: f?.Text3 },
    { title: f?.Title4, text: f?.Text4 },
    { title: f?.Title5, text: f?.Text5 },
    { title: f?.Title6, text: f?.Text6 },
  ];
  return (
    <footer className={`component footer avu avu-footer ${props.params?.styles || ''}`} id={id || undefined}>
      <div className="avu-footer-main">
      <div className="avu-footer-arches" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <div className="avu-wrap avu-footer-top">
        <div className="avu-footer-cols">
          {cols.map((c, i) =>
            isEditing || hasText(c.title) || hasText(c.text) ? (
              <div className="avu-footer-col" key={i}>
                <Text field={c.title} tag="h2" className="avu-footer-title" />
                <RichText field={c.text} className="avu-footer-links" />
              </div>
            ) : null
          )}
        </div>
        <div className="avu-footer-logo">
          {isEditing ? (
            <Text field={f?.Title7} tag="p" className="avu-footer-wordmark" />
          ) : hasText(f?.Title7) ? (
            /* the wordmark links to the site's home page, as the live footer's does */
            <a href="/" className="avu-footer-wordmark">
              {String(f?.Title7?.value)}
            </a>
          ) : (
            hasImage(f?.Image1) && <NextImage field={f?.Image1} width={330} height={60} />
          )}
        </div>
      </div>
      </div>
      <div className="avu-footer-base">
      <div className="avu-wrap avu-footer-bottom">
        {(isEditing || hasText(f?.BottomLinks)) && <RichText field={f?.BottomLinks} className="avu-footer-bottom-links" />}
        {(isEditing || hasText(f?.LegalLinks)) && <RichText field={f?.LegalLinks} className="avu-footer-legal" />}
        {(isEditing || hasText(f?.Copyright)) && <Text field={f?.Copyright} tag="p" className="avu-footer-copy" />}
      </div>
      </div>
    </footer>
  );
};
