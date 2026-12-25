import type { MeshStandardMaterial, WebGLProgramParametersWithUniforms } from 'three'

/** `radius` is live: change `radius.value` and the charm re-bends without recompiling its shader. */
export interface CharmBend {
  radius: { value: number }
  centreX: { value: number }
}

/** Bends a flat charm round a vertical axis, so it hugs the strap instead of standing off it like a rigid panel. */
export function applyCharmBend(material: MeshStandardMaterial, bend: CharmBend): void {
  material.onBeforeCompile = (shader: WebGLProgramParametersWithUniforms) => {
    shader.uniforms.uBendRadius = bend.radius
    shader.uniforms.uBendCentreX = bend.centreX
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nuniform float uBendRadius;\nuniform float uBendCentreX;')
      .replace(
        '#include <beginnormal_vertex>',
        `#include <beginnormal_vertex>
{
  float theta = (position.x - uBendCentreX) / uBendRadius;
  float s = sin(theta);
  float c = cos(theta);
  objectNormal = vec3(objectNormal.x * c + objectNormal.z * s, objectNormal.y, -objectNormal.x * s + objectNormal.z * c);
}`,
      )
      .replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
{
  float theta = (transformed.x - uBendCentreX) / uBendRadius;
  float s = sin(theta);
  float c = cos(theta);
  transformed.x = uBendCentreX + uBendRadius * s;
  transformed.z = transformed.z + uBendRadius * (c - 1.0);
}`,
      )
  }
  material.needsUpdate = true
}
