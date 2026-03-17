# Cryptarithm Solver

A modern, high-performance Alphametic (Cryptarithm) puzzle engine built with React, TypeScript, and Tailwind CSS.

![Cryptarithm Solver](https://picsum.photos/seed/math/1200/600)

## Features

- **Real-time Solver**: Uses an optimized backtracking algorithm to solve complex puzzles in milliseconds.
- **Support for Multiple Operators**: Solves addition (+), subtraction (-), and multiplication (×) puzzles.
- **Interactive UI**: Built with Framer Motion for smooth animations and a premium glassmorphism design.
- **Modern Tech Stack**: React 19, TypeScript, Tailwind CSS 4, and Vite.
- **Comprehensive Testing**: Includes unit tests (Jest) and E2E tests (Playwright).

## Prerequisites

- [Node.js](https://nodejs.org/) (LTS version recommended)
- [Yarn](https://yarnpkg.com/)

## Getting Started

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/cryptarithm-solver.git
   cd cryptarithm-solver
   ```

2. **Install dependencies**
   ```bash
   yarn install
   ```

3. **Run the development server**
   ```bash
   yarn dev
   ```

4. **Build for production**
   ```bash
   yarn build
   ```

## Testing

### Unit Tests (Jest)
Run unit tests for the solver logic:
```bash
yarn test:unit
```

### E2E Tests (Playwright)
Run browser-based end-to-end tests:
```bash
# First time setup
yarn playwright install

# Run tests
yarn test:e2e
```

## Linting and Formatting

- **Lint**: `yarn lint`
- **Format Check**: `yarn format:check`
- **Format Fix**: `yarn format:fix`

## Project Structure

- `src/utils/solver.ts`: The core backtracking algorithm.
- `src/App.tsx`: Main UI and state management.
- `src/utils/solver.test.ts`: Unit tests for the solver.
- `tests/e2e.spec.ts`: Playwright E2E tests.
- `.github/workflows/ci.yml`: GitHub Actions for CI/CD.

## License

SPDX-License-Identifier: Apache-2.0

Vibe coded by [Hans Dushanthakumar](https://www.linkedin.com/in/hansrd/)
