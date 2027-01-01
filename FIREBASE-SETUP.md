# ItsKenz_Ajah Creator Hub — setup

## What's included in this first build

- Public Creator Hub homepage and responsive digital-work catalogue.
- Category filters and search on `downloads.html`.
- Private Google sign-in entry at `admin.html`.
- Creator Studio for profile settings and product metadata (title, category, free/premium label, price, version, thumbnail URL, description, free download URL, publish/draft).
- Firebase client config reused from Motion Effect project `motion-effect-546f7`.
- Firestore rules scoped to Creator Hub collections while retaining the existing Motion Effect `users/{uid}` and project rules.

## Required Firebase setup

1. In Firebase Console for `motion-effect-546f7`, enable Authentication → Sign-in method → Google.
2. Add `motion-effect.github.io` under Authentication → Settings → Authorized domains.
3. Review `firestore.rules` in this repository. It includes the existing Motion Effect user/project rules plus Creator Hub rules.
4. From this repository root, after installing/logging in to Firebase CLI, deploy only Firestore rules:

   ```bash
   firebase deploy --only firestore:rules --project motion-effect-546f7
   ```

5. Test the admin with the verified Google account `kenziesuperstrong@gmail.com`.

Do not deploy rules until you have reviewed them in Firebase Console or with the project owner. Never replace the existing rules with a Creator Hub-only ruleset.

## Important current limitations

- Admin UI checks the allowlisted email for display access, but the real protection is the Firestore rule `isCreatorAdmin()`. Do not use the admin until the rules above are deployed.
- Product images and download files currently use URLs. Direct uploads and private file delivery need separate Firebase Storage rules and implementation.
- Free downloads can use a supplied URL. Premium checkout is intentionally disabled in the public catalogue.
- Midtrans is NOT connected yet. Automatic premium delivery requires a trusted server endpoint, server-side transaction creation, verified Midtrans notifications, idempotent order processing, and short-lived download authorization. Never put Midtrans Server Key or webhook secrets in browser code or GitHub.
- A responsible adult/authorized merchant representative must handle merchant onboarding and payment-account ownership. Do not enter false identity or age information.

## Data collections

- `creatorHub/public`: public creator profile.
- `creatorHubProducts/{productId}`: published/draft product metadata.
- `creatorOrders/{orderId}`: server-managed order records; browser access denied.
- `creatorEntitlements/{id}`: server-managed buyer download permissions.
- `creatorDownloads/{id}`: server-managed download history.

## URLs

- Public site: https://motion-effect.github.io/ItsKenz_Ajah/
- Downloads: https://motion-effect.github.io/ItsKenz_Ajah/downloads.html
- Private admin entry: https://motion-effect.github.io/ItsKenz_Ajah/admin.html
