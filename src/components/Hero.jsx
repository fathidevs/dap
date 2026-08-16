import { BUSINESS, buildWhatsAppLink, DEFAULT_WHATSAPP_MESSAGE } from '../constants.js';
import FragrancePyramid from './FragrancePyramid.jsx';

export default function Hero() {
  return (
    <section id="top" className="hero section--ink">
      <div className="container hero__grid">
        <div className="hero__copy">
          <p className="eyebrow">Perfume Manufacturer — Ajman, UAE</p>
          <h1 className="hero__title">
            Fragrance, <em>made to order.</em>
          </h1>
          <p className="hero__lead">
            Dar Attar Perfume Factory develops and produces fragrances for brands, retailers and
            entrepreneurs building their own perfume line — from first concept to finished bottle.
          </p>

          <div className="hero__actions">
            <a
              href={buildWhatsAppLink(DEFAULT_WHATSAPP_MESSAGE)}
              className="btn btn-primary"
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp Us
            </a>
            <a href="#contact" className="btn btn-outline--light">
              Request a Quote
            </a>
          </div>

          <div className="hero__meta">
            <div>
              <span className="hero__metaValue">{BUSINESS.googleRating}</span>
              <span className="hero__metaLabel">Google rating ({BUSINESS.googleReviewCount} reviews)</span>
            </div>
            <div>
              <span className="hero__metaValue">Ajman</span>
              <span className="hero__metaLabel">{BUSINESS.addressLine}</span>
            </div>
          </div>
        </div>

        {/* <div className="hero__visual" aria-hidden="true">
          <FragrancePyramid tone="dark" />
        </div> */}
      </div>
    </section>
  );
}
