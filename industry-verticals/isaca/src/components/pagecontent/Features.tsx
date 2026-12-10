'use client';

import { JSX } from 'react';
import {
  Field,
  ImageField,
  Link,
  LinkField,
  NextImage,
  RichText,
  RichTextField,
  Text,
  useSitecore,
} from '@sitecore-content-sdk/nextjs';

interface Fields {
  Eyebrow: Field<string>;
  Text: RichTextField;
  Link: LinkField;
  Image1: ImageField;
  Title1: Field<string>;
  Text1: Field<string>;
  Title2: Field<string>;
  Text2: Field<string>;
}

export type FeaturesProps = {
  params: { [key: string]: string };
  fields: Fields;
};

export const Default = (props: FeaturesProps): JSX.Element => {
  const id = props.params.RenderingIdentifier;
  const sxaStyles = `${props.params?.styles || ''}`;

  return (
    <div className={`component features component-spaced ${sxaStyles}`} id={id ? id : undefined}>
      <div className="container">
        <div className="info">
          <div className="eyebrow-accent">
            <Text field={props.fields?.Eyebrow} />
          </div>
          <div className="tagline">
            <RichText field={props.fields?.Text} />
          </div>
          <div className="button button-main">
            <Link field={props.fields?.Link} />
          </div>
        </div>
        <div className="items">
          <div className="item left">
            <div className="icon">
              <NextImage field={props.fields?.Image1} width={32} height={32} />
            </div>
            <div className="title">
              <Text field={props.fields?.Title1} />
            </div>
            <p className="subtitle">
              <Text field={props.fields?.Text1} />
            </p>
          </div>
          <div className="item right">
            <div className="title">
              <Text field={props.fields?.Title2} />
            </div>
            <p className="subtitle">
              <Text field={props.fields?.Text2} />
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};


/* Isaca variant: illustration left (192px); heading, prose and up to two titled columns right; "LINK >" text link */
export const Isaca = (props: FeaturesProps): JSX.Element => {
  const id = props.params?.RenderingIdentifier;
  const { page } = useSitecore();
  const isEditing = page.mode.isEditing;
  const f = props.fields;
  const show = (v?: { value?: unknown }) => !!v?.value || isEditing;
  const cols = [
    { title: f?.Title1, text: f?.Text1 },
    { title: f?.Title2, text: f?.Text2 },
  ].filter((c) => c.title?.value || c.text?.value || isEditing);

  return (
    <div className={`component features isaca-features ${props.params?.styles || ''}`} id={id || undefined}>
      <div className="container">
        <div className="isaca-features__grid">
          <div className="isaca-features__icon">
            {(f?.Image1?.value?.src || isEditing) && <NextImage field={f?.Image1} width={192} height={192} />}
          </div>
          <div className="isaca-features__body">
            {show(f?.Eyebrow) && <Text tag="h2" className="isaca-features__heading" field={f?.Eyebrow} />}
            {show(f?.Text) && <RichText className="isaca-features__text" field={f?.Text} />}
            {cols.length > 0 && (
              <div className="isaca-features__cols">
                {cols.map((c, i) => (
                  <div key={i} className="isaca-features__col">
                    {show(c.title) && <Text tag="h3" className="isaca-features__heading" field={c.title} />}
                    {show(c.text) && <Text tag="p" className="isaca-features__col-text" field={c.text} />}
                  </div>
                ))}
              </div>
            )}
            {(f?.Link?.value?.href || isEditing) && <Link field={f?.Link} className="isaca-more isaca-features__link" />}
          </div>
        </div>
      </div>
    </div>
  );
};

/* IsacaPrompt / IsacaNotice: a boxed band, the icon (Image1) in a coloured column, heading (Eyebrow), text and a "LINK >" text link */
const IsacaFeatureBox = ({ props, look }: { props: FeaturesProps; look: 'prompt' | 'notice' }): JSX.Element => {
  const id = props.params?.RenderingIdentifier;
  const { page } = useSitecore();
  const isEditing = page.mode.isEditing;
  const f = props.fields;
  const show = (v?: { value?: unknown }) => !!v?.value || isEditing;
  return (
    <div className={`component features isaca-hcta isaca-hcta--${look} ${props.params?.styles || ''}`} id={id || undefined}>
      <div className="container">
        <div className="isaca-hcta__box">
          <div className="isaca-hcta__icon">
            {(f?.Image1?.value?.src || isEditing) && <NextImage field={f?.Image1} width={50} height={50} />}
          </div>
          <div className="isaca-hcta__body">
            {show(f?.Eyebrow) && <Text tag="h2" className="isaca-hcta__heading" field={f?.Eyebrow} />}
            {show(f?.Text) && <RichText className="isaca-hcta__text" field={f?.Text} />}
            {(f?.Link?.value?.href || isEditing) && <Link field={f?.Link} className="isaca-more isaca-prompt-link" />}
          </div>
        </div>
      </div>
    </div>
  );
};

export const IsacaPrompt = (props: FeaturesProps): JSX.Element => <IsacaFeatureBox props={props} look="prompt" />;

export const IsacaNotice = (props: FeaturesProps): JSX.Element => <IsacaFeatureBox props={props} look="notice" />;
