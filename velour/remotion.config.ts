import { Config } from '@remotion/cli/config';

// Studio / CLI defaults. The batch renderer (scripts/render-all.ts) sets the
// same values programmatically.
Config.setVideoImageFormat('png');
Config.setPixelFormat('yuv420p');
Config.setCodec('h264');
Config.setConcurrency(4);
