'use client';

import { JSX, useEffect, useState } from 'react';
import useVisibility from 'src/hooks/useVisibility';
import {
  Field,
  ImageField,
  LinkField,
  Link,
  NextImage,
  RichText,
  RichTextField,
  Text,
  useSitecore,
} from '@sitecore-content-sdk/nextjs';
import { ComponentProps } from 'lib/component-props';
import { avuClass, hasImage, hasLink, hasText } from 'lib/avu-utils';

/* PlaceSlider: a section intro (heading, text, optional link) above a sliding row of places, each a photo beside its title and
   text. Data comes from the rendering's ComponentQuery: fields.data.datasource (intro) and its children (the slides).
   The row advances on its own; arrows move it, a pause / play button stops it. One card is active at a time, in preview and in
   Pages alike (R28); while editing the row does not advance on its own, so an author can edit the card in front of them. */

type JsonValue<T> = { jsonValue?: T };

export type PlaceSlide = {
  id: string;
  title?: JsonValue<Field<string>>;
  text?: JsonValue<Field<string>>;
  image?: JsonValue<ImageField>;
  link?: JsonValue<LinkField>;
};

export type PlaceSliderProps = ComponentProps & {
  fields: {
    data?: {
      datasource?: {
        id?: string;
        heading?: JsonValue<Field<string>>;
        text?: JsonValue<RichTextField>;
        link?: JsonValue<LinkField>;
        children?: { results?: PlaceSlide[] };
      };
    };
  };
};

const AUTOPLAY_MS = 6000;

/* decorative pin positions on the drawn campus map (percent of the map area); code, not content */
const PINS = [
  [19, 38], [34, 46], [50, 58], [74, 20], [62, 34], [27, 22], [83, 52], [44, 28], [12, 60], [68, 64], [56, 12], [90, 30], [38, 66], [8, 18],
];

// autoplay runs only while the slider is on screen, so a visitor who scrolls to it starts at the first place
const usePlaceSlider = (count: number, isEditing: boolean, inView: boolean) => {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  useEffect(() => {
    if (isEditing || !playing || !inView || count < 2) return;
    const t = window.setInterval(() => setIndex((i) => (i + 1) % count), AUTOPLAY_MS);
    return () => window.clearInterval(t);
  }, [count, isEditing, playing, inView]);
  const go = (d: number) => count && setIndex((i) => (i + d + count) % count);
  return { index: Math.min(index, Math.max(count - 1, 0)), setIndex, playing, setPlaying, go };
};

