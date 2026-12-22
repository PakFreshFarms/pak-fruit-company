import React from 'react';
import {Composition, continueRender, delayRender} from 'remotion';
import {loadInter} from './shared/fonts';
import {RealEstateReel} from './real-estate-reel/RealEstateReel';
import {FPS, HEIGHT, WIDTH} from './real-estate-reel/timeline';
import {TOTAL_FRAMES} from './real-estate-reel/timing';

const fontHandle = delayRender('Loading Inter');
loadInter().then(() => continueRender(fontHandle));

export const Root: React.FC = () => (
  <>
    <Composition id="RealEstateReel" component={RealEstateReel} durationInFrames={TOTAL_FRAMES} fps={FPS} width={WIDTH} height={HEIGHT} defaultProps={{subtitles: true}} />
    <Composition id="RealEstateReel-NoSubs" component={RealEstateReel} durationInFrames={TOTAL_FRAMES} fps={FPS} width={WIDTH} height={HEIGHT} defaultProps={{subtitles: false}} />
  </>
);
