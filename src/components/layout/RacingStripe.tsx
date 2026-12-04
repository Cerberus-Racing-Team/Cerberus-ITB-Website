/** Yellow-over-red double stripe used at the top of the footer and the mobile menu. */
export function RacingStripe() {
  return (
    <div aria-hidden="true" className="relative flex flex-col gap-1">
      <div className="h-1.5 bg-yellow" />
      <div className="h-1.5 bg-red" />
    </div>
  );
}
