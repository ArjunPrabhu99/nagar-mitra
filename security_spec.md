# Nagar Mitra Security Specification (Phase 0)

## 1. Data Invariants
1. **Identity & RBAC Isolation**: A citizen user can only read and edit their own `users/{userId}` document and can NEVER set or elevate their `role` field to `'admin'` or `'officer'`.
2. **Complaint Integrity**: A citizen creating `reports/{reportId}` must set `userId == request.auth.uid`, initial `status == 'Submitted'`, `supportCount == 0`, and server timestamps `request.time`. Citizens cannot modify `status`, `assignedDepartment`, `officialRemarks`, or `resolutionImageUrls`.
3. **Terminal State Locking**: Once a report reaches `'Closed'`, non-admin edits are completely blocked. Admins can update status, department assignment, official remarks, and resolution photographs.
4. **Atomic Community Support**: A citizen can confirm/support a report at most once via `communitySupport/{reportId}_{uid}`, atomically incrementing `reports/{reportId}.supportCount` by exactly `1`.
5. **Notification Privacy**: `notifications` list and get queries strictly enforce `resource.data.userId == request.auth.uid || isAdmin()`.
6. **Temporal Integrity**: `createdAt`, `updatedAt`, and `timestamp` fields are enforced against `request.time` on writes.

## 2. The "Dirty Dozen" Payloads (Expected: PERMISSION_DENIED)
1. **Self-Admin Escalation**: Citizen creates `/users/{uid}` with `role: 'admin'`.
2. **Role Tampering**: Citizen updates `/users/{uid}` changing `role` from `'citizen'` to `'officer'`.
3. **Cross-User PII Read**: Citizen A reads `/users/{citizenB_uid}` containing email/phone.
4. **Shadow Ghost Field on Report**: Citizen creates `/reports/{id}` adding undeclared field `isVerified: true`.
5. **Status Shortcutting on Create**: Citizen creates `/reports/{id}` with `status: 'Resolved'` instead of `'Submitted'`.
6. **Unauthorized Status Elevation**: Citizen updates `/reports/{id}` changing `status` to `'Closed'`.
7. **Identity Spoofing on Report**: Citizen A creates `/reports/{id}` with `userId: citizenB_uid`.
8. **Fake Support Inflation**: Citizen updates `/reports/{id}` setting `supportCount: 999` without atomic `communitySupport` document.
9. **Resource Poisoning (Oversized Title)**: Citizen submits `/reports/{id}` with a 5,000-char `title` or invalid ID containing `../`.
10. **Forged Official Timeline Entry**: Citizen creates `/reportUpdates/{id}` pretending an officer resolved an issue.
11. **Notification Scraping**: Citizen A queries `/notifications` without `userId == auth.uid` filter.
12. **Unverified Email Write**: Authenticated user with `email_verified: false` attempts to write a report or profile.
