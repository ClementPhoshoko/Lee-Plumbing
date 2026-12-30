import React from 'react';
import { ArrowRight, Mail, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import logoUrl from '../../assets/lee_plumbing_logo_light.png';
import WhatsAppIcon from '../icons/WhatsAppIcon.jsx';
import { businessAddress, businessEmail, businessPhone, businessWhatsapp } from '../../data/contact.js';
import { companyLinks, serviceLinks } from '../../data/navigation.js';

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer__main container">
        <div className="site-footer__brand-column">
          <Link className="footer-wordmark" to="/" aria-label="Lee Plumbing home">
            <img src={logoUrl} alt="" />
          </Link>
          <p>
            Plumbing maintenance, water metering, materials supply and facility
            support for public- and private-sector clients.
          </p>
          <Link className="site-footer__quote-link" to="/contact">
            Discuss a requirement <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>

        <nav className="site-footer__column" aria-label="Services">
          <h2>Services</h2>
          {serviceLinks.map(({ label, href }) => <Link to={href} key={href}>{label}</Link>)}
        </nav>

        <nav className="site-footer__column" aria-label="Company">
          <h2>Company</h2>
          {companyLinks.map(({ label, href }) => <Link to={href} key={href}>{label}</Link>)}
          <Link to="/contact">Contact Us</Link>
        </nav>

        <div className="site-footer__column site-footer__contact-column">
          <h2>Get in touch</h2>
          <a className="site-footer__contact-item" href={businessPhone.href}>
            <Phone size={17} aria-hidden="true" /><span>{businessPhone.display}</span>
          </a>
          <a className="site-footer__contact-item" href={businessWhatsapp.href} target="_blank" rel="noreferrer">
            <WhatsAppIcon size={17} /><span>{businessWhatsapp.display}</span>
          </a>
          <a className="site-footer__contact-item" href={`mailto:${businessEmail}`}>
            <Mail size={17} aria-hidden="true" /><span>{businessEmail}</span>
          </a>
          <div className="site-footer__contact-item site-footer__address">
            <MapPin size={17} aria-hidden="true" />
            <span>{businessAddress}</span>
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
