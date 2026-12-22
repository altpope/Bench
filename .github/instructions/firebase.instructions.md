---
applyTo: "**/*firebase*,**/src/firebase/**"
---

- Keep Firebase initialization in one module and initialize the app once.
- Store configuration in Vite environment variables; never commit secrets.
- Keep Firestore API calls behind the typed Firebase service layer, never in Vue components.
- Centralize collection names and Firestore document mapping.
- Validate input before writes and surface actionable application errors.
- Use document IDs for stable category references.
- Prevent writes from duplicating while operations are pending.
- Apply and test least-privilege Firestore rules.
