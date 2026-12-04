export type Car = {
  id: "crt-01" | "crt-02";
  name: string;
  /** glTF binary in public/models, already optimized (meshopt + WebP textures). */
  model: string;
  /** Shown instead of the 3D model when the browser has no WebGL2. */
  poster: string;
};

export const cars: Car[] = [
  {
    id: "crt-01",
    name: "CRT-01",
    model: "/models/crt-01.glb",
    poster: "/images/cars/crt-01-livery-preview.webp",
  },
  {
    id: "crt-02",
    name: "CRT-02",
    model: "/models/crt-02.glb",
    poster: "/images/banners/cars.webp",
  },
];

export function getCar(id: Car["id"]): Car {
  const car = cars.find((c) => c.id === id);
  if (!car) throw new Error(`Unknown car: ${id}`);
  return car;
}
