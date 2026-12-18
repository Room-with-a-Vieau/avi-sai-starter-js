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

/* AndrewVieauniversity variant: prose in the right-hand content column (663 wide at 1425): 20px Source Sans body,
   35px serif sub-headings, as the live article sections. */
export const AndrewVieauniversity = (props: RichTextProps): JSX.Element => {
  const id = props.params.RenderingIdentifier;
  return (
    <div className={`component rich-text avu avu-prose-band avu-pad-xs ${props.params?.styles || ''}`} id={id || undefined}>
      <div className="avu-wrap">
        <div className="avu-right avu-prose">
          {props.fields ? <JssRichText field={props.fields.Text} /> : <span className="is-empty-hint">Rich text</span>}
        </div>
      </div>
    </div>
  );
};
