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
  Placeholder,
  NextImage,
} from '@sitecore-content-sdk/nextjs';
import useVisibility from 'src/hooks/useVisibility';
import { ComponentProps } from 'lib/component-props';
import { DottedAccent } from 'components/non-sitecore/DottedAccent';
import { avuClass, hasImage, hasLink, hasText, AvuArrowLink, AvuVideo } from 'lib/avu';

interface Fields {
  Eyebrow: Field<string>;
  Title: Field<string>;
  Subtitle: Field<string>;
  Text: RichTextField;
  Image: ImageField;
  Link: LinkField;
  Link2: LinkField;
}

export type PromoCtaProps = ComponentProps & {
  params: { [key: string]: string };
  fields: Fields;
};

export const Default = (props: PromoCtaProps): JSX.Element => {
  const id = props.params.RenderingIdentifier;
  const { page } = useSitecore();
  const isPageEditing = page.mode.isEditing;
  const [isVisible, domRef] = useVisibility();
  const sxaStyles = `${props.params?.styles || ''}`;

  return (
    <div className={`component promo-cta ${sxaStyles}`} id={id ? id : undefined} ref={domRef}>
      <div className="container">
        <div className="row row-gap-4 main-content align-items-center">
          <div className="col-lg-5 text-center text-lg-start">
            <h6 className="eyebrow-accent">
              <Text field={props.fields.Eyebrow} />
            </h6>
            <h1 className="display-6 fw-bold mb-3">
              <Text field={props.fields.Title} />
            </h1>
            <div className="promo-cta-text">
              <p className="fs-5">
                <Text field={props.fields.Subtitle} />
              </p>

              <RichText field={props.fields.Text} className="text-content" />

              <div className="row mt-2">
                <Placeholder name="promo-cta" rendering={props.rendering} />
              </div>

              {(isPageEditing || props.fields?.Link?.value?.href) && (
                <Link field={props.fields.Link} className="button button-main mt-3 me-4" />
              )}
              {(isPageEditing || props.fields?.Link2?.value?.href) && (
                <Link field={props.fields.Link2} className="button button-simple mt-3 " />
              )}
            </div>
          </div>
          <div className="col-md-10 mx-auto col-lg-7 mx-lg-0">
            <div className="image-wrapper">
              <DottedAccent className="dotted-accent-top" />
              <NextImage
                field={props.fields.Image}
                className={`d-block mx-lg-auto img-fluid ${
                  !isPageEditing ? `fade-section ${isVisible ? 'is-visible' : ''}` : ''
                }`}
                width={900}
                height={900}
              />
              <DottedAccent className="dotted-accent-bottom" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const WithPlaceholderColumn = (props: PromoCtaProps): JSX.Element => {
  const id = props.params.RenderingIdentifier;
  const { page } = useSitecore();
  const isPageEditing = page.mode.isEditing;
  const [isVisible, domRef] = useVisibility();
  const sxaStyles = `${props.params?.styles || ''}`;

  return (
    <div
      className={`component promo-cta with-placeholder-column ${sxaStyles}`}
      id={id ? id : undefined}
      ref={domRef}
    >
      <div className="container">
        <div className="row row-gap-4 main-content align-items-center">
          <div className="col-lg-5 text-center text-lg-start">
            <h6 className="eyebrow-accent">
              <Text field={props.fields.Eyebrow} />
            </h6>
            <h1 className="fs-1 fw-bold mb-3">
              <Text field={props.fields.Title} />
            </h1>
            <div className="promo-cta-text">
              <p className="fs-5">
                <Text field={props.fields.Subtitle} />
              </p>

              <RichText field={props.fields.Text} className="text-content" />

              {(isPageEditing || props.fields?.Link?.value?.href) && (
                <Link field={props.fields.Link} className="button button-main mt-3" />
              )}
              {(isPageEditing || props.fields?.Link2?.value?.href) && (
                <Link field={props.fields.Link2} className="button button-simple mt-3 mx-4" />
              )}
            </div>
          </div>

          <div className="col-md-12 mx-auto col-lg-7 mx-lg-0">
            <div className="row align-items-center">
              <div className="promo-cta-placeholder col-12 col-md-9">
                <div className="promo-cta-placeholder-inner">
                  <div className="row">
                    <Placeholder name="promo-cta" rendering={props.rendering} />
                  </div>
                </div>
              </div>

              <div className="image-wrapper d-none d-md-block col-md-8">
                <DottedAccent className="dotted-accent-top" />
                <NextImage
                  field={props.fields.Image}
                  className={`d-block mx-lg-auto img-fluid ${
                    !isPageEditing ? `fade-section ${isVisible ? 'is-visible' : ''}` : ''
                  }`}
                  width={900}
                  height={900}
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

export const WithBackgroundImage = (props: PromoCtaProps): JSX.Element => {
  const id = props.params.RenderingIdentifier;
  const { page } = useSitecore();
  const isPageEditing = page.mode.isEditing;
  const sxaStyles = `${props.params?.styles || ''}`;

  return (
    <div
      className={`component promo-cta with-background-image ${sxaStyles}]`}
      id={id ? id : undefined}
      style={{
        backgroundImage: `url("${props.fields.Image.value?.src}")`,
      }}
    >
      <div className="container">
        <div className="row justify-content-center main-content">
          <div className="col-12 mx-auto">
            <h1 className="display-3 fw-bold text-center mb-3">
              <Text field={props.fields.Title} />
            </h1>
            <div className="fs-3 text-center">
              <RichText field={props.fields.Text} />

              {(isPageEditing || props.fields?.Link?.value?.href) && (
                <Link field={props.fields.Link} className="button button-main mt-3" />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* AndrewVieauniversity variants (measured on the live pages).
   Stacked / Red / VideoHero: centred 80px serif heading, 20px text and pill buttons on a white (Red: #7a0000) band, then an inset
   16:9 picture or looping video with 12px corners that the band colour runs behind.
   CardRight: full-width photo with a light card (40px serif heading, 16px text, red arrow link) over its lower right corner.
   ArticleCard / CourseCard: a card in the right-hand content column: 4:3 photo, red label, 20px/500 title, 16px muted text.
   Editorial: two columns: serif heading, text and button left; on the right the photo, or (with a sub-heading or card text) a
   #eaeaea card with the photo on top and the sub-heading and card text under it. */
type PromoCtaAvuProps = PromoCtaProps & { fields: PromoCtaProps['fields'] & { Video?: LinkField; CardText?: RichTextField } };

const PromoCtaAvu = ({ props, look }: { props: PromoCtaAvuProps; look: string }): JSX.Element => {
  const id = props.params.RenderingIdentifier;
  const { page } = useSitecore();
  const isEditing = page.mode.isEditing;
  const f = props.fields;
  const show = {
    eyebrow: isEditing || hasText(f?.Eyebrow),
    subtitle: isEditing || hasText(f?.Subtitle),
    text: isEditing || hasText(f?.Text),
    link: isEditing || hasLink(f?.Link),
    link2: isEditing || hasLink(f?.Link2),
    image: isEditing || hasImage(f?.Image),
  };
  const cls = avuClass('promo-cta', look, props.params?.styles);

  if (look === 'stacked' || look === 'red' || look === 'video-hero') {
    const useVideo = look === 'video-hero' || hasLink(f?.Video);
    return (
      <div className={`${cls} avu-stack${look === 'red' ? ' avu-band-red' : ''}`} id={id || undefined}>
        <div className="avu-wrap avu-stack-head">
          <div className="avu-narrow">
            {show.eyebrow && <Text field={f?.Eyebrow} tag="p" className="avu-eyebrow" />}
            <Text field={f?.Title} tag="h2" className="avu-h-display" />
            {show.text && <RichText field={f?.Text} className="avu-lead avu-lead-narrow" />}
            <div className="avu-btn-group avu-center">
              {show.link && <Link field={f.Link} className="avu-btn" />}
              {show.link2 && <Link field={f.Link2} className="avu-btn" />}
            </div>
          </div>
        </div>
        {useVideo ? (
          <div className="avu-stack-media">
            <AvuVideo field={f?.Video} isEditing={isEditing} poster={f?.Image?.value?.src as string | undefined} />
          </div>
        ) : (
          show.image && (
            <div className="avu-stack-media">
              <div>
                <NextImage field={f?.Image} width={1600} height={900} />
              </div>
            </div>
          )
        )}
      </div>
    );
  }

  if (look === 'card-right') {
    return (
      <div className={`${cls} avu-overlay-card`} id={id || undefined}>
        {hasLink(f?.Video) || (isEditing && !show.image) ? (
          <AvuVideo
            field={f?.Video}
            isEditing={isEditing}
            className="avu-overlay-media"
            poster={f?.Image?.value?.src as string | undefined}
          />
        ) : (
          show.image && (
            <div className="avu-overlay-media">
              <NextImage field={f?.Image} width={1600} height={1000} />
            </div>
          )
        )}
        <div className="avu-wrap avu-overlay-wrap">
          <div className="avu-overlay-box">
            <Text field={f?.Title} tag="h2" className="avu-h-sub" />
            {show.text && <RichText field={f?.Text} className="avu-body" />}
            {/* one call to action is a red pill (as on the live cards); with two they are arrow links */}
            {show.link && !show.link2 && <Link field={f.Link} className="avu-btn" />}
            {show.link && show.link2 && <AvuArrowLink field={f.Link} className="avu-text-red" />}
            {show.link2 && <AvuArrowLink field={f.Link2} className="avu-text-red" />}
          </div>
        </div>
      </div>
    );
  }

  if (look === 'editorial') {
    const card = isEditing || hasText(f?.Subtitle) || hasText(f?.CardText);
    return (
      <div className={`${cls} avu-pad`} id={id || undefined}>
        <div className="avu-wrap">
          <div className="avu-editorial">
            <div className="avu-editorial-text">
              {show.eyebrow && <Text field={f?.Eyebrow} tag="p" className="avu-eyebrow" />}
              <Text field={f?.Title} tag="h2" className="avu-h-section" />
              {show.text && <RichText field={f?.Text} className="avu-lead" />}
              <div className="avu-btn-group">
                {show.link && <Link field={f.Link} className="avu-btn" />}
                {show.link2 && !card && <Link field={f.Link2} className="avu-btn" />}
              </div>
            </div>
            <div className={card ? 'avu-editorial-card' : undefined}>
              {show.image && (
                <div className="avu-media">
                  <NextImage field={f?.Image} width={900} height={675} />
                </div>
              )}
              {card && (
                <div className="avu-editorial-card-body">
                  {show.subtitle && (
                    <h3 className="avu-h-card">
                      {hasLink(f?.Link2) && !isEditing ? (
                        <Link field={f.Link2} className="avu-card-title-link">
                          <Text field={f?.Subtitle} />
                        </Link>
                      ) : (
                        <Text field={f?.Subtitle} />
                      )}
                    </h3>
                  )}
                  {isEditing && <Link field={f.Link2} className="avu-arrow-link" />}
                  {(isEditing || hasText(f?.CardText)) && <RichText field={f?.CardText} className="avu-small" />}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // article-card / course-card: a card in the right-hand content column
  return (
    <div className={`${cls} avu-pad-xs`} id={id || undefined}>
      <div className="avu-wrap">
        <div className={`avu-right avu-card avu-article-card${look === 'course-card' ? ' avu-course-card' : ''}`}>
          {show.image && (
            <div className="avu-media">
              <NextImage field={f?.Image} width={900} height={675} />
            </div>
          )}
          <div className="avu-card-body">
            {show.eyebrow && <Text field={f?.Eyebrow} tag="p" className="avu-eyebrow" />}
            {hasLink(f?.Link) && !isEditing ? (
              <h3 className="avu-h-card">
                <Link field={f.Link} className="avu-card-title-link">
                  <Text field={f?.Title} />
                </Link>
              </h3>
            ) : (
              <Text field={f?.Title} tag="h3" className="avu-h-card" />
            )}
            {show.text && <RichText field={f?.Text} className="avu-small" />}
            {look === 'course-card' && show.link && <AvuArrowLink field={f.Link} />}
            {isEditing && look !== 'course-card' && <Link field={f.Link} className="avu-arrow-link" />}
          </div>
        </div>
      </div>
    </div>
  );
};

export const AndrewVieauniversity = (props: PromoCtaAvuProps): JSX.Element => <PromoCtaAvu props={props} look="stacked" />;
export const AndrewVieauniversityStacked = (props: PromoCtaAvuProps): JSX.Element => <PromoCtaAvu props={props} look="stacked" />;
export const AndrewVieauniversityRed = (props: PromoCtaAvuProps): JSX.Element => <PromoCtaAvu props={props} look="red" />;
export const AndrewVieauniversityVideoHero = (props: PromoCtaAvuProps): JSX.Element => <PromoCtaAvu props={props} look="video-hero" />;
export const AndrewVieauniversityCardRight = (props: PromoCtaAvuProps): JSX.Element => <PromoCtaAvu props={props} look="card-right" />;
export const AndrewVieauniversityCourseCard = (props: PromoCtaAvuProps): JSX.Element => <PromoCtaAvu props={props} look="course-card" />;
export const AndrewVieauniversityArticleCard = (props: PromoCtaAvuProps): JSX.Element => <PromoCtaAvu props={props} look="article-card" />;
export const AndrewVieauniversityEditorial = (props: PromoCtaAvuProps): JSX.Element => <PromoCtaAvu props={props} look="editorial" />;
