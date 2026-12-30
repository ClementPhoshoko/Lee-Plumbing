import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import PageMetadata from '../components/seo/PageMetadata.jsx';
import './CompliancePage.css';

const companyRecords = [
  { label: 'Registered company', value: 'Netshivhazwaulu EO Holdings (Pty) Ltd' },
  { label: 'CIPC registration number', value: '2018/534221/07' },
  { label: 'CSD supplier number', value: 'MAAA0710652' },
  { label: 'PIRB company ID', value: '76206' },
];

const pirbCategories = [
  'Above Ground Drainage',
  'Below Ground Drainage',
  'Rain Water Drainage',
  'Cold Water',
  'Hot Water',
];

export default function CompliancePage() {
  return (
    <div className="compliance-page section">
      <PageMetadata
        title="Compliance & Registration | Lee Plumbing"
        description="Company registration identifiers and supplier information for Lee Plumbing, the trading name of Netshivhazwaulu EO Holdings (Pty) Ltd."
        path="/compliance"
      />
      <div className="container">
        <header className="compliance-page__heading">
          <p className="compliance-page__eyebrow">Company information</p>
          <h1>Compliance &amp; Registration</h1>
          <p>
            Lee Plumbing is the trading name of Netshivhazwaulu EO Holdings (Pty) Ltd.
            Company and supplier details are provided here for client and procurement enquiries.
          </p>
        </header>

        <section className="compliance-page__section" aria-labelledby="compliance-company-title">
          <h2 id="compliance-company-title">Company registrations</h2>
          <dl className="compliance-page__facts">
            {companyRecords.map(({ label, value }) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="compliance-page__section" aria-labelledby="compliance-pirb-title">
          <div className="compliance-page__section-heading">
            <div>
              <p className="compliance-page__eyebrow">Plumbing industry registration</p>
              <h2 id="compliance-pirb-title">PIRB</h2>
            </div>
            <a className="text-link" href="https://www.pirb.co.za/find-a-registered-plumber/" target="_blank" rel="noreferrer">
              Check the PIRB company listing <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
          <p>
            Our PIRB company ID is 76206. The registration categories include:
          </p>
          <ul className="compliance-page__categories">
            {pirbCategories.map((category) => <li key={category}>{category}</li>)}
          </ul>
          <p className="compliance-page__note">
            Regulated or specialised work is carried out by appropriately qualified and registered personnel.
            Plumbing Certificates of Compliance are issued by an appropriately authorised practitioner.
          </p>
        </section>

        <section className="compliance-page__section" aria-labelledby="compliance-csd-title">
          <p className="compliance-page__eyebrow">Supplier information</p>
          <h2 id="compliance-csd-title">Central Supplier Database (CSD)</h2>
          <p>
            Our CSD supplier number is MAAA0710652. For current CSD, tax or B-BBEE supporting documents,
            please contact our team.
          </p>
        </section>
      </div>
    </div>
  );
}
