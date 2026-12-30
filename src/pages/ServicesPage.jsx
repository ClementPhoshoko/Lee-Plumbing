import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import PageMetadata from '../components/seo/PageMetadata.jsx';
import { serviceLinks } from '../data/services.js';
import './ServicePages.css';

export default function ServicesPage() {
  return (
    <div className="service-directory section">
      <PageMetadata
        title="Plumbing & Maintenance Services | Lee Plumbing"
        description="Explore Lee Plumbing’s plumbing maintenance, water metering, materials supply, facility maintenance, construction support and procurement services."
        path="/services"
      />
      <div className="container">
        <header className="service-directory__heading">
          <p className="service-page__eyebrow">Lee Plumbing services</p>
          <h1>Plumbing, water metering and supply services</h1>
          <p>Explore the service areas Lee Plumbing provides for homes, facilities and projects. Work is considered against client requirements, capacity, qualifications and project scope.</p>
        </header>
        <div className="service-directory__grid">
          {serviceLinks.map(({ label, description, href, image, imageAlt }) => (
            <article className="service-directory__item" key={href}>
              <Link to={href}>
                <img src={image} alt={imageAlt} loading="lazy" />
                <div>
                  <h2>{label}</h2>
                  <p>{description}</p>
                  <span>View service <ArrowRight size={16} aria-hidden="true" /></span>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
