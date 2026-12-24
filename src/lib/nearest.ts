/** Which of these boxes, given in screen coordinates, is on screen and closest to its middle. */
export function nearestMiddle(boxes: { top: number; bottom: number }[], height: number): number | null {
  let best: number | null = null;
  let distance = Infinity;
  boxes.forEach(({ top, bottom }, i) => {
    const d = Math.abs((top + bottom) / 2 - height / 2);
    if (bottom > 0 && top < height && d < distance) [best, distance] = [i, d];
  });
  return best;
}
