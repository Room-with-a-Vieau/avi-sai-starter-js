'use client';

import { JSX } from 'react';
import {
  Field,
  ImageField,
  RichTextField,
  Text,
  RichText,
  Link,
  LinkField,
  useSitecore,
  NextImage,
} from '@sitecore-content-sdk/nextjs';
import { ComponentProps } from 'lib/component-props';
import { DottedAccent } from 'components/non-sitecore/DottedAccent';
import { IconAccent } from 'components/non-sitecore/IconAccent';
import useVisibility from 'src/hooks/useVisibility';
import { avuClass, hasImage, hasLink, hasText, AvuArrowLink, AvuGalleryBand } from 'lib/avu';

interface Fields {
  Eyebrow: Field<string>;
  Title: Field<string>;
  Text: RichTextField;
  Link: LinkField;
  Image: ImageField;
  Icon: ImageField;
}

export type CtaBannerProps = ComponentProps & {
  params: { [key: string]: string };
  fields: Fields;
};

export const Default = (props: CtaBannerProps): JSX.Element => {
  const id = props.params.RenderingIdentifier;
  const { page } = useSitecore();
  const isPageEditing = page.mode.isEditing;
  const [isVisible, domRef] = useVisibility();
  const sxaStyles = `${props.params?.styles || ''}`;

  return (
    <div
      className={`component cta-banner component-spaced ${sxaStyles}`}
      id={id ? id : undefined}
      ref={domRef}
    >
      <div className="container container-widest-fluid">
        <div className="container">
          <div className="row row-gap-4 main-content align-items-center">
            <div className="col-lg-6">
              <IconAccent image={props.fields.Icon} inverted />
              <div className="content-wrapper">
                <h6 className="eyebrow-accent">
                  <Text field={props.fields.Eyebrow} />
                </h6>
                <h1 className="display-4 fw-bold mb-3">
                  <Text field={props.fields.Title} />
                </h1>
                <div className="fs-5">
                  <RichText field={props.fields.Text} className="text-content" />

                  {(isPageEditing || props.fields?.Link?.value?.href) && (
                    <Link field={props.fields.Link} className="button button-main mt-3" />
                  )}
                </div>
              </div>
            </div>
            <div className="col-md-10 mx-auto col-lg-6 mx-lg-0">
              <div className="image-wrapper">
                <DottedAccent className="dotted-accent-top" />
                <NextImage
                  field={props.fields.Image}
                  className={`d-block mx-lg-auto img-fluid ${
                    !isPageEditing ? `fade-section ${isVisible ? 'is-visible' : ''}` : ''
                  }`}
                  width={800}
                  height={800}
                />
                <DottedAccent className="dotted-accent-bottom" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const LargeImage = (props: CtaBannerProps): JSX.Element => {
  const id = props.params.RenderingIdentifier;
  const { page } = useSitecore();
  const isPageEditing = page.mode.isEditing;
  const [isVisible, domRef] = useVisibility();
  const sxaStyles = `${props.params?.styles || ''}`;

  return (
    <div
      className={`component cta-banner component-spaced with-large-image with-dotted-accents ${sxaStyles}`}
      id={id ? id : undefined}
      ref={domRef}
    >
      <div className="container container-widest-fluid">
        <div className="row row-gap-4 main-content align-items-center">
          <div className="col-lg-6">
            <div className="content-column">
              <IconAccent image={props.fields.Icon} inverted />
              <div className="content-wrapper">
                <h6 className="eyebrow-accent">
                  <Text field={props.fields.Eyebrow} />
                </h6>
                <h1 className="display-4 fw-bold mb-3">
                  <Text field={props.fields.Title} />
                </h1>
                <div className="fs-5">
                  <RichText field={props.fields.Text} className="text-content" />

                  {(isPageEditing || props.fields?.Link?.value?.href) && (
                    <Link field={props.fields.Link} className="button button-main mt-3" />
                  )}
                </div>
              </div>
            </div>
          </div>
          <div className="col-md-10 mx-auto col-lg-6 mx-lg-0">
            <div className="image-wrapper">
              <DottedAccent className="dotted-accent-top" />
              <NextImage
                field={props.fields.Image}
                className={`d-block mx-lg-auto img-fluid ${
                  !isPageEditing ? `fade-section ${isVisible ? 'is-visible' : ''}` : ''
                }`}
                width={850}
                height={850}
              />
              <DottedAccent className="dotted-accent-bottom" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* AndrewVieauniversity variants (measured).
   Editorial / WithIntro / Default: two columns in the page width: serif 54.6px heading, 20px text and a red pill button on one
   side, a 3:2 photo (497x332 at 1425) on the other, 90/77 padding.
   ImageLeftCard: a #eaeaea card: square photo (220) left, red eyebrow, 20px/500 title, arrow link and 16px text.
   Dark: #111111 band, white text, photo right. Stacked: heading, text and button centred above an inset 16:9 photo.
   ImageLeftRed: a square photo left (706) beside a #8c1515 card with 12px corners holding 40px serif white text and an arrow link.
   Red: a full-width photo under a #7a0000 tint with a 120px white centred serif heading, text and a button. */
const CtaBannerAvu = ({ props, look }: { props: CtaBannerProps; look: string }): JSX.Element => {
  const id = props.params.RenderingIdentifier;
  const { page } = useSitecore();
  const isEditing = page.mode.isEditing;
  const f = props.fields;
  const show = {
    eyebrow: isEditing || hasText(f?.Eyebrow),
    title: isEditing || hasText(f?.Title),
    text: isEditing || hasText(f?.Text),
    link: isEditing || hasLink(f?.Link),
    image: isEditing || hasImage(f?.Image),
  };
  const cls = avuClass('cta-banner', look, props.params?.styles);

  if (look === 'gallery') {
    // Gallery: reads the derived template's Image2-4 (CtaBannerAndrewVieauniversity) as the thumbnail row
    const g = f as typeof f & { Image2?: ImageField; Image3?: ImageField; Image4?: ImageField };
    return (
      <AvuGalleryBand className={cls} id={id} isEditing={isEditing} title={f?.Title} text={f?.Text} links={[f?.Link]}
        image={f?.Image} thumbs={[g?.Image2, g?.Image3, g?.Image4]} />
    );
  }

  if (look === 'stacked') {
    return (
      <div className={`${cls} avu-stack`} id={id || undefined}>
        <div className="avu-wrap avu-stack-head">
          <div className="avu-narrow">
            {show.eyebrow && <Text field={f?.Eyebrow} tag="p" className="avu-eyebrow" />}
            {show.title && <Text field={f?.Title} tag="h2" className="avu-h-display" />}
            {show.text && <RichText field={f?.Text} className="avu-lead" />}
            {show.link && <Link field={f.Link} className="avu-btn" />}
          </div>
        </div>
        {show.image && (
          <div className="avu-stack-media">
            <div>
              <NextImage field={f?.Image} width={1600} height={900} />
            </div>
          </div>
        )}
      </div>
    );
  }

  if (look === 'red') {
    return (
      <div className={`${cls} avu-red-hero`} id={id || undefined}>
        {show.image && (
          <div className="avu-red-hero-media">
            <NextImage field={f?.Image} width={1600} height={900} />
          </div>
        )}
        <div className="avu-wrap avu-red-hero-text">
          {show.eyebrow && <Text field={f?.Eyebrow} tag="p" className="avu-eyebrow" />}
          {show.title && <Text field={f?.Title} tag="h2" className="avu-h-giant" />}
          {show.text && <RichText field={f?.Text} className="avu-lead" />}
          {show.link && <Link field={f.Link} className="avu-btn avu-btn-light" />}
        </div>
      </div>
    );
  }

  if (look === 'image-left-red') {
    return (
      <div className={`${cls} avu-pad-sm`} id={id || undefined}>
        <div className="avu-wrap avu-split avu-split-even">
          {show.image && (
            <div className="avu-media avu-media-square avu-rounded">
              <NextImage field={f?.Image} width={900} height={900} />
            </div>
          )}
          <div className="avu-red-card">
            {show.eyebrow && <Text field={f?.Eyebrow} tag="p" className="avu-eyebrow" />}
            {show.title && <Text field={f?.Title} tag="h2" className="avu-h-sub" />}
            {show.text && <RichText field={f?.Text} className="avu-statement-sm" />}
            {show.link && <AvuArrowLink field={f.Link} />}
          </div>
        </div>
      </div>
    );
  }

  if (look === 'image-left-card') {
    return (
      <div className={`${cls} avu-pad-xs`} id={id || undefined}>
        <div className="avu-wrap">
          <div className="avu-right avu-row-card">
            {show.image && (
              <div className="avu-media avu-media-square">
                <NextImage field={f?.Image} width={440} height={440} />
              </div>
            )}
            <div className="avu-row-card-body">
              {show.eyebrow && <Text field={f?.Eyebrow} tag="p" className="avu-eyebrow" />}
              {show.title && <Text field={f?.Title} tag="h3" className="avu-h-card" />}
              {show.link && <AvuArrowLink field={f.Link} />}
              {show.text && <RichText field={f?.Text} className="avu-small" />}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // editorial / with-intro / dark: text beside a photo
  return (
    <div className={`${cls} avu-pad${look === 'dark' ? ' avu-band-dark' : ''}`} id={id || undefined}>
      <div className="avu-wrap avu-split">
        <div className="avu-split-text">
          {show.eyebrow && <Text field={f?.Eyebrow} tag="p" className="avu-eyebrow" />}
          {show.title && <Text field={f?.Title} tag="h2" className="avu-h-section" />}
          {show.text && <RichText field={f?.Text} className="avu-lead" />}
          {show.link && <Link field={f.Link} className="avu-btn" />}
        </div>
        {show.image && (
          <div className="avu-media avu-media-32">
            <NextImage field={f?.Image} width={1000} height={667} />
          </div>
        )}
      </div>
    </div>
  );
};

export const AndrewVieauniversity = (props: CtaBannerProps): JSX.Element => <CtaBannerAvu props={props} look="editorial" />;
export const AndrewVieauniversityEditorial = (props: CtaBannerProps): JSX.Element => <CtaBannerAvu props={props} look="editorial" />;
export const AndrewVieauniversityWithIntro = (props: CtaBannerProps): JSX.Element => <CtaBannerAvu props={props} look="with-intro" />;
export const AndrewVieauniversityImageLeftCard = (props: CtaBannerProps): JSX.Element => <CtaBannerAvu props={props} look="image-left-card" />;
export const AndrewVieauniversityGallery = (props: CtaBannerProps): JSX.Element => <CtaBannerAvu props={props} look="gallery" />;
export const AndrewVieauniversityDark = (props: CtaBannerProps): JSX.Element => <CtaBannerAvu props={props} look="dark" />;
export const AndrewVieauniversityStacked = (props: CtaBannerProps): JSX.Element => <CtaBannerAvu props={props} look="stacked" />;
export const AndrewVieauniversityImageLeftRed = (props: CtaBannerProps): JSX.Element => <CtaBannerAvu props={props} look="image-left-red" />;
export const AndrewVieauniversityRed = (props: CtaBannerProps): JSX.Element => <CtaBannerAvu props={props} look="red" />;
