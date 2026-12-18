'use client';

import { JSX } from 'react';
import {
  Field,
  ImageField,
  RichTextField,
  Text,
  RichText,
  useSitecore,
  NextImage,
} from '@sitecore-content-sdk/nextjs';
import { avuClass, hasImage, hasText } from 'lib/avu';

interface Fields {
  Title: Field<string>;
  Text: RichTextField;
  Image: ImageField;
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
    <div className={`component app-promo ${sxaStyles}`} id={id ? id : undefined}>
      <div className="container">
        <div className="row row-gap-5 align-items-center g-5">
          <div className="col-lg-6 text-center text-lg-start">
            <h1 className="display-6 fw-bold mb-3">
              <Text field={props.fields.Title} />
            </h1>
            <div className="col-lg-10 fs-5">
              <RichText field={props.fields.Text} />
            </div>
          </div>
          <div className="col-md-10 mx-auto col-lg-6 image-wrapper">
            <NextImage
              field={props.fields.Image}
              className={`${isPageEditing ? 'd-block' : 'd-none'} mx-lg-auto img-fluid`}
              width={700}
              height={700}
            />
            <img
              src={props.fields.Image.value?.src}
              alt={props.fields.Image.value?.alt as string}
              loading="lazy"
              className={`${isPageEditing ? 'd-none' : 'd-block'} mx-lg-auto img-fluid`}
              style={{ transformOrigin: 'bottom' }}
            ></img>
          </div>
        </div>
      </div>
    </div>
  );
};

/* AndrewVieauniversity variants: serif 54.6px heading and 20px text beside a 3:2 photo (Editorial), 90/77 padding. */
const AppPromoAvu = ({ props, look }: { props: AppPromoProps; look: string }): JSX.Element => {
  const id = props.params.RenderingIdentifier;
  const { page } = useSitecore();
  const isEditing = page.mode.isEditing;
  const f = props.fields;
  return (
    <div className={`${avuClass('app-promo', look, props.params?.styles)} avu-pad`} id={id || undefined}>
      <div className="avu-wrap avu-split">
        <div className="avu-split-text">
          <Text field={f?.Title} tag="h2" className="avu-h-section" />
          {(isEditing || hasText(f?.Text)) && <RichText field={f?.Text} className="avu-lead" />}
        </div>
        {(isEditing || hasImage(f?.Image)) && (
          <div className="avu-media avu-media-32">
            <NextImage field={f?.Image} width={1000} height={667} />
          </div>
        )}
      </div>
    </div>
  );
};

export const AndrewVieauniversity = (props: AppPromoProps): JSX.Element => <AppPromoAvu props={props} look="editorial" />;
export const AndrewVieauniversityEditorial = (props: AppPromoProps): JSX.Element => <AppPromoAvu props={props} look="editorial" />;
