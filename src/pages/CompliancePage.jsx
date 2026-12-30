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
        description="Company registration identifiers and dated supplier and PIRB information for Lee Plumbing, the trading name of Netshivhazwaulu EO Holdings (Pty) Ltd."
        path="/compliance"
      />
      <div className="container">
        <header className="compliance-page__heading">
          <p className="compliance-page__eyebrow">Company information</p>
          <h1>Compliance &amp; Registration</h1>
          <p>
            Lee Plumbing is the trading name of Netshivhazwaulu EO Holdings (Pty) Ltd.
            The identifiers and status notes below are drawn from the supplied company profile.
          </p>
          <p className="compliance-page__notice">
            Supplier, tax, affidavit and professional registration statuses can change. Confirm current
            records with the relevant authority before relying on them for procurement or project work.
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
            <a className="text-link" href="https://www.pirb.co.za" target="_blank" rel="noreferrer">
              Verify with PIRB <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
          <p>
            The supplied profile records the company as active, with status confirmed on 13 November 2026
            and registration valid from 28 October 2026. Check PIRB for the current record.
          </p>
          <h3>Categories listed in the profile</h3>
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
            The supplied profile lists the business as in business and the supplier as active at the report date.
            Confirm the current CSD record before procurement or tender submission.
          </p>
          <dl className="compliance-page__facts compliance-page__facts--compact">
            <div>
              <dt>Tax status in supplied report</dt>
              <dd>Recorded as tax compliant on 21 September 2026</dd>
            </div>
            <div>
              <dt>B-BBEE information in supplied report</dt>
              <dd>Sworn affidavit recorded as active through 28 May 2027; manual verification required</dd>
            </div>
          </dl>
          <p className="compliance-page__note">
            The supplied profile does not state a B-BBEE level. The affidavit information has not been presented
            here as independently verified or as a current status.
          </p>
        </section>
      </div>
    </div>
  );
}
