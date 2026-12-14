import React from 'react';
import type { RouteMapConfig } from '../schema';
import { Reel } from '../engine/Reel';

/**
 * Template 3: a minimal hairline globe where a thin gold line draws between
 * two cities, then the film continues into footage (HybridStory rules).
 */
export const RouteMap: React.FC<{ config: RouteMapConfig }> = ({ config }) => <Reel config={config} />;
