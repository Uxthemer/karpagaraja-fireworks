const COLOURS = ['#e53935', '#43a047', '#1e88e5', '#d81b60', '#fb8c00', '#8e24aa', '#00acc1', '#c0ca33', '#f4511e', '#3949ab', '#00897b'];

/** KARPAGARAJA in the rainbow multicolour italic lettering from the pack artwork. */
export function BrandName({ className = '' }: { className?: string }) {
  const word = 'KARPAGARAJA';
  return (
    <span className={`font-display tracking-wide ${className}`} aria-label="Karpagaraja">
      {word.split('').map((ch, i) => (
        <span key={i} className="rainbow-letter" style={{ color: COLOURS[i % COLOURS.length] }}>{ch}</span>
      ))}
    </span>
  );
}
