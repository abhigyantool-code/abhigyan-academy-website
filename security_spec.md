# Abhigyan Academy Security Spec

## Data Invariants
1. User profiles (`/users/{userId}`), saved courses (`/users/{userId}/savedCourses/{courseSlug}`), and progress (`/users/{userId}/progress/{courseSlug}`) belong strictly to the verified Firebase Auth owner (`request.auth.uid == userId && request.auth.token.email_verified == true`).
2. Owners cannot spoof `uid`, `userId`, `createdAt`, or `courseSlug`, nor inject undeclared shadow fields.
3. All writes validate field types, string bounds, list bounds, and server timestamps (`request.time`).
4. Public intake collections (`/alertSubscriptions`, `/proInterest`) allow schema-validated `create` only; all `read`, `list`, `update`, and `delete` operations are denied to prevent PII exposure.

## Dirty Dozen Denial Cases
1. Unauthenticated read of `/users/{uid}` -> denied.
2. Verified user reading another user's `/users/{otherUid}` -> denied.
3. User creating profile with `uid != request.auth.uid` -> denied.
4. User creating profile with shadow field `isAdmin: true` -> denied (`hasOnly`).
5. User spoofing `email_verified: false` -> denied.
6. User updating immutable `createdAt` or `uid` -> denied.
7. User saving a course with invalid slug (`../bad` or >64 chars) -> denied.
8. User saving course with client-forged timestamp -> denied (`== request.time`).
9. User updating progress with disallowed step name (`superadmin`) -> denied (`hasOnly`).
10. Anonymous client listing `/alertSubscriptions` -> denied.
11. Anonymous client submitting `/proInterest` with 5000-char note -> denied (`size() <= 300`).
12. Any client accessing undeclared collection `/secrets/foo` -> denied (catch-all).
