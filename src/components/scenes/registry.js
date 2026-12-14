import GatesScene from './GatesScene'
import KhabbazScene from './KhabbazScene'
import GenericScene from './GenericScene'

/**
 * Drawings for the Work page, by the `scene` key used in src/projects.js.
 * A project whose key is not listed here gets the generic picture in its own colours.
 */
export const sceneRegistry = {
  gates: GatesScene,
  khabbaz: KhabbazScene,
}

export const sceneFor = (key) => sceneRegistry[key] ?? GenericScene
