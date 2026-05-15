# Testing Skills - Interview Preparation

## Table of Contents
1. [Testing Pyramid](#testing-pyramid)
2. [React Testing Library vs Enzyme](#react-testing-library-vs-enzyme)
3. [Mocking in Jest](#mocking-in-jest)
4. [Testing Async Operations](#testing-async-operations)
5. [Test Coverage](#test-coverage)
6. [E2E Testing](#e2e-testing)
7. [Testing Best Practices](#testing-best-practices)
8. [Testing Hooks](#testing-hooks)
9. [Integration Testing](#integration-testing)
10. [Testing User Interactions](#testing-user-interactions)

---

## Testing Pyramid

### Question: Explain the testing pyramid and its levels.

**Answer:**

The testing pyramid is a framework for balancing different types of tests.

### Pyramid Levels (Bottom to Top)

```
        /\
       /  \
      / E2E \ (10% - Few, Slow, Expensive)
     /______\
    /        \
   /Integration\ (20% - Some, Medium Speed)
  /____________\
 /              \
/  Unit  Tests   \ (70% - Many, Fast, Cheap)
/__________________\
```

### 1. Unit Tests (70%)

Test individual functions/components in isolation.

**Characteristics:**
- ✅ Fast execution
- ✅ Many tests
- ✅ Isolated (no dependencies)
- ✅ Cheap to maintain
- ✅ Easy to debug

```javascript
// utils.test.js
describe('formatCurrency', () => {
  it('formats number as USD currency', () => {
    expect(formatCurrency(1000)).toBe('$1,000.00');
  });
  
  it('handles negative numbers', () => {
    expect(formatCurrency(-500)).toBe('-$500.00');
  });
  
  it('handles zero', () => {
    expect(formatCurrency(0)).toBe('$0.00');
  });
});

// Button.test.js
import { render, screen } from '@testing-library/react';
import Button from './Button';

describe('Button', () => {
  it('renders with correct text', () => {
    render(<Button>Click me</Button>);
    expect(screen.getByText('Click me')).toBeInTheDocument();
  });
  
  it('calls onClick when clicked', () => {
    const handleClick = jest.fn();
    render(<Button onClick={handleClick}>Click</Button>);
    
    screen.getByText('Click').click();
    expect(handleClick).toHaveBeenCalledTimes(1);
  });
  
  it('is disabled when disabled prop is true', () => {
    render(<Button disabled>Click</Button>);
    expect(screen.getByText('Click')).toBeDisabled();
  });
});
```

### 2. Integration Tests (20%)

Test how components/modules work together.

**Characteristics:**
- Moderate speed
- Test interactions between units
- May use real dependencies
- Medium maintenance cost

```javascript
// LoginForm.test.js
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import LoginForm from './LoginForm';

describe('LoginForm', () => {
  it('submits form with credentials', async () => {
    const handleSubmit = jest.fn();
    render(<LoginForm onSubmit={handleSubmit} />);
    
    // Type into inputs
    await userEvent.type(screen.getByLabelText('Email'), 'user@example.com');
    await userEvent.type(screen.getByLabelText('Password'), 'password123');
    
    // Submit form
    await userEvent.click(screen.getByRole('button', { name: 'Login' }));
    
    // Verify submission
    await waitFor(() => {
      expect(handleSubmit).toHaveBeenCalledWith({
        email: 'user@example.com',
        password: 'password123'
      });
    });
  });
  
  it('shows validation errors for invalid inputs', async () => {
    render(<LoginForm />);
    
    // Submit without filling form
    await userEvent.click(screen.getByRole('button', { name: 'Login' }));
    
    // Check for error messages
    expect(await screen.findByText('Email is required')).toBeInTheDocument();
    expect(await screen.findByText('Password is required')).toBeInTheDocument();
  });
});

// UserDashboard.test.js (integration with API)
import { render, screen, waitFor } from '@testing-library/react';
import { rest } from 'msw';
import { setupServer } from 'msw/node';
import UserDashboard from './UserDashboard';

const server = setupServer(
  rest.get('/api/user', (req, res, ctx) => {
    return res(ctx.json({ id: 1, name: 'John Doe' }));
  })
);

beforeAll(() => server.listen());
afterEach(() => server.resetHandlers());
afterAll(() => server.close());

describe('UserDashboard', () => {
  it('loads and displays user data', async () => {
    render(<UserDashboard />);
    
    expect(screen.getByText('Loading...')).toBeInTheDocument();
    
    await waitFor(() => {
      expect(screen.getByText('John Doe')).toBeInTheDocument();
    });
  });
});
```

### 3. E2E Tests (10%)

Test entire user flows in real browser environment.

**Characteristics:**
- ❌ Slow execution
- ❌ Few tests
- ❌ Expensive to maintain
- ✅ High confidence
- ✅ Tests real scenarios

```javascript
// Playwright E2E test
import { test, expect } from '@playwright/test';

test('user can login and view dashboard', async ({ page }) => {
  // Navigate to login page
  await page.goto('http://localhost:3000/login');
  
  // Fill login form
  await page.fill('[name="email"]', 'user@example.com');
  await page.fill('[name="password"]', 'password123');
  await page.click('button[type="submit"]');
  
  // Wait for navigation to dashboard
  await page.waitForURL('http://localhost:3000/dashboard');
  
  // Verify dashboard content
  await expect(page.locator('h1')).toHaveText('Dashboard');
  await expect(page.locator('.user-name')).toHaveText('John Doe');
});

test('complete checkout flow', async ({ page }) => {
  await page.goto('http://localhost:3000');
  
  // Add items to cart
  await page.click('[data-testid="add-to-cart-1"]');
  await page.click('[data-testid="add-to-cart-2"]');
  
  // Go to cart
  await page.click('[data-testid="cart-icon"]');
  await expect(page.locator('.cart-items')).toHaveCount(2);
  
  // Proceed to checkout
  await page.click('button:has-text("Checkout")');
  
  // Fill shipping info
  await page.fill('[name="address"]', '123 Main St');
  await page.fill('[name="city"]', 'New York');
  await page.fill('[name="zip"]', '10001');
  
  // Complete order
  await page.click('button:has-text("Place Order")');
  
  // Verify confirmation
  await expect(page.locator('.confirmation')).toBeVisible();
  await expect(page.locator('.order-number')).toContainText('#');
});
```

### Why This Distribution?

| Level | Count | Speed | Cost | Confidence |
|-------|-------|-------|------|------------|
| Unit | Many (70%) | Fast | Low | Moderate |
| Integration | Some (20%) | Medium | Medium | High |
| E2E | Few (10%) | Slow | High | Highest |

**Philosophy:**
- More lower-level tests (cheap, fast, specific feedback)
- Fewer high-level tests (expensive, slow, broad coverage)
- Balance confidence with speed and cost

### Anti-Pattern: Ice Cream Cone

```
     /\
    /  \
   / E2E \        ❌ Too many E2E tests
  /______\
 /        \
/  Unit    \      ❌ Too few unit tests
/___________\
```

**Problems:**
- Slow test suite
- Expensive to maintain
- Hard to debug failures
- Flaky tests

---

## React Testing Library vs Enzyme

### Question: What is React Testing Library and how does it differ from Enzyme?

**Answer:**

### React Testing Library (Recommended)

**Philosophy**: Test components the way users interact with them.

**Key Principles:**
- Query by accessible roles, labels, text
- Discourage testing implementation details
- Encourage accessible markup

```javascript
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import LoginForm from './LoginForm';

describe('LoginForm', () => {
  it('allows user to login', async () => {
    const handleSubmit = jest.fn();
    render(<LoginForm onSubmit={handleSubmit} />);
    
    // Query by accessible label (encourages accessibility)
    const emailInput = screen.getByLabelText('Email');
    const passwordInput = screen.getByLabelText('Password');
    const submitButton = screen.getByRole('button', { name: 'Login' });
    
    // Simulate user interactions
    await userEvent.type(emailInput, 'user@example.com');
    await userEvent.type(passwordInput, 'password123');
    await userEvent.click(submitButton);
    
    // Assert on behavior
    await waitFor(() => {
      expect(handleSubmit).toHaveBeenCalledWith({
        email: 'user@example.com',
        password: 'password123'
      });
    });
  });
});
```

**Query Methods:**
```javascript
// Accessible queries (preferred)
screen.getByRole('button', { name: 'Submit' });
screen.getByLabelText('Email');
screen.getByPlaceholderText('Enter email');
screen.getByText('Welcome');
screen.getByDisplayValue('John');

// Semantic queries
screen.getByAltText('Profile picture');
screen.getByTitle('Close');

// Test IDs (last resort)
screen.getByTestId('submit-button');

// Query variants
getBy...    // Throws if not found
queryBy...  // Returns null if not found
findBy...   // Returns promise, waits for element
```

**Pros:**
- ✅ Encourages best practices
- ✅ Tests user behavior, not implementation
- ✅ Promotes accessibility
- ✅ Better error messages
- ✅ Actively maintained
- ✅ Works with any React renderer

**Cons:**
- ❌ Can't easily test implementation details
- ❌ Steeper learning curve for some

### Enzyme (Legacy)

**Philosophy**: Test component implementation details.

**Key Features:**
- Shallow rendering
- Direct access to component instance
- Manipulate props and state directly

```javascript
import { shallow, mount } from 'enzyme';
import LoginForm from './LoginForm';

describe('LoginForm', () => {
  it('updates state when inputs change', () => {
    const wrapper = shallow(<LoginForm />);
    
    // Access component instance
    const instance = wrapper.instance();
    
    // Find elements by class/id
    const emailInput = wrapper.find('#email');
    const passwordInput = wrapper.find('.password-input');
    
    // Simulate events
    emailInput.simulate('change', { target: { value: 'user@example.com' } });
    passwordInput.simulate('change', { target: { value: 'password123' } });
    
    // Check state directly
    expect(instance.state.email).toBe('user@example.com');
    expect(instance.state.password).toBe('password123');
  });
  
  it('calls handleSubmit when form is submitted', () => {
    const handleSubmit = jest.fn();
    const wrapper = shallow(<LoginForm onSubmit={handleSubmit} />);
    
    // Manipulate state directly
    wrapper.setState({
      email: 'user@example.com',
      password: 'password123'
    });
    
    // Find form and simulate submit
    wrapper.find('form').simulate('submit', { preventDefault: jest.fn() });
    
    expect(handleSubmit).toHaveBeenCalled();
  });
});
```

**Pros:**
- ✅ Can test implementation details
- ✅ Shallow rendering (fast)
- ✅ Familiar API for existing users

**Cons:**
- ❌ Not actively maintained
- ❌ Encourages testing implementation over behavior
- ❌ Can lead to brittle tests
- ❌ Doesn't work well with hooks
- ❌ Doesn't promote accessibility

### Comparison

| Feature | React Testing Library | Enzyme |
|---------|----------------------|--------|
| **Philosophy** | User behavior | Implementation |
| **Queries** | Accessible | CSS selectors |
| **State access** | No | Yes |
| **Props access** | No | Yes |
| **Shallow render** | No | Yes |
| **Hooks support** | Excellent | Limited |
| **Maintenance** | Active | Discontinued |
| **Accessibility** | Encouraged | Not focused |
| **Learning curve** | Moderate | Moderate |

### Migration Example

```javascript
// ❌ Enzyme (implementation-focused)
it('updates count when button is clicked', () => {
  const wrapper = shallow(<Counter />);
  
  expect(wrapper.state('count')).toBe(0);
  
  wrapper.find('.increment-button').simulate('click');
  
  expect(wrapper.state('count')).toBe(1);
});

// ✅ React Testing Library (behavior-focused)
it('increments count when button is clicked', async () => {
  render(<Counter />);
  
  expect(screen.getByText('Count: 0')).toBeInTheDocument();
  
  await userEvent.click(screen.getByRole('button', { name: 'Increment' }));
  
  expect(screen.getByText('Count: 1')).toBeInTheDocument();
});
```

### When to Use Each

**React Testing Library:**
- ✅ New projects
- ✅ Testing user behavior
- ✅ Accessibility matters
- ✅ Functional components with hooks

**Enzyme:**
- ❌ Not recommended for new projects
- Use only if maintaining legacy codebase

---

## Mocking in Jest

### Question: Explain mocking strategies in Jest.

**Answer:**

Mocking replaces real implementations with test doubles to isolate code under test.

### 1. Mock Functions (jest.fn())

```javascript
// Simple mock
const mockFn = jest.fn();

mockFn('arg1', 'arg2');
mockFn('arg3');

// Check calls
expect(mockFn).toHaveBeenCalled();
expect(mockFn).toHaveBeenCalledTimes(2);
expect(mockFn).toHaveBeenCalledWith('arg1', 'arg2');
expect(mockFn).toHaveBeenLastCalledWith('arg3');

// Mock implementation
const add = jest.fn((a, b) => a + b);
expect(add(1, 2)).toBe(3);

// Mock return value
const getValue = jest.fn();
getValue.mockReturnValue(42);
expect(getValue()).toBe(42);

// Mock return value once
getValue.mockReturnValueOnce(1).mockReturnValueOnce(2);
expect(getValue()).toBe(1);
expect(getValue()).toBe(2);
expect(getValue()).toBe(42); // Falls back to mockReturnValue

// Mock resolved promise
const fetchData = jest.fn();
fetchData.mockResolvedValue({ data: 'success' });

// Mock rejected promise
fetchData.mockRejectedValue(new Error('Failed'));

// Check mock calls
expect(mockFn.mock.calls).toEqual([
  ['arg1', 'arg2'],
  ['arg3']
]);

expect(mockFn.mock.results).toEqual([
  { type: 'return', value: undefined },
  { type: 'return', value: undefined }
]);
```

### 2. Mock Modules (jest.mock())

```javascript
// api.js
export const fetchUser = async (id) => {
  const response = await fetch(`/api/users/${id}`);
  return response.json();
};

// UserProfile.test.js
import { fetchUser } from './api';
import UserProfile from './UserProfile';

jest.mock('./api');

describe('UserProfile', () => {
  it('displays user data', async () => {
    fetchUser.mockResolvedValue({
      id: 1,
      name: 'John Doe',
      email: 'john@example.com'
    });
    
    render(<UserProfile userId={1} />);
    
    expect(await screen.findByText('John Doe')).toBeInTheDocument();
    expect(await screen.findByText('john@example.com')).toBeInTheDocument();
  });
  
  it('handles errors', async () => {
    fetchUser.mockRejectedValue(new Error('API Error'));
    
    render(<UserProfile userId={1} />);
    
    expect(await screen.findByText('Error loading user')).toBeInTheDocument();
  });
});
```

### 3. Mock Implementation

```javascript
// Provide custom implementation
jest.mock('./api', () => ({
  fetchUser: jest.fn((id) => {
    if (id === 1) {
      return Promise.resolve({ id: 1, name: 'John' });
    }
    return Promise.reject(new Error('Not found'));
  })
}));

// Partial mock (keep some real exports)
jest.mock('./utils', () => ({
  ...jest.requireActual('./utils'),
  formatDate: jest.fn()
}));
```

### 4. Spy on Methods (jest.spyOn())

```javascript
// Spy on object method
const user = {
  getName: () => 'John',
  getAge: () => 30
};

const spy = jest.spyOn(user, 'getName');

user.getName();
expect(spy).toHaveBeenCalled();

// Spy with mock implementation
spy.mockReturnValue('Jane');
expect(user.getName()).toBe('Jane');

// Restore original implementation
spy.mockRestore();
expect(user.getName()).toBe('John');

// Spy on imported function
import * as api from './api';

const spy = jest.spyOn(api, 'fetchUser');
spy.mockResolvedValue({ id: 1, name: 'John' });
```

### 5. Mock Timers

```javascript
// Mock setTimeout, setInterval, Date
jest.useFakeTimers();

test('calls callback after timeout', () => {
  const callback = jest.fn();
  setTimeout(callback, 1000);
  
  expect(callback).not.toHaveBeenCalled();
  
  // Fast-forward time
  jest.advanceTimersByTime(1000);
  
  expect(callback).toHaveBeenCalled();
});

test('calls callback multiple times', () => {
  const callback = jest.fn();
  setInterval(callback, 1000);
  
  jest.advanceTimersByTime(3000);
  
  expect(callback).toHaveBeenCalledTimes(3);
});

// Run all timers
jest.runAllTimers();

// Run only pending timers
jest.runOnlyPendingTimers();

// Cleanup
jest.useRealTimers();
```

### 6. Mock Axios/Fetch

```javascript
// Mock axios
import axios from 'axios';

jest.mock('axios');

test('fetches data from API', async () => {
  const data = { users: [{ id: 1, name: 'John' }] };
  axios.get.mockResolvedValue({ data });
  
  const result = await fetchUsers();
  
  expect(axios.get).toHaveBeenCalledWith('/api/users');
  expect(result).toEqual(data);
});

// Mock fetch with MSW (Mock Service Worker) - Better approach
import { rest } from 'msw';
import { setupServer } from 'msw/node';

const server = setupServer(
  rest.get('/api/users', (req, res, ctx) => {
    return res(
      ctx.json([
        { id: 1, name: 'John' },
        { id: 2, name: 'Jane' }
      ])
    );
  })
);

beforeAll(() => server.listen());
afterEach(() => server.resetHandlers());
afterAll(() => server.close());

test('fetches users', async () => {
  const users = await fetchUsers();
  expect(users).toHaveLength(2);
});
```

### 7. Manual Mocks

```javascript
// __mocks__/axios.js
module.exports = {
  get: jest.fn(() => Promise.resolve({ data: {} })),
  post: jest.fn(() => Promise.resolve({ data: {} }))
};

// __mocks__/fs.js
module.exports = {
  readFileSync: jest.fn(),
  writeFileSync: jest.fn()
};

// Use in test
jest.mock('axios'); // Auto-loads from __mocks__/axios.js
```

### 8. Clear/Reset Mocks

```javascript
const mockFn = jest.fn();

beforeEach(() => {
  // Clear call history, but keep mock implementation
  mockFn.mockClear();
  
  // Reset mock implementation
  mockFn.mockReset();
  
  // Reset and restore original implementation
  mockFn.mockRestore();
});

// Or configure globally
// jest.config.js
module.exports = {
  clearMocks: true,
  resetMocks: true,
  restoreMocks: true
};
```

### Best Practices

```javascript
// ✅ Mock at module level
jest.mock('./api');

// ✅ Reset mocks between tests
afterEach(() => {
  jest.clearAllMocks();
});

// ✅ Mock only what you need
jest.mock('./utils', () => ({
  ...jest.requireActual('./utils'),
  onlyMockThis: jest.fn()
}));

// ❌ Don't over-mock
// Mocking everything makes tests less valuable

// ✅ Use MSW for API mocking (more realistic)
const server = setupServer(
  rest.get('/api/data', (req, res, ctx) => {
    return res(ctx.json({ data: 'value' }));
  })
);
```

---

## Testing Async Operations

### Question: How do you test async operations in React components?

**Answer:**

### 1. Using findBy Queries

```javascript
import { render, screen } from '@testing-library/react';
import UserProfile from './UserProfile';

test('displays user data after loading', async () => {
  render(<UserProfile userId={1} />);
  
  // findBy returns a promise and waits for element
  const userName = await screen.findByText('John Doe');
  expect(userName).toBeInTheDocument();
  
  // Can also use regex
  const email = await screen.findByText(/john@example/i);
  expect(email).toBeInTheDocument();
});
```

### 2. Using waitFor

```javascript
import { render, screen, waitFor } from '@testing-library/react';

test('shows success message after submit', async () => {
  render(<ContactForm />);
  
  userEvent.click(screen.getByRole('button', { name: 'Submit' }));
  
  await waitFor(() => {
    expect(screen.getByText('Form submitted successfully')).toBeInTheDocument();
  });
});

// With timeout and interval options
await waitFor(
  () => {
    expect(screen.getByText('Loaded')).toBeInTheDocument();
  },
  { timeout: 3000, interval: 100 }
);
```

### 3. Testing Loading States

```javascript
test('shows loading state then data', async () => {
  render(<DataComponent />);
  
  // Check loading state
  expect(screen.getByText('Loading...')).toBeInTheDocument();
  
  // Wait for data to load
  expect(await screen.findByText('Data loaded')).toBeInTheDocument();
  
  // Loading should be gone
  expect(screen.queryByText('Loading...')).not.toBeInTheDocument();
});
```

### 4. Testing Error States

```javascript
test('shows error message on failure', async () => {
  // Mock API to return error
  server.use(
    rest.get('/api/data', (req, res, ctx) => {
      return res(ctx.status(500), ctx.json({ error: 'Server error' }));
    })
  );
  
  render(<DataComponent />);
  
  // Wait for error message
  expect(await screen.findByText('Error loading data')).toBeInTheDocument();
});
```

### 5. Testing Multiple Async Updates

```javascript
test('handles multiple async updates', async () => {
  render(<MultiStepForm />);
  
  // Step 1
  await userEvent.type(screen.getByLabelText('Name'), 'John');
  await userEvent.click(screen.getByText('Next'));
  
  // Wait for step 2
  expect(await screen.findByText('Step 2')).toBeInTheDocument();
  
  // Step 2
  await userEvent.type(screen.getByLabelText('Email'), 'john@example.com');
  await userEvent.click(screen.getByText('Next'));
  
  // Wait for confirmation
  expect(await screen.findByText('Confirmation')).toBeInTheDocument();
});
```

### 6. Testing Promises

```javascript
test('resolves promise correctly', async () => {
  const promise = fetchData();
  
  await expect(promise).resolves.toEqual({ data: 'value' });
});

test('rejects promise with error', async () => {
  const promise = fetchInvalidData();
  
  await expect(promise).rejects.toThrow('Invalid data');
});
```

### 7. Testing with act()

```javascript
import { act } from '@testing-library/react';

test('updates state asynchronously', async () => {
  const { rerender } = render(<Component />);
  
  await act(async () => {
    await someAsyncOperation();
  });
  
  rerender(<Component />);
  
  expect(screen.getByText('Updated')).toBeInTheDocument();
});
```

### 8. Testing useEffect with Async

```javascript
function UserProfile({ userId }) {
  const [user, setUser] = useState(null);
  
  useEffect(() => {
    let cancelled = false;
    
    async function fetchUser() {
      const data = await api.getUser(userId);
      if (!cancelled) {
        setUser(data);
      }
    }
    
    fetchUser();
    
    return () => {
      cancelled = true;
    };
  }, [userId]);
  
  return user ? <div>{user.name}</div> : <div>Loading...</div>;
}

test('fetches user on mount', async () => {
  render(<UserProfile userId={1} />);
  
  expect(screen.getByText('Loading...')).toBeInTheDocument();
  
  expect(await screen.findByText('John Doe')).toBeInTheDocument();
});

test('cancels fetch on unmount', async () => {
  const { unmount } = render(<UserProfile userId={1} />);
  
  unmount();
  
  // Verify no errors from setting state after unmount
});
```

### 9. Testing Debounced Functions

```javascript
test('debounces search input', async () => {
  jest.useFakeTimers();
  const handleSearch = jest.fn();
  
  render(<SearchInput onSearch={handleSearch} />);
  
  const input = screen.getByRole('textbox');
  
  // Type quickly
  await userEvent.type(input, 'test');
  
  // Shouldn't call yet
  expect(handleSearch).not.toHaveBeenCalled();
  
  // Fast-forward timers
  act(() => {
    jest.advanceTimersByTime(500);
  });
  
  // Now it should be called
  expect(handleSearch).toHaveBeenCalledWith('test');
  
  jest.useRealTimers();
});
```

### 10. Testing Intervals

```javascript
test('polls for updates', async () => {
  jest.useFakeTimers();
  const fetchData = jest.fn();
  
  render(<PollingComponent fetchData={fetchData} interval={5000} />);
  
  // Initial fetch
  expect(fetchData).toHaveBeenCalledTimes(1);
  
  // After 5 seconds
  act(() => {
    jest.advanceTimersByTime(5000);
  });
  expect(fetchData).toHaveBeenCalledTimes(2);
  
  // After 10 seconds
  act(() => {
    jest.advanceTimersByTime(5000);
  });
  expect(fetchData).toHaveBeenCalledTimes(3);
  
  jest.useRealTimers();
});
```

### Common Patterns

```javascript
// ✅ Use findBy for elements that appear after async operations
const element = await screen.findByText('Loaded');

// ✅ Use waitFor for complex assertions
await waitFor(() => {
  expect(screen.getByText('Success')).toBeInTheDocument();
  expect(callback).toHaveBeenCalled();
});

// ✅ Use queryBy to assert element doesn't exist
expect(screen.queryByText('Loading')).not.toBeInTheDocument();

// ❌ Don't use getBy for elements that might not exist yet
// expect(screen.getByText('Loaded')).toBeInTheDocument(); // Throws immediately

// ✅ Clean up timers
afterEach(() => {
  jest.useRealTimers();
});
```

---

## Test Coverage

### Question: What is test coverage and what metrics matter?

**Answer:**

Test coverage measures how much of your code is executed during tests.

### Coverage Metrics

#### 1. Statement Coverage

Percentage of statements executed.

```javascript
// utils.js
export function divide(a, b) {
  if (b === 0) {
    return 0; // Statement 1
  }
  return a / b; // Statement 2
}

// Test with 50% statement coverage
test('divides numbers', () => {
  expect(divide(10, 2)).toBe(5); // Only executes statement 2
});

// Test with 100% statement coverage
test('divides numbers', () => {
  expect(divide(10, 2)).toBe(5); // Statement 2
  expect(divide(10, 0)).toBe(0); // Statement 1
});
```

#### 2. Branch Coverage

Percentage of conditional branches taken.

```javascript
export function getDiscount(price, isMember) {
  if (price > 100 && isMember) { // Branch 1
    return price * 0.2;
  } else if (price > 100) { // Branch 2
    return price * 0.1;
  }
  return 0; // Branch 3
}

// 33% branch coverage (only branch 3)
test('no discount for low price', () => {
  expect(getDiscount(50, false)).toBe(0);
});

// 100% branch coverage
test('calculates discount correctly', () => {
  expect(getDiscount(50, false)).toBe(0);       // Branch 3
  expect(getDiscount(150, false)).toBe(15);     // Branch 2
  expect(getDiscount(150, true)).toBe(30);      // Branch 1
});
```

#### 3. Function Coverage

Percentage of functions called.

```javascript
// utils.js
export function add(a, b) {
  return a + b;
}

export function subtract(a, b) {
  return a - b;
}

export function multiply(a, b) {
  return a * b;
}

// 33% function coverage (only tests add)
test('adds numbers', () => {
  expect(add(1, 2)).toBe(3);
});

// 100% function coverage
test('math operations', () => {
  expect(add(1, 2)).toBe(3);
  expect(subtract(5, 3)).toBe(2);
  expect(multiply(2, 3)).toBe(6);
});
```

#### 4. Line Coverage

Percentage of lines executed (similar to statement coverage).

### Running Coverage

```bash
# Jest
npm test -- --coverage

# Create React App
npm test -- --coverage --watchAll=false

# Generate HTML report
npm test -- --coverage --coverageReporters=html

# Specific files
npm test -- --coverage --collectCoverageFrom='src/**/*.{js,jsx}'
```

### Coverage Configuration

```javascript
// jest.config.js
module.exports = {
  collectCoverage: true,
  collectCoverageFrom: [
    'src/**/*.{js,jsx,ts,tsx}',
    '!src/**/*.test.{js,jsx,ts,tsx}',
    '!src/index.js',
    '!src/reportWebVitals.js'
  ],
  coverageThresholds: {
    global: {
      branches: 80,
      functions: 80,
      lines: 80,
      statements: 80
    },
    './src/utils/': {
      branches: 90,
      functions: 90,
      lines: 90,
      statements: 90
    }
  },
  coverageReporters: ['text', 'html', 'lcov'],
  coverageDirectory: 'coverage'
};
```

### Coverage Report

```bash
$ npm test -- --coverage

 PASS  src/utils/math.test.js
  ✓ adds numbers (3ms)
  ✓ divides numbers (1ms)

--------------------|----------|----------|----------|----------|
File                |  % Stmts | % Branch |  % Funcs |  % Lines |
--------------------|----------|----------|----------|----------|
All files           |      100 |      100 |      100 |      100 |
 src/utils          |      100 |      100 |      100 |      100 |
  math.js           |      100 |      100 |      100 |      100 |
--------------------|----------|----------|----------|----------|
```

### What Coverage Doesn't Tell You

```javascript
// 100% coverage but poor test quality
export function add(a, b) {
  return a + b;
}

// ❌ Bad test - has coverage but no assertions
test('calls add function', () => {
  add(1, 2); // Executes code but doesn't verify result
});

// ✅ Good test - coverage AND correct behavior
test('adds numbers correctly', () => {
  expect(add(1, 2)).toBe(3);
  expect(add(-1, 1)).toBe(0);
  expect(add(0, 0)).toBe(0);
});

// 100% coverage doesn't catch edge cases
export function divide(a, b) {
  return a / b;
}

// Has coverage but misses edge case
test('divides numbers', () => {
  expect(divide(10, 2)).toBe(5);
  // Missing: divide(10, 0) => Infinity
});
```

### Realistic Coverage Goals

```
✅ Utilities/Pure Functions: 90-100%
✅ Business Logic: 80-90%
✅ React Components: 70-80%
✅ Integration Points: 60-70%
❌ Don't aim for 100% everywhere
```

### Excluding from Coverage

```javascript
// Exclude single line
/* istanbul ignore next */
if (process.env.NODE_ENV === 'development') {
  console.log('Debug info');
}

// Exclude function
/* istanbul ignore next */
function debugOnly() {
  // Development only code
}

// Exclude file
// Add to jest.config.js collectCoverageFrom exceptions
'!src/config.js'
```

### CI/CD Integration

```yaml
# .github/workflows/test.yml
name: Tests
on: push

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Run tests
        run: npm test -- --coverage
      - name: Check coverage thresholds
        run: npm test -- --coverage --coverageThreshold='{"global":{"lines":80}}'
      - name: Upload coverage
        uses: codecov/codecov-action@v2
```

### Best Practices

```javascript
// ✅ Focus on critical paths
// ✅ Test edge cases
// ✅ Test error conditions
// ✅ Don't obsess over 100%
// ❌ Don't write tests just for coverage
// ❌ Don't ignore uncovered complex code
```

**Remember**: Coverage is a metric, not a goal. High-quality tests matter more than high coverage numbers.

---

## Additional Resources

- [Jest Documentation](https://jestjs.io/)
- [React Testing Library](https://testing-library.com/react)
- [Testing Library Queries](https://testing-library.com/docs/queries/about)
- [MSW (Mock Service Worker)](https://mswjs.io/)
- [Playwright](https://playwright.dev/)
- [Cypress](https://www.cypress.io/)
