'use client';

import { JSX } from 'react';
import {
  Field,
  ImageField,
  LinkField,
  Text,
  Link,
  useSitecore,
  NextImage,
} from '@sitecore-content-sdk/nextjs';
import useVisibility from 'src/hooks/useVisibility';
import { avuClass, hasImage, hasLink, hasText, AvuIntro, AvuVideo, IntroFields } from 'lib/avu';

interface Fields {
  Title1: Field<string>;
  Text1: Field<string>;
  Image1: ImageField;
  Link1: LinkField;
  Title2: Field<string>;
  Text2: Field<string>;
  Image2: ImageField;
  Link2: LinkField;
  Title3: Field<string>;
  Text3: Field<string>;
  Image3: ImageField;
  Link3: LinkField;
  Title4: Field<string>;
  Text4: Field<string>;
  Image4: ImageField;
  Link4: LinkField;
}

export type FourColumnCtaProps = {
  params: { [key: string]: string };
  fields: Fields;
};

export const Default = (props: FourColumnCtaProps): JSX.Element => {
  const id = props.params.RenderingIdentifier;
  const { page } = useSitecore();
  const isPageEditing = page.mode.isEditing;
  const sxaStyles = `${props.params?.styles || ''}`;

  const Column = ({
    image,
    title,
    text,
    link,
    delay,
  }: {
    image: ImageField;
    title: Field<string>;
    text: Field<string>;
    link: LinkField;
    delay?: number;
  }) => {
    const [isVisible, domRef] = useVisibility(delay);
    return (
      <div
        className={`col-sm-12 col-lg-3 ${
          !isPageEditing ? `fade-section ${isVisible ? 'is-visible' : ''}` : ''
        }`}
        ref={domRef}
      >
        <Link field={link}>
          <div className="content-wrapper">
            <NextImage field={image} width={300} height={300} />
            <div className="text-wrapper">
              <h2>
                <Text field={title} />
              </h2>
              <p>
                <Text field={text} />
              </p>
            </div>
          </div>
        </Link>
      </div>
    );
  };

  return (
    <div
      className={`component component-spaced four-column-cta ${sxaStyles}`}
      id={id ? id : undefined}
    >
      <div className="container">
        <div className="row">
          <Column
            image={props.fields.Image1}
            title={props.fields.Title1}
            text={props.fields.Text1}
            link={props.fields.Link1}
          />
          <Column
            image={props.fields.Image2}
            title={props.fields.Title2}
            text={props.fields.Text2}
            link={props.fields.Link2}
            delay={500}
          />
          <Column
            image={props.fields.Image3}
            title={props.fields.Title3}
            text={props.fields.Text3}
            link={props.fields.Link3}
            delay={1000}
          />
          <Column
            image={props.fields.Image4}
            title={props.fields.Title4}
            text={props.fields.Text4}
            link={props.fields.Link4}
            delay={1500}
          />
        </div>
      </div>
    </div>
  );
};

/* AndrewVieauniversity variants.
   WithIntro: light band (#eaeaea, 58/90 padding), intro (serif heading, text, red button), then four white cards: 4:3 photo,
   red uppercase label (Text), 20px/500 title linked. Profiles: white band, intro heading, four #eaeaea cards with 12px corners,
   a square portrait, the name linked and the role in 16px. */
type FourColumnCtaAvuProps = FourColumnCtaProps & { fields: FourColumnCtaProps['fields'] & IntroFields };

const FourColumnCtaAvu = ({ props, look }: { props: FourColumnCtaAvuProps; look: string }): JSX.Element => {
  const id = props.params.RenderingIdentifier;
  const { page } = useSitecore();
  const isEditing = page.mode.isEditing;
  const f = props.fields;
  const cards = [1, 2, 3, 4].map((n) => ({
    title: f?.[`Title${n}` as 'Title1'],
    text: f?.[`Text${n}` as 'Text1'],
    image: f?.[`Image${n}` as 'Image1'],
    link: f?.[`Link${n}` as 'Link1'],
  }));
  const profiles = look === 'profiles';
  return (
    <div
      className={`${avuClass('four-column-cta', look, props.params?.styles)} avu-pad${profiles ? '' : ' avu-band-light'}`}
      id={id || undefined}
    >
      <div className="avu-wrap">
        <AvuIntro fields={f} isEditing={isEditing} />
        <div className="avu-grid avu-grid-4">
          {cards.map((c, i) =>
            isEditing || hasText(c.title) || hasImage(c.image) ? (
              <div className={`avu-card${profiles ? ' avu-card-profile' : ''}`} key={i}>
                {(isEditing || hasImage(c.image)) && (
                  <div className={`avu-media${profiles ? ' avu-media-square' : ''}`}>
                    <NextImage field={c.image} width={640} height={profiles ? 640 : 480} />
                  </div>
                )}
                <div className="avu-card-body">
                  {!profiles && (isEditing || hasText(c.text)) && <Text field={c.text} tag="p" className="avu-eyebrow" />}
                  {hasLink(c.link) && !isEditing ? (
                    <h3 className="avu-h-card">
                      <Link field={c.link} className="avu-card-title-link">
                        <Text field={c.title} />
                      </Link>
                    </h3>
                  ) : (
                    <Text field={c.title} tag="h3" className="avu-h-card" />
                  )}
                  {profiles && (isEditing || hasText(c.text)) && <Text field={c.text} tag="p" className="avu-small" />}
                  {isEditing && <Link field={c.link} className="avu-arrow-link" />}
                </div>
              </div>
            ) : null
          )}
        </div>
      </div>
    </div>
  );
};

