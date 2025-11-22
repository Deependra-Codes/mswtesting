# TDD E-Commerce SPA

A polished static e-commerce single-page application built with **Test-Driven Development (TDD)** principles. This project demonstrates the power of TDD through comprehensive test coverage at unit, integration, and E2E levels.

## 🎯 Why This Demonstrates the Power of TDD

### Design by Tests
Tests act as executable specifications—each requirement becomes a test before code exists, resulting in clear, testable APIs and UI contracts.

### Fast, Safe Refactors
With a test suite covering units → integrations → E2E, code can be refactored confidently without fear of breaking functionality.

### Living Documentation
Tests are the source of truth for expected behavior, including edge cases and UX flows.

### Early Bug Detection
- **Unit tests** catch logic bugs
- **Integration tests** catch wiring/DOM issues
- **E2E tests** confirm real user flows

### Developer Experience
Short red → green → refactor cycles speed up development and improve code quality.

## 🛠️ Tech Stack

- **Frontend**: React 18 + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Routing**: React Router v6
- **Unit + Integration Tests**: Vitest + Testing Library
- **E2E Tests**: Playwright
- **Linting**: ESLint + Prettier
- **Static API**: JSON files served from `/public/api/`

## 📦 Features

- ✅ **Catalog/Home Page** - Product grid with loading and error states
- ✅ **Product Detail Page** - Image gallery, specifications, add to cart
- ✅ **Shopping Cart** - Quantity management, item removal, totals calculation
- ✅ **Checkout Flow** - Form validation, order submission, success confirmation
- ✅ **Cart Persistence** - LocalStorage integration
- ✅ **Responsive Design** - Mobile and desktop breakpoints
- ✅ **Accessibility** - Keyboard navigation, ARIA labels, semantic HTML

## 🚀 Getting Started

### Prerequisites

- Node.js 20.x or higher
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Install Playwright browsers (first time only)
npx playwright install --with-deps
```

### Development

```bash
# Start dev server
npm run dev

# Run unit/integration tests in watch mode
npm test

# Run unit/integration tests with coverage
npm run test:coverage

# Run E2E tests
npm run test:e2e

# Run E2E tests in UI mode
npm run test:e2e:ui
```

### Building

```bash
# Build for production
npm run build

# Preview production build
npm run preview
```

## 🧪 Test Strategy

### Unit Tests
Located in `src/tests/unit/`:
- Pure functions (currency formatting, cart calculations)
- Small components (ProductCard)
- Utilities (cart storage, price formatting)

**Example:**
```typescript
it('formats price in INR', () => {
  expect(formatPrice(10100)).toBe('₹10,100.00');
});
```

### Integration Tests
Located in `src/tests/integration/`:
- Component interactions (catalog fetch + render)
- Add-to-cart flow with cart context
- Cart management (update quantity, remove items)
- LocalStorage persistence

**Example:**
```typescript
it('adds product to cart from product page', async () => {
  render(<ProductPage id="1" />);
  await userEvent.click(screen.getByRole('button', { name: /add to cart/i }));
  expect(screen.getByTestId('cart-count')).toHaveTextContent('1');
});
```

### E2E Tests
Located in `playwright/tests/`:
- Full user flows (catalog → product → cart → checkout)
- Error handling (API failures, empty states)
- Accessibility (keyboard navigation, ARIA labels)

**Example:**
```typescript
test('user can complete full checkout flow', async ({ page }) => {
  await page.goto('/');
  await page.click('text=View', { index: 0 });
  await page.click('text=Add to cart');
  // ... complete checkout flow
});
```

## 📁 Project Structure

```
├── public/
│   └── api/                    # Static JSON API responses
│       ├── products.json
│       ├── product-*.json
│       └── checkout-response.json
├── src/
│   ├── components/             # React components
│   │   ├── ProductCard.tsx
│   │   ├── ProductGrid.tsx
│   │   └── Header.tsx
│   ├── context/                # React context providers
│   │   └── CartContext.tsx
│   ├── lib/                    # Utility functions
│   │   ├── currency.ts
│   │   └── cart.ts
│   ├── pages/                  # Page components
│   │   ├── HomePage.tsx
│   │   ├── ProductPage.tsx
│   │   ├── CartPage.tsx
│   │   └── CheckoutPage.tsx
│   ├── tests/
│   │   ├── unit/               # Unit tests
│   │   └── integration/        # Integration tests
│   ├── types/                  # TypeScript types
│   └── App.tsx
├── playwright/
│   └── tests/                  # E2E tests
├── .github/
│   └── workflows/
│       └── ci.yml              # CI/CD pipeline
└── TDD_NOTES.md                # TDD workflow documentation
```

## 🔄 TDD Workflow

This project follows strict TDD principles:

1. **Red**: Write a failing test
2. **Green**: Implement minimal code to pass
3. **Refactor**: Improve code while keeping tests green
4. **Commit**: Commit with descriptive message

See [TDD_NOTES.md](./TDD_NOTES.md) for detailed examples of TDD cycles.

## 📊 Test Coverage

Coverage thresholds (enforced in CI):
- Statements: 85%
- Branches: 80%
- Functions: 85%
- Lines: 85%

View coverage report:
```bash
npm run test:coverage
# Open coverage/index.html in browser
```

## 🌐 Static API

The app uses static JSON files for API responses:

- `GET /api/products` → `public/api/products.json`
- `GET /api/product-:id` → `public/api/product-<id>.json`
- `POST /api/checkout` → `public/api/checkout-response.json`

Error simulation:
- `GET /?fixture=error` → loads `public/api/products-error.json`

## 🎨 Styling

Built with Tailwind CSS for rapid, responsive UI development. The design is:
- Mobile-first
- Accessible (WCAG 2.1 AA compliant)
- Modern and clean

## 🚢 CI/CD

GitHub Actions workflow (`.github/workflows/ci.yml`) runs on every push/PR:
1. Linting and formatting checks
2. Unit/integration tests with coverage
3. E2E tests with Playwright
4. Coverage report upload

## 📝 Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server |
| `npm run build` | Build for production |
| `npm test` | Run tests in watch mode |
| `npm run test:coverage` | Run tests with coverage |
| `npm run test:e2e` | Run E2E tests |
| `npm run lint` | Run ESLint |
| `npm run format` | Format code with Prettier |

## 🤝 Contributing

This is a demonstration project. When contributing:
1. Write tests first (TDD)
2. Ensure all tests pass
3. Maintain coverage thresholds
4. Follow existing code style

## 📄 License

MIT

## 🙏 Acknowledgments

Built to demonstrate TDD best practices in a modern React application.

