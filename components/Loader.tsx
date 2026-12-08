import { Screw } from "./icons";

/** Pure-CSS screw-turning loader (~0.7s total). Hidden instantly on repeat visits
 *  via html[data-seen], set by an inline script in layout.tsx. */
export function Loader() {
  return (
    <div className="loader" aria-hidden="true">
      <Screw className="h-16 w-16" />
    </div>
  );
}
