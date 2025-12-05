# Troubleshooting Guide

## Issue: Restaurant Owner Redirected to Admin Dashboard

### Symptoms

- User signs up as "Restaurant Owner"
- After signin, trying to access `/dashboard/restaurant`
- Gets redirected to `/dashboard/admin` instead

### Root Causes

#### 1. Token Not Updated After Restaurant Setup

**Problem**: JWT token doesn't include `restaurantId` after restaurant profile is created.

**Solution Applied**: Updated JWT callback in `src/lib/auth.ts` to refresh token data when session is updated.

```typescript
// Now includes trigger check for session updates
if (trigger === "update" && token.id) {
  // Fetch fresh data from database
}
```

#### 2. Role Not Saved During Signup

**Problem**: User role might not be saved correctly in database.

**Check**:

```bash
# Connect to MongoDB and check user record
db.User.findOne({ email: "your-email@example.com" })
# Verify that role field exists and equals "RESTAURANT"
```

**Fix**: Ensure role is being passed to Prisma create:

```typescript
const user = await prisma.user.create({
  data: {
    email,
    name,
    passwordHash,
    role, // ← This must be included
  },
});
```

#### 3. Session Cache Issue

**Problem**: Old session data cached in browser or JWT token.

**Solution**:

1. Sign out completely
2. Clear browser cookies for localhost
3. Restart Next.js dev server
4. Sign in again

### How to Debug

#### Step 1: Check Console Logs

With the updated middleware, you'll see logs like:

```
[Middleware] {
  path: '/dashboard/restaurant',
  role: 'RESTAURANT',
  restaurantId: 'clx...'
}
```

**What to look for**:

- If `role` is undefined → Session not working
- If `role` is "ADMIN" but user is restaurant → Wrong role in database
- If `role` is "RESTAURANT" but still redirecting → Check layout redirect logic

#### Step 2: Check Database

```javascript
// In Prisma Studio or MongoDB shell
db.User.findOne({ email: "user@example.com" })

// Should show:
{
  _id: "...",
  email: "user@example.com",
  role: "RESTAURANT",  // ← Check this
  // ...
}
```

#### Step 3: Check Session Object

Add temporary logging in restaurant layout:

```typescript
useEffect(() => {
  console.log("Session data:", {
    status,
    role: session?.user?.role,
    restaurantId: session?.user?.restaurantId,
  });
  // ... rest of code
}, [status, session, router, pathname]);
```

### Quick Fixes

#### Fix 1: Force Session Refresh

1. Sign in as the problematic user
2. Open browser console
3. Run: `window.location.href = "/api/auth/session?update"`
4. This forces session to refresh from database

#### Fix 2: Manually Update Database Role

```javascript
// If user role is wrong in database
db.User.updateOne(
  { email: "user@example.com" },
  { $set: { role: "RESTAURANT" } }
);
```

#### Fix 3: Clear All Sessions and Re-login

```bash
# Stop Next.js server
# Delete .next folder
rm -rf .next  # or del /s /q .next on Windows

# Regenerate Prisma client
npx prisma generate

# Start server
npm run dev
```

#### Fix 4: Create Restaurant Profile Manually

```javascript
// If user exists but no restaurant profile
db.Restaurant.insertOne({
  _id: "new-unique-id",
  name: "Restaurant Name",
  email: "user@example.com",
  ownerId: "user-id-from-User-collection",
  createdAt: new Date(),
  updatedAt: new Date(),
});
```

### Testing Steps

After applying fixes:

1. **Test Fresh Signup**

   ```
   1. Go to /signup
   2. Select "Restaurant Owner"
   3. Complete signup with new email
   4. Verify email
   5. Sign in
   6. Should redirect to /dashboard/restaurant/setup
   7. Complete profile
   8. Should access /dashboard/restaurant successfully
   ```

2. **Test Existing User**

   ```
   1. Sign out
   2. Clear cookies
   3. Sign in with existing restaurant account
   4. Check console logs for role
   5. Verify redirect works correctly
   ```

3. **Test Role Enforcement**

   ```
   As Restaurant User:
   - Try /dashboard/admin → Should redirect to /dashboard/restaurant

   As Admin User:
   - Try /dashboard/restaurant → Should redirect to /dashboard/admin
   ```

### Common Mistakes

❌ **Typo in URL**: `/dashboard/restaurents` (wrong) vs `/dashboard/restaurant` (correct)

❌ **Not calling session.update()**: After creating restaurant profile, must call `await update()` to refresh session

❌ **Checking wrong session property**: Use `session?.user?.role` not `session?.role`

❌ **Middleware matcher misconfigured**: Must include both paths in matcher array

### Prevention

To prevent this issue in the future:

1. **Always test both roles** during development
2. **Check database after signup** to verify role is saved
3. **Monitor console logs** for middleware decisions
4. **Use TypeScript strictly** to catch undefined values
5. **Add session refresh** after any profile updates

### Still Not Working?

If issue persists after all fixes:

1. **Check Next.js version**: Ensure compatible with NextAuth v4+
2. **Verify environment variables**:
   - `NEXTAUTH_SECRET` must be set
   - `NEXTAUTH_URL` must match your domain
3. **Check Prisma schema sync**: Run `npx prisma generate`
4. **Inspect JWT token**: Use jwt.io to decode the session token from cookies
5. **Test in incognito mode**: Eliminates browser cache issues

### Debug Checklist

- [ ] User role is "RESTAURANT" in database
- [ ] JWT token includes role and restaurantId
- [ ] Session object includes role and restaurantId
- [ ] Middleware logs show correct role
- [ ] Restaurant layout doesn't redirect
- [ ] No console errors during navigation
- [ ] Browser cookies are not corrupted
- [ ] Next.js server is running latest code

### Emergency Rollback

If all else fails, you can temporarily disable role checking:

1. Comment out role check in middleware
2. Comment out role check in layout
3. Allow all users to access restaurant dashboard
4. Debug why role isn't being set correctly

**⚠️ WARNING**: This removes security. Only use for debugging!

## Additional Issues

### Issue: Redirect Loop

**Symptoms**: Page keeps redirecting between routes

**Causes**:

- Middleware and layout both redirecting
- Role is undefined causing fallback logic
- restaurantId check failing repeatedly

**Fix**: Check both middleware and layout useEffect dependencies

### Issue: Session Returns Null

**Symptoms**: `session` is always null or undefined

**Causes**:

- NextAuth configuration error
- Session strategy mismatch
- JWT secret missing

**Fix**: Verify `authOptions` in `src/lib/auth.ts` and environment variables

### Issue: TypeScript Errors

**Symptoms**: Type errors on `session.user.role`

**Causes**:

- Type definitions not updated
- Prisma client not regenerated

**Fix**:

```bash
npx prisma generate
# Restart TypeScript server in VS Code
# Press Ctrl+Shift+P → "Restart TypeScript Server"
```
