'use client';

import { JSX, useState } from 'react';
import {
  Field,
  ImageField,
  LinkField,
  Text,
  RichText,
  Image,
  Link,
  useSitecore,
} from '@sitecore-content-sdk/nextjs';

interface VideoFeatureFields {
  Title?: Field<string>;
  Text?: Field<string>;
  Link?: LinkField;
  VideoLink?: LinkField;
  Poster?: ImageField;
}

export type VideoFeatureProps = {
  params: { [key: string]: string };
  fields: VideoFeatureFields;
};

// Play button: decoration drawn in code (R26), never an authored field.
const PlayIcon = (): JSX.Element => (
  <svg viewBox="0 0 80 80" width="80" height="80" aria-hidden="true" focusable="false">
    <circle cx="40" cy="40" r="38" fill="rgba(0,0,0,0.45)" stroke="#fff" strokeWidth="3" />
    <path d="M32 26 L56 40 L32 54 Z" fill="#fff" />
  </svg>
);

const VideoFeatureView = ({
  props,
  client,
}: {
  props: VideoFeatureProps;
  client: boolean;
}): JSX.Element => {
  const { page } = useSitecore();
  const isEditing = page.mode.isEditing;
  const [playing, setPlaying] = useState(false);
  const id = props.params?.RenderingIdentifier;
  const styles = props.params?.styles || '';
  const f = props.fields;

  if (!f) {
    return (
      <div className={`component video-feature ${styles}`} id={id || undefined}>
        <div className="container">{isEditing ? 'Video Feature: choose a datasource' : null}</div>
      </div>
    );
  }

  // The VideoLink is an embeddable player URL (for example https://www.youtube-nocookie.com/embed/<id>).
  const videoUrl = f.VideoLink?.value?.href;
  const title = (f.Title?.value as string) || 'Video';

  return (
    <div
      className={`component video-feature ${client ? 'video-feature--isaca' : ''} ${styles}`}
      id={id || undefined}
    >
      <div className="container">
        <div className="video-feature__grid">
          <div className="video-feature__content">
            {(f.Title?.value || isEditing) && (
              <Text tag="h2" className="video-feature__title" field={f.Title} />
            )}
            {(f.Text?.value || isEditing) && (
              <RichText className="video-feature__text" field={f.Text} />
            )}
            {(f.Link?.value?.href || isEditing) && (
              <Link field={f.Link as LinkField} className="button button-main video-feature__button" />
            )}
            {isEditing && (
              <div className="video-feature__edit-video">
                Video link: <Link field={f.VideoLink as LinkField} />
              </div>
            )}
          </div>
          <div className="video-feature__media">
            {playing && videoUrl && !isEditing ? (
              <iframe
                className="video-feature__player"
                src={`${videoUrl}${videoUrl.includes('?') ? '&' : '?'}autoplay=1`}
                title={title}
                allow="autoplay; encrypted-media; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <button
                type="button"
                className="video-feature__poster"
                onClick={() => !isEditing && videoUrl && setPlaying(true)}
                aria-label={`Play video: ${title}`}
              >
                {(f.Poster?.value?.src || isEditing) && (
                  <Image field={f.Poster} className="video-feature__image" />
                )}
                <span className="video-feature__play">
                  <PlayIcon />
                </span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export const Default = (props: VideoFeatureProps): JSX.Element => (
  <VideoFeatureView props={props} client={false} />
);

export const Isaca = (props: VideoFeatureProps): JSX.Element => (
  <VideoFeatureView props={props} client={true} />
);
