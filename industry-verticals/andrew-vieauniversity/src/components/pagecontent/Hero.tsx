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
  NextImage,
} from '@sitecore-content-sdk/nextjs';
import { avuClass, hasImage, hasLink, hasText } from 'lib/avu';

interface Fields {
  Title: Field<string>;
  Text: RichTextField;
  Image: ImageField;
  Link: LinkField;
}

export type AppPromoProps = {
  params: { [key: string]: string };
  fields: Fields;
};

export const Default = (props: AppPromoProps): JSX.Element => {
  const id = props.params.RenderingIdentifier;
  const { page } = useSitecore();
  const isPageEditing = page.mode.isEditing;
  const sxaStyles = `${props.params?.styles || ''}`;

  return (
    <div className={`component hero ${sxaStyles}`} id={id ? id : undefined}>
      <picture>
        <NextImage field={props.fields.Image} className="" width={1920} height={400}></NextImage>
      </picture>
      <div className="container content-container">
        <div className="top-layout">
          <div className="title">
            <Text field={props.fields.Title} />
          </div>
          <div className="subtitle">
            <RichText field={props.fields.Text} />
          </div>
        </div>
        <div className="bottom-layout">
          <div className="btn-array">
            {(isPageEditing || props.fields?.Link?.value?.href) && (
              <Link field={props.fields.Link} className="button button-main mt-3" />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

/* AndrewVieauniversity variants. CardRight: a full-width photo with a light card (373 wide) over its lower right: 40px serif
   heading, 16px text and a red arrow link. */
const HeroAvu = ({ props, look }: { props: AppPromoProps; look: string }): JSX.Element => {
  const id = props.params.RenderingIdentifier;
  const { page } = useSitecore();
  const isEditing = page.mode.isEditing;
  const f = props.fields;
  return (
    <div className={`${avuClass('hero', look, props.params?.styles)} avu-overlay-card`} id={id || undefined}>
      {(isEditing || hasImage(f?.Image)) && (
        <div className="avu-overlay-media">
          <NextImage field={f?.Image} width={1600} height={1000} priority />
        </div>
      )}
      <div className="avu-wrap avu-overlay-wrap">
        <div className="avu-overlay-box">
          <Text field={f?.Title} tag="h1" className="avu-h-sub" />
          {(isEditing || hasText(f?.Text)) && <RichText field={f?.Text} className="avu-body" />}
          {(isEditing || hasLink(f?.Link)) && <Link field={f.Link} className="avu-btn" />}
        </div>
      </div>
    </div>
  );
};

export const AndrewVieauniversity = (props: AppPromoProps): JSX.Element => <HeroAvu props={props} look="card-right" />;
export const AndrewVieauniversityCardRight = (props: AppPromoProps): JSX.Element => <HeroAvu props={props} look="card-right" />;
