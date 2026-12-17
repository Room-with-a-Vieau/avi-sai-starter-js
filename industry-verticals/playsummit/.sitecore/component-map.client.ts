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
import * as ContentBlock from 'src/components/nextjs-sxa/ContentBlock';
import * as Container from 'src/components/nextjs-sxa/Container';
import * as ColumnSplitter from 'src/components/nextjs-sxa/ColumnSplitter';
import * as VendorsGrid from 'src/components/Vendors/VendorsGrid';
import * as VendorInformationPageHero from 'src/components/Vendors/VendorInformationPageHero';
import * as VendorInformation from 'src/components/Vendors/VendorInformation';
import * as FeaturedVendors from 'src/components/Vendors/FeaturedVendors';
import * as SponsorsGrid from 'src/components/Sponsors/SponsorsGrid';
import * as SponsorInformationPageHero from 'src/components/Sponsors/SponsorInformationPageHero';
import * as SponsorInformation from 'src/components/Sponsors/SponsorInformation';
import * as SelectedSponsorsGrid from 'src/components/Sponsors/SelectedSponsorsGrid';
import * as SpeakersGrid from 'src/components/Speakers/SpeakersGrid';
import * as SpeakerList from 'src/components/Speakers/SpeakerList';
import * as SpeakerInformationPageHero from 'src/components/Speakers/SpeakerInformationPageHero';
import * as SpeakerInformation from 'src/components/Speakers/SpeakerInformation';
import * as FeaturedSpeakers from 'src/components/Speakers/FeaturedSpeakers';
import * as SessionsGrid from 'src/components/Sessions/SessionsGrid';
import * as SessionsFilters from 'src/components/Sessions/SessionsFilters';
import * as SessionList from 'src/components/Sessions/SessionList';
import * as SessionItem from 'src/components/Sessions/SessionItem';
import * as SessionInformationPageHero from 'src/components/Sessions/SessionInformationPageHero';
import * as SessionInformation from 'src/components/Sessions/SessionInformation';
import * as QuestionnaireQuestion from 'src/components/Questionnaire/QuestionnaireQuestion';
import * as Questionnaire from 'src/components/Questionnaire/Questionnaire';
import * as SuggestionList from 'src/components/PreviewSearchContent/SuggestionList';
import * as PreviewSearchPopup from 'src/components/PreviewSearchContent/PreviewSearchPopup';
import * as PreviewSearchItemList from 'src/components/PreviewSearchContent/PreviewSearchItemList';
import * as PreviewSearchItemCard from 'src/components/PreviewSearchContent/PreviewSearchItemCard';
import * as PreviewSearchInput from 'src/components/PreviewSearchContent/PreviewSearchInput';
import * as PreviewSearchIcon from 'src/components/PreviewSearchContent/PreviewSearchIcon';
import * as PreviewSearchContent from 'src/components/PreviewSearchContent/PreviewSearchContent';
import * as PreviewSearchContainer from 'src/components/PreviewSearchContent/PreviewSearchContainer';
import * as TicketPaymentConfirmed from 'src/components/Payment/TicketPaymentConfirmed';
import * as PaymentProgress from 'src/components/Payment/PaymentProgress';
import * as PaymentForm from 'src/components/Payment/PaymentForm';
import * as PaymentConfirmed from 'src/components/Payment/PaymentConfirmed';
import * as PaymentAndBillingForm from 'src/components/Payment/PaymentAndBillingForm';
import * as OrderSummary from 'src/components/Payment/OrderSummary';
import * as TicketGrid from 'src/components/PageContent/TicketGrid';
import * as ThreeColumnsSection from 'src/components/PageContent/ThreeColumnsSection';
import * as ThreeColumnCta from 'src/components/PageContent/ThreeColumnCta';
import * as TextCta from 'src/components/PageContent/TextCta';
import * as TestimonyList from 'src/components/PageContent/TestimonyList';
import * as SummitFeatures from 'src/components/PageContent/SummitFeatures';
import * as SummitFeature from 'src/components/PageContent/SummitFeature';
import * as Section from 'src/components/PageContent/Section';
import * as HeroSectionCta from 'src/components/PageContent/HeroSectionCta';
import * as HeroSection from 'src/components/PageContent/HeroSection';
import * as HeroImage from 'src/components/PageContent/HeroImage';
import * as HeaderBanner from 'src/components/PageContent/HeaderBanner';
import * as FullImageSection from 'src/components/PageContent/FullImageSection';
import * as FullImageCTASection from 'src/components/PageContent/FullImageCTASection';
import * as FeaturedEvent from 'src/components/PageContent/FeaturedEvent';
import * as DynamicWelcomeMessage from 'src/components/PageContent/DynamicWelcomeMessage';
import * as Timer from 'src/components/NonSitecore/Timer';
import * as SummitLayout from 'src/components/NonSitecore/SummitLayout';
import * as Spinner from 'src/components/NonSitecore/Spinner';
import * as SocialIcon from 'src/components/NonSitecore/SocialIcon';
import * as RequireDatasource from 'src/components/NonSitecore/RequireDatasource';
import * as InformationPageHero from 'src/components/NonSitecore/InformationPageHero';
import * as InfoText from 'src/components/NonSitecore/InfoText';
import * as Accordion from 'src/components/NonSitecore/Accordion';
import * as NewsList from 'src/components/News/NewsList';
import * as NewsGrid from 'src/components/News/NewsGrid';
import * as NewsDetail from 'src/components/News/NewsDetail';
import * as MainNavigation from 'src/components/Navigation/MainNavigation';
import * as HeaderContent from 'src/components/Navigation/HeaderContent';
import * as Header from 'src/components/Navigation/Header';
import * as Footer from 'src/components/Navigation/Footer';
import * as Breadcrumb from 'src/components/Navigation/Breadcrumb';
import * as SponsorizeForm from 'src/components/Forms/SponsorizeForm';
import * as RequestInfoForm from 'src/components/Forms/RequestInfoForm';
import * as EmbedSendForm from 'src/components/Forms/EmbedSendForm';
import * as AttendeeForm from 'src/components/Forms/AttendeeForm';
import * as SearchResultsWidget from 'src/components/ContentSearch/SearchResultsWidget';
import * as SearchResultsListing from 'src/components/ContentSearch/SearchResultsListing';
import * as SearchResultsListItem from 'src/components/ContentSearch/SearchResultsListItem';
import * as SearchResultsLayout from 'src/components/ContentSearch/SearchResultsLayout';
import * as SearchPagination from 'src/components/ContentSearch/SearchPagination';
import * as SearchFacets from 'src/components/ContentSearch/SearchFacets';
import * as Questions from 'src/components/ContentSearch/Questions';
import * as PersonalizedPicksWrapper from 'src/components/ContentSearch/PersonalizedPicksWrapper';
import * as PersonalizedPicks from 'src/components/ContentSearch/PersonalizedPicks';
import * as LinkedinSponsoredPost from 'src/components/Channels/LinkedinSponsoredPost';
import * as LinkedinPost from 'src/components/Channels/LinkedinPost';
import * as Linkedin from 'src/components/Channels/Linkedin';
import * as GoogleResult from 'src/components/Channels/GoogleResult';
import * as Google from 'src/components/Channels/Google';
import * as FacebookSponsoredPost from 'src/components/Channels/FacebookSponsoredPost';
import * as FacebookPost from 'src/components/Channels/FacebookPost';
import * as Facebook from 'src/components/Channels/Facebook';
import * as CountdownTimer from 'src/components/BYOCC/CountdownTimer';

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
  ['ContentBlock', { ...ContentBlock }],
  ['Container', { ...Container }],
  ['ColumnSplitter', { ...ColumnSplitter }],
  ['VendorsGrid', { ...VendorsGrid }],
  ['VendorInformationPageHero', { ...VendorInformationPageHero }],
  ['VendorInformation', { ...VendorInformation }],
  ['FeaturedVendors', { ...FeaturedVendors }],
  ['SponsorsGrid', { ...SponsorsGrid }],
  ['SponsorInformationPageHero', { ...SponsorInformationPageHero }],
  ['SponsorInformation', { ...SponsorInformation }],
  ['SelectedSponsorsGrid', { ...SelectedSponsorsGrid }],
  ['SpeakersGrid', { ...SpeakersGrid }],
  ['SpeakerList', { ...SpeakerList }],
  ['SpeakerInformationPageHero', { ...SpeakerInformationPageHero }],
  ['SpeakerInformation', { ...SpeakerInformation }],
  ['FeaturedSpeakers', { ...FeaturedSpeakers }],
  ['SessionsGrid', { ...SessionsGrid }],
  ['SessionsFilters', { ...SessionsFilters }],
  ['SessionList', { ...SessionList }],
  ['SessionItem', { ...SessionItem }],
  ['SessionInformationPageHero', { ...SessionInformationPageHero }],
  ['SessionInformation', { ...SessionInformation }],
  ['QuestionnaireQuestion', { ...QuestionnaireQuestion }],
  ['Questionnaire', { ...Questionnaire }],
  ['SuggestionList', { ...SuggestionList }],
  ['PreviewSearchPopup', { ...PreviewSearchPopup }],
  ['PreviewSearchItemList', { ...PreviewSearchItemList }],
  ['PreviewSearchItemCard', { ...PreviewSearchItemCard }],
  ['PreviewSearchInput', { ...PreviewSearchInput }],
  ['PreviewSearchIcon', { ...PreviewSearchIcon }],
  ['PreviewSearchContent', { ...PreviewSearchContent }],
  ['PreviewSearchContainer', { ...PreviewSearchContainer }],
  ['TicketPaymentConfirmed', { ...TicketPaymentConfirmed }],
  ['PaymentProgress', { ...PaymentProgress }],
  ['PaymentForm', { ...PaymentForm }],
  ['PaymentConfirmed', { ...PaymentConfirmed }],
  ['PaymentAndBillingForm', { ...PaymentAndBillingForm }],
  ['OrderSummary', { ...OrderSummary }],
  ['TicketGrid', { ...TicketGrid }],
  ['ThreeColumnsSection', { ...ThreeColumnsSection }],
  ['ThreeColumnCta', { ...ThreeColumnCta }],
  ['TextCta', { ...TextCta }],
  ['TestimonyList', { ...TestimonyList }],
  ['SummitFeatures', { ...SummitFeatures }],
  ['SummitFeature', { ...SummitFeature }],
  ['Section', { ...Section }],
  ['HeroSectionCta', { ...HeroSectionCta }],
  ['HeroSection', { ...HeroSection }],
  ['HeroImage', { ...HeroImage }],
  ['HeaderBanner', { ...HeaderBanner }],
  ['FullImageSection', { ...FullImageSection }],
  ['FullImageCTASection', { ...FullImageCTASection }],
  ['FeaturedEvent', { ...FeaturedEvent }],
  ['DynamicWelcomeMessage', { ...DynamicWelcomeMessage }],
  ['Timer', { ...Timer }],
  ['SummitLayout', { ...SummitLayout }],
  ['Spinner', { ...Spinner }],
  ['SocialIcon', { ...SocialIcon }],
  ['RequireDatasource', { ...RequireDatasource }],
  ['InformationPageHero', { ...InformationPageHero }],
  ['InfoText', { ...InfoText }],
  ['Accordion', { ...Accordion }],
  ['NewsList', { ...NewsList }],
  ['NewsGrid', { ...NewsGrid }],
  ['NewsDetail', { ...NewsDetail }],
  ['MainNavigation', { ...MainNavigation }],
  ['HeaderContent', { ...HeaderContent }],
  ['Header', { ...Header }],
  ['Footer', { ...Footer }],
  ['Breadcrumb', { ...Breadcrumb }],
  ['SponsorizeForm', { ...SponsorizeForm }],
  ['RequestInfoForm', { ...RequestInfoForm }],
  ['EmbedSendForm', { ...EmbedSendForm }],
  ['AttendeeForm', { ...AttendeeForm }],
  ['SearchResultsWidget', { ...SearchResultsWidget }],
  ['SearchResultsListing', { ...SearchResultsListing }],
  ['SearchResultsListItem', { ...SearchResultsListItem }],
  ['SearchResultsLayout', { ...SearchResultsLayout }],
  ['SearchPagination', { ...SearchPagination }],
  ['SearchFacets', { ...SearchFacets }],
  ['Questions', { ...Questions }],
  ['PersonalizedPicksWrapper', { ...PersonalizedPicksWrapper }],
  ['PersonalizedPicks', { ...PersonalizedPicks }],
  ['LinkedinSponsoredPost', { ...LinkedinSponsoredPost }],
  ['LinkedinPost', { ...LinkedinPost }],
  ['Linkedin', { ...Linkedin }],
  ['GoogleResult', { ...GoogleResult }],
  ['Google', { ...Google }],
  ['FacebookSponsoredPost', { ...FacebookSponsoredPost }],
  ['FacebookPost', { ...FacebookPost }],
  ['Facebook', { ...Facebook }],
  ['CountdownTimer', { ...CountdownTimer }],
]);

export default componentMap;
