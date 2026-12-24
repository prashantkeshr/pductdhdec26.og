/** A sheet being drawn on: a ruled circle, a freehand line and the pencil making it. */
const STROKES = [
  "M24 24H376V176H24Z",
  "M24 56H376M56 24V176",
  "M136 118a36 36 0 1 0 72 0a36 36 0 1 0-72 0",
  "M172 70V166M124 118H220",
  "M80 148C116 60 150 186 196 120S262 58 290 108",
  "M290 108L336 48L352 60L306 120L286 130Z",
  "M290 108L306 120M326 61L342 73",
];

/** Line art for Sketch, which has no screen to show yet. It draws itself once. */
export default function SketchArt() {
  return (
    <svg aria-hidden="true" viewBox="0 0 400 200" className="demo-art block h-auto w-full">
      {STROKES.map((d) => <path key={d} d={d} pathLength={1} />)}
    </svg>
  );
}
