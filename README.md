# BlogSphere

A role-based blog platform SPA built with React, Vite, and Tailwind CSS. All data is persisted in localStorage — no backend or database required.

## Tech Stack

- **React 18** (JSX)
- **Vite 5** — lightning-fast dev server and build tool
- **React Router v6** — client-side routing
- **Tailwind CSS 3** — utility-first styling
- **PropTypes** — runtime prop validation

## Features

- Public landing page with featured posts
- User registration and login (credentials stored in localStorage)
- Blog CRUD with role-based access control
- Admin dashboard with platform statistics
- User management panel (admin only)
- Dark / light theme toggle
- Fully responsive design

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or later
- npm v9 or later

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Opens the app at [http://localhost:5173](http://localhost:5173).

### Production Build

```bash
npm run build
```

Outputs optimised static files to the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

Serves the production build locally for verification.

## Default Admin Account

| Username | Password |
| -------- | -------- |
| `admin`  | `admin`  |

Use these credentials to log in as the administrator on first launch.

## Project Structure

```
src/
├── utils/                    # Core utilities and data layer
│   ├── authManager.js        # Authentication logic
│   ├── avatarFactory.js      # Avatar generation helper
│   ├── blogRepository.js     # Blog post CRUD operations
│   ├── sessionGuard.js       # Route protection utilities
│   ├── userStore.js           # User data management
│   └── uuid.js               # UUID generation helper
├── components/
│   ├── shared/               # Reusable UI primitives
│   │   ├── Alert.jsx          # Alert / notification banner
│   │   ├── Button.jsx         # Button component
│   │   ├── Card.jsx           # Card container
│   │   ├── EmptyState.jsx     # Empty-state placeholder
│   │   ├── FormField.jsx      # Form input wrapper
│   │   ├── LoadingSpinner.jsx # Loading indicator
│   │   ├── Modal.jsx          # Modal dialog
│   │   ├── StatusBadge.jsx    # Status badge
│   │   ├── ThemeToggle.jsx    # Dark / light theme switch
│   │   └── Toast.jsx          # Toast notification
│   └── layout/               # App-level layout components
│       ├── ErrorBoundary.jsx  # React error boundary
│       ├── Footer.jsx         # Site footer
│       ├── Layout.jsx         # Root layout wrapper
│       └── Navbar.jsx         # Navigation bar
├── pages/                    # Route-level page components
│   ├── AdminDashboard.jsx    # Admin statistics dashboard
│   ├── BlogDetail.jsx        # Single blog post view
│   ├── BlogEditor.jsx        # Create / edit blog post
│   ├── BlogList.jsx          # Blog listing page
│   ├── LandingPage.jsx       # Public landing page
│   ├── Login.jsx             # Login page
│   ├── Register.jsx          # Registration page
│   └── UserManagement.jsx    # Admin user management
├── App.jsx                   # Root component with routing
├── index.css                 # Global styles and Tailwind directives
└── main.jsx                  # Application entry point
```

## Deployment

This project is configured for **Vercel** deployment. A `vercel.json` is included to handle SPA routing (all paths rewrite to `index.html`).

1. Push the repository to GitHub.
2. Import the project in [Vercel](https://vercel.com/).
3. Vercel auto-detects Vite — no additional configuration needed.

## Environment Variables

No environment variables are required. All data is stored in localStorage. If you need to add custom configuration in the future, prefix variables with `VITE_` (e.g. `VITE_API_URL`) and reference them via `import.meta.env.VITE_API_URL`.

See `.env.example` for details.

## License

This project is **private and proprietary**. All rights reserved. Unauthorized copying, distribution, or modification is strictly prohibited.
