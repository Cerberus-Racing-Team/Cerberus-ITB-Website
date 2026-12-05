"use client";

import { Bounds, Center, ContactShadows, Environment, Lightformer, OrbitControls, useGLTF } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { Suspense, useSyncExternalStore } from "react";

type CarViewerProps = {
  model: string;
  /** Accessible description of what the canvas shows. */
  label: string;
};

function CarModel({ url }: { url: string }) {
  // CRT-02 (CRT02_livery.glb) is Draco-compressed, CRT-01 is meshopt. Both decoders work
  // without a CDN: meshopt ships in the bundle, and the Draco decoder (copied from
  // three/examples/jsm/libs/draco/gltf) is served from /draco/ and only fetched for Draco models.
  const { scene } = useGLTF(url, "/draco/", true);
  return (
    <Center top>
      <primitive object={scene} />
    </Center>
  );
}

const reducedMotionQuery = "(prefers-reduced-motion: reduce)";
function subscribeReducedMotion(onChange: () => void) {
  const mq = window.matchMedia(reducedMotionQuery);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

export default function CarViewer({ model, label }: CarViewerProps) {
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia(reducedMotionQuery).matches,
    () => true,
  );

  return (
    <Canvas
      aria-label={label}
      role="img"
      dpr={[1, 2]}
      shadows={false}
      camera={{ position: [4.5, 2, 5.5], fov: 35, near: 0.1, far: 100 }}
    >
      <Suspense fallback={null}>
        {/* Frames the car to the canvas size (wide desktop card, short mobile card) and refits on resize. */}
        <Bounds fit clip observe margin={1.15}>
          <CarModel url={model} />
        </Bounds>
        {/* Studio lighting built from light panels: no HDR file to download. */}
        <Environment resolution={256}>
          <Lightformer intensity={2} position={[0, 5, 0]} rotation-x={Math.PI / 2} scale={[10, 10, 1]} />
          <Lightformer intensity={1.5} position={[-5, 1, 2]} rotation-y={Math.PI / 2} scale={[10, 2, 1]} />
          <Lightformer intensity={1.5} position={[5, 1, -2]} rotation-y={-Math.PI / 2} scale={[10, 2, 1]} />
          <Lightformer color="#fcd816" intensity={0.6} position={[0, 1, -6]} scale={[8, 2, 1]} />
        </Environment>
        <ContactShadows position={[0, 0, 0]} opacity={0.5} scale={12} blur={2.4} far={4} />
      </Suspense>
      <OrbitControls
        makeDefault
        enablePan={false}
        // Zoom would hijack the mouse wheel and stop the page from scrolling.
        enableZoom={false}
        maxPolarAngle={Math.PI / 2.05}
        autoRotate={!reducedMotion}
        autoRotateSpeed={0.6}
      />
    </Canvas>
  );
}
