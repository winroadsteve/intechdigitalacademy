# Intech Digital Academy — Firestore Security Specification

## 1. Data Invariants
1. **PII Isolation**: Email addresses live only in `users/{uid}` and `admins/{uid}` and are readable strictly by the owning verified user or an admin. Public collections (`publicStreaks`, `dailyRolls`, `comments`, `lessonPresence`) expose only `@username` and learning metrics.
2. **Username Uniqueness**: `usernames/{username}` can only be created when no document exists at that path, and `uid` must equal `request.auth.uid`.
3. **Target Completion Integrity**: A `users/{uid}/days/{dayNumber}` document cannot set `isDayCompleted: true` unless `completedModuleIndices.size() >= targetLessonCount`.
4. **Master Gate**: Subcollections `users/{uid}/days/{dayNumber}` and `users/{uid}/sparksSaved/{sparkId}` require the parent `users/{uid}` document to exist.
5. **Temporal Integrity**: `createdAt`, `updatedAt`, `completedAt`, `activeAt`, `visitedAt`, `grantedAt`, `submittedAt`, and `lastActiveAt` must match `request.time`.
6. **Email Verification Gate**: All authenticated profile, test, and activity writes require `request.auth.token.email_verified == true`.
7. **Admin Roster & Test Score Isolation**: `users`, `studentActivity`, `siteVisits`, `trafficLogs`, and cross-student `testAttempts` list queries are strictly restricted to verified `isAdmin()` (`e.iheanyinnamdi@gmail.com`).
8. **Write-Once Traffic Logs**: `trafficLogs/{logId}` accepts strictly schema-validated creates with `createdAt == request.time`, zero PII, and denies all non-admin reads as well as all updates and deletes.

## 2. The "Dirty Dozen+" Attack Payloads
1. **Shadow Field Injection on Profile**: Create `users/{uid}` with extra field `isAdmin: true`. -> `PERMISSION_DENIED` (`hasOnly` rejects).
2. **Unverified Admin Email Spoof**: Write `appConfig/main` with `email == 'e.iheanyinnamdi@gmail.com'` and `email_verified: false`. -> `PERMISSION_DENIED`.
3. **PII Blanket Read**: Non-owner authenticated user reads `users/{otherUid}` or `studentActivity/{otherUid}`. -> `PERMISSION_DENIED`.
4. **PII List Scrape**: Authenticated non-admin executes `list` on `users`, `studentActivity`, or `testAttempts` without owner filter. -> `PERMISSION_DENIED`.
5. **Username Hijack**: Create `usernames/alice` with `uid: "other_uid"`. -> `PERMISSION_DENIED`.
6. **Premature Day Completion**: Write `users/{uid}/days/1` with `targetLessonCount: 4`, `completedModuleIndices: [0, 1]`, `isDayCompleted: true`. -> `PERMISSION_DENIED`.
7. **Orphaned Subcollection Write**: Create `users/{uid}/sparksSaved/spark1` when `users/{uid}` does not exist. -> `PERMISSION_DENIED`.
8. **Oversized Payload / Resource Poisoning**: Create `comments/long_id_...` (> 128 chars) or `text` > 600 chars. -> `PERMISSION_DENIED`.
9. **Client Timestamp Forgery**: Create `comments/{id}` or `testAttempts/{id}` with backdated timestamp. -> `PERMISSION_DENIED`.
10. **Immutable Owner Rewrite**: Update `comments/{id}` changing `uid` to another user. -> `PERMISSION_DENIED`.
11. **Arbitrary Likes Jump**: Update `comments/{id}` changing `likesCount` from `0` to `999`. -> `PERMISSION_DENIED`.
12. **Non-Admin Config Tamper**: Regular user updates `appConfig/main` `whatsappUrl`. -> `PERMISSION_DENIED`.
13. **Score Tampering / Score > Total**: Create `testAttempts/{id}` with `score: 99`, `total: 50`, or update an existing attempt. -> `PERMISSION_DENIED`.
14. **TrafficLogs Non-Admin Scrape or Tamper**: Non-admin lists `trafficLogs`, updates an existing log, or creates a log with shadow fields / client timestamp. -> `PERMISSION_DENIED`.
