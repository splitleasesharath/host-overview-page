# Split Lease - Host Overview Page

A modern, responsive React application for property hosts to manage their listings, house manuals, and virtual meetings.

## Overview

The Host Overview page serves as the central dashboard for property hosts on the Split Lease platform. It provides quick access to critical hosting functions and displays personalized information including:

- **Listings Management** - View, edit, and manage property listings
- **House Manuals** - Create and manage property guides for guests
- **Virtual Meetings** - Track and respond to scheduled property viewings
- **Listings to Claim** - Claim existing listings that match your properties

## Features

### 🎨 Design System
- **Color Palette**: Custom purple brand identity with accessible color contrast
- **Typography**: DM Sans font family with responsive scaling
- **Spacing System**: 4px base unit for consistent layouts
- **Shadows & Elevation**: Subtle depth for cards and components

### 🧩 Reusable Components
- **Button** - Multiple variants (primary, secondary, action, danger, ghost)
- **Card** - Specialized cards for listings, manuals, and meetings
- **Toast Notifications** - 4 types (error, info, warning, success)
- **Modal** - Confirmation dialogs and general purpose modals
- **Header** - Fixed navigation with dropdown menus
- **Footer** - Multi-column layout with referral and import features

### 📱 Responsive Design
- **Desktop** (1200px+) - Full multi-column layouts
- **Tablet** (768px - 1199px) - Adaptive 2-column grids
- **Mobile** (<768px) - Single column, touch-friendly interfaces

### ♿ Accessibility
- WCAG AA color contrast compliance
- Keyboard navigation support
- ARIA labels for screen readers
- Focus-visible indicators
- Semantic HTML structure

## Project Structure

```
repo/
├── src/
│   ├── components/
│   │   ├── Button/           # Button component
│   │   ├── Card/             # Card components (Listing, Manual, Meeting)
│   │   ├── Footer/           # Footer with referral & import
│   │   ├── Header/           # Navigation header
│   │   ├── Modal/            # Modal & ConfirmModal
│   │   └── Toast/            # Toast notification system
│   ├── pages/
│   │   └── HostOverviewPage/ # Main page component
│   ├── styles/
│   │   ├── tokens.css        # Design tokens (colors, spacing, etc.)
│   │   └── global.css        # Global styles & resets
│   ├── App.jsx               # Root App component
│   └── main.jsx              # Application entry point
├── index.html                # HTML template
├── vite.config.js            # Vite configuration
└── package.json              # Dependencies & scripts
```

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start development server:**
   ```bash
   npm run dev
   ```

3. **Build for production:**
   ```bash
   npm run build
   ```

4. **Preview production build:**
   ```bash
   npm run preview
   ```

## Design Specifications

### Color Palette

```css
/* Primary Colors */
--color-deep-purple: #3D2661
--color-royal-purple: #4E2A84
--color-primary-brand: #250856

/* Accent Colors */
--color-primary-blue: #4E4AFF
--color-secondary-blue: #5B56FF
--color-red: #FF6B6B
--color-coral: #E74C3C
```

### Typography Scale

```css
/* Font Sizes */
--font-size-h1: 25px
--font-size-h2: 22px
--font-size-h3: 18px
--font-size-body: 14px
--font-size-small: 12px

/* Font Weights */
--font-weight-regular: 400
--font-weight-medium: 500
--font-weight-bold: 700
```

### Spacing System

```css
/* 4px base unit */
--spacing-xs: 4px
--spacing-sm: 8px
--spacing-md: 12px
--spacing-lg: 16px
--spacing-xl: 20px
--spacing-2xl: 24px
--spacing-3xl: 30px
--spacing-4xl: 40px
--spacing-5xl: 60px
```

## Workflows & Business Logic

### 1. Create New House Manual
1. User clicks "Create New Manual" button
2. Creates new manual record with host information
3. Navigates to manual editing page with new manual data

### 2. Delete House Manual
1. User clicks delete icon (desktop or mobile version)
2. Shows confirmation modal
3. If confirmed: Deletes record, refreshes list, shows success toast
4. If cancelled: Hides modal without deletion

### 3. Edit House Manual
1. User clicks "View/Edit Manual" button
2. Navigates to editing page with selected manual data
3. Page loads in edit mode with existing data

### 4. Manage Listings
1. View all complete listings for current host
2. Filter by completion status and name
3. Display lease and proposal counts
4. Enable edit, preview, and delete actions

### 5. Virtual Meetings
1. Display upcoming virtual meetings
2. Show guest name, listing name, and booked date
3. Display meeting notifications and reminders
4. Enable response actions

