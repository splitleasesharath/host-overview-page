import React, { useState } from 'react';
import './Header.css';

export function Header({ user, notificationCount = 0, messageCount = 0 }) {
  const [showHostMenu, setShowHostMenu] = useState(false);
  const [showStayMenu, setShowStayMenu] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  return (
    <header className="header">
      <div className="header__container">
        <div className="header__left">
          <a href="/" className="header__logo">
            Split Lease
          </a>

          <nav className="header__nav header__nav--desktop">
            <button
              className="header__nav-icon"
              aria-label="Navigation menu"
            >
              ☰
            </button>

            <div
              className="header__dropdown"
              onMouseEnter={() => setShowHostMenu(true)}
              onMouseLeave={() => setShowHostMenu(false)}
            >
              <button className="header__nav-link">
                Host with Us
                <span className="header__chevron">▾</span>
              </button>
              {showHostMenu && (
                <div className="header__dropdown-menu">
                  <a href="/list-property" className="header__dropdown-item">
                    List Property Now
                  </a>
                  <a href="/how-to-list" className="header__dropdown-item">
                    How to List
                  </a>
                  <a href="/legal" className="header__dropdown-item">
                    Legal Section
                  </a>
                  <a href="/guarantees" className="header__dropdown-item">
                    Guarantees
                  </a>
                </div>
              )}
            </div>

            <div
              className="header__dropdown"
              onMouseEnter={() => setShowStayMenu(true)}
              onMouseLeave={() => setShowStayMenu(false)}
            >
              <button className="header__nav-link">
                Stay with Us
                <span className="header__chevron">▾</span>
              </button>
              {showStayMenu && (
                <div className="header__dropdown-menu">
                  <a href="/about-booking" className="header__dropdown-item">
                    About Booking
                  </a>
                  <a href="/explore" className="header__dropdown-item">
                    Explore Split Leases
                  </a>
                  <a href="/success-stories" className="header__dropdown-item">
                    Success Stories
                  </a>
                  <a href="/speak-to-agent" className="header__dropdown-item">
                    Speak to an Agent
                  </a>
                </div>
              )}
            </div>
          </nav>
        </div>

        <div className="header__right">
          <button className="header__icon-button" aria-label="Notifications">
            <span className="header__icon">🔔</span>
            {notificationCount > 0 && (
              <span className="header__badge">{notificationCount}</span>
            )}
          </button>

          <button className="header__icon-button" aria-label="Messages">
            <span className="header__icon">✉️</span>
            {messageCount > 0 && (
              <span className="header__badge">{messageCount}</span>
            )}
          </button>

          <button className="header__explore-btn btn btn--secondary">
            Explore Rentals
          </button>

          <button className="header__profile" aria-label="User profile">
            <span className="header__profile-avatar">
              {user?.firstName?.charAt(0) || 'U'}
            </span>
          </button>

          <button
            className="header__mobile-toggle"
            onClick={() => setShowMobileMenu(!showMobileMenu)}
            aria-label="Toggle mobile menu"
          >
            ☰
          </button>
        </div>
      </div>

      {showMobileMenu && (
        <div className="header__mobile-menu">
          <div className="header__mobile-section">
            <h3 className="header__mobile-title">Host with Us</h3>
            <a href="/list-property" className="header__mobile-link">List Property Now</a>
            <a href="/how-to-list" className="header__mobile-link">How to List</a>
            <a href="/legal" className="header__mobile-link">Legal Section</a>
            <a href="/guarantees" className="header__mobile-link">Guarantees</a>
          </div>

          <div className="header__mobile-section">
            <h3 className="header__mobile-title">Stay with Us</h3>
            <a href="/about-booking" className="header__mobile-link">About Booking</a>
            <a href="/explore" className="header__mobile-link">Explore Split Leases</a>
            <a href="/success-stories" className="header__mobile-link">Success Stories</a>
            <a href="/speak-to-agent" className="header__mobile-link">Speak to an Agent</a>
          </div>

          <button className="btn btn--secondary header__mobile-explore">
            Explore Rentals
          </button>
        </div>
      )}
    </header>
  );
}
