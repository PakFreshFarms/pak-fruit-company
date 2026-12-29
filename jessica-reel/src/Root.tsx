import React from 'react';
import {Composition, continueRender, delayRender} from 'remotion';
import {loadInter} from './shared/fonts';
import {RealEstateReel} from './real-estate-reel/RealEstateReel';
import {FPS, HEIGHT, WIDTH} from './real-estate-reel/timeline';
import {TOTAL_FRAMES} from './real-estate-reel/timing';
import {EventPhotoReel, EP_TOTAL} from './event-photo-reel/EventPhotoReel';
import {NoShowReel, NS_TOTAL} from './no-show-reel/NoShowReel';
import {WhatsAppFunnelReel, WA_TOTAL} from './whatsapp-funnel-reel/WhatsAppFunnelReel';

const fontHandle = delayRender('Loading Inter');
loadInter().then(() => continueRender(fontHandle));

export const Root: React.FC = () => (
  <>
    <Composition id="RealEstateReel" component={RealEstateReel} durationInFrames={TOTAL_FRAMES} fps={FPS} width={WIDTH} height={HEIGHT} defaultProps={{subtitles: true}} />
    <Composition id="RealEstateReel-NoSubs" component={RealEstateReel} durationInFrames={TOTAL_FRAMES} fps={FPS} width={WIDTH} height={HEIGHT} defaultProps={{subtitles: false}} />
    <Composition id="EventPhotoReel" component={EventPhotoReel} durationInFrames={EP_TOTAL} fps={30} width={1080} height={1920} />
    <Composition id="NoShowReel" component={NoShowReel} durationInFrames={NS_TOTAL} fps={30} width={1080} height={1920} defaultProps={{captions: true}} />
    <Composition id="NoShowReel-NoCaptions" component={NoShowReel} durationInFrames={NS_TOTAL} fps={30} width={1080} height={1920} defaultProps={{captions: false}} />
    <Composition id="WhatsAppFunnelReel" component={WhatsAppFunnelReel} durationInFrames={WA_TOTAL} fps={30} width={1080} height={1920} defaultProps={{captions: true}} />
    <Composition id="WhatsAppFunnelReel-NoCaptions" component={WhatsAppFunnelReel} durationInFrames={WA_TOTAL} fps={30} width={1080} height={1920} defaultProps={{captions: false}} />
  </>
);
