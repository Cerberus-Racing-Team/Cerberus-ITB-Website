"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useSyncExternalStore } from "react";
import type { Car } from "@/content/cars";

function Poster({ car }: { car: Car }) {
  return (
    <Image
      src={car.poster}
      alt={`${car.name} race car`}
      fill
      sizes="(min-width: 1440px) 1200px, 100vw"
      className="object-contain"
    />
  );
}

// three.js touches window/WebGL on import, so the viewer only ever runs in the browser.
const CarViewer = dynamic(() => import("./CarViewer"), { ssr: false });

// Probed once per page load: each probe creates a WebGL context, and browsers cap how many
// can be alive at once.
let webglSupport: boolean | undefined;
function hasWebGL(): boolean {
  if (webglSupport === undefined) {
    try {
      webglSupport = !!document.createElement("canvas").getContext("webgl2");
    } catch {
      webglSupport = false;
    }
  }
  return webglSupport;
}
const noop = () => () => {};

/** 3D model of a car, with its poster image as the fallback when WebGL is missing. */
export function CarViewerLazy({ car, className }: { car: Car; className?: string }) {
  const webgl = useSyncExternalStore(noop, hasWebGL, () => false);

  return (
    <div className={`relative ${className ?? ""}`}>
      {webgl ? (
        <CarViewer model={car.model} label={`3D model of ${car.name}. Drag to rotate.`} />
      ) : (
        <Poster car={car} />
      )}
    </div>
  );
}
