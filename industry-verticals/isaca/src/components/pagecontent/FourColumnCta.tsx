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



/* ISACA variants: a 2x2 grid, illustration left of title (24/700), text (20/300) and a "LINK >" text link */
const IsacaFourColumn = ({ props }: { props: FourColumnCtaProps }): JSX.Element => {
  const id = props.params?.RenderingIdentifier;
  const { page } = useSitecore();
  const isEditing = page.mode.isEditing;
  const f = props.fields;
  const items = [1, 2, 3, 4]
    .map((n) => ({
      n,
      image: f?.[`Image${n}` as keyof Fields] as ImageField,
      title: f?.[`Title${n}` as keyof Fields] as Field<string>,
      text: f?.[`Text${n}` as keyof Fields] as Field<string>,
      link: f?.[`Link${n}` as keyof Fields] as LinkField,
    }))
    .filter((x) => x.title?.value || x.text?.value || isEditing);

  return (
    <div className={`component four-column-cta isaca-fourcol ${props.params?.styles || ''}`} id={id || undefined}>
      <div className="container">
        <div className="isaca-fourcol__grid">
          {items.map((x) => (
            <div key={x.n} className="isaca-fourcol__item">
              <div className="isaca-fourcol__icon">
                {(x.image?.value?.src || isEditing) && <NextImage field={x.image} width={230} height={230} />}
              </div>
              <div className="isaca-fourcol__body">
                {(x.title?.value || isEditing) && <Text tag="h3" className="isaca-fourcol__title" field={x.title} />}
                {(x.text?.value || isEditing) && <Text tag="p" className="isaca-fourcol__text" field={x.text} />}
                {(x.link?.value?.href || isEditing) && <Link field={x.link} className="isaca-more isaca-cta" />}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

/* Isaca: the 2x2 icon grid */
export const Isaca = (props: FourColumnCtaProps): JSX.Element => <IsacaFourColumn props={props} />;

/* IsacaIconRows: the 2x2 icon grid on the light grey band (membership benefits) */
export const IsacaIconRows = (props: FourColumnCtaProps): JSX.Element => (
  <IsacaFourColumn props={{ ...props, params: { ...props.params, styles: `${props.params?.styles || ''} isaca-fourcol--grey` } }} />
);
