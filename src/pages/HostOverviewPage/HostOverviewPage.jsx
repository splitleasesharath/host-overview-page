import React, { useState, useEffect } from 'react';
import { Header } from '../../components/Header';
import { Footer } from '../../components/Footer';
import { Button } from '../../components/Button';
import { ListingCard, ClaimListingCard, HouseManualCard, VirtualMeetingCard } from '../../components/Card';
import { ConfirmModal } from '../../components/Modal';
import { ToastContainer } from '../../components/Toast';
import './HostOverviewPage.css';

export function HostOverviewPage() {
  const [user, setUser] = useState({
    id: '1',
    firstName: 'John',
    lastName: 'Doe',
    email: 'john@example.com'
  });

  const [toasts, setToasts] = useState([]);
  const [listingsToClaim, setListingsToClaim] = useState([]);
  const [myListings, setMyListings] = useState([]);
  const [houseManuals, setHouseManuals] = useState([]);
  const [virtualMeetings, setVirtualMeetings] = useState([]);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [itemToDelete, setItemToDelete] = useState(null);
  const [deleteType, setDeleteType] = useState(null);
  const [showHelpBanner, setShowHelpBanner] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    // Mock data - in production, this would fetch from API
    setListingsToClaim([
      {
        id: '1',
        name: 'Cozy Studio in Brooklyn',
        complete: true,
        location: { borough: 'Brooklyn' }
      }
    ]);

    setMyListings([
      {
        id: '2',
        name: 'Modern 2BR in Manhattan',
        complete: true,
        location: { borough: 'Manhattan' },
        leasesCount: 3,
        proposalsCount: 5
      },
      {
        id: '3',
        name: 'Spacious Loft in Queens',
        complete: true,
        location: { borough: 'Queens' },
        leasesCount: 1,
        proposalsCount: 2
      }
    ]);

    setHouseManuals([
      {
        id: '1',
        display: 'Brooklyn Studio Guide',
        audience: 'Guests',
        createdOn: '2025-01-15'
      }
    ]);

    setVirtualMeetings([
      {
        id: '1',
        guest: { firstName: 'Jane' },
        listing: { name: 'Modern 2BR in Manhattan' },
        bookedDate: '2025-02-01T14:00:00',
        notifications: ['Meeting scheduled for tomorrow', 'Reminder sent to guest']
      }
    ]);
  };

  const showToast = (title, message, type = 'information', duration = 3000) => {
    const id = Date.now();
    const newToast = { id, title, message, type, duration };
    setToasts(prev => [...prev, newToast]);
  };

  const removeToast = (id) => {
    setToasts(prev => prev.filter(toast => toast.id !== id));
  };

  const handleCreateNewListing = () => {
    showToast('Creating Listing', 'Redirecting to listing creation page...', 'information');
    // In production: navigate('/create-listing')
  };

  const handleImportListing = () => {
    showToast('Import Listing', 'Import listing functionality coming soon', 'information');
  };

  const handleCreateNewManual = () => {
    showToast('Creating Manual', 'Redirecting to manual creation page...', 'information');
    // In production: navigate('/create-house-manual')
  };

  const handleEditListing = (listing) => {
    showToast('Opening Listing', `Opening ${listing.name}...`, 'information');
    // In production: navigate(`/edit-listing/${listing.id}`)
  };

  const handlePreviewListing = (listing) => {
    showToast('Preview', `Previewing ${listing.name}...`, 'information');
    // In production: navigate(`/preview-listing/${listing.id}`)
  };

  const handleSeeDetails = (listing) => {
    showToast('Details', `Viewing details for ${listing.name}...`, 'information');
  };

  const handleEditManual = (manual) => {
    showToast('Opening Manual', `Opening ${manual.display}...`, 'information');
    // In production: navigate(`/edit-manual/${manual.id}`)
  };

  const handleViewVisits = (manual) => {
    showToast('Visits', `Viewing visit statistics for ${manual.display}...`, 'information');
  };

  const handleDeleteClick = (item, type) => {
    setItemToDelete(item);
    setDeleteType(type);
    setShowDeleteConfirm(true);
  };

  const handleConfirmDelete = async () => {
    try {
      // In production: await deleteAPI(itemToDelete.id, deleteType)

      if (deleteType === 'listing') {
        setMyListings(prev => prev.filter(l => l.id !== itemToDelete.id));
        showToast('Success', 'Listing deleted successfully', 'success');
      } else if (deleteType === 'claim') {
        setListingsToClaim(prev => prev.filter(l => l.id !== itemToDelete.id));
        showToast('Success', 'Listing removed successfully', 'success');
      } else if (deleteType === 'manual') {
        setHouseManuals(prev => prev.filter(m => m.id !== itemToDelete.id));
        showToast('Success', 'House manual deleted successfully', 'success');
      }

      setShowDeleteConfirm(false);
      setItemToDelete(null);
      setDeleteType(null);
    } catch (error) {
      showToast('Error', 'Failed to delete item', 'error', 5000);
    }
  };

  const handleCancelDelete = () => {
    setShowDeleteConfirm(false);
    setItemToDelete(null);
    setDeleteType(null);
  };

  return (
    <div className="page-wrapper">
      <Header
        user={user}
        notificationCount={3}
        messageCount={2}
      />

      <main className="main-content">
        <div className="container">
          {/* Welcome Section */}
          <section className="welcome-section">
            <h1 className="welcome-title">Welcome back, {user.firstName}</h1>

            {showHelpBanner && (
              <div className="help-banner">
                <span className="help-banner__icon">💡</span>
                <p className="help-banner__text">
                  Need help setting up? Ask a Specialist Co-host!
                </p>
                <button
                  className="help-banner__close"
                  onClick={() => setShowHelpBanner(false)}
                  aria-label="Dismiss help banner"
                >
                  ×
                </button>
              </div>
            )}

            <div className="action-buttons">
              <Button variant="primary" onClick={handleCreateNewListing}>
                + Create New Listing
              </Button>
              <Button variant="secondary" onClick={handleImportListing}>
                Import Listing
              </Button>
            </div>
          </section>

          {/* Listings to Claim Section */}
          {listingsToClaim.length > 0 && (
            <section className="page-section">
              <h2 className="section-heading">Listings to Claim</h2>
              <div className="listings-grid">
                {listingsToClaim.map(listing => (
                  <ClaimListingCard
                    key={listing.id}
                    listing={listing}
                    onSeeDetails={handleSeeDetails}
                    onDelete={() => handleDeleteClick(listing, 'claim')}
                  />
                ))}
              </div>
            </section>
          )}

          {/* Your Listings Section */}
          <section className="page-section">
            <h2 className="section-heading">Your Listings</h2>
            {myListings.length === 0 ? (
              <div className="empty-state">
                <p>You don't have any listings yet.</p>
                <Button variant="primary" onClick={handleCreateNewListing}>
                  Create Your First Listing
                </Button>
              </div>
            ) : (
              <div className="listings-grid">
                {myListings.map(listing => (
                  <ListingCard
                    key={listing.id}
                    listing={listing}
                    onEdit={handleEditListing}
                    onPreview={handlePreviewListing}
                    onDelete={() => handleDeleteClick(listing, 'listing')}
                  />
                ))}
              </div>
            )}
          </section>

          {/* House Manuals Section */}
          <section className="page-section">
            <div className="section-header">
              <h2 className="section-heading">House Manuals</h2>
              <Button variant="primary" onClick={handleCreateNewManual}>
                + Create New Manual
              </Button>
            </div>
            {houseManuals.length === 0 ? (
              <div className="empty-state">
                <p>You don't have any house manuals yet.</p>
              </div>
            ) : (
              <div className="manuals-grid">
                {houseManuals.map(manual => (
                  <HouseManualCard
                    key={manual.id}
                    manual={manual}
                    onEdit={handleEditManual}
                    onDelete={() => handleDeleteClick(manual, 'manual')}
                    onViewVisits={handleViewVisits}
                  />
                ))}
              </div>
            )}
          </section>

          {/* Virtual Meetings Section */}
          {virtualMeetings.length > 0 && (
            <section className="page-section">
              <h2 className="section-heading">Virtual Meetings</h2>
              <div className="meetings-grid">
                {virtualMeetings.map(meeting => (
                  <VirtualMeetingCard key={meeting.id} meeting={meeting} />
                ))}
              </div>
            </section>
          )}
        </div>
      </main>

      <Footer user={user} />

      {/* Delete Confirmation Modal */}
      <ConfirmModal
        isOpen={showDeleteConfirm}
        onClose={handleCancelDelete}
        onConfirm={handleConfirmDelete}
        title={`Delete ${deleteType === 'manual' ? 'House Manual' : 'Listing'}`}
        message={`Are you sure you want to delete ${itemToDelete?.name || itemToDelete?.display}? This action cannot be undone.`}
        confirmText="Yes"
        cancelText="No"
        variant="danger"
      />

      {/* Toast Notifications */}
      <ToastContainer toasts={toasts} removeToast={removeToast} />
    </div>
  );
}
