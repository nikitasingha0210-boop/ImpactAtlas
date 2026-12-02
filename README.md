# ImpactAtlas

ImpactAtlas is a responsive web dashboard for managing community relief, volunteer matching, donor workflows, and crisis reporting. It is built with Vite, React, Firebase, Leaflet, and a custom browser-driven UI shell.

## Tech stack

- Vite for fast local development and production builds
- React + ReactDOM for the frontend environment
- Firebase v10 for Authentication, Firestore, and user session handling
- Leaflet + leaflet-basemaps for interactive mapping and heatmaps
- Vanilla JS in `src/App.jsx` for page rendering, navigation, and app logic

## What this project includes

- An authentication modal with sign-in / sign-up forms and Google auth flow
- A main dashboard experience with stat cards, emergency spotlight, and activity panels
- Navigation to multiple app pages such as Upload, Heatmap, Alerts, Donations, Volunteer Matching, Blog, Leaderboard, and FAQ
- A donor portal with tabs for clothing, blood, and booking donations
- Client-side rendering of dynamic dashboards, alerts, and matching logic
- Firebase initialization via `src/firebase.js`

## Important files

- `package.json` - dependencies and scripts
- `vite.config.js` - Vite build configuration
- `src/main.jsx` - application entrypoint that loads Firebase and the app shell
- `src/firebase.js` - Firebase initialization and auth state management
- `src/App.jsx` - core app UI shell and client-side page rendering logic
- `src/components/Login.jsx` - authentication modal markup and form UI
- `src/pages/Dashboard.jsx` - dashboard page UI, navigation menu, alerts, and reporting panels
- `public/index.html` - app shell HTML served by Vite

## Local setup

1. Install dependencies

```bash
npm install
```

2. Start development server

```bash
npm run dev
```

3. Open the address shown in the terminal, usually `http://localhost:5173`

## Production build

```bash
npm run build
```

The built site is emitted to `dist/`.

## Firebase configuration

- Firebase is initialized in `src/firebase.js`
- The current file includes a `firebaseConfig` object with project settings
- If you want to use your own Firebase project, replace the config values in `src/firebase.js`

## Development notes

- Styling is mostly inline in the component files for UI shell elements
- Navigation and page rendering use DOM functions and `onclick` handlers defined in `src/App.jsx`
- `src/App.jsx` exposes render functions such as `renderBlog`, `renderLeaderboard`, and `renderDonorPortal` on `window`
- The project currently relies on `node_modules/`, so make sure it is not committed unless needed

## GitHub / author

Commit author: `Bug Slayers <gupshups123@gmail.com>`

This is the identity configured for Git commits in this repo.

---

### Notes for contributors

- Keep `src/firebase.js` secure and avoid exposing private service account credentials
- Review `src/App.jsx` carefully before changing page rendering logic, as it contains many interdependent UI flows
- Use `npm run dev` to verify changes quickly in the browser

