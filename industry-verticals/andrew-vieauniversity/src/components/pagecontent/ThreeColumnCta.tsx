'use client';

import { JSX } from 'react';
import {
  Field,
  ImageField,
  Text,
  LinkField,
  Link,
  useSitecore,
  NextImage,
  RichText,
} from '@sitecore-content-sdk/nextjs';
import useVisibility from 'src/hooks/useVisibility';
import { avuClass, hasImage, hasLink, hasText, AvuIntro, AvuVideo, IntroFields } from 'lib/avu';

interface Fields {
  Text1: Field<string>;
  SubText1: Field<string>;
  Image1: ImageField;
  Link1: LinkField;
  Text2: Field<string>;
  SubText2: Field<string>;
  Image2: ImageField;
  Link2: LinkField;
  Text3: Field<string>;
  SubText3: Field<string>;
  Image3: ImageField;
  Link3: LinkField;
}

export type ThreeColumnCtaProps = {
  params: { [key: string]: string };
  fields: Fields;
};

export const Default = (props: ThreeColumnCtaProps): JSX.Element => {
  const id = props.params.RenderingIdentifier;
  const { page } = useSitecore();
  const isPageEditing = page.mode.isEditing;
  const sxaStyles = `${props.params?.styles || ''}`;

  const Column = ({
    image,
    text,
    subText,
    link,
    delay,
  }: {
    image: ImageField;
    text: Field<string>;
    subText: Field<string>;
    link: LinkField;
    delay?: number;
  }) => {
    const [isVisible, domRef] = useVisibility(delay);
    const buttonStyle = props.params?.ButtonStyle
      ? `button-${props.params.ButtonStyle.toLowerCase()}`
      : 'button-main';

    return (
      <div
        className={`col-sm-12 col-lg-4 ${
          !isPageEditing ? `fade-section ${isVisible ? 'is-visible' : ''}` : ''
        } `}
        ref={domRef}
      >
        <div className="content-wrapper">
          <NextImage field={image} width={400} height={400} />
          <h2>
            <Text field={text} />
          </h2>
          <p>
            <Text field={subText} />
          </p>
          {(isPageEditing || link?.value?.href) && (
            <Link field={link} className={`button ${buttonStyle}`} />
          )}
        </div>
      </div>
    );
  };

  return (
    <div
      className={`component component-spaced three-column-cta ${sxaStyles}`}
      id={id ? id : undefined}
    >
      <div className="container">
        <div className="row">
          <Column
            image={props.fields.Image1}
            text={props.fields.Text1}
            subText={props.fields.SubText1}
            link={props.fields.Link1}
          />
          <Column
            image={props.fields.Image2}
            text={props.fields.Text2}
            subText={props.fields.SubText2}
            link={props.fields.Link2}
            delay={500}
          />
          <Column
            image={props.fields.Image3}
            text={props.fields.Text3}
            subText={props.fields.SubText3}
            link={props.fields.Link3}
            delay={1000}
          />
        </div>
      </div>
    </div>
  );
};

export const WithIcons = (props: ThreeColumnCtaProps): JSX.Element => {
  const id = props.params.RenderingIdentifier;
  const { page } = useSitecore();
  const isPageEditing = page.mode.isEditing;
  const sxaStyles = `${props.params?.styles || ''}`;

  const Column = ({
    image,
    text,
    subText,
    link,
    delay,
  }: {
    image: ImageField;
    text: Field<string>;
    subText: Field<string>;
    link: LinkField;
    delay?: number;
  }) => {
    const [isVisible, domRef] = useVisibility(delay);
    return (
      <div
        className={`col-sm-12 col-lg-4 ${
          !isPageEditing ? `fade-section ${isVisible ? 'is-visible' : ''}` : ''
        } `}
        ref={domRef}
      >
        <Link field={link} className="wrapper-link">
          <div className="content-wrapper">
            <div className="image-wrapper mb-5">
              <NextImage field={image} width={32} height={32} />
            </div>
            <h2>
              <Text field={text} />
            </h2>
            <p>
              <Text field={subText} />
            </p>
          </div>
        </Link>
      </div>
    );
  };

  return (
    <div
      className={`component component-spaced three-column-cta with-icons ${sxaStyles}`}
      id={id ? id : undefined}
    >
      <div className="container">
        <div className="row gx-0">
          <Column
            image={props.fields.Image1}
            text={props.fields.Text1}
            subText={props.fields.SubText1}
            link={props.fields.Link1}
          />
          <Column
            image={props.fields.Image2}
            text={props.fields.Text2}
            subText={props.fields.SubText2}
            link={props.fields.Link2}
            delay={500}
          />
          <Column
            image={props.fields.Image3}
            text={props.fields.Text3}
            subText={props.fields.SubText3}
            link={props.fields.Link3}
            delay={1000}
          />
        </div>
      </div>
    </div>
  );
};

