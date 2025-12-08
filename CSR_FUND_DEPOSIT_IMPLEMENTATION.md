# CSR Fund Deposit Feature - Implementation Summary

## Overview

Implemented a complete fund deposit system for CSR (Corporate Social Responsibility) partners, allowing them to add funds to their account which can later be distributed to restaurants by admins.

## Business Model

- **CSR Partners**: Corporate donors (revenue >10cr) who deposit funds into Bhamasha
- **Admin**: Distributes CSR funds to restaurants based on food donations
- **Fund Flow**: CSR deposits → Available Balance → Admin distributes → Total Distributed

## Schema Changes

### CSRPartner Model

**Removed:**

- `contributionAmount` - Single amount field

**Added:**

- `availableBalance` (Float, default: 0) - Current available funds
- `totalDeposited` (Float, default: 0) - All-time total deposits
- `totalDistributed` (Float, default: 0) - All-time funds distributed to restaurants

### CSRPayment Model

**Added:**

- `paymentType` (String, default: "deposit") - Type of payment: "deposit" or "withdrawal"

**Updated:**

- `status` values - Changed from "pending, received, failed" to "pending, completed, failed"

## Implemented Features

### 1. Database Migration ✅

- Generated Prisma client with new schema
- Pushed schema changes to MongoDB
- Status: **Complete and verified**

### 2. Add Funds UI ✅

**File**: `src/app/dashboard/csr/contributions/page.tsx`

**Features:**

- "Add Funds" button in header
- Dialog modal with form containing:
  - Amount input (required, number)
  - Payment method dropdown (Bank Transfer, UPI, Cheque, Cash, Online Payment)
  - Transaction reference (required)
  - Description/notes (optional)
- Form validation and loading states
- Success/error toast notifications using Sonner
- Automatic form reset and data refresh

**Updated Stats Cards:**

- Available Balance (primary metric)
- Total Deposited (lifetime deposits)
- Distributed (funds given to restaurants)
- This Month (current month deposits)

### 3. Add Funds API ✅

**File**: `src/app/api/csr/add-funds/route.ts`

**Features:**

- POST endpoint for fund deposits
- Authentication & authorization checks (CSR role required)
- Validates:
  - Amount > 0
  - Payment method provided
  - Transaction reference provided
  - CSR partner ID exists
- **Prisma Transaction** (atomic operation):
  1. Creates CSRPayment record (paymentType="deposit", status="completed")
  2. Updates CSRPartner:
     - Increments `availableBalance` by deposit amount
     - Increments `totalDeposited` by deposit amount
- Returns success with payment record and new balance

### 4. Updated APIs ✅

#### Contributions API (`/api/csr/contributions`)

- Filter payments by `status="completed"` AND `paymentType="deposit"`
- Return stats from CSRPartner fields (totalDeposited, availableBalance, totalDistributed)
- Calculate this month's deposits correctly

#### Stats API (`/api/csr/stats`)

- Updated payment filter: `status="completed"` AND `paymentType="deposit"`
- Return new balance fields: availableBalance, totalDistributed
- Use `totalDeposited` instead of `contributionAmount`

#### CSR Dashboard Page (`/dashboard/csr`)

- Updated stats type with new balance fields
- Display available balance, total deposited, distributed amounts

## Technical Details

### Transaction Safety

```typescript
await prisma.$transaction([
  prisma.cSRPayment.create({
    /* payment record */
  }),
  prisma.cSRPartner.update({
    data: {
      availableBalance: { increment: amount },
      totalDeposited: { increment: amount },
    },
  }),
]);
```

### Toast Integration

- Fixed missing `useToast` hook error
- Now using **Sonner** toast library (already configured in layout)
- API: `toast.success()` and `toast.error()`

## Files Modified

### Schema

1. `prisma/schema.prisma` - Added balance tracking fields

### API Routes

2. `src/app/api/csr/add-funds/route.ts` - NEW: Deposit endpoint
3. `src/app/api/csr/contributions/route.ts` - Updated to use new fields
4. `src/app/api/csr/stats/route.ts` - Updated to return balance fields

### Frontend Pages

5. `src/app/dashboard/csr/contributions/page.tsx` - Add Funds UI
6. `src/app/dashboard/csr/page.tsx` - Updated dashboard stats

## Testing Checklist

### Manual Testing

- [x] Prisma migration successful
- [ ] CSR can access contributions page
- [ ] "Add Funds" button opens dialog
- [ ] Form validation works (required fields)
- [ ] Successful deposit shows success toast
- [ ] Stats cards update after deposit
- [ ] Payment appears in history table
- [ ] Available balance increases correctly
- [ ] Total deposited increases correctly

