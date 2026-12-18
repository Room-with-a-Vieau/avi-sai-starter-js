'use client';

import { JSX, useState } from 'react';
import { Field, ImageField, LinkField, NextImage, Text, useSitecore } from '@sitecore-content-sdk/nextjs';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectCoverflow, Pagination } from 'swiper/modules';
import { avuClass, hasImage, hasLink, hasText, AvuArrowLink, AvuIntro, IntroFields } from 'lib/avu';

interface TestimonialFields {
  Rating: Field<string>;
  Content: Field<string>;
  AuthorName: Field<string>;
  AuthorPosition: Field<string>;
  AuthorImage: ImageField;
}

export type TestimonialItemProps = {
  fields: TestimonialFields;
  name: string;
  url: string;
};

export type TestimonialsProps = {
  params: { [key: string]: string };
  fields: {
    items: TestimonialItemProps[];
  };
};

const StarRating = ({ item }: { item: TestimonialItemProps }): JSX.Element => {
  const { page } = useSitecore();
  const isPageEditing = page.mode.isEditing;

  const rating = item.fields?.Rating.value;
  const ratingField = isPageEditing && <Text field={item.fields?.Rating} />;

  if (!rating) return <></>;

  const maxStars = 5;
  const filledStars = Math.min(parseInt(rating), maxStars);
  const emptyStars = maxStars - filledStars;

  return (
    <div className="star-rating">
      {[...Array(filledStars)].map((_, index) => (
        <span key={index} className="star star-filled"></span>
      ))}
      {[...Array(emptyStars)].map((_, index) => (
        <span key={index} className="star star-empty"></span>
      ))}
      <span>{ratingField}</span>
    </div>
  );
};

const Testimonial = ({ item }: { item: TestimonialItemProps }): JSX.Element => {
  return (
    <div className="testimonial-item">
      <StarRating item={item} />
      <blockquote className="testimonial-content mt-5 mb-4">
        <Text field={item.fields.Content} />
      </blockquote>
      <div className="row align-items-center">
        <div className="col-auto">
          <NextImage
            field={item.fields.AuthorImage}
            className="author-image"
            width={100}
            height={100}
          />
        </div>
        <div className="col">
          <p className="author-name fs-4 fw-bold mb-1">
            <Text field={item.fields.AuthorName} />
          </p>
          <p className="author-position mb-0">
            <Text field={item.fields.AuthorPosition} />
          </p>
        </div>
      </div>
    </div>
  );
};

export const Default = (props: TestimonialsProps): JSX.Element => {
  const id = props.params.RenderingIdentifier;
  const testimonials = props.fields?.items;
  const sxaStyles = `${props.params?.styles || ''}`;

  return (
    <div className={`component testimonials ${sxaStyles}`} id={id ? id : undefined}>
      <div className="">
        <Swiper
          effect="coverflow"
          autoplay={{
            delay: 3000,
            disableOnInteraction: true,
          }}
          coverflowEffect={{
            rotate: 0,
            stretch: 0,
            depth: 0,
            modifier: 1,
          }}
          spaceBetween={0}
          slidesPerView={1}
          breakpoints={{
            992: {
              slidesPerView: 3,
            },
          }}
          pagination={{
            clickable: true,
          }}
          centeredSlides={true}
          loop={testimonials.length > 3}
          grabCursor={true}
          modules={[Autoplay, EffectCoverflow, Pagination]}
        >
          {testimonials?.map((item, i) => (
            <SwiperSlide key={`${item.url}${i}`}>
              <Testimonial key={item.url} item={item} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

/* AndrewVieauniversity variants. MapSlider: intro (serif heading, 20px text) left; a slider showing ONE story at a time on a
   #eaeaea card with 12px corners (photo, quote, name, role, arrow link), previous / next arrows and a counter; the map picture
   (MapImage) behind the band when set. Pages shows the same slider: the author moves to a slide and edits it in place (R28). */
type TestimonialAvuItem = TestimonialItemProps & {
  fields: TestimonialItemProps['fields'] & { Link?: LinkField };
};
type TestimonialsAvuProps = TestimonialsProps & {
  fields: TestimonialsProps['fields'] & IntroFields & { MapImage?: ImageField };
};

const TestimonialsAvu = ({ props, look }: { props: TestimonialsAvuProps; look: string }): JSX.Element => {
  const id = props.params.RenderingIdentifier;
  const { page } = useSitecore();
  const isEditing = page.mode.isEditing;
  const f = props.fields;
  const items = (f?.items || []) as TestimonialAvuItem[];
  const [index, setIndex] = useState(0);
  const count = items.length;
  const go = (d: number) => count && setIndex((i) => (i + d + count) % count);
  const item = items[Math.min(index, Math.max(count - 1, 0))];
  return (
    <div className={`${avuClass('testimonials', look, props.params?.styles)} avu-pad avu-band-light`} id={id || undefined}>
      {hasImage(f?.MapImage) && (
        <div className="avu-map-bg" aria-hidden="true">
          <NextImage field={f?.MapImage} width={1600} height={900} />
        </div>
      )}
      <div className="avu-wrap avu-split avu-split-top">
        <AvuIntro fields={f} isEditing={isEditing} className="avu-split-text" />
        <div className="avu-slider" aria-roledescription="carousel">
          {item ? (
            <div className="avu-slide avu-card avu-rounded" aria-roledescription="slide" aria-label={`${index + 1} of ${count}`}>
              {(isEditing || hasImage(item.fields?.AuthorImage)) && (
                <div className="avu-media avu-media-wide">
                  <NextImage field={item.fields?.AuthorImage} width={900} height={506} />
                </div>
              )}
              <div className="avu-card-body">
                {(isEditing || hasText(item.fields?.AuthorName)) && <Text field={item.fields?.AuthorName} tag="h3" className="avu-h-card" />}
                {(isEditing || hasText(item.fields?.AuthorPosition)) && (
                  <Text field={item.fields?.AuthorPosition} tag="p" className="avu-eyebrow" />
                )}
                {(isEditing || hasText(item.fields?.Content)) && <Text field={item.fields?.Content} tag="p" className="avu-small" />}
                {(isEditing || hasLink(item.fields?.Link)) && <AvuArrowLink field={item.fields?.Link as LinkField} />}
              </div>
            </div>
          ) : (
            isEditing && <p className="is-empty-hint">Add stories under this item</p>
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

export const AndrewVieauniversity = (props: TestimonialsAvuProps): JSX.Element => <TestimonialsAvu props={props} look="map-slider" />;
export const AndrewVieauniversityMapSlider = (props: TestimonialsAvuProps): JSX.Element => <TestimonialsAvu props={props} look="map-slider" />;
