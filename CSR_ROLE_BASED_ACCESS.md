# CSR Role-Based Access Control Implementation

## Overview

Implemented comprehensive role-based access control for CSR (Corporate Social Responsibility) partners, following the same security model used for restaurants and admins.

## Changes Made

### 1. Database Schema Updates (`prisma/schema.prisma`)

#### Added CSR Role to UserRole Enum

```prisma
enum UserRole {
  RESTAURANT
  ADMIN
  CSR  // ✅ NEW
}
```

#### Updated User Model

```prisma
model User {
  id            String       @id @default(auto()) @map("_id") @db.ObjectId
  email         String       @unique
  role          UserRole     @default(RESTAURANT)
  restaurantId  String?      @db.ObjectId
  csrPartnerId  String?      @db.ObjectId  // ✅ NEW
  restaurant    Restaurant?  @relation(fields: [restaurantId], references: [id])
  csrPartner    CSRPartner?  @relation(fields: [csrPartnerId], references: [id])  // ✅ NEW
}
```

#### Updated CSRPartner Model

```prisma
model CSRPartner {
  id                String        @id @default(auto()) @map("_id") @db.ObjectId
  users             User[]        // ✅ NEW - Back relation to User
  // ... other fields
}
```

### 2. Authentication Updates

#### NextAuth Configuration (`src/lib/auth.ts`)

**JWT Callback - Added CSR Partner Lookup:**

```typescript
jwt: async ({ token, user }) => {
  const dbUser = await prisma.user.findUnique({
    where: { email: token.email },
    include: {
      restaurants: true,
      csrPartner: true, // ✅ NEW
    },
  });

  if (dbUser) {
    token.role = dbUser.role;
    token.restaurantId = dbUser.restaurantId;
    token.csrPartnerId = dbUser.csrPartnerId; // ✅ NEW
  }
};
```

**Session Callback - Added CSR Partner to Session:**

```typescript
session: async ({ session, token }) => {
  if (session?.user) {
    session.user.role = token.role as UserRole;
    session.user.restaurantId = token.restaurantId as string | null;
    session.user.csrPartnerId = token.csrPartnerId as string | null; // ✅ NEW
  }
  return session;
};
```

#### TypeScript Type Definitions (`next-auth.d.ts`)

```typescript
interface Session {
  user: {
    email: string;
    role: UserRole;
    restaurantId: string | null;
    csrPartnerId: string | null; // ✅ NEW
  };
}

interface JWT {
  email: string;
  role: UserRole;
  restaurantId: string | null;
  csrPartnerId: string | null; // ✅ NEW
}
```

### 3. CSR Dashboard Layout Protection (`src/app/dashboard/csr/layout.tsx`)

Added comprehensive authorization checks:

```typescript
useEffect(() => {
  if (status === "loading") return;

  // Check authentication
  if (status === "unauthenticated") {
    router.replace("/signin");
    return;
  }

  // ✅ Check if user has CSR role
  if (session?.user?.role !== "CSR") {
    router.replace("/dashboard");
    return;
  }

  // ✅ Check if CSR partner profile exists
  if (!session?.user?.csrPartnerId) {
    router.replace("/dashboard/csr/setup");
    return;
  }

  setHasProfile(true);
  setLoading(false);
}, [status, session, router]);
```

### 4. API Route Security Updates

All 5 CSR API routes updated with role-based access control:

#### Common Authorization Pattern

```typescript
// 1. Check authentication
if (!session?.user?.email) {
  return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
}

// 2. ✅ Verify user has CSR role
if (session.user.role !== "CSR") {
  return NextResponse.json({ error: "Forbidden" }, { status: 403 });
}

// 3. ✅ Verify CSR partner ID exists
if (!session.user.csrPartnerId) {
  return NextResponse.json({ error: "CSR profile not found" }, { status: 404 });
}

// 4. ✅ Query by ID instead of email (more secure)
const csrPartner = await prisma.cSRPartner.findUnique({
  where: { id: session.user.csrPartnerId },
  // ... includes
});
```

#### Updated API Routes

1. **`/api/csr/stats`** - Dashboard statistics
2. **`/api/csr/videos`** - Impact videos management
3. **`/api/csr/contributions`** - Payment history
4. **`/api/csr/report`** - Impact analytics
5. **`/api/csr/settings`** - Profile settings (GET & PUT)

### 5. Database Migration

Applied schema changes to MongoDB:

```bash
npx prisma generate  # Generate Prisma client with new schema
npx prisma db push   # Push changes to database
```

## Security Benefits

### 1. **Role-Based Access Control**

- Only users with `role: CSR` can access CSR dashboard
- Prevents unauthorized access from restaurant or admin users

### 2. **Multi-Tenancy Support**

- Each CSR user is linked to specific CSR partner via `csrPartnerId`
- Users can only access their own partner's data

### 3. **Direct ID Lookup**

- Changed from email-based lookup to ID-based lookup
- More secure and performant
- Eliminates potential email spoofing issues

### 4. **Defense in Depth**

- Authorization at layout level (redirects unauthorized users)
- Authorization at API level (returns 403 Forbidden)
- Authorization at database level (uses csrPartnerId in queries)

## User Flow

1. **User Login** → NextAuth verifies credentials
2. **JWT Token** → Includes `role: CSR` and `csrPartnerId`
3. **Session** → Contains user role and CSR partner ID
4. **Dashboard Access** → Layout checks role and csrPartnerId
5. **API Calls** → All routes verify role before data access
6. **Data Isolation** → Each API query filters by user's csrPartnerId

## Testing Checklist

- [ ] User with `role: CSR` can access CSR dashboard
- [ ] User without `role: CSR` is redirected to `/dashboard`
- [ ] User without `csrPartnerId` is redirected to `/dashboard/csr/setup`
- [ ] API returns 403 for non-CSR users
- [ ] API returns 404 for users without CSR profile
- [ ] CSR users only see their own partner's data
- [ ] All 5 CSR pages load correctly with live data
- [ ] Settings page can update CSR partner profile

## Files Modified

### Schema & Auth (4 files)

1. `prisma/schema.prisma` - Added CSR role, csrPartnerId field, relations
2. `src/lib/auth.ts` - Updated JWT and session callbacks
3. `next-auth.d.ts` - Extended Session and JWT types

### CSR Dashboard Layout (1 file)

4. `src/app/dashboard/csr/layout.tsx` - Added role verification

### API Routes (5 files)

5. `src/app/api/csr/stats/route.ts` - Dashboard stats API
6. `src/app/api/csr/videos/route.ts` - Impact videos API
7. `src/app/api/csr/contributions/route.ts` - Contributions API
8. `src/app/api/csr/report/route.ts` - Impact report API
9. `src/app/api/csr/settings/route.ts` - Settings API

**Total: 9 files modified**

## Next Steps (Optional Enhancements)

1. **CSR Setup Page** - Create `/dashboard/csr/setup` for users without csrPartnerId
2. **Admin CSR Management** - Allow admins to create and assign CSR partners to users
3. **CSR Signup Flow** - Dedicated signup flow for CSR partners
4. **Audit Logging** - Track CSR partner activities
5. **Rate Limiting** - Add rate limits to CSR API endpoints
6. **Data Export** - Allow CSR partners to export their reports

## Notes

- Schema changes successfully applied to MongoDB
- Prisma client regenerated with new types
- All API routes now use direct ID lookup for better security
- CSR dashboard is now fully protected with role-based access
- System follows same security patterns as restaurant and admin dashboards