const Arrow = ({ dir }: { dir: 'prev' | 'next' }): JSX.Element => (
  <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
    <path d={dir === 'prev' ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'} stroke="currentColor" strokeWidth="2" fill="none" />
  </svg>
);

const PlayPause = ({ playing }: { playing: boolean }): JSX.Element =>
  playing ? (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      <rect x="7" y="6" width="3.5" height="12" rx="1" fill="currentColor" />
      <rect x="13.5" y="6" width="3.5" height="12" rx="1" fill="currentColor" />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      <path d="M8 5.5v13l11-6.5z" fill="currentColor" />
    </svg>
  );


const PlaceSliderView = ({ props, client }: { props: PlaceSliderProps; client: boolean }): JSX.Element => {
  const { page } = useSitecore();
  const isEditing = page.mode.isEditing;
  const ds = props.fields?.data?.datasource;
  const slides = ds?.children?.results ?? [];
  const [inView, stageRef] = useVisibility();
  const { index, setIndex, playing, setPlaying, go } = usePlaceSlider(slides.length, isEditing, inView);
  const id = props.params?.RenderingIdentifier;
  const heading = ds?.heading?.jsonValue;
  const text = ds?.text?.jsonValue;
  const link = ds?.link?.jsonValue;
  const base = client
    ? avuClass('place-slider', 'place-slider', props.params?.styles)
    : `component place-slider ${props.params?.styles || ''}`.trim();

  if (!ds) {
    return (
      <div className={base} id={id || undefined}>
        <div className="component-content">
          <span className="is-empty-hint">Place Slider</span>
        </div>
      </div>
    );
  }

  const cardInner = (s: (typeof slides)[number]): JSX.Element => (
    <>
      {(isEditing || hasImage(s.image?.jsonValue)) && (
        <span className="place-slider__media">
          <NextImage field={s.image?.jsonValue} width={412} height={412} />
        </span>
      )}
      <span className="place-slider__body">
        <Text field={s.title?.jsonValue} tag="h3" className="place-slider__title" />
        {(isEditing || hasText(s.text?.jsonValue)) && <Text field={s.text?.jsonValue} tag="p" className="place-slider__desc" />}
      </span>
    </>
  );
  return (
    <div className={base} id={id || undefined}>
      <div className="place-slider__intro">
        <div className="place-slider__intro-head">
          {(isEditing || hasText(heading)) && <Text field={heading} tag="h2" className="place-slider__heading" />}
        </div>
        <div className="place-slider__intro-body">
          {(isEditing || hasText(text)) && <RichText field={text} className="place-slider__text" />}
          {(isEditing || hasLink(link)) && <Link field={link as LinkField} className="place-slider__link" />}
        </div>
      </div>

      <div ref={stageRef} className="place-slider__stage" aria-roledescription="carousel" aria-label={String(heading?.value ?? 'Places')}>
        <div className="place-slider__pins" aria-hidden="true">
          {slides.map((s, i) => {
            const [x, y] = PINS[i % PINS.length];
            return (
              <span
                key={s.id}
                className={`place-slider__pin${i === index ? ' is-active' : ''}`}
                style={{ left: `${x}%`, top: `${y}%` }}
              />
            );
          })}
        </div>

        {slides.length > 1 && (
          <div className="place-slider__controls">
            <button type="button" className="place-slider__btn" aria-label="Previous place" onClick={() => go(-1)}>
              <Arrow dir="prev" />
            </button>
            <button type="button" className="place-slider__btn" aria-label="Next place" onClick={() => go(1)}>
              <Arrow dir="next" />
            </button>
            {!isEditing && (
              <button
                type="button"
                className="place-slider__btn place-slider__btn--play"
                aria-label={playing ? 'Pause slideshow' : 'Play slideshow'}
                aria-pressed={!playing}
                onClick={() => setPlaying((p) => !p)}
              >
                <PlayPause playing={playing} />
              </button>
            )}
          </div>
        )}

        <div className="place-slider__viewport">
          <ul className="place-slider__track" style={{ ['--place-index' as string]: index }}>
            {slides.map((s, i) => {
              const active = i === index;
              const sl = s.link?.jsonValue;
              return (
                <li
                  key={s.id}
                  className={`place-slider__card${active ? ' is-active' : ''}`}
                  aria-roledescription="slide"
                  aria-label={`${i + 1} of ${slides.length}`}
                  aria-current={active ? 'true' : undefined}
                >
                  {/* the card is a button that brings its slide forward; in Pages it is a plain box so its fields stay editable */}
                  {isEditing ? (
                    <div className="place-slider__select">{cardInner(s)}</div>
                  ) : (
                    <button
                      type="button"
                      className="place-slider__select"
                      aria-label={`Show ${String(s.title?.jsonValue?.value ?? `place ${i + 1}`)}`}
                      onClick={() => !active && setIndex(i)}
                    >
                      {cardInner(s)}
                    </button>
                  )}
                  {(isEditing || hasLink(sl)) && <Link field={sl as LinkField} className="place-slider__card-link" />}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
};

export const Default = (props: PlaceSliderProps): JSX.Element => <PlaceSliderView props={props} client={false} />;

/* AndrewVieauniversity: the live band. Serif 56px heading left, 20px intro right (52px band padding); the map stage 810px high,
   #f1f1ef with white streets and red ring pins (the active one larger); cards 550x206 with 12px corners, photo 206px square left,
   white card with grey text, the active card #8c1515 with white text; round dark pause / play button above the row. */
export const AndrewVieauniversity = (props: PlaceSliderProps): JSX.Element => <PlaceSliderView props={props} client />;
