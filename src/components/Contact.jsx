import { useState } from 'react';
import { BUSINESS, buildWhatsAppLink, DEFAULT_WHATSAPP_MESSAGE } from '../constants.js';

const INTERESTS = ['Private Label', 'Custom Perfume', 'Wholesale', 'Corporate', 'Other'];

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  // NOTE: this form is UI-only. Wire it up to a form service
  // (e.g. Formspree, Web3Forms) or a backend endpoint before launch —
  // see the README for setup instructions.
  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <section id="contact" className="section section--ink contact">
      <div className="container contact__grid">
        <div className="contact__info">
          <p className="eyebrow">Contact</p>
          <h2>Tell us about your fragrance project.</h2>
          <p className="contact__lead">
            Reach out directly, or send the details of your enquiry through the form and we'll get
            back to you.
          </p>

          <dl className="contact__details">
            <div>
              <dt>Address</dt>
              <dd>{BUSINESS.name}<br />{BUSINESS.addressLine}</dd>
            </div>
            <div>
              <dt>Phone</dt>
              <dd>
                <a href={`tel:${BUSINESS.phoneTel}`}>{BUSINESS.phoneDisplay}</a>
              </dd>
            </div>
            {/* <div>
              <dt>Hours</dt>
              <dd>
                <span className="placeholder-note">Confirm business hours with client</span>
              </dd>
            </div> */}
          </dl>

          <div className="contact__actions">
            <a
              href={buildWhatsAppLink(DEFAULT_WHATSAPP_MESSAGE)}
              className="btn btn-primary"
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp Us
            </a>
            <a href={`tel:${BUSINESS.phoneTel}`} className="btn btn-outline--light">
              Call Now
            </a>
          </div>

          <div className="contact__map">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d230686.85274627656!2d55.22892858671876!3d25.3886691!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ef5f7f8c06a9393%3A0x4d27fbf1292b1587!2z2YXYtdmG2Lkg2K_Yp9ixINi52LfYp9ixINmE2YTYudi32YjYsSBEYXIgYXR0YXIgcGVyZnVtZSBmYWN0b3J5!5e0!3m2!1sen!2sae!4v1786870023924!5m2!1sen!2sae"
              title="Dar Attar Perfume Factory location on Google Maps"
              width="100%"
              height="100%"
              style={{ border: 0, position: 'absolute', inset: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>
        </div>

        <form className="contact__form" onSubmit={handleSubmit}>
          {submitted ? (
            <div className="contact__success" role="status">
              <h3>Enquiry noted.</h3>
              <p>
                This form is not yet connected to a live inbox — connect it to a form service
                before launch. In the meantime, reach out via WhatsApp or phone above.
              </p>
            </div>
          ) : (
            <>
              <div className="field">
                <label htmlFor="name">Name</label>
                <input id="name" name="name" type="text" required autoComplete="name" />
              </div>
              <div className="field">
                <label htmlFor="company">Company</label>
                <input id="company" name="company" type="text" autoComplete="organization" />
              </div>
              <div className="field-row">
                <div className="field">
                  <label htmlFor="email">Email</label>
                  <input id="email" name="email" type="email" required autoComplete="email" />
                </div>
                <div className="field">
                  <label htmlFor="phone">Phone / WhatsApp</label>
                  <input id="phone" name="phone" type="tel" required autoComplete="tel" />
                </div>
              </div>
              <div className="field">
                <label htmlFor="interest">What are you interested in?</label>
                <select id="interest" name="interest" defaultValue="">
                  <option value="" disabled>
                    Select an option
                  </option>
                  {INTERESTS.map((i) => (
                    <option key={i} value={i}>
                      {i}
                    </option>
                  ))}
                </select>
              </div>
              <div className="field">
                <label htmlFor="quantity">Estimated quantity</label>
                <input id="quantity" name="quantity" type="text" placeholder="e.g. 500 units" />
              </div>
              <div className="field">
                <label htmlFor="message">Message</label>
                <textarea id="message" name="message" rows="4" required />
              </div>
              <button type="submit" className="btn btn-primary contact__submit">
                Send Enquiry
              </button>
            </>
          )}
        </form>
      </div>
    </section>
  );
}
