import React from 'react';
import { Composition, type CalculateMetadataFunction } from 'remotion';
import { FORMAT } from './brand/tokens';
import type { ReelConfig } from './schema';
import { buildTimeline } from './lib/timeline';
import { HybridStory } from './templates/HybridStory';
import { ImpossibleRequest } from './templates/ImpossibleRequest';
import { RouteMap } from './templates/RouteMap';

type Props = { config: ReelConfig };

const Template: React.FC<Props> = ({ config }) => {
  switch (config.template) {
    case 'HybridStory':
      return <HybridStory config={config} />;
    case 'ImpossibleRequest':
      return <ImpossibleRequest config={config} />;
    case 'RouteMap':
      return <RouteMap config={config} />;
  }
};

const metadata: CalculateMetadataFunction<Props> = ({ props }) => ({
  durationInFrames: buildTimeline(props.config).totalFrames,
});

// Every JSON file in ./configs becomes a composition with the same id.
const ctx = require.context('../configs', false, /\.json$/);
const configs: ReelConfig[] = ctx.keys().map((k) => ctx(k) as ReelConfig);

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
        durationInFrames={buildTimeline(c).totalFrames}
        defaultProps={{ config: c }}
        calculateMetadata={metadata}
      />
    ))}
  </>
);
