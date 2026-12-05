/** Faint diagonal texture of the dark ink bands: Figma's 140 px tiled fill at 3%. Parent must be `relative`. */
export function DiagonalTile() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 bg-[url(/images/brand/diagonal-white.webp)] bg-[length:140px_140px] opacity-[0.03]"
    />
  );
}
