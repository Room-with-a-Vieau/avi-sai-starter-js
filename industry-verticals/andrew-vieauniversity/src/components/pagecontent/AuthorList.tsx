'use client';

import React, { JSX, useState } from 'react';
import {
  ComponentParams,
  ComponentRendering,
  Field,
  ImageField,
  Text,
  withDatasourceCheck,
  RichTextField,
  RichText,
  useSitecore,
  NextImage,
} from '@sitecore-content-sdk/nextjs';
import Link from 'next/link';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import { avuClass, hasImage, hasText } from 'lib/avu';

interface Fields {
  Name: Field<string>;
  Photo: ImageField;
  Bio: RichTextField;
  Position: Field<string>;
}

export type AuthorListItemProps = {
  fields: Fields;
  name: string;
  url: string;
};

interface AuthorListComponentProps {
  rendering: ComponentRendering & { params: ComponentParams };
  params: ComponentParams;
  fields: {
    items: AuthorListItemProps[];
  };
}

const AuthorListDefault = (props: AuthorListComponentProps): JSX.Element => {
  const id = props.params.RenderingIdentifier;
  const authors = props.fields?.items?.filter((item) => item.name !== 'Data');
  const { page } = useSitecore();
  const isPageEditing = page.mode.isEditing;
  const sxaStyles = `${props.params?.styles || ''}`;

  return (
    <div className={`component author-list ${sxaStyles}`} id={id ? id : undefined}>
      <div className="container">
        <div className="background p-3 p-sm-5">
          {authors?.map((author, i) => (
            <React.Fragment key={author.url}>
              <div
                className={`row gx-5 row-gap-3 align-items-center ${
                  i % 2 !== 0 ? 'flex-row-reverse' : ''
                }`}
              >
                <div className="col-lg-4">
                  <NextImage field={author.fields.Photo} width={400} height={300} />
                </div>
                <div className="col-lg-8">
                  <h3 className="fs-3 mb-0">
                    <Text field={author.fields.Name}></Text>
                  </h3>
                  <p className="position fs-5">
                    <Text field={author.fields.Position} />
                  </p>
                  <div className={`bio fs-5 ${isPageEditing ? '' : 'clamped'}`}>
                    <RichText field={author.fields.Bio}></RichText>
                  </div>
                  <div className="d-flex flex-wrap gap-3 justify-content-between align-items-center">
                    <Link href={author.url} className="button button-secondary">
                      Read More
                    </Link>
                  </div>
                </div>
              </div>
              {i === authors.length - 1 ? <></> : <hr />}
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );
};

const AuthorListSlider = (props: AuthorListComponentProps): JSX.Element => {
  const id = props.params.RenderingIdentifier;
  const authors = props.fields?.items?.filter((item) => item.name !== 'Data');
  const sxaStyles = `${props.params?.styles || ''}`;

  return (
    <div
      className={`component author-list author-list-slider ${sxaStyles}`}
      id={id ? id : undefined}
    >
      <div className="container">
        <Swiper
          spaceBetween={30}
          slidesPerView={1}
          slidesPerGroup={1}
          breakpoints={{
            768: {
              slidesPerView: 2,
              slidesPerGroup: 2,
            },
            992: {
              slidesPerView: 4,
              slidesPerGroup: 4,
            },
          }}
          pagination={{
            clickable: true,
          }}
          navigation={true}
          loop={authors.length > 4}
          modules={[Navigation, Pagination]}
        >
          {authors?.map((author) => (
            <SwiperSlide key={author.url}>
              <Link href={author.url} className="wrapper-link">
                <NextImage field={author.fields.Photo} width={300} height={300} />
                <h3 className="fs-4 mt-4">
                  <Text field={author.fields.Name}></Text>
                </h3>
                <p>
                  <Text field={author.fields.Position} />
                </p>
              </Link>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

const AuthorListSimple = (props: AuthorListComponentProps): JSX.Element => {
  const id = props.params.RenderingIdentifier;
  const authors = props.fields?.items?.filter((item) => item.name !== 'Data');
  const { page } = useSitecore();
  const isPageEditing = page.mode.isEditing;
  const sxaStyles = `${props.params?.styles || ''}`;

  return (
    <div
      className={`component author-list author-list-simple ${sxaStyles}`}
      id={id ? id : undefined}
    >
      <div className="container">
        <div className="row gx-5 row-gap-5 justify-content-between justify-content-lg-start">
          {authors?.map((author) => (
            <div key={author.url} className="col-sm-5 col-lg-3">
              <div>
                <NextImage field={author.fields.Photo} width={300} height={300} />
              </div>
              <div>
                <h3 className="fs-4 mt-4 mb-1">
                  <Text field={author.fields.Name}></Text>
                </h3>
                <h4 className="position fw-normal mb-3">
                  <Text field={author.fields.Position} />
                </h4>
                <div className={`bio ${isPageEditing ? '' : 'clamped'}`}>
                  <RichText field={author.fields.Bio}></RichText>
                </div>
                <Link href={author.url} className="button button-simple">
                  Read More
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export const Default = withDatasourceCheck()<AuthorListComponentProps>(AuthorListDefault);
export const Slider = withDatasourceCheck()<AuthorListComponentProps>(AuthorListSlider);
export const Simple = withDatasourceCheck()<AuthorListComponentProps>(AuthorListSimple);

/* AndrewVieauniversity variants. PlayerRows: people as rows in the right-hand column, each a #eaeaea card with 12px corners:
   a 134px square photo left, the name 24px/500, the role as a red label and the bio in 16px muted text. */
const AuthorListAvu = ({ props, look }: { props: AuthorListComponentProps; look: string }): JSX.Element => {
  const id = props.params?.RenderingIdentifier;
  const { page } = useSitecore();
  const isEditing = page.mode.isEditing;
  const items = props.fields?.items || [];
  return (
    <div className={`${avuClass('author-list', look, props.params?.styles)} avu-pad-xs`} id={id || undefined}>
      <div className="avu-wrap">
        <div className="avu-right avu-rows">
          {items.map((it, i) => (
            <div className="avu-row-card avu-card avu-rounded avu-player" key={i}>
              {(isEditing || hasImage(it.fields?.Photo)) && (
                <div className="avu-media avu-media-square">
                  <NextImage field={it.fields?.Photo} width={268} height={268} />
                </div>
              )}
              <div className="avu-row-card-body">
                <Text field={it.fields?.Name} tag="h3" className="avu-h-card avu-h-name" />
                {(isEditing || hasText(it.fields?.Position)) && <Text field={it.fields?.Position} tag="p" className="avu-eyebrow" />}
                {(isEditing || hasText(it.fields?.Bio)) && <RichText field={it.fields?.Bio} className="avu-small" />}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export const AndrewVieauniversity = withDatasourceCheck()<AuthorListComponentProps>((props) => (
  <AuthorListAvu props={props} look="player-rows" />
));
export const AndrewVieauniversityPlayerRows = withDatasourceCheck()<AuthorListComponentProps>((props) => (
  <AuthorListAvu props={props} look="player-rows" />
));

/* AndrewVieauniversity StorySlider: the live "places" slider under a section intro. ONE card at a time (#eaeaea, 12px corners):
   photo when set, the 24px/500 name, the role as a red label and the text (Bio), with previous / next arrows and a counter.
   Pages shows the same slider; the author moves to a card and edits it in place (R28). */
const AuthorStorySlider = ({ props }: { props: AuthorListComponentProps }): JSX.Element => {
  const id = props.params?.RenderingIdentifier;
  const { page } = useSitecore();
  const isEditing = page.mode.isEditing;
  const items = props.fields?.items || [];
  const [index, setIndex] = useState(0);
  const count = items.length;
  const go = (d: number) => count && setIndex((i) => (i + d + count) % count);
  const it = items[Math.min(index, Math.max(count - 1, 0))];
  return (
    <div className={`${avuClass('author-list', 'story-slider', props.params?.styles)} avu-pad-xs`} id={id || undefined}>
      <div className="avu-wrap">
        <div className="avu-right avu-slider" aria-roledescription="carousel">
          {it && (
            <div className="avu-slide avu-card avu-rounded avu-story" aria-roledescription="slide" aria-label={`${index + 1} of ${count}`}>
              {(isEditing || hasImage(it.fields?.Photo)) && (
                <div className="avu-media avu-media-wide">
                  <NextImage field={it.fields?.Photo} width={900} height={506} />
                </div>
              )}
              <div className="avu-card-body">
                <Text field={it.fields?.Name} tag="h3" className="avu-h-card avu-h-name" />
                {(isEditing || hasText(it.fields?.Position)) && <Text field={it.fields?.Position} tag="p" className="avu-eyebrow" />}
                {(isEditing || hasText(it.fields?.Bio)) && <RichText field={it.fields?.Bio} className="avu-small" />}
              </div>
            </div>
          )}
          {count > 1 && (
            <div className="avu-slider-nav">
              <button type="button" className="avu-slider-btn" aria-label="Previous" onClick={() => go(-1)}>
                <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M15 6l-6 6 6 6" stroke="currentColor" strokeWidth="2" fill="none" /></svg>
              </button>
              <span className="avu-slider-count">
                {index + 1} / {count}
              </span>
              <button type="button" className="avu-slider-btn" aria-label="Next" onClick={() => go(1)}>
                <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="2" fill="none" /></svg>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export const AndrewVieauniversityStorySlider = withDatasourceCheck()<AuthorListComponentProps>((props) => (
  <AuthorStorySlider props={props} />
));
