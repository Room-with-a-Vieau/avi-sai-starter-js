'use client';
import { LayoutServicePageState, useSitecore } from '@sitecore-content-sdk/nextjs';
import { isSearchSDKEnabled } from '../../services/SearchSDKService';
import PersonalizedPicks from './PersonalizedPicks';
import { ComponentProps } from 'lib/component-props';

export type PersonalizedPicksWrapperProps = ComponentProps & {
  params: {
    Items: number;
    styles: string;
  };
};

const PersonalizedPicksWrapper = (props: PersonalizedPicksWrapperProps) => {
  const { page } = useSitecore();
  const sitecoreContext = page.layout.sitecore.context;
  const isPageEditing = sitecoreContext.pageState === LayoutServicePageState.Edit;

  return isSearchSDKEnabled && !isPageEditing ? (
    <PersonalizedPicks
      itemsToDisplay={props.params.Items ? Number(props.params.Items) : 3}
      sxaStyles={props.params.styles}
      rfkId="rfkid_pp"
    />
  ) : (
    <div className={`personalized-picks ${props.params?.styles || ''}`}>
      <div className="container">
        <div>
          <a className="item" href="#">
            <img
              className="item-image"
              src="/assets/img/events/3db5cea1caaf.jpg"
              alt="session"
            ></img>
            <span className="item-type">session</span>
            <span className="item-name">Navigating the outdoors with kids</span>
          </a>
        </div>
        <div>
          <a className="item" href="#">
            <img
              className="item-image"
              src="/assets/img/events/c87e9c1c087b.jpg"
              alt="session"
            ></img>
            <span className="item-type">session</span>
            <span className="item-name">Ask an expert: nutrition</span>
          </a>
        </div>

        <div>
          <a className="item" href="#">
            <img
              className="item-image"
              src="/assets/img/events/98aae63e186c.jpg"
              alt="session"
            ></img>
            <span className="item-type">session</span>
            <span className="item-name">Real talk: balancing it all is a challenge</span>
          </a>
        </div>
      </div>
    </div>
  );
};

export default PersonalizedPicksWrapper;