### Edge Cases to Test

- [ ] Deposit with zero/negative amount (should fail validation)
- [ ] Deposit without transaction ref (should fail validation)
- [ ] Deposit without CSR partner profile (should fail gracefully)
- [ ] Multiple rapid deposits (transaction safety)
- [ ] Very large amounts (number overflow)

## Next Steps (Pending Implementation)

### Admin Side - Distribute Funds

1. **Create Distribution API**

   - Endpoint: `/api/admin/distribute-funds`
   - Functionality:
     - Select CSR partner (funding source)
     - Select restaurant (recipient)
     - Enter amount to distribute
     - Validate: amount ≤ CSR availableBalance
     - Create RestaurantPayment record
     - Create CSRPayment record (paymentType="withdrawal")
     - Update CSR: decrease availableBalance, increase totalDistributed
     - Update Restaurant payment tracking

2. **Add Distribution UI**
   - Admin page to distribute funds
   - Dropdown to select CSR partner (show available balance)
   - Dropdown to select restaurant
   - Amount input with max validation
   - Notes/description field
   - Show distribution history (which CSR funded which restaurant)

### Impact Video Management

3. **Admin Upload Impact Videos**
   - Create admin interface to upload videos/photos
   - Link videos to specific CSR partners
   - Fields: title, description, video URL, thumbnail, people impacted, meals served
   - CSR partners see only their videos on `/dashboard/csr/impact`

### CSR Profile Setup

4. **Setup Page** (`/dashboard/csr/setup`)
   - Form to create CSRPartner record
   - Fields: Company name, contact info, city, budget range
   - Link to user account (set csrPartnerId)
   - Redirect from layout when csrPartnerId is null

### Cleanup

5. **Remove Report Page**
   - Delete `/dashboard/csr/report` directory
   - Already removed from navigation

## Database Schema Reference

### CSRPartner

```prisma
model CSRPartner {
  id                  String           @id @default(auto()) @map("_id") @db.ObjectId
  companyName         String
  contactPersonName   String
  contactEmail        String           @unique
  contactPhone        String?
  city                String?
  csrBudgetRange      String?
  availableBalance    Float            @default(0)    // NEW
  totalDeposited      Float            @default(0)    // NEW
  totalDistributed    Float            @default(0)    // NEW
  status              String           @default("pending")
  createdAt           DateTime         @default(now())
  updatedAt           DateTime         @updatedAt

  impactVideos        ImpactVideo[]
  payments            CSRPayment[]
  users               User[]
}
```

### CSRPayment

```prisma
model CSRPayment {
  id              String       @id @default(auto()) @map("_id") @db.ObjectId
  amount          Float
  paymentDate     DateTime     @default(now())
  paymentMethod   String
  transactionRef  String?
  description     String?
  status          String       @default("pending")
  paymentType     String       @default("deposit")    // NEW: "deposit" or "withdrawal"
  createdAt       DateTime     @default(now())
  updatedAt       DateTime     @updatedAt

  csrPartnerId    String       @db.ObjectId
  csrPartner      CSRPartner   @relation(fields: [csrPartnerId], references: [id], onDelete: Cascade)
}
```

## Security Considerations

- ✅ Session-based authentication
- ✅ Role verification (CSR role required)
- ✅ CSR partner ID validation
- ✅ Amount validation (must be positive)
- ✅ Transaction atomicity (Prisma transaction)
- ✅ Input sanitization (Zod validation)
- ⚠️ TODO: Rate limiting for deposit endpoint
- ⚠️ TODO: Audit log for all financial transactions

## API Documentation

### POST /api/csr/add-funds

**Request Body:**

```json
{
  "amount": 50000,
  "paymentMethod": "bank_transfer",
  "transactionRef": "TXN123456789",
  "description": "Q4 CSR fund deposit"
}
```

**Response (Success):**

```json
{
  "success": true,
  "payment": {
    "id": "...",
    "amount": 50000,
    "paymentDate": "2024-01-15T10:30:00Z",
    "paymentMethod": "bank_transfer",
    "transactionRef": "TXN123456789",
    "status": "completed",
    "paymentType": "deposit"
  },
  "newBalance": 150000
}
```

**Response (Error):**

```json
{
  "error": "Amount must be greater than 0"
}
```

---

## Status: ✅ COMPLETE AND READY FOR TESTING

All code changes implemented successfully. Database migrated. System ready for manual testing of the Add Funds feature.
