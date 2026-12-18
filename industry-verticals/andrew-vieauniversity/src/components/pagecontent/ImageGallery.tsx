'use client';

import { JSX } from 'react';
import { Field, ImageField, Link, LinkField, NextImage, Text, useSitecore } from '@sitecore-content-sdk/nextjs';
import { DottedAccent } from 'components/non-sitecore/DottedAccent';
import { avuClass, hasLink, hasText, AvuIntro, AvuVideo, IntroFields } from 'lib/avu';

export type ImageItemProps = {
  fields: {
    Image: ImageField;
  };
  name: string;
  url: string;
};

export type ImageGalleryProps = {
  params: { [key: string]: string };
  fields: {
    items: ImageItemProps[];
  };
};

export const Default = (props: ImageGalleryProps): JSX.Element => {
  const id = props.params.RenderingIdentifier;
  const images = props.fields?.items;
  const sxaStyles = `${props.params?.styles || ''}`;

  return (
    <div className={`component image-gallery ${sxaStyles}`} id={id ? id : undefined}>
      <div className="container">
        <DottedAccent className="dotted-accent-top" />
        <div className="image-gallery-grid">
          {images?.map((image) => (
            <div className="image-gallery-item" key={image.url}>
              <NextImage field={image.fields.Image} width={650} height={650} />
            </div>
          ))}
        </div>
        <DottedAccent className="dotted-accent-bottom" />
      </div>
    </div>
  );
};

/* AndrewVieauniversity variants.
   GridWithIntro: a centred 48px serif statement (IntroText), then photos 3 across (457x343, 4:3, 12px corners) with their
   captions, and the looping video (Video) as a wide tile. ImagesOnly: two photos (337x225) side by side in the right-hand
   column. Mosaic: #7a0000 band, photos 3 across (457x343). Each photo links to its TargetUrl when one is set. */
type GalleryAvuItem = ImageItemProps & { fields: ImageItemProps['fields'] & { ImageCaption?: Field<string>; TargetUrl?: LinkField } };
type ImageGalleryAvuProps = ImageGalleryProps & {
  fields: ImageGalleryProps['fields'] & IntroFields & { Video?: LinkField };
};

const ImageGalleryAvu = ({ props, look }: { props: ImageGalleryAvuProps; look: string }): JSX.Element => {
  const id = props.params.RenderingIdentifier;
  const { page } = useSitecore();
  const isEditing = page.mode.isEditing;
  const f = props.fields;
  const items = (f?.items || []) as GalleryAvuItem[];
  const onlyImages = look === 'images-only';
  return (
    <div
      className={`${avuClass('image-gallery', look, props.params?.styles)} ${look === 'mosaic' ? 'avu-pad avu-band-red' : onlyImages ? 'avu-pad-xs' : 'avu-pad'}`}
      id={id || undefined}
    >
      <div className="avu-wrap">
        {look === 'grid-with-intro' && (
          <AvuIntro fields={f} isEditing={isEditing} className="avu-intro-center avu-intro-statement" />
        )}
        <div className={onlyImages ? 'avu-right avu-grid avu-grid-2' : 'avu-grid avu-grid-3'}>
          {items.map((it, i) => {
            const img = (
              <div className="avu-media avu-rounded">
                <NextImage field={it.fields?.Image} width={914} height={686} />
              </div>
            );
            return (
              <figure className="avu-gallery-item" key={i}>
                {hasLink(it.fields?.TargetUrl) && !isEditing ? <Link field={it.fields.TargetUrl as LinkField}>{img}</Link> : img}
                {(isEditing || hasText(it.fields?.ImageCaption)) && (
                  <Text field={it.fields?.ImageCaption} tag="figcaption" className="avu-small" />
                )}
              </figure>
            );
          })}
        </div>
        {look === 'grid-with-intro' && (isEditing || hasLink(f?.Video)) && (
          <AvuVideo field={f?.Video} isEditing={isEditing} className="avu-media-wide avu-rounded avu-mt" />
        )}
      </div>
    </div>
  );
};

export const AndrewVieauniversity = (props: ImageGalleryAvuProps): JSX.Element => <ImageGalleryAvu props={props} look="grid-with-intro" />;
export const AndrewVieauniversityGridWithIntro = (props: ImageGalleryAvuProps): JSX.Element => <ImageGalleryAvu props={props} look="grid-with-intro" />;
export const AndrewVieauniversityImagesOnly = (props: ImageGalleryAvuProps): JSX.Element => <ImageGalleryAvu props={props} look="images-only" />;
export const AndrewVieauniversityMosaic = (props: ImageGalleryAvuProps): JSX.Element => <ImageGalleryAvu props={props} look="mosaic" />;
