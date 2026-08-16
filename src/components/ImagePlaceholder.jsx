// Labeled placeholder used everywhere a real client photo is required.
// This makes every missing asset explicit and easy to find/replace —
// search the codebase for <ImagePlaceholder to locate every slot.

export default function ImagePlaceholder({ label, ratio = '4 / 3', className = '' }) {
  return (
    <div
      className={`img-placeholder ${className}`}
      style={{ aspectRatio: ratio }}
      role="img"
      aria-label={`Placeholder: ${label}`}
    >
      <span className="img-placeholder__label">{label}</span>
    </div>
  );
}
