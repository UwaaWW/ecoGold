# EcoGold Security Specification

## Data Invariants
1. A transaction must belong to the authenticated user (`userId == request.auth.uid`).
2. Gold conversion (`type: "tukar"`) can only happen if the user's `balanceIdr` is sufficient.
3. Waste deposit (`type: "setor"`) is only 'completed' when a `petugas` or `admin` approves it. For simplicity in this demo, we might allow auto-completion but validate the IDR calculation.
4. Users cannot modify their own `balanceIdr` or `goldGrams` directly; these should only be updated via the `Transaction` flow (using `existsAfter` for atomicity or a cloud function, but here we use client-side rules with `existsAfter`).
5. Only `admin` can update global `prices`.

## The Dirty Dozen Payloads

1. **Identity Spoofing**: Creating a transaction for another user.
   - Path: `/users/victim_uid/transactions/attack_id`
   - Payload: `{ "userId": "victim_uid", "type": "setor", ... }` (Auth: `attacker_uid`)
2. **Balance Injection**: Directly updating `balanceIdr` in the `User` document.
   - Path: `/users/my_uid`
   - Payload: `{ "balanceIdr": 9999999 }`
3. **Price Manipulation**: Changing the gold price to benefit oneself.
   - Path: `/config/prices`
   - Payload: `{ "goldPricePerGram": 1 }`
4. **Invalid Weight**: Setting negative waste weight.
   - Payload: `{ "wasteItems": [{ "type": "plastic", "weight": -100 }] }`
5. **Role Escalation**: Setting `role: "admin"` on registration.
   - Payload: `{ "role": "admin", ... }`
6. **Ghost Field Update**: Adding `isVerified: true` to a user profile.
7. **Negative Conversion**: Converting negative IDR to gold.
8. **Status Shortcut**: Creating a transaction directly as `status: "completed"` without verification (if verification is required).
9. **PII Leak**: Reading another user's private data.
10. **Orphaned Write**: Creating a transaction without a corresponding user balance update.
11. **Timestamp Spoofing**: Setting `createdAt` to a future date.
12. **Huge Payload**: Injecting 1MB of junk into `notes`.

## The Test Runner
(I will implement `firestore.rules.test.ts` in the next turns if possible, but first I'll draft the rules.)
