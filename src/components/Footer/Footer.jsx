import React, { useState } from 'react';
import './Footer.css';

export function Footer({ user }) {
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [importUrl, setImportUrl] = useState('');
  const [importEmail, setImportEmail] = useState('');

  const handleReferralSubmit = (e) => {
    e.preventDefault();
    console.log('Referral submitted:', { email, phone });
  };

  const handleImportSubmit = (e) => {
    e.preventDefault();
    console.log('Import listing:', { importUrl, importEmail });
  };

  return (
    <footer className="footer">
      <div className="footer__container">
        <div className="footer__columns">
          <div className="footer__column">
            <h3 className="footer__heading">For Hosts</h3>
            <nav className="footer__nav">
              <a href="/list-property" className="footer__link">List Property Now</a>
              <a href="/how-to-list" className="footer__link">How to List</a>
              <a href="/legal" className="footer__link">Legal Section</a>
              <a href="/guarantees" className="footer__link">Guarantees</a>
              <a href="/house-manual" className="footer__link">Free House Manual</a>
              <a href="/faq-hosts" className="footer__link">View FAQ</a>
            </nav>
          </div>

          <div className="footer__column">
            <h3 className="footer__heading">For Guests</h3>
            <nav className="footer__nav">
              <a href="/about-booking" className="footer__link">About Booking</a>
              <a href="/explore" className="footer__link">Explore Split Leases</a>
              <a href="/success-stories" className="footer__link">Success Stories</a>
              <a href="/speak-to-agent" className="footer__link">Speak to an Agent</a>
              <a href="/faq-guests" className="footer__link">View FAQ</a>
            </nav>
          </div>

          <div className="footer__column">
            <h3 className="footer__heading">Company</h3>
            <nav className="footer__nav">
              <a href="/about-periodic" className="footer__link">About Periodic Tenancy</a>
              <a href="/about-team" className="footer__link">About the Team</a>
              <a href="/careers" className="footer__link">Careers at Split Lease</a>
              <a href="/blog" className="footer__link">View Blog</a>
            </nav>
            <button className="footer__emergency-btn">
              Emergency assistance
            </button>
          </div>

          <div className="footer__column footer__column--wide">
            <h3 className="footer__heading">Refer a friend</h3>
            <p className="footer__referral-text">You get $50 and they get $50 too!</p>

            <form onSubmit={handleReferralSubmit} className="footer__form">
              <input
                type="email"
                placeholder="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="footer__input"
              />
              <input
                type="tel"
                placeholder="Phone number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="footer__input"
              />
              <button type="submit" className="btn btn--secondary footer__submit">
                Send Referral
              </button>
            </form>

            <div className="footer__referral-link">
              <label className="footer__label">Your referral link:</label>
              <input
                type="text"
                value={`https://splitlease.com/ref/${user?.id || 'user-id'}`}
                readOnly
                className="footer__input footer__input--readonly"
              />
            </div>

            <div className="footer__import">
              <h4 className="footer__subheading">Import your listing from...</h4>
              <form onSubmit={handleImportSubmit} className="footer__form">
                <input
                  type="url"
                  placeholder="Listing URL"
                  value={importUrl}
                  onChange={(e) => setImportUrl(e.target.value)}
                  className="footer__input"
                />
                <input
                  type="email"
                  placeholder="Your email"
                  value={importEmail}
                  onChange={(e) => setImportEmail(e.target.value)}
                  className="footer__input"
                />
                <button type="submit" className="btn btn--secondary footer__submit">
                  Import Listing
                </button>
              </form>
            </div>
          </div>
        </div>

        <div className="footer__bottom">
          <p className="footer__copyright">
            © {new Date().getFullYear()} Split Lease. All rights reserved.
          </p>
          <div className="footer__legal">
            <a href="/privacy" className="footer__legal-link">Privacy Policy</a>
            <a href="/terms" className="footer__legal-link">Terms of Service</a>
            <a href="/cookies" className="footer__legal-link">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
