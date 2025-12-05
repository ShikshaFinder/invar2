# Role-Based Authentication System

## Overview

This system implements a secure, role-based authentication workflow with two distinct user types:

- **RESTAURANT**: Restaurant owners who manage food donations
- **ADMIN**: Platform administrators who oversee operations

## Architecture

### 1. User Signup Flow

#### Restaurant Owner Journey

```
1. User visits /signup
2. Selects "Restaurant Owner" role
3. Enters email, password, optional name
4. Account created with role=RESTAURANT
5. Email verification sent
6. User signs in
7. Redirected to /dashboard/restaurant/setup
8. Completes restaurant profile (name, phone, city, address)
9. Restaurant record created in database
10. Access granted to full restaurant dashboard
```

#### Admin Journey

```
1. User visits /signup
2. Selects "Administrator" role
3. Enters email, password, optional name
4. Account created with role=ADMIN
5. Email verification sent
6. User signs in
7. Direct access to /dashboard/admin
8. No restaurant profile needed
```

### 2. Authentication Flow

**Session Structure:**

```typescript
session.user {
  id: string
  email: string
  name?: string
  role: "RESTAURANT" | "ADMIN"
  restaurantId?: string  // Only for RESTAURANT role
}
```

**JWT Token:**

```typescript
token {
  id: string
  role: "RESTAURANT" | "ADMIN"
  restaurantId?: string  // Only for RESTAURANT role
}
```

### 3. Route Protection

#### Middleware (`middleware.ts`)

- Protects all `/dashboard/*` routes
- Validates authentication via NextAuth
- Enforces role-based access:
  - `/dashboard/restaurant/*` → RESTAURANT role only
  - `/dashboard/admin/*` → ADMIN role only
- Redirects users with wrong role to correct dashboard
- Ensures restaurant owners complete profile setup before accessing dashboard

#### Client-Side Guards

Both dashboard layouts include additional checks:

- Verify user is authenticated
- Verify user has correct role
- Redirect if unauthorized

### 4. Database Schema

```prisma
enum UserRole {
  RESTAURANT
  ADMIN
}

model User {
  id           String       @id @default(cuid())
  email        String       @unique
  passwordHash String
  role         UserRole     @default(RESTAURANT)
  restaurants  Restaurant[] @relation("UserRestaurants")
  // ... other fields
}

model Restaurant {
  id        String   @id @default(cuid())
  name      String
  email     String
  phone     String?
  city      String?
  address   String?
  ownerId   String
  owner     User     @relation("UserRestaurants", fields: [ownerId], references: [id])
  donations FoodDonation[]
  // ... other fields
}
```

### 5. Key Features

#### Conditional Restaurant Creation

- Restaurant records are NO LONGER auto-created on signup
- RESTAURANT users must complete profile setup after signup
- Ensures complete, accurate restaurant information
- Prevents orphaned or incomplete restaurant records

#### Role-Based Access Control

- Middleware enforces server-side protection
- Client components add additional validation
- Users automatically redirected to appropriate dashboard
- No way to access unauthorized routes

#### Restaurant Profile Setup

- Dedicated `/dashboard/restaurant/setup` page
- Collects essential business information:
  - Restaurant name
  - Contact phone
  - City
  - Complete address
- Validation ensures data quality
- One-time setup process

## API Endpoints

### Authentication

- `POST /api/auth/signup` - Create account with role
- `POST /api/auth/signin` - Sign in (NextAuth)

### Restaurant Management

- `POST /api/restaurant/setup` - Create restaurant profile
- `GET /api/restaurant/setup` - Get restaurant profile
- `POST /api/restaurant/food-upload` - Upload food donation

### Admin

- `GET /api/admin/stats` - Get dashboard statistics

## Security Considerations

### What's Protected

✅ All API routes check authentication and role
✅ Middleware blocks unauthorized route access
✅ Client guards prevent UI rendering
✅ Database relations enforce ownership
✅ Session tokens include role information

