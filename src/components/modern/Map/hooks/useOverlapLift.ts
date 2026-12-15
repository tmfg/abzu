/*
 *  Licensed under the EUPL, Version 1.2 or – as soon they will be approved by
the European Commission - subsequent versions of the EUPL (the "Licence");
You may not use this work except in compliance with the Licence.
You may obtain a copy of the Licence at:

  https://joinup.ec.europa.eu/software/page/eupl

Unless required by applicable law or agreed to in writing, software
distributed under the Licence is distributed on an "AS IS" basis,
WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
See the Licence for the specific language governing permissions and
limitations under the Licence. */

import { useMap } from "react-map-gl/maplibre";
import type { LatLng } from "../markers/types";

/**
 * Returns true when any of `others` is closer than `minDistancePx` to
 * `anchor` on screen. The caller re-renders on zoom (through
 * useMarkerScale), so the answer follows the current zoom level.
 */
export const useOverlapLift = (
  anchor: LatLng | undefined,
  others: (LatLng | undefined)[],
  minDistancePx: number,
): boolean => {
  const { current: mapRef } = useMap();
  if (!mapRef || !anchor) return false;

  const anchorPoint = mapRef.project([anchor[1], anchor[0]]);
  return others.some((location) => {
    if (!location) return false;
    const point = mapRef.project([location[1], location[0]]);
    return (
      Math.hypot(point.x - anchorPoint.x, point.y - anchorPoint.y) <
      minDistancePx
    );
  });
};