### 6. Toast Notifications
- Centralized notification system
- 4 types: error, information, warning, success
- Auto-dismiss with configurable duration
- Manual close option
- Progress bar indicator

## API Integration

The application is designed to integrate with a RESTful API. Mock data is currently used for demonstration.

### Expected API Endpoints

```javascript
// House Manuals
POST   /api/house-manuals           // Create new manual
GET    /api/house-manuals           // List for current user
GET    /api/house-manuals/:id       // Get single manual
PUT    /api/house-manuals/:id       // Update manual
DELETE /api/house-manuals/:id       // Delete manual

// Listings
POST   /api/listings                // Create new listing
GET    /api/listings                // List for current user
GET    /api/listings/:id            // Get single listing
PUT    /api/listings/:id            // Update listing
DELETE /api/listings/:id            // Delete listing

// Listings to Claim
GET    /api/listings/claim          // Get unclaimed listings

// Virtual Meetings
GET    /api/virtual-meetings        // Get scheduled meetings

// User
GET    /api/users/current           // Get current user data
```

## Component Usage Examples

### Button

```jsx
import { Button } from './components/Button';

<Button variant="primary" onClick={handleClick}>
  Primary Action
</Button>

<Button variant="secondary" size="small">
  Secondary Action
</Button>

<Button variant="danger" fullWidth>
  Delete
</Button>
```

### Toast Notifications

```jsx
// Show toast notification
showToast('Success', 'Item saved successfully', 'success', 3000);
showToast('Error', 'Something went wrong', 'error', 5000);
showToast('Info', 'Processing...', 'information', 2000);
```

### Modal

```jsx
import { ConfirmModal } from './components/Modal';

<ConfirmModal
  isOpen={showConfirm}
  onClose={() => setShowConfirm(false)}
  onConfirm={handleConfirm}
  title="Delete Item"
  message="Are you sure you want to delete this item?"
  confirmText="Yes"
  cancelText="No"
  variant="danger"
/>
```

### Cards

```jsx
import { ListingCard, HouseManualCard } from './components/Card';

<ListingCard
  listing={listing}
  onEdit={handleEdit}
  onPreview={handlePreview}
  onDelete={handleDelete}
/>

<HouseManualCard
  manual={manual}
  onEdit={handleEdit}
  onDelete={handleDelete}
  onViewVisits={handleViewVisits}
/>
```

## Environment Variables

Create a `.env` file in the root directory:

```env
VITE_API_BASE_URL=https://api.splitlease.com
VITE_ENV=development
```

## Browser Support

- Chrome (last 2 versions)
- Firefox (last 2 versions)
- Safari (last 2 versions)
- Edge (last 2 versions)

## Performance Optimizations

- Lazy loading for images below the fold
- CSS transforms for smooth animations
- Debounced search and filter functions
- Minimized layout shifts
- Efficient re-renders with React best practices

## Migration from Bubble

This application replicates all 39 workflows from the original Bubble implementation:

### Key Migrations:
1. ✅ **Page Load** - Data fetching on component mount
2. ✅ **CRUD Operations** - Create, read, update, delete for listings & manuals
3. ✅ **Confirmation Dialogs** - Modal-based confirmations for destructive actions
4. ✅ **Toast Notifications** - Centralized alert system with 4 types
5. ✅ **Responsive Workflows** - Separate desktop/mobile UI flows
6. ✅ **Navigation** - Data passing between routes
7. ✅ **Conditional Display** - Dynamic visibility based on data state

## Future Enhancements

- [ ] Add user authentication and authorization
- [ ] Integrate with backend API
- [ ] Add unit and integration tests
- [ ] Implement search and filter functionality
- [ ] Add pagination for large datasets
- [ ] Implement real-time updates with WebSockets
- [ ] Add drag-and-drop for photo uploads
- [ ] Implement advanced analytics dashboard
- [ ] Add multi-language support (i18n)
- [ ] Implement dark mode

## Contributing

When contributing to this project:

1. Follow the existing component structure
2. Use design tokens from `tokens.css`
3. Maintain responsive behavior for all screen sizes
4. Ensure accessibility compliance
5. Write clean, self-documenting code
6. Test across different browsers and devices

## License

ISC License - See LICENSE file for details

## Contact

For questions or support:
- **Repository**: https://github.com/splitleasesharath/host-overview-page
- **Issues**: https://github.com/splitleasesharath/host-overview-page/issues

---

Built with ❤️ by the Split Lease Team
