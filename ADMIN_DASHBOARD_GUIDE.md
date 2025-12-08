# Admin Dashboard - CSR & Restaurant Payment Management

## Overview

The admin dashboard has been enhanced to manage the complete Bhamasha ecosystem:

- **CSR Partners**: Companies that provide funding
- **Restaurants**: Partners who donate surplus food
- **Payments**: Track money flow (CSR → Bhamasha → Restaurants)
- **Impact Videos**: Create videos showing impact to CSR partners

## Business Model

1. CSR companies give money to Bhamasha organization
2. Bhamasha collects waste food from restaurants
3. Bhamasha provides payments to restaurants for their contributions
4. Bhamasha creates impact videos for CSR partners showing how their funds helped people

## Database Models Added

### CSRPartner

- Company name, contact details
- Budget range and total contribution tracking
- Status (active/inactive/paused)
- Linked to impact videos and payments

### RestaurantPayment

- Tracks payments made TO restaurants
- Payment method, amount, transaction reference
- Status: pending/completed/failed
- Linked to restaurant

### CSRPayment

- Tracks payments received FROM CSR partners
- Payment method, amount, transaction reference
- Status: pending/received/failed
- Linked to CSR partner

### ImpactVideo

- Title, description, video URL, thumbnail
- Duration, people impacted, meals served
- Status: draft/published/archived
- Linked to CSR partner

## API Routes Created

### `/api/admin/csr-partners`

- GET: List all CSR partners with stats
- POST: Add new CSR partner
- PATCH: Update CSR partner status/contribution

### `/api/admin/csr-payments`

- GET: List CSR payments (optionally filter by partner)
- POST: Record new CSR contribution

### `/api/admin/restaurant-payments`

- GET: List restaurant payments (optionally filter by restaurant)
- POST: Add new restaurant payment

### `/api/admin/impact-videos`

- GET: List impact videos (optionally filter by CSR partner)
- POST: Upload new impact video
- PATCH: Update video status (publish/archive)

## Admin Dashboard Features

### Overview Tab

- Total restaurants, CSR partners
- Total CSR funds received
- Total paid to restaurants
- Available balance (CSR funds - Restaurant payments)
- Total impact videos
- Recent payments from both sides

### Restaurants Tab

- List all restaurant partners
- Show total donations, earnings, payments count
- Button to add new payment to restaurant
- View payment history per restaurant

### CSR Partners Tab

- List all CSR partners
- Show budget range, total contributed, videos count
- Button to add new CSR partner
- View contribution history

### Payments Tab

- Two columns: Restaurant Payments | CSR Contributions
- Add payment buttons for each
- View all transactions with status badges
- Transaction references and descriptions

### Impact Videos Tab

- Grid view of all impact videos
- Video thumbnail, title, CSR partner
- Meals served, people impacted stats
- Publish/View buttons
- Upload new video form

## Dialogs/Forms

### Add Restaurant Payment

- Select restaurant from dropdown
- Amount, payment date
- Payment method (bank transfer/UPI/cash/cheque)
- Transaction reference
- Description/notes

### Record CSR Contribution

- Select CSR partner from dropdown
- Amount, payment date
- Payment method (bank transfer/UPI/cheque)
- Transaction reference
- Description

### Upload Impact Video

- Select CSR partner
- Title, description
- Video URL, thumbnail URL
- Duration (seconds)
- People impacted, meals served
- Status (draft/published)

### Add CSR Partner

- Company name
- Contact person details (name, email, phone)
- City
- CSR budget range dropdown
- Initial contribution amount (optional)

## Next Steps (To Complete)

You need to restore the full admin dashboard page with all tabs. The current version only has the foundation. Here's what to do:

1. **Option A - Manual Update**: Copy the full code from `page.backup.tsx` and add the new CSR/payment tabs alongside existing onboarding/donations tabs

2. **Option B - Fresh Implementation**: Use the starter code in current `page.tsx` and add all 5 tabs:

   - Overview (stats + recent payments)
   - Restaurants (list + add payment button)
   - CSR Partners (list + add partner button)
   - Payments (two columns showing all transactions)
   - Impact Videos (grid + upload button)

3. **Test the API Routes**: Ensure all API endpoints work by:

   ```bash
   # Run the dev server
   npm run dev

   # Test in browser at /dashboard/admin
   ```

4. **Add Sample Data** (optional for testing):
   - Use the "Add CSR Partner" button to create test partners
   - Add sample CSR payments
   - Create test restaurant payments
   - Upload test impact videos

## Key Files Modified

- `prisma/schema.prisma` - Added 4 new models
- `src/app/api/admin/csr-partners/route.ts` - CSR management
- `src/app/api/admin/csr-payments/route.ts` - CSR payment tracking
- `src/app/api/admin/restaurant-payments/route.ts` - Restaurant payment tracking
- `src/app/api/admin/impact-videos/route.ts` - Impact video management
- `src/app/dashboard/admin/page.tsx` - Admin UI (foundation created, needs completion)

## Prisma Client

✅ Successfully generated with new models - ready to use!
