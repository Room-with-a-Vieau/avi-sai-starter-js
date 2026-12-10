'use client';

import { JSX } from 'react';
import { Field, RichText as JssRichText } from '@sitecore-content-sdk/nextjs';

interface Fields {
  Text: Field<string>;
}

export type RichTextProps = {
  params: { [key: string]: string };
  fields: Fields;
};

export const Default = (props: RichTextProps): JSX.Element => {
  const text = props.fields ? (
    <JssRichText field={props.fields.Text} />
  ) : (
    <span className="is-empty-hint">Rich text</span>
  );
  const id = props.params.RenderingIdentifier;
  const sxaStyles = `${props.params?.styles || ''}`;

  return (
    <div className={`component rich-text ${sxaStyles}`} id={id ? id : undefined}>
      <div className="component-content">{text}</div>
    </div>
  );
};


/* Isaca variant: a centered section heading / prose block in the ISACA type scale */
export const Isaca = (props: RichTextProps): JSX.Element => {
  const id = props.params?.RenderingIdentifier;
  return (
    <div className={`component rich-text isaca-richtext ${props.params?.styles || ''}`} id={id || undefined}>
      <div className="container">
        {props.fields ? <JssRichText field={props.fields.Text} /> : <span className="is-empty-hint">Rich text</span>}
      </div>
    </div>
  );
};
