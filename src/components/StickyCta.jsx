import { BUSINESS, buildWhatsAppLink, DEFAULT_WHATSAPP_MESSAGE } from '../constants.js';

export default function StickyCta() {
  return (
    <div className="stickyCta" role="navigation" aria-label="Quick contact">
      <a
        href={buildWhatsAppLink(DEFAULT_WHATSAPP_MESSAGE)}
        target="_blank"
        rel="noopener noreferrer"
        className="stickyCta__item stickyCta__item--whatsapp"
      >
        WhatsApp
      </a>
      <a href={`tel:${BUSINESS.phoneTel}`} className="stickyCta__item">
        Call
      </a>
    </div>
  );
}