export const AndrewVieauniversity = (props: FourColumnCtaAvuProps): JSX.Element => <FourColumnCtaAvu props={props} look="with-intro" />;
export const AndrewVieauniversityWithIntro = (props: FourColumnCtaAvuProps): JSX.Element => <FourColumnCtaAvu props={props} look="with-intro" />;
export const AndrewVieauniversityProfiles = (props: FourColumnCtaAvuProps): JSX.Element => <FourColumnCtaAvu props={props} look="profiles" />;

/* AndrewVieauniversity gallery looks (the live photo grids; FourColumnCtaAndrewVieauniversity adds Image5-8, Text5-8,
   Link5-8 and Video). GridWithIntro: a centred 48px serif statement (IntroText), photos 3 across (4:3, 12px corners) with
   their captions (TextN), then the looping video. ImagesOnly: the photos 2 across in the right-hand column (337x225).
   Mosaic: #7a0000 band, photos in rows of 3-2-3 with 12px corners. A photo links to LinkN when one is set. */
type FourColumnGalleryProps = FourColumnCtaAvuProps & {
  fields: FourColumnCtaAvuProps['fields'] & {
    Image5?: ImageField; Image6?: ImageField; Image7?: ImageField; Image8?: ImageField;
    Text5?: Field<string>; Text6?: Field<string>; Text7?: Field<string>; Text8?: Field<string>;
    Link5?: LinkField; Link6?: LinkField; Link7?: LinkField; Link8?: LinkField;
    Video?: LinkField;
  };
};

const FourColumnGalleryAvu = ({ props, look }: { props: FourColumnGalleryProps; look: string }): JSX.Element => {
  const id = props.params.RenderingIdentifier;
  const { page } = useSitecore();
  const isEditing = page.mode.isEditing;
  const f = props.fields;
  const photos = [
    { image: f?.Image1, caption: f?.Text1, link: f?.Link1 },
    { image: f?.Image2, caption: f?.Text2, link: f?.Link2 },
    { image: f?.Image3, caption: f?.Text3, link: f?.Link3 },
    { image: f?.Image4, caption: f?.Text4, link: f?.Link4 },
    { image: f?.Image5, caption: f?.Text5, link: f?.Link5 },
    { image: f?.Image6, caption: f?.Text6, link: f?.Link6 },
    { image: f?.Image7, caption: f?.Text7, link: f?.Link7 },
    { image: f?.Image8, caption: f?.Text8, link: f?.Link8 },
  ].filter((p) => isEditing || hasImage(p.image));
  const onlyImages = look === 'images-only';
  return (
    <div
      className={`${avuClass('four-column-cta avu-gallery', look, props.params?.styles)} ${look === 'mosaic' ? 'avu-pad avu-band-red' : onlyImages ? 'avu-pad-xs' : 'avu-pad'}`}
      id={id || undefined}
    >
      <div className="avu-wrap">
        {look === 'grid-with-intro' && <AvuIntro fields={f} isEditing={isEditing} className="avu-intro-center avu-intro-statement" />}
        <div className={onlyImages ? 'avu-right avu-grid avu-grid-2' : look === 'mosaic' ? 'avu-mosaic' : 'avu-grid avu-grid-3'}>
          {photos.map((p, i) => {
            const img = (
              <div className="avu-media avu-rounded">
                <NextImage field={p.image} width={914} height={686} />
              </div>
            );
            return (
              <figure className="avu-gallery-item" key={i}>
                {hasLink(p.link) && !isEditing ? <Link field={p.link as LinkField}>{img}</Link> : img}
                {(isEditing || hasText(p.caption)) && <Text field={p.caption} tag="figcaption" className="avu-small" />}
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

export const AndrewVieauniversityGridWithIntro = (props: FourColumnGalleryProps): JSX.Element => <FourColumnGalleryAvu props={props} look="grid-with-intro" />;
export const AndrewVieauniversityImagesOnly = (props: FourColumnGalleryProps): JSX.Element => <FourColumnGalleryAvu props={props} look="images-only" />;
export const AndrewVieauniversityMosaic = (props: FourColumnGalleryProps): JSX.Element => <FourColumnGalleryAvu props={props} look="mosaic" />;
