/** Find the feature whose center is nearest the reading line. */
export function closestFeatureIndex(rects: Array<{ top: number; bottom: number }>, line: number): number {
  let closest = 0;
  let distance = Infinity;
  rects.forEach((rect, index) => {
    const next = Math.abs((rect.top + rect.bottom) / 2 - line);
    if (next < distance) { closest = index; distance = next; }
  });
  return closest;
}
