# Business Registration App

A multi-step business registration form built with React, TypeScript, and Material UI.

## Tech Stack

- **Framework**: React 19 + TypeScript
- **Build Tool**: Vite
- **UI Library**: Material UI (MUI)
- **Form Handling**: React Hook Form + Zod
- **Routing**: React Router DOM
- **Storage**: Browser localStorage

## How to Run

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── common/         # Reusable form components (FormTextField, FormSelect, FormAutocomplete)
│   ├── layout/         # Header, AppLayout
│   └── registration/   # Step components (BusinessInfoStep, LocationStep, OwnerContactStep)
├── constants/          # Validation patterns and storage keys
├── hooks/              # useCountries hook
├── pages/              # HomePage, RegisterPage, BusinessesPage
├── schemas/            # Zod validation schema
├── services/
│   ├── api/           # Countries API service
│   └── storage/       # localStorage service
└── types/             # TypeScript interfaces
```

## Features

- Multi-step registration form (3 steps) with validation
- Country dropdown from REST Countries API (cached)
- Draft auto-save between steps
- Business listing table

## Assumptions & Design Decisions

- **"No special characters"**
  The requirements did not explicitly define which characters are considered special.
  I interpreted this as allowing only letters, numbers, spaces, and hyphens.

- **Countries caching**
  Although not explicitly required, a 24-hour localStorage cache was added to avoid
  unnecessary repeated API calls and improve user experience.

- **Draft auto-save between steps**
  The requirements only specify saving the final submitted object.
  Draft persistence between steps was added as a UX improvement so users do not lose
  progress on refresh or navigation.
