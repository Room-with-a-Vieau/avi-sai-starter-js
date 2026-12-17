'use client';
import { FormEvent, JSX, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useSitecore } from '@sitecore-content-sdk/nextjs';
import { ComponentProps } from 'lib/component-props';
import { identifyVisitor, trackEvent } from 'src/lib/event-tracking';
import VisitorFields, { readVisitor } from './VisitorFields';

const EventRegistrationForm = ({ params }: ComponentProps): JSX.Element => {
  const [sending, setSending] = useState(false);
  const { page } = useSitecore();
  const pathname = usePathname();
  const router = useRouter();

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (page.mode.isEditing) {
      return;
    }

    setSending(true);
    await identifyVisitor(readVisitor(event.currentTarget));
    await trackEvent('ATTENDEE_FORM_COMPLETED');
    router.push(`${pathname.replace(/\/$/, '')}/confirmation`);
  };

  return (
    <section className={`event-section ${params?.styles || ''}`}>
      <form className="container event-form" onSubmit={handleSubmit}>
        <VisitorFields />
        <button type="submit" className="btn-main" disabled={sending}>
          Register
        </button>
        <p className="card-note">
          See our <Link href="/privacy">privacy policy</Link> for how we use your details.
        </p>
      </form>
    </section>
  );
};

export const Default = EventRegistrationForm;
