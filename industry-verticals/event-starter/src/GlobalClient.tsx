'use client';
import { PropsWithChildren, useEffect } from 'react';
import { identifyVisitor } from 'src/lib/event-tracking';

/** Identifies the visitor from the email query string value of email links. */
const GlobalClient = ({ children }: PropsWithChildren): React.JSX.Element => {
  useEffect(() => {
    const email = new URLSearchParams(window.location.search).get('email');
    if (email) {
      identifyVisitor({ email });
    }
  }, []);

  return <>{children}</>;
};

export default GlobalClient;
