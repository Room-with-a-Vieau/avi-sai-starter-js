'use client';

import { JSX } from 'react';
import {
  Field,
  ImageField,
  RichTextField,
  Text,
  RichText,
  useSitecore,
  Link,
  LinkField,
  Placeholder,
  NextImage,
} from '@sitecore-content-sdk/nextjs';
import { ComponentProps } from 'lib/component-props';
import { IconAccent } from 'components/non-sitecore/IconAccent';
import { DottedAccent } from 'components/non-sitecore/DottedAccent';
import { avuClass, hasImage, hasLink, hasText, AvuGalleryBand } from 'lib/avu';

interface Fields {
  Tagline: Field<string>;
  Title: Field<string>;
  Text: RichTextField;
  Image: ImageField;
  Cta1: LinkField;
  Cta2: LinkField;
  Icon: ImageField;
}

export type HeroBannerProps = ComponentProps & {
  params: { [key: string]: string };
  fields: Fields;
};

export const Default = (props: HeroBannerProps): JSX.Element => {
  const id = props.params.RenderingIdentifier;
  const { page } = useSitecore();
  const isPageEditing = page.mode.isEditing;
  const sxaStyles = `${props.params?.styles || ''}`;

  return (
    <div className={`component hero-banner ${sxaStyles}`} id={id ? id : undefined}>
      <div className="container container-wide">
        <div className="hero-row">
          <div className="content-column">
            <h6 className="eyebrow-accent">
              <Text field={props.fields.Tagline} />
            </h6>
            <h1 className="display-2 fw-bold">
              <Text field={props.fields.Title} />
            </h1>

            <div className="rich-content mb-4">
              <RichText field={props.fields.Text} />
            </div>
            <div className="btn-array pt-3 pb-4">
              {(isPageEditing || props.fields?.Cta1?.value?.href) && (
                <Link field={props.fields.Cta1} className="button button-main" />
              )}
              {(isPageEditing || props.fields?.Cta2?.value?.href) && (
                <Link field={props.fields.Cta2} className="button button-simple mx-4" />
              )}
            </div>
            <div className="row mt-2">
              <Placeholder name="hero-banner" rendering={props.rendering} />
            </div>
            <IconAccent image={props.fields.Icon} />
          </div>
          <div className="img-column">
            <div className="img-wrapper">
              <DottedAccent className="dotted-accent-top" />
              <NextImage
                field={props.fields.Image}
                className="img-fluid"
                width={700}
                height={700}
              />
              <DottedAccent className="dotted-accent-bottom" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* AndrewVieauniversity variants. WithIntro: a centred 80px serif title, 20px text and pill buttons (Cta1, Cta2), with the
   photo inset below at 16:9 with 12px corners. */
const HeroBannerAvu = ({ props, look }: { props: HeroBannerProps; look: string }): JSX.Element => {
  const id = props.params.RenderingIdentifier;
  const { page } = useSitecore();
  const isEditing = page.mode.isEditing;
  const f = props.fields;
  if (look === 'gallery') {
    // Gallery: reads the derived template's Image2-3 (HeroBannerAndrewVieauniversity) as the thumbnail row
    const g = f as typeof f & { Image2?: ImageField; Image3?: ImageField };
    return (
      <AvuGalleryBand className={avuClass('hero-banner', look, props.params?.styles)} id={id} isEditing={isEditing} title={f?.Title}
        text={f?.Text} links={[f?.Cta1, f?.Cta2]} image={f?.Image} thumbs={[g?.Image2, g?.Image3]} />
    );
  }
  return (
    <div className={`${avuClass('hero-banner', look, props.params?.styles)} avu-stack`} id={id || undefined}>
      <div className="avu-wrap avu-stack-head">
        <div className="avu-narrow">
          {(isEditing || hasText(f?.Tagline)) && <Text field={f?.Tagline} tag="p" className="avu-eyebrow" />}
          <Text field={f?.Title} tag="h1" className="avu-h-display" />
          {(isEditing || hasText(f?.Text)) && <RichText field={f?.Text} className="avu-lead" />}
          <div className="avu-btn-group avu-center">
            {(isEditing || hasLink(f?.Cta1)) && <Link field={f.Cta1} className="avu-btn" />}
            {(isEditing || hasLink(f?.Cta2)) && <Link field={f.Cta2} className="avu-btn" />}
          </div>
        </div>
      </div>
      {(isEditing || hasImage(f?.Image)) && (
        <div className="avu-stack-media">
          <div>
            <NextImage field={f?.Image} width={1600} height={900} priority />
          </div>
        </div>
      )}
    </div>
  );
};

export const AndrewVieauniversity = (props: HeroBannerProps): JSX.Element => <HeroBannerAvu props={props} look="with-intro" />;
export const AndrewVieauniversityGallery = (props: HeroBannerProps): JSX.Element => <HeroBannerAvu props={props} look="gallery" />;
export const AndrewVieauniversityWithIntro = (props: HeroBannerProps): JSX.Element => <HeroBannerAvu props={props} look="with-intro" />;
