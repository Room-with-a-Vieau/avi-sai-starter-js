// Client-safe component map for App Router
import { NextjsContentSdkComponent } from '@sitecore-content-sdk/nextjs';


import { BYOCClientWrapper, FEaaSClientWrapper } from '@sitecore-content-sdk/nextjs';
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
import * as Phrase from 'src/components/Event/Phrase';
import * as EventText from 'src/components/Event/EventText';
import * as EventSponsorDetail from 'src/components/Event/EventSponsorDetail';
import * as EventSettingsContext from 'src/components/Event/EventSettingsContext';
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
  ['BYOCWrapper', BYOCClientWrapper],
  ['FEaaSWrapper', FEaaSClientWrapper],
  ['Form', Form],
  ['Title', { ...Title }],
  ['RowSplitter', { ...RowSplitter }],
  ['RichText', { ...RichText }],
  ['Promo', { ...Promo }],
  ['PartialDesignDynamicPlaceholder', { ...PartialDesignDynamicPlaceholder }],
  ['PageContent', { ...PageContent }],
  ['Navigation', { ...Navigation }],
  ['LinkList', { ...LinkList }],
  ['Image', { ...Image }],
  ['Container', { ...Container }],
  ['ColumnSplitter', { ...ColumnSplitter }],
  ['VisitorFields', { ...VisitorFields }],
  ['Phrase', { ...Phrase }],
  ['EventText', { ...EventText }],
  ['EventSponsorDetail', { ...EventSponsorDetail }],
  ['EventSettingsContext', { ...EventSettingsContext }],
  ['EventSessionDetail', { ...EventSessionDetail }],
  ['EventRegistrationForm', { ...EventRegistrationForm }],
  ['EventPageBanner', { ...EventPageBanner }],
  ['EventImage', { ...EventImage }],
  ['EventHighlights', { ...EventHighlights }],
  ['EventHero', { ...EventHero }],
  ['EventHeader', { ...EventHeader }],
  ['EventFooter', { ...EventFooter }],
  ['EventContactForm', { ...EventContactForm }],
  ['EventCards', { ...EventCards }],
  ['EventCallToAction', { ...EventCallToAction }],
]);

export default componentMap;
