import ImagePlaceholder from './ImagePlaceholder.jsx';

const SHOTS = [
  'Factory exterior / entrance',
  'Production / blending area',
  'Raw fragrance ingredients',
  'Bottling in progress',
  'Finished perfume bottles',
  'Packaging & boxes',
];

export default function Gallery() {
  return (
    <section id="gallery" className="section section--dim gallery">
      <div className="container">
        <div className="section__intro">
          <p className="eyebrow">Gallery</p>
          <h2>Inside the factory.</h2>
          <p className="section__lead">
            All photos below are placeholders. Replace each with real photography from the Al
            Rawda 2 facility before this site goes live — do not substitute stock imagery of
            another factory.
          </p>
        </div>
        <div className="gallery__grid">
          {SHOTS.map((shot) => (
            <ImagePlaceholder key={shot} label={shot} ratio="4 / 3" />
          ))}
        </div>
      </div>
    </section>
  );
}
