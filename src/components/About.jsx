import ImagePlaceholder from './ImagePlaceholder.jsx';
import photo1 from '../assets/dap1.webp';

export default function About() {
  return (
    <section id="about" className="section about">
      <div className="container about__grid">
        <div>
          <img
            src={photo1}
            alt="Dar Attar Perfume Factory workspace in Al Rawda 2, Ajman"
            style={{ aspectRatio: '1 / 1', objectFit: 'cover', width: '100%' }}
            loading="lazy"
          />
        </div>
        <div className="about__copy">
          <p className="eyebrow">About Dar Attar</p>
          <h2>Perfume manufacturing, based in Ajman.</h2>
          <p>
            Dar Attar Perfume Factory produces fragrances for businesses that need a manufacturing
            partner — from an independent perfumer testing a first concept to a retailer building
            a private-label range. The factory is based in Al Rawda 2, Ajman, and works directly
            with clients through the fragrance development and production process.
          </p>
          <p>
            Every project starts with a conversation about what you're trying to build, followed by
            fragrance development, sampling and approval, and production once you're satisfied with
            the result.
          </p>
          {/* <span className="placeholder-note">
            Company background, founding year and team size — confirm with client for this section.
          </span> */}
        </div>
      </div>
    </section>
  );
}
