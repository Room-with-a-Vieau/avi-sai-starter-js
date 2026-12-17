import { event, identity } from '@sitecore-content-sdk/events';
import config from 'sitecore.config';

const channel = 'WEB';
const currency = 'USD';

type Visitor = { email: string; firstName?: string; lastName?: string; phone?: string };

/**
 * Sends the visitor's details to Sitecore as tracking data.
 * This does not store a list of registrations: connect a form or an external registration page for that.
 */
export const identifyVisitor = async (visitor: Visitor): Promise<void> => {
  try {
    await identity({
      ...visitor,
      channel,
      currency,
      language: (window.navigator.language || config.defaultLanguage)?.slice(0, 2),
      page: window.location.pathname,
      identifiers: [{ id: visitor.email, provider: 'email' }],
    });
  } catch (error) {
    console.debug('Visitor not identified', error);
  }
};

export const trackEvent = async (type: string): Promise<void> => {
  try {
    await event({ type, extensionData: { channel, currency } });
  } catch (error) {
    console.debug(`Event ${type} not sent`, error);
  }
};
