'use client';

import { useState, useEffect, JSX } from 'react';
import {
  ComponentParams,
  ComponentRendering,
  Field,
  ImageField,
  RichTextField,
  LinkField,
  Text,
  Link,
  RichText,
  useSitecore,
  NextImage,
} from '@sitecore-content-sdk/nextjs';

interface Fields {
  Title: Field<string>;
  Text: RichTextField;
  Image: ImageField;
  Link: LinkField;
  Video: ImageField;
}

export type CarouselItemProps = {
  id: string;
  fields: Fields;
};

interface CarouselComponentProps {
  rendering: ComponentRendering & { params: ComponentParams };
  params: ComponentParams;
  fields: {
    items: CarouselItemProps[];
  };
}

export const Default = (props: CarouselComponentProps): JSX.Element => {
  const id = props.params.RenderingIdentifier;
  const [index, setIndex] = useState(0);
  const { page } = useSitecore();
  const isPageEditing = page.mode.isEditing;

  const handleNext = () => {
    setIndex((prevIndex) => (prevIndex < props.fields.items.length - 1 ? prevIndex + 1 : 0));
  };

  const handlePrev = () => {
    setIndex((prevIndex) => (prevIndex > 0 ? prevIndex - 1 : props.fields.items.length - 1));
  };

  const sxaStyles = `${props.params?.styles || ''}`;

  return (
    <section className={`component carousel ${sxaStyles}`} id={id ? id : undefined}>
      <div className="carousel-inner">
        {props.fields.items.map((item, i) => (
          <div key={i} className={'carousel-item ' + (i == index ? 'active' : '')}>
            {!isPageEditing && item.fields?.Video?.value?.src ? (
              <video
                className="object-fit-cover d-block w-100 h-100"
                key={item.id}
                autoPlay={true}
                loop={true}
                muted
                playsInline
                poster={item.fields.Image?.value?.src}
              >
                <source src={item.fields.Video.value.src} />
              </video>
            ) : (
              <NextImage
                field={item.fields.Image}
                className="object-fit-cover d-block w-100 h-100"
                width={1920}
                height={800}
              />
            )}

            <div className="side-content">
              <div className="container">
                <div className="col-lg-5 col-md-6 offset-md-6 offset-lg-7">
                  <h1 className="display-6 fw-bold">
                    <Text field={item.fields.Title}></Text>
                  </h1>
                  <RichText field={item.fields.Text}></RichText>
                  {!isPageEditing && item.fields?.Link?.value?.href && (
                    <Link field={item.fields.Link} className="button button-accent"></Link>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      <ol className="carousel-indicators">
        {props.fields.items.map((_item, i) => (
          <li
            key={i}
            aria-label="Slide"
            className={i == index ? 'active' : ''}
            onClick={() => setIndex(i)}
          ></li>
        ))}
      </ol>
      <button
        className="carousel-control-prev"
        type="button"
        data-bs-target="#carouselExampleCaptions"
        data-bs-slide="prev"
        onClick={handlePrev}
      >
        <span className="carousel-control-prev-icon" aria-hidden="true">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="currentColor">
            <path d="M11.354 1.646a.5.5 0 0 1 0 .708L5.707 8l5.647 5.646a.5.5 0 0 1-.708.708l-6-6a.5.5 0 0 1 0-.708l6-6a.5.5 0 0 1 .708 0z" />
          </svg>
        </span>
        <span className="visually-hidden">Previous</span>
      </button>
      <button
        className="carousel-control-next"
        type="button"
        data-bs-target="#carouselExampleCaptions"
        data-bs-slide="next"
        onClick={handleNext}
      >
        <span className="carousel-control-next-icon" aria-hidden="true">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="currentColor">
            <path d="M4.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L10.293 8 4.646 2.354a.5.5 0 0 1 0-.708z" />
          </svg>
        </span>
        <span className="visually-hidden">Next</span>
      </button>
    </section>
  );
};

/* Isaca variant: 500px photo hero, text left (52px light heading, 20px light text, white button),
   controls centred at the bottom: round prev/next and a pill with pause + dots; auto-advances (not while editing) */
/* Breadcrumb of a sub-page (as in the prospect's hero): Home, each parent from the page path, the current page's title in bold.
   Parent labels come from the path segments (the layout data carries no ancestor titles). */
type PageLike = ReturnType<typeof useSitecore>['page'];
const isacaCrumbs = (page: PageLike): { label: string; href?: string }[] => {
  const ctx = page?.layout?.sitecore?.context as { itemPath?: string } | undefined;
  const route = page?.layout?.sitecore?.route as
    | { displayName?: string; name?: string; fields?: { Title?: { value?: string } } }
    | null
    | undefined;
  const parts = String(ctx?.itemPath || '/').split('/').filter(Boolean);
  if (!parts.length) return [];
  const words = (seg: string) =>
    seg
      .split('-')
      .map((w, i) => (i > 0 && /^(and|of|the|for)$/.test(w) ? w : w.charAt(0).toUpperCase() + w.slice(1)))
      .join(' ');
  const current = route?.fields?.Title?.value || route?.displayName || words(parts[parts.length - 1]);
  return [
    { label: 'Home', href: '/' },
    ...parts.slice(0, -1).map((seg, i) => ({ label: words(seg), href: '/' + parts.slice(0, i + 1).join('/') })),
    { label: current },
  ];
};

export const Isaca = (props: CarouselComponentProps): JSX.Element => {
  const id = props.params?.RenderingIdentifier;
  const items = props.fields?.items ?? [];
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const { page } = useSitecore();
  const isEditing = page.mode.isEditing;
  const count = items.length;
  const go = (n: number) => setIndex(((n % count) + count) % count);
  const crumbs = isacaCrumbs(page);

  useEffect(() => {
    if (isEditing || paused || count < 2) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % count), 7000);
    return () => clearInterval(t);
  }, [isEditing, paused, count]);

  return (
    <section
      className={`component carousel isaca-carousel ${props.params?.styles || ''}`}
      id={id || undefined}
    >
      <div className="isaca-carousel__track" style={{ transform: `translateX(-${index * 100}%)` }}>
        {items.map((item, i) => (
          <div
            key={item.id || i}
            className={`isaca-carousel__slide ${i === index ? 'is-active' : ''}`}
            aria-hidden={i !== index}
          >
            {!isEditing && item.fields?.Video?.value?.src ? (
              <video
                className="isaca-carousel__image"
                autoPlay
                loop
                muted
                playsInline
                poster={item.fields?.Image?.value?.src}
              >
                <source src={item.fields.Video.value.src} />
              </video>
            ) : (
              (item.fields?.Image?.value?.src || isEditing) && (
                <NextImage
                  field={item.fields?.Image}
                  className="isaca-carousel__image"
                  width={1920}
                  height={500}
                  priority={i === 0}
                />
              )
            )}
            <div className="container isaca-carousel__content">
              {crumbs.length > 0 && (
                <nav className="isaca-carousel__crumbs" aria-label="Breadcrumb">
                  {crumbs.map((c, n) =>
                    c.href ? (
                      <a key={n} href={c.href}>
                        {c.label}
                      </a>
                    ) : (
                      <strong key={n}>{c.label}</strong>
                    )
                  )}
                </nav>
              )}
              <div className="isaca-carousel__copy">
                {(item.fields?.Title?.value || isEditing) && (
                  <Text tag="h2" className="isaca-carousel__title" field={item.fields?.Title} />
                )}
                {(item.fields?.Text?.value || isEditing) && (
                  <RichText className="isaca-carousel__text" field={item.fields?.Text} />
                )}
                {(item.fields?.Link?.value?.href || isEditing) && (
                  <Link field={item.fields?.Link} className="isaca-btn isaca-carousel__btn" />
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
      {count > 1 && (
        <div className="isaca-carousel__controls">
          <button type="button" className="isaca-carousel__arrow" aria-label="Previous slide" onClick={() => go(index - 1)}>
            <svg viewBox="0 0 16 16" width="18" height="18" aria-hidden="true">
              <path d="M10.5 2.5 5 8l5.5 5.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
            </svg>
          </button>
          <div className="isaca-carousel__pill">
            <button
              type="button"
              className="isaca-carousel__pause"
              // the prospect's label for this control; aria-pressed says whether autoplay is running
              aria-label="Play or Pause Carousel"
              aria-pressed={!paused}
              onClick={() => setPaused((p) => !p)}
            >
              {paused ? (
                <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true">
                  <path d="M4 2.5v11l9-5.5z" fill="currentColor" />
                </svg>
              ) : (
                <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true">
                  <path d="M4 2h3v12H4zM9 2h3v12H9z" fill="currentColor" />
                </svg>
              )}
            </button>
            {items.map((_item, i) => (
              <button
                key={i}
                type="button"
                className={`isaca-carousel__dot ${i === index ? 'is-active' : ''}`}
                aria-label={`Slide ${i + 1}`}
                aria-current={i === index}
                onClick={() => go(i)}
              />
            ))}
          </div>
          <button type="button" className="isaca-carousel__arrow" aria-label="Next slide" onClick={() => go(index + 1)}>
            <svg viewBox="0 0 16 16" width="18" height="18" aria-hidden="true">
              <path d="M5.5 2.5 11 8l-5.5 5.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
            </svg>
          </button>
        </div>
      )}
    </section>
  );
};