export const WithIconsCompact = (props: ThreeColumnCtaProps): JSX.Element => {
  const id = props.params.RenderingIdentifier;
  const { page } = useSitecore();
  const isPageEditing = page.mode.isEditing;
  const sxaStyles = `${props.params?.styles || ''}`;

  const Column = ({
    image,
    text,
    subText,
    link,
    delay,
  }: {
    image: ImageField;
    text: Field<string>;
    subText: Field<string>;
    link: LinkField;
    delay?: number;
  }) => {
    const [isVisible, domRef] = useVisibility(delay);
    return (
      <div
        className={`col-sm-12 col-lg-4 ${
          !isPageEditing ? `fade-section ${isVisible ? 'is-visible' : ''}` : ''
        } `}
        ref={domRef}
      >
        <Link field={link} className="wrapper-link">
          <div className="content-wrapper">
            <div className="d-flex align-items-center gap-3 mb-4">
              <div className="image-wrapper">
                <NextImage field={image} width={32} height={32} />
              </div>
              <h2 className="eyebrow-accent mb-0 mt-2">
                <Text field={text} />
              </h2>
            </div>
            <p>
              <Text field={subText} />
            </p>
          </div>
        </Link>
      </div>
    );
  };

  return (
    <div
      className={`component component-spaced three-column-cta with-icons with-icons-compact ${sxaStyles}`}
      id={id ? id : undefined}
    >
      <div className="container">
        <div className="row gx-0">
          <Column
            image={props.fields.Image1}
            text={props.fields.Text1}
            subText={props.fields.SubText1}
            link={props.fields.Link1}
          />
          <Column
            image={props.fields.Image2}
            text={props.fields.Text2}
            subText={props.fields.SubText2}
            link={props.fields.Link2}
            delay={500}
          />
          <Column
            image={props.fields.Image3}
            text={props.fields.Text3}
            subText={props.fields.SubText3}
            link={props.fields.Link3}
            delay={1000}
          />
        </div>
      </div>
    </div>
  );
};

/* AndrewVieauniversity variants (measured).
   Mosaic / Grid: cards (4:3 photo on top, 20px/500 title linked, 16px muted text), two across in the right-hand column; a
   looping video (Video) fills the first tile when one is set.
   WithIntro: #eaeaea band with the intro; the first card large (663 wide) beside two smaller ones.
   Profiles: #191919 cards with 12px corners on a dark band, square portrait, white name and text.
   DarkWithIntro: #111111 band, intro, cards as rows (220px photo left, 663 wide).
   CenteredIntro: #eaeaea band, centred 80px serif intro heading, three cards (435) with the video above them.
   Red: #7a0000 band with white intro, #8c1515 cards with 12px corners. */
type ThreeColumnCtaAvuProps = ThreeColumnCtaProps & {
  fields: ThreeColumnCtaProps['fields'] &
    IntroFields & {
      Video?: LinkField;
      Video1?: LinkField;
      Video2?: LinkField;
      Video3?: LinkField;
      IntroImage?: ImageField;
      FeatureImage?: ImageField;
      Quote?: Field<string>;
      Photo1?: ImageField;
      Photo2?: ImageField;
      Photo3?: ImageField;
      Text4?: Field<string>;
      SubText4?: Field<string>;
      Link4?: LinkField;
      Image4?: ImageField;
      Eyebrow1?: Field<string>;
      Eyebrow2?: Field<string>;
      Eyebrow3?: Field<string>;
    };
};

