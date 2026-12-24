/* Velvet hung round the top and sides of a box. The pictures are rendered by
   scripts/render-velvet.mjs from simulated cloth, so the folds are the ones cloth makes. */

const Cloth = ({ src, className }: { src: string; className: string }) => (
  // eslint-disable-next-line @next/next/no-img-element -- static export serves the file as is.
  <img src={`/festive/velvet-${src}.webp`} alt="" draggable={false} className={className} />
);

export default function VelvetDrapery() {
  return (
    <div aria-hidden="true" className="drapery">
      <Cloth src="fall" className="drape-fall drape-left" />
      <Cloth src="fall" className="drape-fall drape-right" />
      <Cloth src="swag" className="drape-swag drape-left" />
      <Cloth src="swag" className="drape-swag drape-right" />
      <Cloth src="knot" className="drape-end drape-left" />
      <Cloth src="knot" className="drape-end drape-right" />
      <Cloth src="knot" className="drape-middle" />
    </div>
  );
}
