import { buildWhatsAppLink } from '../constants.js';
import ImagePlaceholder from './ImagePlaceholder.jsx';
import photo2 from '../assets/dap2.jpg';

const STEPS = [
  'Share your concept',
  'Select or develop your fragrance',
  'Choose packaging',
  'Approve samples',
  'Production',
  'Finished products',
];

export default function PrivateLabel() {
  return (
    <section id="private-label" className="section privateLabel">
      <div className="container privateLabel__grid">
        <div className="privateLabel__copy">
          <p className="eyebrow">Private Label</p>
          <h2>Build your own perfume brand.</h2>
          <p>
            If you're launching a fragrance brand — or adding perfume to an existing one — Dar
            Attar can develop and produce the product behind it. You bring the concept and the
            brand; we handle the fragrance development and production.
          </p>

          <ol className="privateLabel__steps">
            {STEPS.map((step, i) => (
              <li key={step}>
                <span>{i + 1}</span>
                {step}
              </li>
            ))}
          </ol>

          {/* <span className="placeholder-note">
            Minimum order quantity, turnaround time and packaging options — confirm with client
            before publishing.
          </span> */}

          <a
            href={buildWhatsAppLink('Hello Dar Attar, I would like to start a private label perfume project.')}
            className="btn btn-primary privateLabel__cta"
            target="_blank"
            rel="noopener noreferrer"
          >
            Start Your Private Label Project
          </a>
        </div>

        <img
          src={photo2}
          alt="Dar Attar Perfume Factory workspace in Al Rawda 2, Ajman"
          style={{ aspectRatio: '1 / 1', objectFit: 'cover', width: '100%' }}
          loading="lazy"
        />
      </div>
    </section>
  );
}
