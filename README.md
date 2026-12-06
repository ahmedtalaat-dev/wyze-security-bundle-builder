# Wyze Bundle Builder

![Project status](https://img.shields.io/badge/status-active-success)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38B2AC?logo=tailwindcss&logoColor=white)

**Wyze Bundle Builder** is a responsive, interactive storefront experience for configuring a personalized home security system. Users can build a complete bundle by choosing cameras, selecting a monitoring plan, adding sensors and accessories, reviewing quantities and totals, and confirming an order.

This project is a frontend demonstration built with React and TypeScript. Checkout and save actions are simulated locally; no payment or real order is processed.

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Available Scripts](#available-scripts)
- [How It Works](#how-it-works)
- [Responsive Behavior](#responsive-behavior)
- [Author](#author)
- [License](#license)

## Features

- **Four-step security configurator**
  - Choose cameras
  - Select a monitoring plan
  - Add sensors
  - Add extra protection accessories
- **Camera customization**
  - Multiple camera models
  - Available color finishes
  - Product specifications and feature highlights
- **Live bundle summary**
  - Quantity controls for every product
  - Original price, sale price, and total savings
  - Estimated monthly installment
  - Free shipping and 30-day return messaging
- **Monitoring plan options**
  - Unlimited or single-camera plans
  - Free self-monitored basic option
- **Required and free bundle items**
  - Required Wyze Sense Hub
  - Bundle-pricing and free-item handling
- **Product detail modals**
  - Camera specifications
  - Color and quantity information
- **Checkout confirmation**
  - Complete order summary
  - Confirmation state
  - Bundle savings calculation
- **Persistent configuration**
  - Saves the current bundle to `localStorage`
  - Restores the saved configuration on page reload
- **Responsive layout**
  - Stacked mobile experience
  - Tablet sidebar
  - Expanded desktop configuration and review layout
- **Accessible interactions**
  - Dialog semantics
  - Escape-key checkout dismissal
  - ARIA labels and status feedback

## Tech Stack

| Technology | Purpose |
| --- | --- |
| React 19 | Component-based user interface |
| TypeScript 6 | Type-safe application logic |
| Vite 8 | Development server and production bundling |
| Tailwind CSS 4 | Responsive utility-first styling |
| Lucide React | Interface icons |
| React Compiler | Optimized React rendering |
| ESLint | Code quality and linting |

## Project Structure

```text
my-app/
├── public/
│   ├── favicon.svg
│   ├── icon.png
│   └── icons.svg
├── src/
│   ├── assets/                 # Static image assets
│   ├── components/
│   │   ├── icons/              # Custom Wyze-style SVG icons
│   │   ├── CameraCard.tsx
│   │   ├── CheckoutModal.tsx
│   │   ├── PlanStepContent.tsx
│   │   ├── ProductModal.tsx
│   │   ├── ProtectionStepContent.tsx
│   │   ├── QuantityStepper.tsx
│   │   ├── ReviewPanel.tsx
│   │   ├── SensorsStepContent.tsx
│   │   └── StepAccordion.tsx
│   ├── data/
│   │   └── catalog.ts          # Products and initial configuration
│   ├── types/
│   │   └── security.ts         # Shared domain and component types
│   ├── utils/
│   │   └── pricing.ts          # Bundle pricing calculations
│   ├── App.tsx                 # Application state and configuration flow
│   ├── App.css
│   ├── index.css
│   └── main.tsx                # React entry point
├── eslint.config.js
├── index.html
├── package.json
├── tsconfig.app.json
├── tsconfig.json
├── tsconfig.node.json
└── vite.config.ts
```

## Getting Started

### Prerequisites

- Node.js 20.19 or newer
- npm 10 or newer

### Installation

1. Clone the repository:

   ```bash
   git clone <your-repository-url>
   cd my-app
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open the local URL shown in the terminal, usually:

   ```text
   http://localhost:5173
   ```

### Production Build

Create an optimized production build:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Run the TypeScript build and create the production bundle |
| `npm run lint` | Run ESLint across the project |
| `npm run preview` | Preview the production build locally |

## How It Works

The current bundle is held in React state and initialized from the values in `src/data/catalog.ts`. When a user changes a camera, plan, sensor, or accessory, the configuration and live totals update immediately.

Pricing is centralized in `src/utils/pricing.ts`. It calculates:

- Camera line totals, including optional multi-unit pricing
- Required and complimentary sensor totals
- Accessory totals
- Monthly plan cost
- Original price, final price, and savings
- Estimated monthly installment

Selecting **Save my system for later** stores the bundle in browser `localStorage` using the `wyze_security_bundle_v1` key. The saved configuration is restored automatically when the page reloads.

The **Checkout** button opens a confirmation dialog. It provides a complete bundle summary and a simulated order-confirmation state. It does not send payment or personal information to a server.

## Responsive Behavior

- **Mobile:** Steps are stacked vertically, followed by the live review panel.
- **Tablet:** Configuration steps appear in the main column with a sticky review sidebar.
- **Desktop:** The layout expands to a wide step area and a full-width review section for a streamlined configurator experience.

## Author

**Ahmed Talaat**

- Frontend UI and application structure
- Interactive bundle configurator
- Responsive layout and live pricing experience

## License

No license is currently declared for this project. Add a license if the project is intended for distribution or public use.