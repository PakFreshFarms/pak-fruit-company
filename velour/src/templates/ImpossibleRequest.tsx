import React from 'react';
import type { ImpossibleRequestConfig } from '../schema';
import { Reel } from '../engine/Reel';

/**
 * Template 2: pure typography on black with grain and a drifting gold light.
 * A short story told line by line (mark the final word *like this* for gold
 * italic), optionally followed by a coda shot before the end card.
 */
export const ImpossibleRequest: React.FC<{ config: ImpossibleRequestConfig }> = ({ config }) => (
  <Reel config={config} />
);
