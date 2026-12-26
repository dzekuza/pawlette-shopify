'use client'

/** The studio lights shared by every 3D collar. They stand still, set for a camera looking from (-5, 2, -4.2). */
export function Collar3DLights({ castShadow = false }: { castShadow?: boolean }) {
  return (
    <>
      <ambientLight intensity={0.45} />
      <directionalLight position={[-4, 6, -3]} intensity={2.4} castShadow={castShadow} />
      <directionalLight position={[3, 4, 4]} intensity={1.4} />
      <directionalLight position={[0, -3, -5]} intensity={0.5} />
    </>
  )
}
