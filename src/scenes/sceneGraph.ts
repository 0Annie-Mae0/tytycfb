import { SceneGraph } from '../types/game';
import { scenes as startScenes } from './start';
import { scenes as gomezPersonaScenes } from './gomezPersona';
import { scenes as dailyScenes } from './daily';
import { scenes as actionScenes } from './actions';
import { scenes as orbiterScenes } from './orbiters';

/**
 * Main scene graph.
 * Individual scene groups live in their own files under src/scenes/
 * and are merged here so the engine only ever imports one object.
 *
 * When editing content, open the relevant group file instead of this one.
 */
export const SCENE_GRAPH: SceneGraph = {
  ...startScenes,
  ...gomezPersonaScenes,
  ...dailyScenes,
  ...actionScenes,
  ...orbiterScenes,
};
