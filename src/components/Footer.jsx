import { BUSINESS } from '../constants.js';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__row">
        <div>
          <p className="site-footer__title">{BUSINESS.name}</p>
          <p className="site-footer__sub">{BUSINESS.addressLine}</p>
        </div>
        <p className="site-footer__copy">© {new Date().getFullYear()} {BUSINESS.name}. All rights reserved.</p>
      </div>
    </footer>
  );
}
