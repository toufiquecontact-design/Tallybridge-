import React from 'react';
import { Composition } from 'remotion';
import { TallybridgeReel, TallybridgeReelProps } from './TallybridgeReel';
import {
  Flow1BrandWarp,
  Flow2CardsRevealFreeze,
  Flow3GigPayoutViewport,
} from './FlowExplainers';

const defaultProps: TallybridgeReelProps = {
  customConfig: {
    partnerName: 'Acme Pay',
    baseHex: '#7C3AED',
    headingFont: 'Manrope',
    radiusPreset: 'soft',
  },
};

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="TallybridgeReel"
        component={TallybridgeReel}
        durationInFrames={450}
        fps={30}
        width={960}
        height={540}
        defaultProps={defaultProps}
      />
      <Composition
        id="Flow1BrandWarp"
        component={Flow1BrandWarp}
        durationInFrames={240}
        fps={30}
        width={960}
        height={540}
      />
      <Composition
        id="Flow2CardsRevealFreeze"
        component={Flow2CardsRevealFreeze}
        durationInFrames={240}
        fps={30}
        width={960}
        height={540}
      />
      <Composition
        id="Flow3GigPayoutViewport"
        component={Flow3GigPayoutViewport}
        durationInFrames={240}
        fps={30}
        width={960}
        height={540}
      />
    </>
  );
};
