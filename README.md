# BuyerForeSight Frontend Assignment

A professional React dashboard application for exploring buyer profiles with filtering, table/card view modes, route-based user details, and responsive UI states (loading, success, failure).

## Live Hosting URL

- Primary: https://fir-trail-29175.web.app
- Alternate: https://fir-trail-29175.firebaseapp.com
- https://drive.google.com/file/d/16ZVtWHDGy8YEtE1tc0KFZNMXmYN8qO5g/view?usp=sharing
- <img width="1920" height="4182" alt="Image" src="https://github.com/user-attachments/assets/61615a45-73b8-4c22-b9a0-192861111367" />

## Tech Stack

- React 19
- Vite 8
- React Router DOM 7
- React Icons (`react-icons`, Feather icon set via `react-icons/fi`)
- ESLint 9
- Firebase Hosting

## Core Features

- Dashboard route at `/Dashboard`
- User detail route at `/user/:id`
- API state rendering with switch-case:
  - `PROCESS`
  - `SUCCESS`
  - `FAILURE`
- Buyer filters:
  - Search
  - City
  - Company
  - Sort (A-Z / Z-A / Default)
- Two directory views:
  - Cards view
  - Table view
- Responsive and professional UI styling using theme variables

## Project Structure

```text
BuyerForeSightFrontendAssignment/
├─ frontend/
│  ├─ public/
│  ├─ src/
│  │  ├─ components/
│  │  │  ├─ Header/
│  │  │  ├─ Home/
│  │  │  ├─ FiltertheUsers/
│  │  │  ├─ UserDetails/
│  │  │  └─ UserProfile/
│  │  ├─ App.jsx
│  │  ├─ App.css
│  │  ├─ main.jsx
│  │  └─ index.css
│  ├─ firebase.json
│  ├─ .firebaserc
│  ├─ vite.config.js
│  ├─ eslint.config.js
│  └─ package.json
├─ package.json
└─ README.md
```

## Build and Run

### 1. Install dependencies

```bash
cd frontend
npm install
```

### 2. Start development server

```bash
npm run dev
```

### 3. Build production bundle

```bash
npm run build
```

### 4. Preview production build

```bash
npm run preview
```

### 5. Lint the code

```bash
npm run lint
```

## Deployment (Firebase Hosting)

This project is configured to deploy `frontend/dist` with SPA rewrite to `index.html`.

### One-time setup

```bash
npm install -g firebase-tools
firebase login
```

### Deploy

```bash
cd frontend
npm run build
firebase use fir-trail-29175
firebase deploy --only hosting
```

## Libraries Used

### Runtime dependencies

- `react`
- `react-dom`
- `react-router-dom`
- `react-icons`

### Development dependencies

- `vite`
- `@vitejs/plugin-react`
- `eslint`
- `@eslint/js`
- `eslint-plugin-react-hooks`
- `eslint-plugin-react-refresh`
- `@babel/core`
- `@rolldown/plugin-babel`
- `babel-plugin-react-compiler`

## React Icons Usage

Icons are imported from:

```js
import { FiUsers, FiFilter, FiMail, FiMapPin } from 'react-icons/fi'
```

They are used across:

- Header status and branding
- Filter labels and actions
- Dashboard insights and state views
- Buyer cards and table actions
- User detail/profile actions

## API Source

- Buyer list API: `https://jsonplaceholder.typicode.com/users`
- Fetch implementation: `frontend/src/App.jsx`

## Notes

- Only real API fields are rendered in directory views (no mocked engagement/last-activity values).
- Table view is optimized for larger datasets.
- Card view is optimized for visual scanning.