const ThreeColumnCtaAvu = ({ props, look }: { props: ThreeColumnCtaAvuProps; look: string }): JSX.Element => {
  const id = props.params.RenderingIdentifier;
  const { page } = useSitecore();
  const isEditing = page.mode.isEditing;
  const f = props.fields;
  const cards = [1, 2, 3].map((n) => ({
    title: f?.[`Text${n}` as 'Text1'],
    text: f?.[`SubText${n}` as 'SubText1'],
    image: f?.[`Image${n}` as 'Image1'],
    link: f?.[`Link${n}` as 'Link1'],
    video: f?.[`Video${n}` as 'Video1'],
    eyebrow: f?.[`Eyebrow${n}` as 'Eyebrow1'],
  }));
  if (look === 'featured') {
    // Featured: intro on the left (vertically centred), on the right the first card full width and the other two below it,
    // each card a photo over a white body with a red kicker, the linked title and its text, as on the live band
    const list = cards.filter((c) => isEditing || hasText(c.title));
    return (
      <div className={`${avuClass('three-column-cta', look, props.params?.styles)} avu-pad avu-band-light`} id={id || undefined}>
        <div className="avu-wrap avu-featured">
          <AvuIntro fields={f} isEditing={isEditing} className="avu-featured-intro" headingClass="avu-h-section" />
          <div className="avu-featured-cards">
            {list.map((c, i) => (
              <div className="avu-card avu-news-card" key={i}>
                {(isEditing || hasImage(c.image)) && (
                  <div className="avu-media">
                    <NextImage field={c.image} width={i === 0 ? 1326 : 642} height={i === 0 ? 994 : 482} />
                  </div>
                )}
                <div className="avu-card-body">
                  {(isEditing || hasText(c.eyebrow)) && <Text field={c.eyebrow} tag="p" className="avu-news-kicker" />}
                  <h3 className="avu-h-card">
                    {hasLink(c.link) && !isEditing ? (
                      <Link field={c.link} className="avu-card-title-link">
                        <Text field={c.title} />
                      </Link>
                    ) : (
                      <Text field={c.title} />
                    )}
                  </h3>
                  {(isEditing || hasText(c.text)) && <Text field={c.text} tag="p" className="avu-small" />}
                  {isEditing && <Link field={c.link} className="avu-arrow-link" />}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (look === 'news') {
    // News: intro (heading left, text right), a row of three 3:2 photos, then four news cards (photo on top, #eaeaea body with a
    // red kicker and the linked title), as on the live athletics band
    const photos = [f?.Photo1, f?.Photo2, f?.Photo3].filter((p) => isEditing || hasImage(p));
    const news = [
      ...cards,
      { title: f?.Text4, text: f?.SubText4, image: f?.Image4, link: f?.Link4 as LinkField, video: undefined, eyebrow: undefined },
    ].filter((c) => isEditing || hasText(c.title));
    return (
      <div className={`${avuClass('three-column-cta', look, props.params?.styles)} avu-pad`} id={id || undefined}>
        <div className="avu-wrap">
          <AvuIntro fields={f} isEditing={isEditing} className="avu-intro-split" headingClass="avu-h-section" />
          {photos.length > 0 && (
            <div className="avu-news-photos">
              {photos.map((p, i) => (
                <div className="avu-media avu-rounded" key={i}>
                  <NextImage field={p} width={870} height={580} />
                </div>
              ))}
            </div>
          )}
          <div className="avu-news-cards">
            {news.map((c, i) => (
              <div className="avu-card avu-news-card" key={i}>
                {(isEditing || hasImage(c.image)) && (
                  <div className="avu-media">
                    <NextImage field={c.image} width={642} height={482} />
                  </div>
                )}
                <div className="avu-card-body">
                  {(isEditing || hasText(c.text)) && <Text field={c.text} tag="p" className="avu-news-kicker" />}
                  <h3 className="avu-h-card">
                    {hasLink(c.link) && !isEditing ? (
                      <Link field={c.link} className="avu-card-title-link">
                        <Text field={c.title} />
                      </Link>
                    ) : (
                      <Text field={c.title} />
                    )}
                  </h3>
                  {isEditing && <Link field={c.link} className="avu-arrow-link" />}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (look === 'story') {
    // Story: #eaeaea band; left: heading, button and a smaller photo; right: a large photo, the intro text, a pull quote and the
    // cards as white text cards two across (title linked, muted text), as on the live band
    const textCards = cards.filter((c) => isEditing || hasText(c.title));
    return (
      <div className={`${avuClass('three-column-cta', look, props.params?.styles)} avu-pad avu-band-light`} id={id || undefined}>
        <div className="avu-wrap avu-story">
          <div className="avu-story-left">
            {(isEditing || hasText(f?.IntroHeading)) && <Text field={f?.IntroHeading} tag="h2" className="avu-h-section" />}
            {(isEditing || hasLink(f?.IntroLink)) && <Link field={f?.IntroLink as LinkField} className="avu-btn" />}
            {(isEditing || hasImage(f?.IntroImage)) && (
              <div className="avu-media avu-rounded avu-story-photo">
                <NextImage field={f?.IntroImage} width={1000} height={667} />
              </div>
            )}
          </div>
          <div className="avu-story-right">
            {(isEditing || hasImage(f?.FeatureImage)) && (
              <div className="avu-media avu-rounded avu-story-feature">
                <NextImage field={f?.FeatureImage} width={1400} height={933} />
              </div>
            )}
            {(isEditing || hasText(f?.IntroText)) && <RichText field={f?.IntroText} className="avu-body" />}
            {(isEditing || hasText(f?.Quote)) && (
              <blockquote className="avu-story-quote">
                <Text field={f?.Quote} tag="p" />
              </blockquote>
            )}
            <div className="avu-grid avu-grid-2 avu-story-cards">
              {textCards.map((c, i) => (
                <div className="avu-card avu-story-card" key={i}>
                  <h3 className="avu-h-card">
                    {hasLink(c.link) && !isEditing ? (
                      <Link field={c.link} className="avu-card-title-link">
                        <Text field={c.title} />
                      </Link>
                    ) : (
                      <Text field={c.title} />
                    )}
                  </h3>
                  {(isEditing || hasText(c.text)) && <Text field={c.text} tag="p" className="avu-small" />}
                  {isEditing && <Link field={c.link} className="avu-arrow-link" />}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (look === 'feature') {
    // Feature: #eaeaea band; heading left, intro text right; below, a card with only a photo is the large photo on the left and
    // the cards with a title are white rows on the right (220px photo, title linked, muted text), as on the live band
    const photos = cards.filter((c) => !hasText(c.title) && hasImage(c.image));
    const rowsOf = cards.filter((c) => (hasText(c.title) || isEditing) && !(photos.includes(c)));
    return (
      <div className={`${avuClass('three-column-cta', look, props.params?.styles)} avu-pad avu-band-light`} id={id || undefined}>
        <div className="avu-wrap">
          <div className="avu-feature-head">
            {(isEditing || hasText(f?.IntroHeading)) && <Text field={f?.IntroHeading} tag="h2" className="avu-h-section" />}
            {(isEditing || hasText(f?.IntroText)) && <RichText field={f?.IntroText} className="avu-lead" />}
          </div>
          <div className="avu-feature-body">
            <div className="avu-feature-photo">
              {photos.map((c, i) => (
                <div className="avu-media avu-rounded" key={i}>
                  <NextImage field={c.image} width={1000} height={667} />
                </div>
              ))}
            </div>
            <div className="avu-rows">
              {rowsOf.map((c, i) => (
                <div className="avu-row-card avu-card avu-feature-card" key={i}>
                  {(isEditing || hasImage(c.image)) && (
                    <div className="avu-media">
                      <NextImage field={c.image} width={440} height={520} />
                    </div>
                  )}
                  <div className="avu-row-card-body">
                    {hasLink(c.link) && !isEditing ? (
                      <h3 className="avu-h-card">
                        <Link field={c.link} className="avu-card-title-link">
                          <Text field={c.title} />
                        </Link>
                      </h3>
                    ) : (
                      <Text field={c.title} tag="h3" className="avu-h-card" />
                    )}
                    {(isEditing || hasText(c.text)) && <Text field={c.text} tag="p" className="avu-small" />}
                    {isEditing && <Link field={c.link} className="avu-arrow-link" />}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  const band =
    look === 'with-intro' || look === 'centered-intro'
      ? ' avu-band-light'
      : look === 'profiles' || look === 'dark-with-intro'
        ? ' avu-band-dark'
        : look === 'red'
          ? ' avu-band-red'
          : '';
  const grid =
    look === 'mosaic' || look === 'grid'
      ? 'avu-right avu-grid avu-grid-2'
      : look === 'dark-with-intro'
        ? 'avu-rows'
        : look === 'with-intro'
          ? 'avu-grid avu-grid-feature'
          : 'avu-grid avu-grid-3';
  const rows = look === 'dark-with-intro';
  const square = look === 'profiles';
  const showVideo = isEditing || hasLink(f?.Video);
  return (
    <div className={`${avuClass('three-column-cta', look, props.params?.styles)} avu-pad${band}`} id={id || undefined}>
      <div className="avu-wrap">
        <AvuIntro
          fields={f}
          isEditing={isEditing}
          className={look === 'centered-intro' ? 'avu-intro-center' : look === 'mosaic' || look === 'grid' ? 'avu-right' : ''}
          headingClass={look === 'centered-intro' ? 'avu-h-display' : 'avu-h-section'}
        />
        {showVideo && look === 'centered-intro' && (
          <AvuVideo field={f?.Video} isEditing={isEditing} className="avu-media-wide avu-rounded avu-mb" />
        )}
        <div className={grid}>
          {showVideo && look !== 'centered-intro' && (
            <AvuVideo field={f?.Video} isEditing={isEditing} className="avu-media avu-tile-video" />
          )}
          {cards.map((c, i) =>
            isEditing || hasText(c.title) || hasImage(c.image) ? (
              <div className={`avu-card${rows ? ' avu-row-card' : ''}`} key={i}>
                {hasLink(c.video) ? (
                  <AvuVideo
                    field={c.video}
                    isEditing={isEditing}
                    className={`avu-media${square || rows ? ' avu-media-square' : ''}`}
                    poster={c.image?.value?.src as string | undefined}
                  />
                ) : (
                  (isEditing || hasImage(c.image)) && (
                    <div className={`avu-media${square || rows ? ' avu-media-square' : ''}`}>
                      <NextImage field={c.image} width={square ? 520 : 900} height={square ? 520 : 675} />
                    </div>
                  )
                )}
                <div className="avu-card-body">
                  {hasLink(c.link) && !isEditing ? (
                    <h3 className="avu-h-card">
                      <Link field={c.link} className="avu-card-title-link">
                        <Text field={c.title} />
                      </Link>
                    </h3>
                  ) : (
                    <Text field={c.title} tag="h3" className="avu-h-card" />
                  )}
                  {(isEditing || hasText(c.text)) && <Text field={c.text} tag="p" className="avu-small" />}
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

export const AndrewVieauniversity = (props: ThreeColumnCtaAvuProps): JSX.Element => <ThreeColumnCtaAvu props={props} look="grid" />;
export const AndrewVieauniversityFeatured = (props: ThreeColumnCtaAvuProps): JSX.Element => <ThreeColumnCtaAvu props={props} look="featured" />;
export const AndrewVieauniversityNews = (props: ThreeColumnCtaAvuProps): JSX.Element => <ThreeColumnCtaAvu props={props} look="news" />;
export const AndrewVieauniversityStory = (props: ThreeColumnCtaAvuProps): JSX.Element => <ThreeColumnCtaAvu props={props} look="story" />;
export const AndrewVieauniversityFeature = (props: ThreeColumnCtaAvuProps): JSX.Element => <ThreeColumnCtaAvu props={props} look="feature" />;
export const AndrewVieauniversityMosaic = (props: ThreeColumnCtaAvuProps): JSX.Element => <ThreeColumnCtaAvu props={props} look="mosaic" />;
export const AndrewVieauniversityWithIntro = (props: ThreeColumnCtaAvuProps): JSX.Element => <ThreeColumnCtaAvu props={props} look="with-intro" />;
export const AndrewVieauniversityProfiles = (props: ThreeColumnCtaAvuProps): JSX.Element => <ThreeColumnCtaAvu props={props} look="profiles" />;
export const AndrewVieauniversityDarkWithIntro = (props: ThreeColumnCtaAvuProps): JSX.Element => <ThreeColumnCtaAvu props={props} look="dark-with-intro" />;
export const AndrewVieauniversityCenteredIntro = (props: ThreeColumnCtaAvuProps): JSX.Element => <ThreeColumnCtaAvu props={props} look="centered-intro" />;
export const AndrewVieauniversityRed = (props: ThreeColumnCtaAvuProps): JSX.Element => <ThreeColumnCtaAvu props={props} look="red" />;
export const AndrewVieauniversityGrid = (props: ThreeColumnCtaAvuProps): JSX.Element => <ThreeColumnCtaAvu props={props} look="grid" />;
