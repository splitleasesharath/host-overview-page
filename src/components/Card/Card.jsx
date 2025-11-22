import React from 'react';
import './Card.css';

export function Card({ children, className = '', onClick, hover = false }) {
  const classes = [
    'card',
    hover && 'card--hover',
    onClick && 'card--clickable',
    className
  ].filter(Boolean).join(' ');

  return (
    <div className={classes} onClick={onClick}>
      {children}
    </div>
  );
}

export function ListingCard({ listing, onEdit, onPreview, onDelete, isMobile = false }) {
  return (
    <Card className="listing-card" hover>
      <div className="listing-card__content">
        <div className="listing-card__header">
          <div className="listing-card__info">
            <h3 className="listing-card__name">{listing.name}</h3>
            <p className="listing-card__location">
              {listing.location?.borough || 'Location not specified'}
            </p>
            <p className="listing-card__status">
              {listing.complete ? 'Complete' : 'Draft'}
            </p>
          </div>
          <button
            className="listing-card__delete"
            onClick={(e) => {
              e.stopPropagation();
              onDelete(listing);
            }}
            aria-label="Delete listing"
          >
            🗑️
          </button>
        </div>

        <div className="listing-card__badges">
          {listing.leasesCount > 0 && (
            <div className="badge badge--leases">
              Leases: {listing.leasesCount}
            </div>
          )}
          {listing.proposalsCount > 0 && (
            <div className="badge badge--proposals">
              Proposals: {listing.proposalsCount}
            </div>
          )}
        </div>

        <div className="listing-card__actions">
          <button
            className="btn btn--primary"
            onClick={(e) => {
              e.stopPropagation();
              onEdit(listing);
            }}
          >
            Manage Listing
          </button>
          <button
            className="btn btn--secondary"
            onClick={(e) => {
              e.stopPropagation();
              onPreview(listing);
            }}
          >
            Preview
          </button>
        </div>
      </div>
    </Card>
  );
}

export function ClaimListingCard({ listing, onSeeDetails, onDelete }) {
  return (
    <Card className="claim-listing-card">
      <div className="claim-listing-card__content">
        <div className="claim-listing-card__info">
          <h3 className="claim-listing-card__name">{listing.name}</h3>
          <p className="claim-listing-card__status">
            {listing.complete ? 'Complete' : 'Incomplete'}
          </p>
          <p className="claim-listing-card__location">
            {listing.location?.borough || 'Location not specified'}
          </p>
        </div>
        <div className="claim-listing-card__actions">
          <button
            className="btn btn--action"
            onClick={() => onSeeDetails(listing)}
          >
            See Details
          </button>
          <button
            className="claim-listing-card__delete"
            onClick={() => onDelete(listing)}
            aria-label="Delete listing"
          >
            🗑️
          </button>
        </div>
      </div>
    </Card>
  );
}

export function HouseManualCard({ manual, onEdit, onDelete, onViewVisits, isMobile = false }) {
  return (
    <Card className="house-manual-card" hover>
      <div className="house-manual-card__content">
        <div className="house-manual-card__header">
          <div className="house-manual-card__info">
            <h3 className="house-manual-card__title">
              {manual.display || 'House Manual'}
            </h3>
            <p className="house-manual-card__audience">
              Audience: {manual.audience || 'Not specified'}
            </p>
            <p className="house-manual-card__date">
              Created: {new Date(manual.createdOn).toLocaleDateString()}
            </p>
          </div>
          <button
            className="house-manual-card__delete"
            onClick={(e) => {
              e.stopPropagation();
              onDelete(manual);
            }}
            aria-label="Delete house manual"
          >
            🗑️
          </button>
        </div>

        <div className="house-manual-card__actions">
          <button
            className="btn btn--primary"
            onClick={() => onEdit(manual)}
          >
            View/Edit Manual
          </button>
          <button
            className="btn btn--ghost"
            onClick={() => onViewVisits(manual)}
          >
            Visits
          </button>
        </div>
      </div>
    </Card>
  );
}

export function VirtualMeetingCard({ meeting }) {
  return (
    <Card className="virtual-meeting-card">
      <div className="virtual-meeting-card__content">
        <div className="virtual-meeting-card__header">
          <h3 className="virtual-meeting-card__guest">
            {meeting.guest?.firstName || 'Guest'}
          </h3>
          <p className="virtual-meeting-card__listing">
            {meeting.listing?.name || 'Listing'}
          </p>
        </div>

        <div className="virtual-meeting-card__info">
          <div className="virtual-meeting-card__status">
            ✓ Virtual meeting booked
          </div>
          <div className="virtual-meeting-card__date">
            {meeting.bookedDate ? new Date(meeting.bookedDate).toLocaleString() : 'Date not set'}
          </div>
        </div>

        <div className="virtual-meeting-card__notifications">
          {meeting.notifications?.map((notification, index) => (
            <div key={index} className="virtual-meeting-notification">
              {notification}
            </div>
          ))}
        </div>

        <button className="btn btn--primary">
          Respond to Virtual Meeting
        </button>
      </div>
    </Card>
  );
}
