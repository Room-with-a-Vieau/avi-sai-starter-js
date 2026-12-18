'use client';

import { JSX } from 'react';
import {
  Field,
  ImageField,
  LinkField,
  Text,
  Link,
  useSitecore,
  Placeholder,
  NextImage,
} from '@sitecore-content-sdk/nextjs';
import { ComponentProps } from 'lib/component-props';
import useVisibility from 'src/hooks/useVisibility';
import { avuClass, hasImage, hasLink, hasText, AvuArrowLink, AvuIntro, IntroFields } from 'lib/avu';

interface Fields {
  Title1: Field<string>;
  Text1: Field<string>;
  Image1: ImageField;
  Link1: LinkField;
  Title2: Field<string>;
  Text2: Field<string>;
  Image2: ImageField;
  Link2: LinkField;
}

export type TwoColumnCtaProps = ComponentProps & {
  params: { [key: string]: string };
  fields: Fields;
};

export const Default = (props: TwoColumnCtaProps): JSX.Element => {
  const id = props.params.RenderingIdentifier;
  const { page } = useSitecore();
  const isPageEditing = page.mode.isEditing;
  const sxaStyles = `${props.params?.styles || ''}`;

  const Column = ({
    image,
    title,
    text,
    link,
    placeholder,
    delay,
  }: {
    image: ImageField;
    title: Field<string>;
    text: Field<string>;
    link: LinkField;
    placeholder: string;
    delay?: number;
  }) => {
    const [isVisible, domRef] = useVisibility(delay);
    const buttonStyle = props.params?.ButtonStyle
      ? `button-${props.params.ButtonStyle.toLowerCase()}`
      : 'button-main';

    return (
      <div
        className={`col-sm-12 col-lg-6 ${
          !isPageEditing ? `fade-section ${isVisible ? 'is-visible' : ''}` : ''
        }`}
        ref={domRef}
      >
        <div className="content-wrapper">
          <NextImage field={image} width={800} height={800} />
          {(isPageEditing || title?.value) && (
            <h2>
              <Text field={title} />
            </h2>
          )}
          {(isPageEditing || text?.value) && (
            <p>
              <Text field={text} />
            </p>
          )}
          {(isPageEditing || link?.value?.href) && (
            <Link field={link} className={`button ${buttonStyle}`} />
          )}
          <Placeholder name={placeholder} rendering={props.rendering} />
        </div>
      </div>
    );
  };

  return (
    <div className={`component two-column-cta pb-5 ${sxaStyles}`} id={id ? id : undefined}>
      <div className="container">
        <div className="row">
          <Column
            image={props.fields.Image1}
            title={props.fields.Title1}
            text={props.fields.Text1}
            link={props.fields.Link1}
            placeholder="two-col-placeholder-left"
            delay={0}
          />
          <Column
            image={props.fields.Image2}
            title={props.fields.Title2}
            text={props.fields.Text2}
            link={props.fields.Link2}
            placeholder="two-col-placeholder-right"
            delay={500}
          />
        </div>
      </div>
    </div>
  );
};

/* AndrewVieauniversity variants. WithIntro: optional intro, then two cards side by side: 3:2 photo, serif 35px title,
   20px text and an arrow link, 58/90 padding. */
type TwoColumnCtaAvuProps = TwoColumnCtaProps & { fields: TwoColumnCtaProps['fields'] & IntroFields };

const TwoColumnCtaAvu = ({ props, look }: { props: TwoColumnCtaAvuProps; look: string }): JSX.Element => {
  const id = props.params.RenderingIdentifier;
  const { page } = useSitecore();
  const isEditing = page.mode.isEditing;
  const f = props.fields;
  const cards = [1, 2].map((n) => ({
    title: f?.[`Title${n}` as 'Title1'],
    text: f?.[`Text${n}` as 'Text1'],
    image: f?.[`Image${n}` as 'Image1'],
    link: f?.[`Link${n}` as 'Link1'],
  }));
  return (
    <div className={`${avuClass('two-column-cta', look, props.params?.styles)} avu-pad`} id={id || undefined}>
      <div className="avu-wrap">
        {/* intro on the left, the two items as #eaeaea row cards (220px photo left, title linked, muted text) on the right */}
        <div className="avu-two-split">
          <AvuIntro fields={f} isEditing={isEditing} />
          <div className="avu-rows">
            {cards.map((c, i) => (
              <div className="avu-row-card avu-card" key={i}>
                {(isEditing || hasImage(c.image)) && (
                  <div className="avu-media">
                    <NextImage field={c.image} width={440} height={440} />
                  </div>
                )}
                <div className="avu-row-card-body">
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
                  {isEditing && <AvuArrowLink field={c.link} />}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export const AndrewVieauniversity = (props: TwoColumnCtaAvuProps): JSX.Element => <TwoColumnCtaAvu props={props} look="with-intro" />;
export const AndrewVieauniversityWithIntro = (props: TwoColumnCtaAvuProps): JSX.Element => <TwoColumnCtaAvu props={props} look="with-intro" />;
