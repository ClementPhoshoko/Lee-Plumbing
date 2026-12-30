import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link, Navigate, useParams } from 'react-router-dom';
import PageMetadata from '../components/seo/PageMetadata.jsx';
import { serviceLinks } from '../data/services.js';
import './ServicePages.css';

export default function ServicePage() {
  const { serviceSlug } = useParams();
  const service = serviceLinks.find(({ href }) => href.endsWith(`/${serviceSlug}`));

  if (!service) return <Navigate to="/services" replace />;

  const { label, overview, seoTitle, seoDescription, scope, image, imageAlt, href } = service;

  return (
    <article className="service-page section">
      <PageMetadata title={seoTitle} description={seoDescription} path={href} />
      <div className="container">
        <nav className="service-page__breadcrumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link><span aria-hidden="true">/</span>
          <Link to="/services">Services</Link><span aria-hidden="true">/</span>
          <span aria-current="page">{label}</span>
        </nav>
        <div className="service-page__layout">
          <div className="service-page__copy">
            <p className="service-page__eyebrow">Lee Plumbing services</p>
            <h1>{label}</h1>
            <p className="service-page__lead">{overview}</p>
            <section className="service-page__scope" aria-labelledby="service-scope-title">
              <h2 id="service-scope-title">Service scope</h2>
              <ul>
                {scope.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </section>
            <p className="service-page__note">Work is assessed against the specific requirements, availability, qualifications, registrations and scope of each project.</p>
            <Link className="button button--primary" to="/contact">
              Discuss this service <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <figure className="service-page__image">
            <img src={image} alt={imageAlt} fetchPriority="high" />
          </figure>
        </div>
        <nav className="service-page__related" aria-label="Other services">
          <h2>Explore other services</h2>
          <div>
            {serviceLinks.filter((item) => item.href !== href).map((item) => (
              <Link to={item.href} key={item.href}>{item.label}<ArrowRight size={15} aria-hidden="true" /></Link>
            ))}
          </div>
        </nav>
      </div>
    </article>
  );
}
