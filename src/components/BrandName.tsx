/** KARPAGARAJA in the rainbow multicolour italic lettering from the pack artwork. */
export function BrandName() {
  return (
    <span className="brand-name" aria-label="Karpagaraja">
      {'KARPAGARAJA'.split('').map((ch, i) => <i key={i}>{ch}</i>)}
    </span>
  );
}
