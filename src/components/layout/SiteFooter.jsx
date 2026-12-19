import React from 'react';
import { ArrowRight, Mail, MapPin, Phone } from 'lucide-react';
import logoUrl from '../../assets/lee_plumbing_logo_light.png';
import { companyLinks, serviceLinks } from '../../data/navigation.js';

const phone = '076 405 8798';
const email = 'netshivhazwaulueoholdings@gmail.com';

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer__main container">
        <div className="site-footer__brand-column">
          <a className="footer-wordmark" href="/" aria-label="Lee Plumbing home">
            <img src={logoUrl} alt="" />
          </a>
          <p>
            Plumbing maintenance, water metering, materials supply and facility
            support for public- and private-sector clients.
          </p>
          <a className="site-footer__quote-link" href="/contact">
            Discuss a requirement <ArrowRight size={16} aria-hidden="true" />
          </a>
        </div>

        <nav className="site-footer__column" aria-label="Services">
          <h2>Services</h2>
          {serviceLinks.map(({ label, href }) => <a href={href} key={href}>{label}</a>)}
        </nav>

        <nav className="site-footer__column" aria-label="Company">
          <h2>Company</h2>
          {companyLinks.map(({ label, href }) => <a href={href} key={href}>{label}</a>)}
          <a href="/contact">Contact Us</a>
        </nav>

        <div className="site-footer__column site-footer__contact-column">
          <h2>Get in touch</h2>
          <a className="site-footer__contact-item" href="tel:0764058798">
            <Phone size={17} aria-hidden="true" /><span>{phone}</span>
          </a>
          <a className="site-footer__contact-item" href={`mailto:${email}`}>
            <Mail size={17} aria-hidden="true" /><span>{email}</span>
          </a>
          <div className="site-footer__contact-item site-footer__address">
            <MapPin size={17} aria-hidden="true" />
            <span>02 Ramokgopa, Atteridgeville,<br />Gauteng, 0008, South Africa</span>
          </div>
        </div>
      </div>

      <div className="site-footer__bottom">
        <div className="site-footer__bottom-inner container">
          <span>© {new Date().getFullYear()} Lee Plumbing</span>
          <span>Netshivhazwaulu EO Holdings (Pty) Ltd</span>
        </div>
      </div>
    </footer>
  );
}
