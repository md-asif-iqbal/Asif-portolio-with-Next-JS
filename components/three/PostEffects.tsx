"use client";

import { EffectComposer, Bloom, Vignette } from "@react-three/postprocessing";

interface PostEffectsProps {
  enabled?: boolean;
}

export default function PostEffects({ enabled = true }: PostEffectsProps) {
  if (!enabled) return null;

  return (
    <EffectComposer multisampling={0} enableNormalPass={false}>
      <Bloom
        luminanceThreshold={0.4}
        luminanceSmoothing={0.7}
        intensity={0.65}
        mipmapBlur
      />
      <Vignette
        eskil={false}
        offset={0.25}
        darkness={0.65}
      />
    </EffectComposer>
  );
}
