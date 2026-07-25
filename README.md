# Onboarding Flow App

A front-end onboarding flow built with React, TypeScript, Material UI, and Redux Toolkit. It demonstrates multi-step form handling, Redux state management, and browser-based progress persistence without any backend or API integration.

## Features

- Login validation using local demo credentials
- Four-step onboarding journey:
  1. Personal profile: name, age, email, and optional profile picture URL
  2. Favourite songs: add and remove song fields dynamically
  3. Payment information: card number, expiry date, and CVV validation
  4. Completion confirmation
- Welcome home page after onboarding is completed
- Back and forward navigation that retains entered data
- Redux Toolkit state management for login status, progress, and form data
- localStorage persistence so unfinished onboarding resumes after a browser restart
- Automatic redirect to Home for users who have already completed onboarding
- Responsive UI built entirely with Material UI components

## Tech Stack

- React 18
- TypeScript
- Material UI
- Redux Toolkit and React Redux
- React Router
- Vite

## Demo Credentials

Use these credentials to sign in:

| Field    | Value         |
| -------- | ------------- |
| Username | `user123`     |
| Password | `password123` |

## Getting Started

### Prerequisites

- Node.js 18 or newer
- npm

### Install and run

```bash
npm install
npm run dev
```

Open the local URL shown by Vite in your browser.

### Production build

```bash
npm run build
```

## Project Structure

```text
src/
├── app/           # Application routes and Material UI theme
├── components/    # Reusable UI and onboarding layout components
├── hooks/         # Typed Redux hooks
├── pages/         # Login, onboarding, success, and home pages
├── main.tsx       # Application entry point and providers
└── store.ts       # Redux slice, actions, and localStorage persistence
```

## Persistence Behaviour

The Redux store is saved to `localStorage` under the `onboarding-state` key after every state update. On page reload or a later visit, the application restores this state and routes the user to the appropriate onboarding step. Once onboarding is complete, the user is directed to the Home page on subsequent visits.

## Notes

This is a front-end assignment project. Login credentials and payment information are handled locally for demonstration purposes only; no data is sent to a server.
