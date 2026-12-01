// Payload-First Security TDD specification for Intech Digital Academy Firestore rules.
// Run against Firebase Emulator Suite (@firebase/rules-unit-testing) when emulator is active.
export const dirtyDozenSecurityVectors = [
  {
    name: 'Shadow Field Injection on User Profile',
    collection: 'users/user_1',
    payload: { uid: 'user_1', isAdmin: true },
    expected: 'PERMISSION_DENIED',
  },
  {
    name: 'Unverified Admin Email Spoof',
    collection: 'appConfig/main',
    auth: { uid: 'spoof_1', token: { email: 'e.iheanyinnamdi@gmail.com', email_verified: false } },
    expected: 'PERMISSION_DENIED',
  },
  {
    name: 'PII Non-Owner Read',
    collection: 'users/user_2',
    auth: { uid: 'user_1', token: { email_verified: true } },
    operation: 'get',
    expected: 'PERMISSION_DENIED',
  },
  {
    name: 'PII Collection List Scrape',
    collection: 'users',
    auth: { uid: 'user_1', token: { email_verified: true } },
    operation: 'list',
    expected: 'PERMISSION_DENIED',
  },
  {
    name: 'Username Hijack',
    collection: 'usernames/alice',
    auth: { uid: 'user_1', token: { email_verified: true } },
    payload: { uid: 'user_2', username: 'alice' },
    expected: 'PERMISSION_DENIED',
  },
  {
    name: 'Premature Day Completion Bypass',
    collection: 'users/user_1/days/1',
    auth: { uid: 'user_1', token: { email_verified: true } },
    payload: { uid: 'user_1', dayNumber: 1, targetLessonCount: 4, completedModuleIndices: [0, 1], isDayCompleted: true },
    expected: 'PERMISSION_DENIED',
  },
  {
    name: 'Orphaned SavedSpark Write',
    collection: 'users/user_no_profile/sparksSaved/spark_1',
    auth: { uid: 'user_no_profile', token: { email_verified: true } },
    expected: 'PERMISSION_DENIED',
  },
  {
    name: 'Oversized Comment Text Poisoning',
    collection: 'comments/comment_1',
    payload: { text: 'x'.repeat(601) },
    expected: 'PERMISSION_DENIED',
  },
  {
    name: 'Client Timestamp Forgery',
    collection: 'comments/comment_1',
    payload: { createdAt: '2020-01-01T00:00:00Z' },
    expected: 'PERMISSION_DENIED',
  },
  {
    name: 'Immutable Author UID Rewrite',
    collection: 'comments/comment_1',
    operation: 'update',
    payload: { uid: 'attacker_uid' },
    expected: 'PERMISSION_DENIED',
  },
  {
    name: 'Arbitrary LikesCount Jump',
    collection: 'comments/comment_1',
    operation: 'update',
    payload: { likesCount: 999 },
    expected: 'PERMISSION_DENIED',
  },
  {
    name: 'Non-Admin AppConfig Mutation',
    collection: 'appConfig/main',
    auth: { uid: 'user_1', token: { email: 'user@example.com', email_verified: true } },
    payload: { whatsappUrl: 'https://evil.example' },
    expected: 'PERMISSION_DENIED',
  },
];
