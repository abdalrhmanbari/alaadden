BookingWizard refactor patch

Contents:
- Replaces components/BookingWizard.jsx with a small orchestration component.
- Adds components/booking/ with the extracted pickers, step views, progress, actions, and booking state hook.
- Keeps the existing Tailwind utility classes and existing booking API contract.
- Does not change app/packages.js, BookingContext.jsx, API routes, environment variables, or dependencies.

Apply:
Extract this ZIP into the project root (the folder containing package.json), allowing files to merge/overwrite.
Then run:
  npm run build

No backup files are created by this patch. Keep your existing .env.local untouched.
