'use client';
import { FormEvent, JSX, useState } from 'react';
import Link from 'next/link';
import { Field, RichText, Text, useSitecore } from '@sitecore-content-sdk/nextjs';
import { ComponentProps } from 'lib/component-props';
import { identifyVisitor, trackEvent } from 'src/lib/event-tracking';
import VisitorFields, { readVisitor } from './VisitorFields';

type ContactFormProps = ComponentProps & {
  fields?: { Title?: Field<string>; Text?: Field<string>; ThankYou?: Field<string> };
};

const EventContactForm = ({ fields, params }: ContactFormProps): JSX.Element => {
  const [sent, setSent] = useState(false);
  const { page } = useSitecore();
  const { isEditing } = page.mode;

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isEditing) {
      return;
    }

    await identifyVisitor(readVisitor(event.currentTarget));
    await trackEvent('INFORMATION_REQUESTED');
    setSent(true);
  };

  return (
    <section className={`event-section event-contact ${params?.styles || ''}`}>
      <div className="container">
        <div>
          <Text tag="h2" field={fields?.Title} />
          <RichText className="rich-text" field={fields?.Text} />
        </div>
        {sent ? (
          <Text tag="p" field={fields?.ThankYou} />
        ) : (
          <form className="event-form" onSubmit={handleSubmit}>
            <VisitorFields />
            <button type="submit" className="btn-main">
              Request information
            </button>
            <p className="card-note">
              See our <Link href="/privacy">privacy policy</Link> for how we use your details.
            </p>
            {/* The thank-you message has no visible place until the form is sent */}
            {isEditing && (
              <p className="card-note">
                Thank-you message: <Text field={fields?.ThankYou} />
              </p>
            )}
          </form>
        )}
      </div>
    </section>
  );
};

export const Default = EventContactForm;
