import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronDown, Droplets, Menu, Phone, Wrench, X } from 'lucide-react';
import logoUrl from '../../assets/lee_plumbing_logo.png';
import { businessEmail, businessPhone } from '../../data/contact.js';
import { primaryLinks, serviceLinks } from '../../data/navigation.js';

const { display: phoneDisplay, href: phoneHref } = businessPhone;

function BrandWordmark() {
  return (
    <a className="brand-wordmark" href="/" aria-label="Lee Plumbing home">
      <img src={logoUrl} alt="" />
    </a>
  );
}

function MegaMenu({ onClose }) {
  return (
    <div className="mega-menu" id="services-mega-menu" aria-label="Services menu">
      <div className="mega-menu__inner">
        <section className="mega-menu__intro" aria-labelledby="mega-menu-title">
          <span className="mega-menu__eyebrow">What we do</span>
          <h2 id="mega-menu-title">Services</h2>
          <p>
            Plumbing, water metering, materials supply and maintenance support
            for your requirements.
          </p>
          <a className="text-link" href="/services" onClick={onClose}>
            Explore all services <ArrowRight size={16} aria-hidden="true" />
          </a>
        </section>

        <nav className="mega-menu__links" aria-label="Service categories">
          {serviceLinks.map(({ label, description, href, Icon }) => (
            <a className="mega-link" href={href} key={href} onClick={onClose}>
              <span className="mega-link__icon"><Icon size={19} strokeWidth={1.8} aria-hidden="true" /></span>
              <span className="mega-link__copy">
                <span className="mega-link__title">{label}</span>
                <span className="mega-link__description">{description}</span>
              </span>
              <ArrowRight className="mega-link__arrow" size={16} aria-hidden="true" />
            </a>
          ))}
        </nav>

        <aside className="mega-menu__contact" aria-label="Contact Lee Plumbing">
          <Droplets className="mega-menu__contact-icon" size={22} strokeWidth={1.7} aria-hidden="true" />
          <span className="mega-menu__eyebrow">Talk through your requirements</span>
          <a className="mega-menu__phone" href={phoneHref}>{phoneDisplay}</a>
          <a className="button button--primary" href="/contact" onClick={onClose}>
            Request a quote <ArrowRight size={16} aria-hidden="true" />
          </a>
        </aside>
      </div>
    </div>
  );
}

function MobileNavigation({ expanded, onToggleServices, onClose }) {
  return (
    <div className="mobile-navigation" id="mobile-navigation">
      <nav className="mobile-navigation__links" aria-label="Main navigation">
        <a href="/" onClick={onClose}>Home</a>
        <a href="/about" onClick={onClose}>About Us</a>
        <button
          className="mobile-navigation__accordion-trigger"
          type="button"
          aria-expanded={expanded}
          aria-controls="mobile-service-links"
          onClick={onToggleServices}
        >
          Services <ChevronDown size={17} className={expanded ? 'is-rotated' : ''} aria-hidden="true" />
        </button>
        {expanded && (
          <div className="mobile-navigation__service-links" id="mobile-service-links">
            <a href="/services" onClick={onClose}>All services</a>
            {serviceLinks.map(({ label, href }) => (
              <a href={href} key={href} onClick={onClose}>{label}</a>
            ))}
          </div>
        )}
        <a href="/sectors" onClick={onClose}>Who We Serve</a>
        <a href="/compliance" onClick={onClose}>Compliance & Registration</a>
        <a href="/contact" onClick={onClose}>Contact Us</a>
      </nav>
      <div className="mobile-navigation__contact">
        <span>Speak with Lee Plumbing</span>
        <a className="mobile-navigation__phone" href={phoneHref}>{phoneDisplay}</a>
        <a className="button button--primary" href="/contact" onClick={onClose}>
          Request a quote <ArrowRight size={16} aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}

export default function SiteHeader() {
  const [openMenu, setOpenMenu] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesExpanded, setMobileServicesExpanded] = useState(false);
  const headerRef = useRef(null);
  const closeMenus = () => {
    setOpenMenu(null);
    setMobileOpen(false);
    setMobileServicesExpanded(false);
  };

  useEffect(() => {
    function handlePointerDown(event) {
      if (!headerRef.current?.contains(event.target)) closeMenus();
    }
    function handleKeyDown(event) {
      if (event.key === 'Escape') closeMenus();
    }
    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return (
    <header className="site-header" ref={headerRef}>
      <div className="utility-bar">
        <div className="utility-bar__inner">
          <p className="utility-bar__message">Plumbing, metering &amp; maintenance support</p>
          <a className="utility-bar__quote" href="/contact">
            Request a quote <ArrowRight size={15} aria-hidden="true" />
          </a>
          <div className="utility-bar__right">
            <a className="utility-bar__detail utility-bar__email" href={`mailto:${businessEmail}`}>{businessEmail}</a>
            <a className="utility-bar__contact" href="/contact">Contact Us</a>
          </div>
        </div>
      </div>

      <div
        className="primary-navigation"
        onMouseLeave={() => setOpenMenu(null)}
      >
        <div className="primary-navigation__inner">
          <BrandWordmark />

          <nav className="desktop-navigation" aria-label="Main navigation">
            {primaryLinks.slice(0, 2).map(({ label, href, Icon }) => (
              <a className="desktop-navigation__link" href={href} key={href}
                onMouseEnter={() => setOpenMenu(null)}>
                <Icon className="desktop-navigation__icon" size={15} strokeWidth={1.8} aria-hidden="true" />
                {label}
              </a>
            ))}
            <button
              className={`desktop-navigation__link desktop-navigation__trigger ${openMenu === 'services' ? 'is-active' : ''}`}
              type="button"
              aria-expanded={openMenu === 'services'}
              aria-controls="services-mega-menu"
              onMouseEnter={() => setOpenMenu('services')}
              onFocus={() => setOpenMenu('services')}
              onClick={() => setOpenMenu('services')}
            >
              <Wrench className="desktop-navigation__icon" size={15} strokeWidth={1.8} aria-hidden="true" />
              Services <ChevronDown size={15} className={openMenu === 'services' ? 'is-rotated' : ''} aria-hidden="true" />
            </button>
            {primaryLinks.slice(2).map(({ label, href, Icon }) => (
              <a className="desktop-navigation__link" href={href} key={href}
                onMouseEnter={() => setOpenMenu(null)}>
                <Icon className="desktop-navigation__icon" size={15} strokeWidth={1.8} aria-hidden="true" />
                {label}
              </a>
            ))}
          </nav>

          <a className="primary-navigation__call" href={phoneHref}>
            <span className="primary-navigation__call-label">Call us</span>
            <span className="primary-navigation__call-number">
              <Phone size={16} strokeWidth={2} aria-hidden="true" />
              {phoneDisplay}
            </span>
          </a>

          <button
            className="mobile-menu-toggle"
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMobileOpen((open) => !open)}
          >
            {mobileOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>

        <div className={`mega-menu-shell ${openMenu === 'services' ? 'is-open' : ''}`}
          aria-hidden={openMenu !== 'services'} inert={openMenu !== 'services'}>
          <MegaMenu onClose={closeMenus} />
        </div>

        <div hidden={!mobileOpen} aria-hidden={!mobileOpen} inert={!mobileOpen}>
          <MobileNavigation
            expanded={mobileServicesExpanded}
            onToggleServices={() => setMobileServicesExpanded((expanded) => !expanded)}
            onClose={closeMenus}
          />
        </div>
      </div>
    </header>
  );
}
