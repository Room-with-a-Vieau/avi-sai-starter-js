'use client';

// Shared building blocks for the AndrewVieauniversity client variants (not a Sitecore component).
// Decoration (play/pause control, arrows) is drawn here in code; every value an editor changes is a datasource field.
import { JSX, useRef, useState } from 'react';
import {
  Field,
  ImageField,
  LinkField,
  NextImage,
  RichText,
  RichTextField,
  Text,
  Link,
} from '@sitecore-content-sdk/nextjs';
import { IntroFields, hasImage, hasLink, hasText } from './avu-utils';

export * from './avu-utils';

/** Muted looping background video from a General Link field, with a pause control drawn in code. */
export const AvuVideo = ({
  field,
  isEditing,
  className = '',
  poster,
}: {
  field?: LinkField;
  isEditing: boolean;
  className?: string;
  poster?: string;
}): JSX.Element | null => {
  const ref = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(false);
  const src = field?.value?.href;
  if (!src) {
    return isEditing && field ? (
      <div className={`avu-video avu-video-empty ${className}`}>
        <span className="avu-video-label">Video URL:</span> <Link field={field} />
      </div>
    ) : null;
  }
  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) {
      v.play();
      setPaused(false);
    } else {
      v.pause();
      setPaused(true);
    }
  };
  return (
    <div className={`avu-video ${className}`}>
      <video ref={ref} src={src} poster={poster} autoPlay muted loop playsInline aria-hidden="true" />
      <button
        type="button"
        className="avu-video-toggle"
        onClick={toggle}
        aria-label={paused ? 'Play video' : 'Pause video'}
      >
        {paused ? (
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
            <path d="M8 5v14l11-7z" fill="currentColor" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
            <path d="M7 5h4v14H7zM13 5h4v14h-4z" fill="currentColor" />
          </svg>
        )}
      </button>
      {!isEditing && (
        <a className="avu-video-open" href={src} target="_blank" rel="noopener noreferrer">
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
            <path d="M14 4h6v6h-2V7.4l-7.3 7.3-1.4-1.4L16.6 6H14zM5 6h6v2H6v10h10v-5h2v7H4V6z" fill="currentColor" />
          </svg>
          <span className="visually-hidden">Open the original video</span>
        </a>
      )}
      {isEditing && field && (
        <div className="avu-video-edit">
          <span className="avu-video-label">Video URL:</span> <Link field={field} />
        </div>
      )}
    </div>
  );
};

/** Section intro (eyebrow, heading, text, link) read from the Intro* fields of the derived templates. */
export const AvuIntro = ({
  fields,
  isEditing,
  className = '',
  headingClass = 'avu-h-section',
}: {
  fields?: IntroFields;
  isEditing: boolean;
  className?: string;
  headingClass?: string;
}): JSX.Element | null => {
  if (!fields) return null;
  const show = {
    eyebrow: isEditing || hasText(fields.IntroEyebrow),
    heading: isEditing || hasText(fields.IntroHeading),
    text: isEditing || hasText(fields.IntroText),
    link: isEditing || hasLink(fields.IntroLink),
  };
  if (!show.eyebrow && !show.heading && !show.text && !show.link) return null;
  return (
    <div className={`avu-intro ${className}`}>
      {show.eyebrow && <Text field={fields.IntroEyebrow} tag="p" className="avu-eyebrow" />}
      {show.heading && <Text field={fields.IntroHeading} tag="h2" className={headingClass} />}
      {show.text && <RichText field={fields.IntroText} className="avu-lead" />}
      {show.link && <Link field={fields.IntroLink as LinkField} className="avu-btn" />}
    </div>
  );
};

/** Arrow link ("Read more →" style) used on cards; the arrow is drawn in CSS (.avu-arrow-link::after), so the text stays editable. */
export const AvuArrowLink = ({ field, className = '' }: { field?: LinkField; className?: string }): JSX.Element | null =>
  field ? <Link field={field} className={`avu-arrow-link ${className}`} /> : null;

/** Gallery band (CtaBanner / HeroBanner "Gallery" looks): serif heading and pill button(s) left; text, one large photo and a row of
    smaller photos right. Every picture is an Image field; empty ones show only while editing. */
export const AvuGalleryBand = ({
  className,
  id,
  isEditing,
  title,
  titleTag = 'h2',
  text,
  links,
  image,
  thumbs,
}: {
  className: string;
  id?: string;
  isEditing: boolean;
  title?: Field<string>;
  titleTag?: 'h1' | 'h2';
  text?: RichTextField;
  links: (LinkField | undefined)[];
  image?: ImageField;
  thumbs: (ImageField | undefined)[];
}): JSX.Element => {
  const shownThumbs = thumbs.filter((t) => isEditing || hasImage(t));
  return (
    <div className={`${className} avu-pad avu-gallery-band`} id={id || undefined}>
      <div className="avu-wrap avu-gallery-grid">
        <div className="avu-gallery-head">
          {(isEditing || hasText(title)) && <Text field={title} tag={titleTag} className="avu-h-section" />}
          <div className="avu-btn-group">
            {links.map((l, i) => (isEditing || hasLink(l) ? <Link key={i} field={l as LinkField} className="avu-btn" /> : null))}
          </div>
        </div>
        <div className="avu-gallery-body">
          {(isEditing || hasText(text)) && <RichText field={text} className="avu-lead" />}
          {(isEditing || hasImage(image)) && (
            <div className="avu-gallery-main">
              <NextImage field={image} width={1000} height={560} />
            </div>
          )}
          {shownThumbs.length > 0 && (
            <div className="avu-gallery-thumbs" style={{ ['--thumbs' as string]: shownThumbs.length }}>
              {shownThumbs.map((t, i) => (
                <div className="avu-gallery-thumb" key={i}>
                  <NextImage field={t} width={500} height={340} />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
