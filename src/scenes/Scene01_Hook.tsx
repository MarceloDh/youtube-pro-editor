import React from 'react';
import { SceneRenderer, type ModularSceneProps } from '../components/SceneRenderer';

export type SceneProps = ModularSceneProps;

export const Scene01_Hook: React.FC<ModularSceneProps> = (props) => (
  <SceneRenderer {...props} defaultOutfitColor="#2563EB" />
);
