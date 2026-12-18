'use client';

import {
  Field,
  Image,
  ImageField,
  RichTextField,
  Text,
  RichText,
  Link,
  LinkField,
  useSitecore,
} from '@sitecore-content-sdk/nextjs';
import { JSX } from 'react';
import { BannerLayer, ParallaxBanner } from 'react-scroll-parallax';
import { avuClass, hasImage, hasLink, hasText, AvuVideo } from 'lib/avu';

interface Fields {
  Title: Field<string>;
  Text: RichTextField;
  BackgroundImage: ImageField;
  ForegroundImage: ImageField;
  Link: LinkField;
}

export type ParallaxBannerProps = {
  params: { [key: string]: string };
  fields: Fields;
};

export const Default = (props: ParallaxBannerProps) => {
  const id = props.params.RenderingIdentifier;
  const { page } = useSitecore();
  const isPageEditing = page.mode.isEditing;
  const sxaStyles = `${props.params?.styles || ''}`;

  const BannerContentBlock = (
    <div className="parallax-banner-content-inner">
      <h1 className="display-3 fw-bold text-center mb-3">
        <Text field={props.fields.Title} />
      </h1>
      <div className="fs-5 text-center">
        <RichText field={props.fields.Text} />

        {(isPageEditing || props.fields?.Link?.value?.href) && (
          <Link field={props.fields.Link} className="button button-main mt-3" />
        )}
      </div>
    </div>
  );

  const background: BannerLayer = {
    image: `${props.fields.BackgroundImage?.value?.src}`,
    translateY: [0, 50],
    opacity: [1, 0.3],
    scale: [1.05, 1, 'easeOutCubic'],
    shouldAlwaysCompleteAnimation: true,
    className: 'parallax-banner-background',
  };

  const headline: BannerLayer = {
    translateY: [-30, 20],
    scale: [1, 1.1, 'easeOutCubic'],
    shouldAlwaysCompleteAnimation: true,
    expanded: false,
    children: BannerContentBlock,
    className: 'parallax-banner-content',
  };

  const foreground: BannerLayer = {
    image: `${props.fields.ForegroundImage?.value?.src}`,
    translateY: [0, 10],
    scale: [1, 1.1, 'easeOutCubic'],
    shouldAlwaysCompleteAnimation: true,
    className: 'parallax-banner-foreground',
  };

  return (
    <div
      className={`component parallax-banner ${isPageEditing ? 'edit-mode' : ''} ${sxaStyles}`}
      id={id ? id : undefined}
    >
      {isPageEditing ? (
        <div className="parallax-banner-inner">
          <Image field={props.fields.BackgroundImage} className="parallax-banner-background" />
          <div className="parallax-banner-content">{BannerContentBlock}</div>
          <Image field={props.fields.ForegroundImage} className="parallax-banner-foreground" />
        </div>
      ) : (
        <ParallaxBanner
          layers={[background, headline, foreground]}
          className="parallax-banner-inner"
        />
      )}
    </div>
  );
};

/* AndrewVieauniversity variants: a centred 80px serif heading (and 20px text) stacked ABOVE a full-width 16:9 picture or
   looping video, as on the live site. Stacked: white band. Dark: #111111 band, white text. ImageOnly: the picture alone.
   VideoBand: the looping video (Video link field) full width, with the heading above it when one is filled. */
type ParallaxBannerAvuProps = ParallaxBannerProps & { fields: ParallaxBannerProps['fields'] & { Video?: LinkField } };

const ParallaxBannerAvu = ({ props, look }: { props: ParallaxBannerAvuProps; look: string }): JSX.Element => {
  const id = props.params.RenderingIdentifier;
  const { page } = useSitecore();
  const isEditing = page.mode.isEditing;
  const f = props.fields;
  const showTitle = look !== 'image-only' && (isEditing || hasText(f?.Title));
  const showText = look !== 'image-only' && (isEditing || hasText(f?.Text));
  const showLink = look !== 'image-only' && (isEditing || hasLink(f?.Link));
  const useVideo = look === 'video-band' || hasLink(f?.Video);
  const band = look === 'dark' ? ' avu-band-dark' : '';
  return (
    <div className={`${avuClass('parallax-banner', look, props.params?.styles)} avu-stack${band}`} id={id || undefined}>
      {(showTitle || showText || showLink) && (
        <div className="avu-wrap avu-stack-head">
          <div className="avu-narrow">
            {showTitle && <Text field={f?.Title} tag="h2" className="avu-h-display" />}
            {showText && <RichText field={f?.Text} className="avu-lead" />}
            {showLink && <Link field={f.Link} className="avu-btn" />}
          </div>
        </div>
      )}
      {useVideo ? (
        <div className="avu-stack-media">
          <AvuVideo field={f?.Video} isEditing={isEditing} poster={f?.BackgroundImage?.value?.src as string | undefined} />
        </div>
      ) : (
        (isEditing || hasImage(f?.BackgroundImage)) && (
          <div className="avu-stack-media">
            <div>
              <Image field={f?.BackgroundImage} />
            </div>
          </div>
        )
      )}
    </div>
  );
};

export const AndrewVieauniversity = (props: ParallaxBannerAvuProps) => <ParallaxBannerAvu props={props} look="stacked" />;
export const AndrewVieauniversityImageOnly = (props: ParallaxBannerAvuProps) => <ParallaxBannerAvu props={props} look="image-only" />;
export const AndrewVieauniversityVideoBand = (props: ParallaxBannerAvuProps) => <ParallaxBannerAvu props={props} look="video-band" />;
export const AndrewVieauniversityStacked = (props: ParallaxBannerAvuProps) => <ParallaxBannerAvu props={props} look="stacked" />;
export const AndrewVieauniversityDark = (props: ParallaxBannerAvuProps) => <ParallaxBannerAvu props={props} look="dark" />;