### Best Practices Implemented

✅ Server-side session validation
✅ Role verification on every protected request
✅ Proper redirect chains prevent access loops
✅ Type-safe session extensions
✅ JWT tokens contain minimal sensitive data

## Testing the System

### Test Restaurant Account

```
1. Go to /signup
2. Select "Restaurant Owner"
3. Enter email/password
4. Verify email
5. Sign in
6. Should redirect to /dashboard/restaurant/setup
7. Complete restaurant profile
8. Should redirect to /dashboard/restaurant
9. Try accessing /dashboard/admin → Should redirect back
```

### Test Admin Account

```
1. Go to /signup
2. Select "Administrator"
3. Enter email/password
4. Verify email
5. Sign in
6. Should go directly to /dashboard/admin
7. Try accessing /dashboard/restaurant → Should redirect back
```

## Migration from Old System

### What Changed

❌ **REMOVED**: Auto-creation of restaurant on user signup
❌ **REMOVED**: All users defaulting to RESTAURANT role
❌ **REMOVED**: Restaurant records with incomplete data

✅ **ADDED**: Role selection during signup
✅ **ADDED**: Restaurant profile setup flow
✅ **ADDED**: Proper role-based middleware
✅ **ADDED**: Admin dashboard and API
✅ **ADDED**: Session type extensions

### Breaking Changes

- Existing restaurant users may need to verify their restaurant profile exists
- Session structure changed (added `role` and `restaurantId`)
- Middleware now blocks access to wrong dashboard
- Restaurant creation is now explicit, not automatic

## Future Enhancements

### Recommended Additions

1. **Admin Management Panel**

   - Manage restaurants
   - Approve/reject onboarding requests
   - View all donations
   - Moderate content

2. **Restaurant Approval Workflow**

   - Admin must approve new restaurant profiles
   - Email notification on approval
   - Status field in Restaurant model

3. **Enhanced Permissions**

   - Multiple admins with different permissions
   - Restaurant staff members (sub-accounts)
   - Read-only observer role

4. **Audit Logging**

   - Track role changes
   - Log admin actions
   - Monitor suspicious activity

5. **Two-Factor Authentication**
   - Optional 2FA for admin accounts
   - SMS or authenticator app

## Troubleshooting

### User can't access dashboard

- Check if email is verified
- Verify role in database
- Check if restaurant profile exists (for RESTAURANT role)
- Clear browser cookies and re-login

### Redirect loop

- Check middleware matcher config
- Verify session callback returns correct data
- Ensure layout useEffect dependencies are correct

### Role not showing in session

- Check next-auth.d.ts type definitions
- Verify JWT callback includes role
- Verify session callback passes role from token
- Restart Next.js dev server after type changes

## Files Modified/Created

### Modified

- `src/app/(auth)/signup/page.tsx` - Added role selection
- `src/app/api/auth/signup/route.ts` - Added role to user creation
- `src/lib/auth.ts` - Removed auto-restaurant creation, updated callbacks
- `next-auth.d.ts` - Added role and restaurantId to session types
- `middleware.ts` - Added role-based route protection
- `src/app/dashboard/restaurant/layout.tsx` - Added profile setup check
- `src/app/dashboard/admin/layout.tsx` - Updated auth check

### Created

- `src/app/dashboard/restaurant/setup/page.tsx` - Restaurant profile setup
- `src/app/api/restaurant/setup/route.ts` - Restaurant creation API
- `src/app/dashboard/admin/page.tsx` - Admin dashboard
- `src/app/api/admin/stats/route.ts` - Admin statistics API
- `ROLE_BASED_AUTH.md` - This documentation

## Support

For issues or questions:

1. Check this documentation
2. Review error logs in browser console
3. Check Next.js server logs
4. Verify database records in Prisma Studio
5. Test with fresh user account
