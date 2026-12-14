import React from 'react';
import type { HybridStoryConfig } from '../schema';
import { Reel } from '../engine/Reel';

/** Template 1: cinematic footage with headline lines timed to the music. */
export const HybridStory: React.FC<{ config: HybridStoryConfig }> = ({ config }) => <Reel config={config} />;
