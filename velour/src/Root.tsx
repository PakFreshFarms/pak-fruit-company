import React from 'react';
import { Composition, type CalculateMetadataFunction } from 'remotion';
import { FORMAT } from './brand/tokens';
import type { ReelConfig } from './schema';
import { buildTimeline } from './lib/timeline';
import { HybridStory } from './templates/HybridStory';
import { ImpossibleRequest } from './templates/ImpossibleRequest';
import { RouteMap } from './templates/RouteMap';
import { HypeReel } from './hype/HypeReel';
import { buildHypeTimeline } from './hype/timeline';
import type { HypeReelConfig } from './hype/schema';

type AnyConfig = ReelConfig | HypeReelConfig;
type Props = { config: AnyConfig };

const durationOf = (c: AnyConfig) =>
  c.template === 'HypeReel' ? buildHypeTimeline(c).totalFrames : buildTimeline(c).totalFrames;

const Template: React.FC<Props> = ({ config }) => {
  switch (config.template) {
    case 'HybridStory':
      return <HybridStory config={config} />;
    case 'ImpossibleRequest':
      return <ImpossibleRequest config={config} />;
    case 'RouteMap':
      return <RouteMap config={config} />;
    case 'HypeReel':
      return <HypeReel config={config} />;
  }
};

const metadata: CalculateMetadataFunction<Props> = ({ props }) => ({
  durationInFrames: durationOf(props.config),
});

// Every JSON file in ./configs becomes a composition with the same id.
const ctx = require.context('../configs', false, /\.json$/);
const configs: AnyConfig[] = ctx.keys().map((k) => ctx(k) as AnyConfig);

export const RemotionRoot: React.FC = () => (
  <>
    {configs.map((c) => (
      <Composition
        key={c.id}
        id={c.id}
        component={Template}
        width={FORMAT.width}
        height={FORMAT.height}
        fps={FORMAT.fps}
        durationInFrames={durationOf(c)}
        defaultProps={{ config: c }}
        calculateMetadata={metadata}
      />
    ))}
  </>
);
