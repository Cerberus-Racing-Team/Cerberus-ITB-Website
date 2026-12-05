"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { Car } from "@/content/cars";
import { cn } from "@/lib/cn";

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

/**
 * 3D model of a car. three.js and the model (6–7 MB) are only fetched once the viewer is within
 * 400 px of the viewport. Without WebGL2 the poster image is shown instead.
 */
export function CarViewerLazy({ car, className }: { car: Car; className?: string }) {
  const webgl = useSyncExternalStore(noop, hasWebGL, () => false);
  const ref = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNear(true);
          observer.disconnect();
        }
      },
      { rootMargin: "400px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={cn("relative", className)}>
      {!webgl ? (
        <Poster car={car} />
      ) : near ? (
        <CarViewer model={car.model} label={`3D model of ${car.name}. Drag to rotate.`} />
      ) : null}
    </div>
  );
}
