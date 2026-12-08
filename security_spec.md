# Security Specification — Escapeless English Firestore (with Admin RBAC)

## Data Invariants
1. Every `/users/{userId}` document belongs exclusively to the verified Firebase Auth user whose `request.auth.uid == userId`. Regular learners can only read/write their own profile and can never list `/users`.
2. Verified admins (`hello.escapeless@gmail.com`, `vothithuthao15677@gmail.com`, or `/admins/{uid}` with `email_verified == true`) have read-only (`get`, `list`) visibility over `/users` and `/users/{userId}/lessonProgress` for the Admin Dashboard.
3. Optional `email` PII on `/users/{userId}` must strictly match `request.auth.token.email` on write, preventing email spoofing, and is strictly isolated to `isOwner(userId) || isAdmin()`.
4. Every `/users/{userId}/lessonProgress/{lessonId}` document belongs exclusively to `{userId}` and requires the parent `/users/{userId}` document to exist (Master Gate).
5. `/admins/{adminId}` is strictly client-immutable (`create`, `update`, `delete`, `list` denied) to prevent privilege escalation.
6. All IDs satisfy `^[a-zA-Z0-9_\-]+$` with strict bounds; `createdAt`, `userId`, and `lessonId` are immutable; all timestamps match `request.time`.
7. `/users/{userId}/progress/summary` is the single source of completed lessons: owner-only writes, readable by owner and verified admins, `completedIds` is a list of at most 4,500 entries, `userId` is immutable, `updatedAt == request.time`, and the parent profile must exist (`existsAfter`, so profile + summary can be created in one batch). Only the doc ID `summary` is allowed; `list` and `delete` are denied.
8. Legacy `/users/{userId}/lessonProgress/*` is kept readable only for one-time migration into the summary document.
9. `/api/tts` and `/api/tts/dialogue` require a verified Firebase ID token (`Authorization: Bearer …`) and are rate limited per user (per minute + daily generation cap) and per IP.

## Dirty Dozen Payloads (Must All Return PERMISSION_DENIED)
1. Unauthenticated `get` or `list` on `/users`.
2. Non-admin learner attempting `list` on `/users` to scrape other learners' emails.
3. Spoofed admin token with `email == 'hello.escapeless@gmail.com'` but `email_verified == false` attempting `list` on `/users`.
4. Non-admin learner attempting `get` on `/users/otherUser`.
5. Learner writing a fake `email: "someoneelse@gmail.com"` that does not match `request.auth.token.email`.
6. Shadow field injection (`isAdmin: true` or `role: "admin"`) on `/users/uid123` create or update.
7. Client attempting to create `/admins/uid123` to self-escalate to admin.
8. Client-spoofed `createdAt` timestamp (not `request.time`) on create.
9. Mutating immutable `userId` or `createdAt` on `/users/uid123` update.
10. Oversized `displayName` (> 100 chars) or invalid `preferredVoice` (`"HackerVoice"`).
11. Creating `/users/uid123/lessonProgress/a0-w1-d1` when parent `/users/uid123` does not exist (orphaned subcollection write).
12. Non-admin learner attempting `list` on `/users/otherUser/lessonProgress`.
13. Learner writing `/users/otherUser/progress/summary`, or writing `/users/uid123/progress/other` (doc ID ≠ `summary`).
14. Summary write with a shadow field (e.g. `isAdmin: true`), `completedIds` that is not a list or has > 4,500 entries, or a client-spoofed `updatedAt`.
15. Unauthenticated or unverified call to `/api/tts` (expected HTTP 401, not PERMISSION_DENIED).
