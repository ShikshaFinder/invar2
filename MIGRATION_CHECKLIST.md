# Migration Checklist - Role-Based Authentication

## Pre-Migration Steps

### 1. Database Backup

- [ ] Backup MongoDB database
- [ ] Export current users collection
- [ ] Export current restaurants collection

### 2. Environment Check

- [ ] Verify `NEXTAUTH_SECRET` is set
- [ ] Verify `DATABASE_URL` is correct
- [ ] Check Next.js version compatibility

## Migration Steps

### 1. Update Dependencies

```bash
npm install
```

### 2. Update Prisma Client

```bash
npx prisma generate
```

### 3. Verify Database Schema

The schema already includes the `UserRole` enum and proper relations. No migration needed for MongoDB.

### 4. Test New Features

#### Test Restaurant Signup Flow

```bash
# 1. Start dev server
npm run dev

# 2. Navigate to /signup
# 3. Select "Restaurant Owner"
# 4. Complete signup
# 5. Verify email verification
# 6. Sign in
# 7. Should redirect to /dashboard/restaurant/setup
# 8. Complete restaurant profile
# 9. Should access restaurant dashboard
```

#### Test Admin Signup Flow

```bash
# 1. Navigate to /signup
# 2. Select "Administrator"
# 3. Complete signup
# 4. Verify email
# 5. Sign in
# 6. Should go directly to /dashboard/admin
# 7. Verify stats are displayed
```

#### Test Role-Based Access

```bash
# As Restaurant User:
# - Try to access /dashboard/admin → Should redirect to /dashboard/restaurant
# - Verify middleware protection works

# As Admin User:
# - Try to access /dashboard/restaurant → Should redirect to /dashboard/admin
# - Verify middleware protection works
```

### 5. Handle Existing Users

#### Option A: Data Migration Script (Recommended)

Create a script to update existing users:

```typescript
// scripts/migrate-existing-users.ts
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  // Get all users without restaurants
  const usersWithoutRestaurants = await prisma.user.findMany({
    where: {
      role: "RESTAURANT",
      restaurants: {
        none: {},
      },
    },
  });

  console.log(
    `Found ${usersWithoutRestaurants.length} users without restaurants`
  );

  // Option 1: Create placeholder restaurants
  for (const user of usersWithoutRestaurants) {
    await prisma.restaurant.create({
      data: {
        name: user.name || "Restaurant",
        email: user.email,
        ownerId: user.id,
      },
    });
    console.log(`Created restaurant for user: ${user.email}`);
  }

  // Option 2: Send email asking users to complete profile
  // (implement email sending logic)
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
```

Run the script:

```bash
npx ts-node scripts/migrate-existing-users.ts
```

#### Option B: Manual Admin Assignment

For admin users, manually update in database or create admin creation script:

```typescript
// scripts/create-admin.ts
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function createAdmin() {
  const email = "admin@bhamashatrust.org";
  const password = "SecurePassword123!";

  const passwordHash = await bcrypt.hash(password, 12);

  const admin = await prisma.user.create({
    data: {
      email,
      name: "Admin",
      passwordHash,
      role: "ADMIN",
      emailVerified: new Date(), // Auto-verify
    },
  });

  console.log("Admin created:", admin.email);
}

createAdmin()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
```

### 6. Update Environment Variables

No new environment variables needed, but verify:

```env
DATABASE_URL="your-mongodb-url"
NEXTAUTH_SECRET="your-secret-key"
NEXTAUTH_URL="http://localhost:3000"
```

## Post-Migration Verification

### 1. Check User Sessions

- [ ] Existing users can still sign in
- [ ] Sessions include role and restaurantId
- [ ] Middleware redirects work correctly

### 2. Verify Database State

```javascript
// In MongoDB or Prisma Studio
// Check users have roles assigned
db.User.find({ role: { $exists: false } });

// Check restaurants have owners
db.Restaurant.find({ ownerId: { $exists: false } });

// Verify relations
db.Restaurant.aggregate([
  {
    $lookup: {
      from: "User",
      localField: "ownerId",
      foreignField: "_id",
      as: "owner",
    },
  },
]);
```

### 3. Test All Protected Routes

- [ ] `/dashboard/restaurant` - Restaurant only
- [ ] `/dashboard/restaurant/upload` - Restaurant only
- [ ] `/dashboard/restaurant/history` - Restaurant only
- [ ] `/dashboard/restaurant/settings` - Restaurant only
- [ ] `/dashboard/restaurant/setup` - Restaurant only (first-time)
- [ ] `/dashboard/admin` - Admin only

### 4. Test API Endpoints

- [ ] `POST /api/auth/signup` - Creates user with role
- [ ] `POST /api/restaurant/setup` - Creates restaurant
- [ ] `GET /api/restaurant/setup` - Returns restaurant
- [ ] `GET /api/admin/stats` - Returns stats for admin only
- [ ] `POST /api/restaurant/food-upload` - Restaurant auth required

## Rollback Plan

If issues occur, rollback steps:

### 1. Revert Code Changes

```bash
git checkout main
git reset --hard <previous-commit-hash>
```

### 2. Restore Database Backup

```bash
# Restore MongoDB from backup
mongorestore --uri="your-connection-string" /path/to/backup
```

### 3. Clear Sessions

```bash
# Clear NextAuth sessions in database
db.Session.deleteMany({})
```

### 4. Notify Users

- Send email about maintenance
- Explain need to re-login

## Known Issues & Solutions

### Issue: Users stuck in redirect loop

**Solution**: Clear browser cookies, sign out, sign in again

### Issue: Restaurant profile not found

**Solution**: Navigate to `/dashboard/restaurant/setup` and complete profile

### Issue: Session doesn't include role

**Solution**:

1. Restart Next.js dev server
2. Clear `.next` folder
3. Sign out and sign in again

### Issue: TypeScript errors after update

**Solution**:

1. Run `npx prisma generate`
2. Restart TypeScript server in VSCode
3. Check `next-auth.d.ts` is correctly defined

## Monitoring

After migration, monitor:

- [ ] Error logs in server console
- [ ] User signup completion rate
- [ ] Restaurant profile setup completion rate
- [ ] Failed authentication attempts
- [ ] Unauthorized access attempts

## Success Criteria

Migration is successful when:

- [x] All new signups include role selection
- [x] Restaurant users complete profile setup
- [x] Admin users access admin dashboard
- [x] Middleware blocks unauthorized access
- [x] No redirect loops occur
- [x] Sessions include role information
- [x] Existing users can still access their data

## Support

If issues persist:

1. Check server logs
2. Review `ROLE_BASED_AUTH.md` documentation
3. Test with fresh user account
4. Verify database records
5. Check middleware configuration

## Timeline

- **Pre-migration**: 30 minutes
- **Migration**: 1 hour
- **Testing**: 1-2 hours
- **Monitoring**: 24-48 hours
- **Total**: ~1 day for complete migration and verification
