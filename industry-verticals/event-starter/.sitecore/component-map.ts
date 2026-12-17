// Below are built-in components that are available in the app, it's recommended to keep them as is
import { NextjsContentSdkComponent } from '@sitecore-content-sdk/nextjs';


import { BYOCServerWrapper, FEaaSServerWrapper } from '@sitecore-content-sdk/nextjs';
import { Form } from '@sitecore-content-sdk/nextjs';

// end of built-in import section
import * as Title from 'src/components/nextjs-sxa/Title';
import * as RowSplitter from 'src/components/nextjs-sxa/RowSplitter';
import * as RichText from 'src/components/nextjs-sxa/RichText';
import * as Promo from 'src/components/nextjs-sxa/Promo';
import * as PartialDesignDynamicPlaceholder from 'src/components/nextjs-sxa/PartialDesignDynamicPlaceholder';
import * as PageContent from 'src/components/nextjs-sxa/PageContent';
import * as Navigation from 'src/components/nextjs-sxa/Navigation';
import * as LinkList from 'src/components/nextjs-sxa/LinkList';
import * as Image from 'src/components/nextjs-sxa/Image';
import * as Container from 'src/components/nextjs-sxa/Container';
import * as ColumnSplitter from 'src/components/nextjs-sxa/ColumnSplitter';
import * as VisitorFields from 'src/components/Event/VisitorFields';
import * as SponsorLogos from 'src/components/Event/SponsorLogos';
import * as Phrase from 'src/components/Event/Phrase';
import * as FeaturedEventSpeakers from 'src/components/Event/FeaturedEventSpeakers';
import * as EventText from 'src/components/Event/EventText';
import * as EventSponsorsGrid from 'src/components/Event/EventSponsorsGrid';
import * as EventSponsorDetail from 'src/components/Event/EventSponsorDetail';
import * as EventSpeakersGrid from 'src/components/Event/EventSpeakersGrid';
import * as EventSpeakerDetail from 'src/components/Event/EventSpeakerDetail';
import * as EventSettingsContext from 'src/components/Event/EventSettingsContext';
import * as EventSessionsGrid from 'src/components/Event/EventSessionsGrid';
import * as EventSessionDetail from 'src/components/Event/EventSessionDetail';
import * as EventRegistrationForm from 'src/components/Event/EventRegistrationForm';
import * as EventPageBanner from 'src/components/Event/EventPageBanner';
import * as EventImage from 'src/components/Event/EventImage';
import * as EventHighlights from 'src/components/Event/EventHighlights';
import * as EventHero from 'src/components/Event/EventHero';
import * as EventHeader from 'src/components/Event/EventHeader';
import * as EventFooter from 'src/components/Event/EventFooter';
import * as EventContactForm from 'src/components/Event/EventContactForm';
import * as EventCards from 'src/components/Event/EventCards';
import * as EventCallToAction from 'src/components/Event/EventCallToAction';

export const componentMap = new Map<string, NextjsContentSdkComponent>([
  ['BYOCWrapper', BYOCServerWrapper],
  ['FEaaSWrapper', FEaaSServerWrapper],
  ['Form', { ...Form, componentType: 'client' }],
  ['Title', { ...Title, componentType: 'client' }],
  ['RowSplitter', { ...RowSplitter, componentType: 'client' }],
  ['RichText', { ...RichText, componentType: 'client' }],
  ['Promo', { ...Promo, componentType: 'client' }],
  ['PartialDesignDynamicPlaceholder', { ...PartialDesignDynamicPlaceholder, componentType: 'client' }],
  ['PageContent', { ...PageContent, componentType: 'client' }],
  ['Navigation', { ...Navigation, componentType: 'client' }],
  ['LinkList', { ...LinkList, componentType: 'client' }],
  ['Image', { ...Image, componentType: 'client' }],
  ['Container', { ...Container, componentType: 'client' }],
  ['ColumnSplitter', { ...ColumnSplitter, componentType: 'client' }],
  ['VisitorFields', { ...VisitorFields, componentType: 'client' }],
  ['SponsorLogos', { ...SponsorLogos }],
  ['Phrase', { ...Phrase, componentType: 'client' }],
  ['FeaturedEventSpeakers', { ...FeaturedEventSpeakers }],
  ['EventText', { ...EventText, componentType: 'client' }],
  ['EventSponsorsGrid', { ...EventSponsorsGrid }],
  ['EventSponsorDetail', { ...EventSponsorDetail, componentType: 'client' }],
  ['EventSpeakersGrid', { ...EventSpeakersGrid }],
  ['EventSpeakerDetail', { ...EventSpeakerDetail }],
  ['EventSettingsContext', { ...EventSettingsContext, componentType: 'client' }],
  ['EventSessionsGrid', { ...EventSessionsGrid }],
  ['EventSessionDetail', { ...EventSessionDetail, componentType: 'client' }],
  ['EventRegistrationForm', { ...EventRegistrationForm, componentType: 'client' }],
  ['EventPageBanner', { ...EventPageBanner, componentType: 'client' }],
  ['EventImage', { ...EventImage, componentType: 'client' }],
  ['EventHighlights', { ...EventHighlights, componentType: 'client' }],
  ['EventHero', { ...EventHero, componentType: 'client' }],
  ['EventHeader', { ...EventHeader, componentType: 'client' }],
  ['EventFooter', { ...EventFooter, componentType: 'client' }],
  ['EventContactForm', { ...EventContactForm, componentType: 'client' }],
  ['EventCards', { ...EventCards, componentType: 'client' }],
  ['EventCallToAction', { ...EventCallToAction, componentType: 'client' }],
]);

export default componentMap;
