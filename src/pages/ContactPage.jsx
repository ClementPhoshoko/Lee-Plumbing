import React, { useLayoutEffect, useRef, useState } from 'react';
import { ArrowRight, Mail, MapPin, Phone } from 'lucide-react';
import WhatsAppIcon from '../components/icons/WhatsAppIcon.jsx';
import PageMetadata from '../components/seo/PageMetadata.jsx';
import CustomSelectField from '../components/forms/CustomSelectField.jsx';
import FormField from '../components/forms/FormField.jsx';
import { businessAddress, businessEmail, businessPhone, businessWhatsapp } from '../data/contact.js';
import { serviceLinks } from '../data/services.js';
import meterImage from '../assets/services/meters.jpg';
import './ContactPage.css';

const serviceOptions = [
  ...serviceLinks.map(({ label }) => ({ label, value: label })),
  { label: 'Not sure yet', value: 'Not sure yet' },
];

function useContactScrollReveal() {
  useLayoutEffect(() => {
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const elements = document.querySelectorAll('.contact-page [data-scroll-reveal]');
    if (!elements.length) return undefined;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -8% 0px' });

    document.documentElement.classList.add('contact-motion-ready');
    elements.forEach((element) => observer.observe(element));

    return () => {
      observer.disconnect();
      document.documentElement.classList.remove('contact-motion-ready');
      elements.forEach((element) => element.classList.remove('is-visible'));
    };
  }, []);
}

function ContactForm() {
  const [service, setService] = useState('');
  const [serviceError, setServiceError] = useState(false);
  const [submissionState, setSubmissionState] = useState('idle');
  const [submissionDiagnostic, setSubmissionDiagnostic] = useState('');
  const serviceFieldRef = useRef(null);

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    if (!service) {
      setServiceError(true);
      serviceFieldRef.current?.focus();
      return;
    }
    const values = new FormData(form);
    setSubmissionDiagnostic('');
    setSubmissionState('sending');
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: values.get('name'),
          organisation: values.get('organisation'),
          email: values.get('email'),
          phone: values.get('phone'),
          service,
          message: values.get('message'),
          website: values.get('website'),
        }),
      });
      if (!response.ok) {
        const result = await response.json().catch(() => ({}));
        setSubmissionDiagnostic(result.diagnostic || '');
        throw new Error('Contact submission failed');
      }
      form.reset();
      setService('');
      setServiceError(false);
      setSubmissionState('success');
    } catch {
      setSubmissionState('error');
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="contact-form__fields">
        <div className="contact-form__honeypot" aria-hidden="true">
          <label htmlFor="contact-website">Leave this field empty</label>
          <input autoComplete="off" id="contact-website" name="website" tabIndex={-1} />
        </div>
        <FormField id="contact-name" label="Your name">
          <input autoComplete="name" id="contact-name" name="name" required />
        </FormField>
        <FormField id="contact-organisation" label="Organisation (optional)">
          <input autoComplete="organization" id="contact-organisation" name="organisation" />
        </FormField>
        <FormField id="contact-email" label="Email address">
          <input autoComplete="email" id="contact-email" name="email" type="email" required />
        </FormField>
        <FormField id="contact-phone" label="Phone number (optional)">
          <input autoComplete="tel" id="contact-phone" name="phone" type="tel" />
        </FormField>
        <CustomSelectField
          ref={serviceFieldRef}
          id="contact-service"
          label="What do you need help with?"
          className="contact-form__field--wide"
          name="service"
          options={serviceOptions}
          placeholder="Select a service"
          value={service}
          error={serviceError}
          onChange={(value) => {
            setService(value);
            setServiceError(false);
          }}
        />
        <FormField id="contact-message" label="Tell us a little about your requirements" className="contact-form__field--wide">
          <textarea id="contact-message" name="message" rows="5" minLength="10" maxLength="2000" required />
        </FormField>
      </div>
      <div className="contact-form__submit-row">
        <button className="button button--primary" type="submit" disabled={submissionState === 'sending'}>
          {submissionState === 'sending' ? 'Sending…' : 'Send enquiry'}
          {submissionState !== 'sending' && <ArrowRight size={17} aria-hidden="true" />}
        </button>
        {submissionState === 'success' && (
          <p className="contact-form__status contact-form__status--success" role="status">
            Thank you. Your enquiry has been sent to Lee Plumbing.
          </p>
        )}
        {submissionState === 'error' && (
          <div className="contact-form__status contact-form__status--error" role="alert">
            We couldn’t send your enquiry right now. Please try again or email {businessEmail}.
            {import.meta.env.DEV && submissionDiagnostic && <p>{submissionDiagnostic}</p>}
          </div>
        )}
      </div>
      <p className="contact-form__privacy">
        We’ll use these details to respond to your enquiry. Please don’t include passwords, banking details or identity documents.
      </p>
    </form>
  );
}

export default function ContactPage() {
  useContactScrollReveal();

  return (
    <div className="contact-page section">
      <PageMetadata
        title="Contact Lee Plumbing | Request a Quote"
        description="Contact Lee Plumbing for plumbing maintenance, water metering, materials supply and project enquiries."
        path="/contact"
      />
      <div className="container">
        <header className="contact-page__heading" data-scroll-reveal>
          <p className="contact-page__eyebrow">Contact Lee Plumbing</p>
          <h1>Tell us what you need.</h1>
          <p>Share a few details about your plumbing, metering, maintenance or supply requirement and we’ll get back to you.</p>
        </header>

        <div className="contact-page__layout">
          <section className="contact-page__information" data-scroll-reveal aria-labelledby="contact-information-title">
            <h2 id="contact-information-title">Talk to our team</h2>
            <p>Call or email directly, or send an enquiry using the form.</p>
            <address className="contact-page__methods">
              <a href={businessPhone.href}>
                <Phone size={19} aria-hidden="true" />
                <span><strong>Call us</strong><span>{businessPhone.display}</span></span>
              </a>
              <a href={businessWhatsapp.href} target="_blank" rel="noreferrer">
                <WhatsAppIcon size={19} />
                <span><strong>WhatsApp</strong><span>{businessWhatsapp.display}</span></span>
              </a>
              <a href={`mailto:${businessEmail}`}>
                <Mail size={19} aria-hidden="true" />
                <span><strong>Email us</strong><span>{businessEmail}</span></span>
              </a>
              <div>
                <MapPin size={19} aria-hidden="true" />
                <span><strong>Business address</strong><span>{businessAddress}</span></span>
              </div>
            </address>
            <figure className="contact-page__image">
              <img src={meterImage} alt="Water meters and pipe connections" loading="lazy" />
              <figcaption>Plumbing and water-metering enquiries welcome.</figcaption>
            </figure>
          </section>

          <section className="contact-page__form-section" data-scroll-reveal aria-labelledby="contact-form-title">
            <div className="contact-page__form-heading">
              <p className="contact-page__eyebrow">Request a quote</p>
              <h2 id="contact-form-title">Send an enquiry</h2>
              <p>Fields marked as required help us understand and respond to your request.</p>
            </div>
            <ContactForm />
          </section>
        </div>
      </div>
    </div>
  );
}
