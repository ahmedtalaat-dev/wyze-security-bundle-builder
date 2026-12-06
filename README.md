# Wyze Security System Bundle Builder

A responsive, interactive home security system configurator built with React and TypeScript. The application allows users to create a personalized security bundle by selecting cameras, monitoring plans, sensors, and accessories while viewing a live summary of their configuration and pricing.

## Overview

The application provides a two-column bundle-building experience:

- **Bundle Builder:** A four-step accordion that guides users through configuring their security system.
- **Live Review Panel:** A real-time summary of selected products, quantities, discounts, and total pricing.

## Features

- Four-step interactive bundle builder.
- Product selection with individual quantity controls.
- Product variant selection with independent quantities per variant.
- Synchronized quantity steppers between product cards and the review panel.
- Expandable and collapsible accordion navigation.
- Dynamic selected-product counters.
- Real-time bundle summary and price calculations.
- Discount badges and original-price comparisons.
- Pre-populated sensors, accessories, and monitoring plan.
- Save and restore configurations using Local Storage.
- Responsive layout for desktop, tablet, and mobile devices.
- Data-driven product rendering using JSON.

## Tech Stack

- **React** – Component-based user interface.
- **TypeScript** – Static typing and maintainable code.
- **Vite** – Development server and build tooling.
- **Tailwind CSS** – Utility-first styling.
- **Local Storage** – Client-side configuration persistence.

## Getting Started

### Prerequisites

Make sure you have the following installed:

- Node.js (LTS recommended)
- npm
- Git

### Installation

Clone the repository:

```bash
https://github.com/ahmedtalaat-dev/wyze-security-bundle-builder.git
```

Navigate to the project directory:

```bash
cd wyze-security-bundle-builder
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL displayed in your terminal, usually:

```text
http://localhost:5173
```

### Production Build

To create a production build:

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

## Project Structure

```text
my-app/
├── public/
│   ├── favicon.svg
│   ├── icon.png
│   └── icons.svg
├── src/
│   ├── assets/         
│   ├── components/
│   │   ├── icons/          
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
│   │   └── catalog.ts      
│   ├── types/
│   │   └── security.ts  
│   ├── utils/
│   │   └── pricing.ts     
│   ├── App.tsx      
│   ├── App.css
│   ├── index.css
│   └── main.tsx        
├── eslint.config.js
├── index.html
├── package.json
├── tsconfig.app.json
├── tsconfig.json
├── tsconfig.node.json
└── vite.config.ts
```

## Key Implementation Decisions

### Data-Driven Architecture

Product information is stored in a JSON data source and rendered dynamically through reusable components instead of hardcoding individual product cards.

### Variant Management

Each product variant maintains its own quantity. Switching between variants updates the active quantity stepper without affecting other variants.

### Synchronized State

Product cards and review-panel quantity controls share the same configuration state, ensuring that changes are reflected throughout the application.

### Persistence

The shopper's configuration is stored in browser Local Storage when selecting **Save my system for later**, allowing the configuration to be restored on a subsequent visit.

### Responsive Design

The layout is designed to preserve the desktop two-column experience while adapting to smaller screens.

## Notes

- This is a frontend prototype created for demonstration and evaluation purposes.
- Checkout is a placeholder interaction and does not process real payments.
- Product data is provided locally through JSON.
- No backend or authentication is required.

## Author

Ahmed Talaat
