# React Skills - Interview Preparation

## Table of Contents
1. [Virtual DOM and Reconciliation](#virtual-dom-and-reconciliation)
2. [React Hooks](#react-hooks)
3. [Component Lifecycle](#component-lifecycle)
4. [Prop Drilling Solutions](#prop-drilling-solutions)
5. [Controlled vs Uncontrolled Components](#controlled-vs-uncontrolled-components)
6. [Higher-Order Components and Render Props](#higher-order-components-and-render-props)
7. [React.memo()](#reactmemo)
8. [Context API](#context-api)
9. [Error Boundaries](#error-boundaries)
10. [React Performance Optimization](#react-performance-optimization)

---

## Virtual DOM and Reconciliation

### Question: Explain the Virtual DOM and how React uses it for reconciliation.

**Answer:**

The Virtual DOM is a lightweight JavaScript representation of the actual DOM. It's a programming concept where a virtual representation of the UI is kept in memory and synced with the real DOM through a process called reconciliation.

**How it works:**

1. **Initial Render**: React creates a Virtual DOM tree representing the UI
2. **State/Props Change**: When data changes, React creates a new Virtual DOM tree
3. **Diffing Algorithm**: React compares the new tree with the previous one
4. **Minimal Changes**: React calculates the minimal set of changes needed
5. **Batch Update**: React batches these changes and updates only affected real DOM nodes

**Key Benefits:**
- **Performance**: Manipulating the Virtual DOM is faster than direct DOM manipulation
- **Batching**: Multiple updates are batched together
- **Predictable**: Declarative updates make reasoning about state easier

**Reconciliation Process:**
```javascript
// Before state change
<ul>
  <li key="1">Item 1</li>
  <li key="2">Item 2</li>
</ul>

// After state change
<ul>
  <li key="1">Item 1</li>
  <li key="2">Item 2 Updated</li>
  <li key="3">Item 3</li>
</ul>

// React will:
// 1. Keep first <li> as is
// 2. Update text in second <li>
// 3. Insert new third <li>
```

**Keys in Lists:**
Keys help React identify which items have changed, been added, or removed. Use stable, unique IDs rather than array indices for better performance.

```javascript
// Bad - using index
{items.map((item, index) => <Item key={index} {...item} />)}

// Good - using unique ID
{items.map(item => <Item key={item.id} {...item} />)}
```

---

## React Hooks

### Question: What are React Hooks and why were they introduced? Explain useState, useEffect, useCallback, and useMemo.

**Answer:**

React Hooks were introduced in React 16.8 to allow functional components to use state and lifecycle features without writing class components.

### Why Hooks?
- **Reuse Stateful Logic**: Custom hooks enable sharing logic between components
- **Simplified Code**: No need for classes, `this`, or binding methods
- **Better Code Organization**: Related logic can be grouped together
- **Smaller Bundle Size**: Functional components are more minifiable

### useState

Manages local component state in functional components.

```javascript
const [state, setState] = useState(initialValue);

// Example
function Counter() {
  const [count, setCount] = useState(0);
  
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
      <button onClick={() => setCount(prev => prev + 1)}>Increment (functional)</button>
    </div>
  );
}
```

**Key Points:**
- Updates are asynchronous
- Can use functional updates: `setState(prev => prev + 1)`
- Multiple state variables can be used in one component
- State is preserved between re-renders

### useEffect

Handles side effects (data fetching, subscriptions, DOM manipulation).

```javascript
useEffect(() => {
  // Effect code
  return () => {
    // Cleanup code
  };
}, [dependencies]);

// Example: Data fetching
function UserProfile({ userId }) {
  const [user, setUser] = useState(null);
  
  useEffect(() => {
    let cancelled = false;
    
    async function fetchUser() {
      const response = await fetch(`/api/users/${userId}`);
      const data = await response.json();
      if (!cancelled) {
        setUser(data);
      }
    }
    
    fetchUser();
    
    return () => {
      cancelled = true; // Cleanup
    };
  }, [userId]); // Re-run when userId changes
  
  return user ? <div>{user.name}</div> : <div>Loading...</div>;
}
```

**Dependency Array:**
- `[]`: Runs once after mount (like componentDidMount)
- `[dep1, dep2]`: Runs when dependencies change
- No array: Runs after every render

### useCallback

Memoizes callback functions to prevent unnecessary re-renders of child components.

```javascript
const memoizedCallback = useCallback(() => {
  // Function code
}, [dependencies]);

// Example
function Parent() {
  const [count, setCount] = useState(0);
  const [text, setText] = useState('');
  
  // Without useCallback - new function created on every render
  const handleClick = () => {
    console.log('Clicked');
  };
  
  // With useCallback - same function reference unless dependencies change
  const memoizedHandleClick = useCallback(() => {
    console.log('Clicked', count);
  }, [count]);
  
  return (
    <>
      <input value={text} onChange={e => setText(e.target.value)} />
      <MemoizedChild onClick={memoizedHandleClick} />
    </>
  );
}

const MemoizedChild = React.memo(({ onClick }) => {
  console.log('Child rendered');
  return <button onClick={onClick}>Click</button>;
});
```

**When to Use:**
- Passing callbacks to memoized child components
- Dependencies of other hooks (useEffect, useMemo)
- Expensive function creation

### useMemo

Memoizes computed values to prevent expensive recalculations on every render.

```javascript
const memoizedValue = useMemo(() => computeExpensiveValue(a, b), [a, b]);

// Example
function ProductList({ products, filter }) {
  // Without useMemo - filters on every render
  const filteredProducts = products.filter(p => p.category === filter);
  
  // With useMemo - only recalculates when products or filter changes
  const memoizedFilteredProducts = useMemo(() => {
    console.log('Filtering products...');
    return products.filter(p => p.category === filter);
  }, [products, filter]);
  
  return (
    <ul>
      {memoizedFilteredProducts.map(product => (
        <li key={product.id}>{product.name}</li>
      ))}
    </ul>
  );
}
```

**When to Use:**
- Expensive calculations
- Referential equality matters (object/array passed to memo'd component)
- Derived data from props/state

**Don't Overuse:**
Memoization has overhead. Only use when you have performance issues.

---

## Component Lifecycle

### Question: Explain component lifecycle in class components vs hooks.

**Answer:**

### Class Component Lifecycle

**Mounting Phase:**
1. `constructor()` - Initialize state, bind methods
2. `static getDerivedStateFromProps()` - Sync state with props
3. `render()` - Return JSX
4. `componentDidMount()` - Side effects, API calls, subscriptions

**Updating Phase:**
1. `static getDerivedStateFromProps()` - Sync state with props
2. `shouldComponentUpdate()` - Optimization, return true/false
3. `render()` - Return updated JSX
4. `getSnapshotBeforeUpdate()` - Capture DOM info before update
5. `componentDidUpdate()` - Side effects after update

**Unmounting Phase:**
1. `componentWillUnmount()` - Cleanup (timers, subscriptions)

**Error Handling:**
1. `static getDerivedStateFromError()` - Update state on error
2. `componentDidCatch()` - Log error info

### Hooks Equivalent

```javascript
// Class component
class UserProfile extends Component {
  constructor(props) {
    super(props);
    this.state = { user: null, loading: true };
  }
  
  componentDidMount() {
    this.fetchUser();
    this.timer = setInterval(this.refresh, 5000);
  }
  
  componentDidUpdate(prevProps) {
    if (prevProps.userId !== this.props.userId) {
      this.fetchUser();
    }
  }
  
  componentWillUnmount() {
    clearInterval(this.timer);
  }
  
  fetchUser = async () => {
    const user = await api.getUser(this.props.userId);
    this.setState({ user, loading: false });
  };
  
  render() {
    return <div>{this.state.user?.name}</div>;
  }
}

// Functional component with hooks
function UserProfile({ userId }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    let cancelled = false;
    
    async function fetchUser() {
      const userData = await api.getUser(userId);
      if (!cancelled) {
        setUser(userData);
        setLoading(false);
      }
    }
    
    fetchUser();
    const timer = setInterval(fetchUser, 5000);
    
    return () => {
      cancelled = true;
      clearInterval(timer);
    };
  }, [userId]); // Re-run when userId changes
  
  return <div>{user?.name}</div>;
}
```

**Mapping:**
- `componentDidMount` → `useEffect(() => {}, [])`
- `componentDidUpdate` → `useEffect(() => {})`
- `componentWillUnmount` → `useEffect(() => { return () => {} }, [])`
- `shouldComponentUpdate` → `React.memo()`

---

## Prop Drilling Solutions

### Question: What is prop drilling and how do you solve it?

**Answer:**

**Prop Drilling** is the process of passing props through multiple intermediate components that don't need the data, just to get it to a deeply nested component.

### Problem Example

```javascript
function App() {
  const [user, setUser] = useState({ name: 'John', theme: 'dark' });
  return <Dashboard user={user} />;
}

function Dashboard({ user }) {
  return <Sidebar user={user} />; // Just passing through
}

function Sidebar({ user }) {
  return <UserMenu user={user} />; // Just passing through
}

function UserMenu({ user }) {
  return <div>{user.name}</div>; // Finally used here
}
```

### Solution 1: Context API

```javascript
const UserContext = createContext();

function App() {
  const [user, setUser] = useState({ name: 'John', theme: 'dark' });
  
  return (
    <UserContext.Provider value={{ user, setUser }}>
      <Dashboard />
    </UserContext.Provider>
  );
}

function Dashboard() {
  return <Sidebar />; // No prop passing needed
}

function Sidebar() {
  return <UserMenu />;
}

function UserMenu() {
  const { user } = useContext(UserContext);
  return <div>{user.name}</div>;
}
```

### Solution 2: State Management (Redux, Zustand)

```javascript
// Zustand store
const useUserStore = create(set => ({
  user: { name: 'John', theme: 'dark' },
  setUser: user => set({ user })
}));

function UserMenu() {
  const user = useUserStore(state => state.user);
  return <div>{user.name}</div>;
}
```

### Solution 3: Component Composition

```javascript
function App() {
  const [user, setUser] = useState({ name: 'John' });
  
  return (
    <Dashboard>
      <UserMenu user={user} />
    </Dashboard>
  );
}

function Dashboard({ children }) {
  return (
    <div className="dashboard">
      <Sidebar>{children}</Sidebar>
    </div>
  );
}

function Sidebar({ children }) {
  return <div className="sidebar">{children}</div>;
}
```

### Solution 4: Render Props

```javascript
function App() {
  return (
    <UserProvider>
      {({ user }) => <UserMenu user={user} />}
    </UserProvider>
  );
}
```

**When to Use Each:**
- **Context**: Global data (theme, auth, language)
- **State Management**: Complex state, multiple sources
- **Composition**: Layout components, flexible structure
- **Render Props**: Data fetching, reusable logic (mostly replaced by hooks)

---

## Controlled vs Uncontrolled Components

### Question: Explain controlled vs uncontrolled components.

**Answer:**

### Controlled Components

React state is the "single source of truth" for form inputs.

```javascript
function ControlledForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log({ name, email });
  };
  
  return (
    <form onSubmit={handleSubmit}>
      <input
        value={name}
        onChange={e => setName(e.target.value)}
        placeholder="Name"
      />
      <input
        value={email}
        onChange={e => setEmail(e.target.value)}
        placeholder="Email"
      />
      <button type="submit">Submit</button>
    </form>
  );
}
```

**Pros:**
- Full control over input value
- Can validate on each keystroke
- Can enforce formatting
- Can conditionally disable submit
- Easy to implement dynamic forms

**Cons:**
- More verbose
- Re-renders on every keystroke
- More code for simple forms

### Uncontrolled Components

DOM is the source of truth. Use refs to access values when needed.

```javascript
function UncontrolledForm() {
  const nameRef = useRef();
  const emailRef = useRef();
  
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log({
      name: nameRef.current.value,
      email: emailRef.current.value
    });
  };
  
  return (
    <form onSubmit={handleSubmit}>
      <input ref={nameRef} defaultValue="" placeholder="Name" />
      <input ref={emailRef} defaultValue="" placeholder="Email" />
      <button type="submit">Submit</button>
    </form>
  );
}
```

**Pros:**
- Less code
- Better performance (no re-renders)
- Easier for simple forms
- Better for third-party integrations

**Cons:**
- Less control
- Harder to validate on change
- Can't easily implement dynamic behavior

### Mixed Approach

```javascript
function MixedForm() {
  const [email, setEmail] = useState(''); // Controlled - needs validation
  const nameRef = useRef(); // Uncontrolled - simple text input
  
  const isValidEmail = email.includes('@');
  
  return (
    <form>
      <input ref={nameRef} placeholder="Name" />
      <input
        value={email}
        onChange={e => setEmail(e.target.value)}
        placeholder="Email"
      />
      {!isValidEmail && <span>Invalid email</span>}
    </form>
  );
}
```

**When to Use:**
- **Controlled**: Forms with validation, dynamic fields, complex interactions
- **Uncontrolled**: Simple forms, file inputs, third-party library integration

---

## Higher-Order Components and Render Props

### Question: What are Higher-Order Components (HOCs) and Render Props?

**Answer:**

Both are patterns for reusing component logic. Largely replaced by hooks, but still seen in legacy code.

### Higher-Order Components (HOCs)

A function that takes a component and returns a new enhanced component.

```javascript
// HOC definition
function withAuth(Component) {
  return function AuthenticatedComponent(props) {
    const { user, loading } = useAuth();
    
    if (loading) return <div>Loading...</div>;
    if (!user) return <Navigate to="/login" />;
    
    return <Component {...props} user={user} />;
  };
}

// Usage
function Dashboard({ user }) {
  return <div>Welcome, {user.name}</div>;
}

export default withAuth(Dashboard);

// More complex HOC with config
function withLogging(Component, { logMount = true } = {}) {
  return function LoggedComponent(props) {
    useEffect(() => {
      if (logMount) {
        console.log('Component mounted:', Component.name);
      }
    }, []);
    
    return <Component {...props} />;
  };
}
```

**Common HOCs:**
- `connect()` from Redux
- `withRouter()` from React Router
- `memo()` from React

**Pros:**
- Reuse logic across components
- Props manipulation
- State abstraction

**Cons:**
- Wrapper hell (multiple HOCs)
- Props naming collisions
- Harder to debug
- Static composition (at build time)

### Render Props

A component takes a function prop that returns React elements.

```javascript
// Render prop component
function DataFetcher({ url, render }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    fetch(url)
      .then(res => res.json())
      .then(data => {
        setData(data);
        setLoading(false);
      });
  }, [url]);
  
  return render({ data, loading });
}

// Usage
function UserList() {
  return (
    <DataFetcher
      url="/api/users"
      render={({ data, loading }) => {
        if (loading) return <div>Loading...</div>;
        return (
          <ul>
            {data.map(user => <li key={user.id}>{user.name}</li>)}
          </ul>
        );
      }}
    />
  );
}

// Alternative: children as function
function DataFetcher({ url, children }) {
  // ... same logic
  return children({ data, loading });
}

function UserList() {
  return (
    <DataFetcher url="/api/users">
      {({ data, loading }) => (
        loading ? <div>Loading...</div> : <ul>...</ul>
      )}
    </DataFetcher>
  );
}
```

**Pros:**
- Dynamic composition
- No props collision
- Clear data flow

**Cons:**
- Callback hell with multiple render props
- Verbose JSX
- Harder to optimize

### Modern Alternative: Custom Hooks

```javascript
// Custom hook - replaces both HOCs and render props
function useDataFetcher(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    fetch(url)
      .then(res => res.json())
      .then(data => {
        setData(data);
        setLoading(false);
      });
  }, [url]);
  
  return { data, loading };
}

// Usage - much cleaner
function UserList() {
  const { data, loading } = useDataFetcher('/api/users');
  
  if (loading) return <div>Loading...</div>;
  
  return (
    <ul>
      {data.map(user => <li key={user.id}>{user.name}</li>)}
    </ul>
  );
}
```

---

## React.memo()

### Question: How does React.memo() work and when should you use it?

**Answer:**

`React.memo()` is a higher-order component that memoizes component rendering. It performs a shallow comparison of props and only re-renders if props change.

### Basic Usage

```javascript
const MyComponent = React.memo(function MyComponent({ name, age }) {
  console.log('Rendering MyComponent');
  return <div>{name} - {age}</div>;
});

function Parent() {
  const [count, setCount] = useState(0);
  
  return (
    <>
      <button onClick={() => setCount(count + 1)}>Count: {count}</button>
      {/* MyComponent won't re-render when count changes */}
      <MyComponent name="John" age={30} />
    </>
  );
}
```

### Custom Comparison Function

```javascript
function MyComponent({ user, settings }) {
  return <div>{user.name}</div>;
}

export default React.memo(MyComponent, (prevProps, nextProps) => {
  // Return true if props are equal (DON'T re-render)
  // Return false if props are different (DO re-render)
  return prevProps.user.id === nextProps.user.id &&
         prevProps.settings.theme === nextProps.settings.theme;
});
```

### Common Pitfalls

```javascript
// ❌ Bad - inline object creates new reference every render
function Parent() {
  return <Child style={{ color: 'red' }} />;
}

// ✅ Good - move object outside or use useMemo
const style = { color: 'red' };
function Parent() {
  return <Child style={style} />;
}

// ❌ Bad - inline function creates new reference
function Parent() {
  return <Child onClick={() => console.log('clicked')} />;
}

// ✅ Good - use useCallback
function Parent() {
  const handleClick = useCallback(() => {
    console.log('clicked');
  }, []);
  
  return <Child onClick={handleClick} />;
}
```

### When to Use

**Use React.memo when:**
- Component renders often with same props
- Component is expensive to render (complex calculations, large lists)
- Parent re-renders frequently
- Props are primitive values or stable references

**Don't use when:**
- Props change frequently
- Component is cheap to render
- Premature optimization

### Performance Example

```javascript
// Expensive component
const ExpensiveList = React.memo(function ExpensiveList({ items }) {
  console.log('Rendering expensive list');
  
  return (
    <ul>
      {items.map(item => (
        <li key={item.id}>
          {/* Complex rendering logic */}
          <ExpensiveItem item={item} />
        </li>
      ))}
    </ul>
  );
});

function App() {
  const [count, setCount] = useState(0);
  const [items] = useState([...Array(1000)].map((_, i) => ({ id: i })));
  
  return (
    <>
      <button onClick={() => setCount(count + 1)}>Count: {count}</button>
      {/* ExpensiveList won't re-render when count changes */}
      <ExpensiveList items={items} />
    </>
  );
}
```

**Remember:** Memoization has overhead. Profile before optimizing!

---

## Context API

### Question: How does the Context API work and when should you use it?

**Answer:**

Context provides a way to pass data through the component tree without manually passing props at every level.

### Basic Usage

```javascript
// 1. Create context
const ThemeContext = createContext('light'); // default value

// 2. Provide context
function App() {
  const [theme, setTheme] = useState('dark');
  
  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      <Toolbar />
    </ThemeContext.Provider>
  );
}

// 3. Consume context
function Toolbar() {
  return <ThemedButton />;
}

function ThemedButton() {
  const { theme, setTheme } = useContext(ThemeContext);
  
  return (
    <button 
      style={{ background: theme === 'dark' ? '#000' : '#fff' }}
      onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
    >
      Toggle Theme
    </button>
  );
}
```

### Advanced Pattern: Custom Provider with Hook

```javascript
// AuthContext.js
const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    // Check if user is logged in
    checkAuth().then(user => {
      setUser(user);
      setLoading(false);
    });
  }, []);
  
  const login = async (credentials) => {
    const user = await api.login(credentials);
    setUser(user);
  };
  
  const logout = () => {
    api.logout();
    setUser(null);
  };
  
  const value = {
    user,
    loading,
    login,
    logout,
    isAuthenticated: !!user
  };
  
  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

// Custom hook
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}

// Usage
function App() {
  return (
    <AuthProvider>
      <Dashboard />
    </AuthProvider>
  );
}

function Dashboard() {
  const { user, logout } = useAuth();
  
  return (
    <div>
      Welcome, {user.name}
      <button onClick={logout}>Logout</button>
    </div>
  );
}
```

### Multiple Contexts

```javascript
function App() {
  return (
    <AuthProvider>
      <ThemeProvider>
        <LanguageProvider>
          <Dashboard />
        </LanguageProvider>
      </ThemeProvider>
    </AuthProvider>
  );
}

// Or use a compose function
function ComposeProviders({ providers, children }) {
  return providers.reduceRight(
    (acc, [Provider, props]) => <Provider {...props}>{acc}</Provider>,
    children
  );
}

function App() {
  return (
    <ComposeProviders
      providers={[
        [AuthProvider, {}],
        [ThemeProvider, {}],
        [LanguageProvider, {}]
      ]}
    >
      <Dashboard />
    </ComposeProviders>
  );
}
```

### Performance Optimization

```javascript
// ❌ Bad - creates new object on every render
function App() {
  const [user, setUser] = useState(null);
  
  return (
    <UserContext.Provider value={{ user, setUser }}>
      <Dashboard />
    </UserContext.Provider>
  );
}

// ✅ Good - memoize value
function App() {
  const [user, setUser] = useState(null);
  
  const value = useMemo(() => ({ user, setUser }), [user]);
  
  return (
    <UserContext.Provider value={value}>
      <Dashboard />
    </UserContext.Provider>
  );
}

// ✅ Better - split contexts
const UserContext = createContext();
const UserActionsContext = createContext();

function App() {
  const [user, setUser] = useState(null);
  
  // setUser doesn't change, so UserActionsContext consumers won't re-render
  const actions = useMemo(() => ({ setUser }), []);
  
  return (
    <UserContext.Provider value={user}>
      <UserActionsContext.Provider value={actions}>
        <Dashboard />
      </UserActionsContext.Provider>
    </UserContext.Provider>
  );
}
```

### When to Use Context

**Use Context for:**
- Theme data
- User authentication
- Language/locale
- Global UI state (modals, notifications)

**Don't use Context for:**
- Frequently changing values (causes re-renders)
- Complex state management (use Redux, Zustand)
- Performance-critical updates

---

## Error Boundaries

### Question: What are Error Boundaries and how do you implement them?

**Answer:**

Error Boundaries are React components that catch JavaScript errors in their child component tree, log errors, and display fallback UI.

### Implementation

```javascript
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }
  
  static getDerivedStateFromError(error) {
    // Update state so next render shows fallback UI
    return { hasError: true };
  }
  
  componentDidCatch(error, errorInfo) {
    // Log error to service
    console.error('Error caught:', error, errorInfo);
    logErrorToService(error, errorInfo);
    
    this.setState({
      error,
      errorInfo
    });
  }
  
  render() {
    if (this.state.hasError) {
      return (
        <div>
          <h2>Something went wrong</h2>
          <details style={{ whiteSpace: 'pre-wrap' }}>
            {this.state.error && this.state.error.toString()}
            <br />
            {this.state.errorInfo.componentStack}
          </details>
          <button onClick={() => this.setState({ hasError: false })}>
            Try again
          </button>
        </div>
      );
    }
    
    return this.props.children;
  }
}

// Usage
function App() {
  return (
    <ErrorBoundary>
      <Dashboard />
    </ErrorBoundary>
  );
}
```

### Multiple Error Boundaries

```javascript
function App() {
  return (
    <ErrorBoundary fallback={<ErrorPage />}>
      <Header />
      
      <ErrorBoundary fallback={<div>Sidebar error</div>}>
        <Sidebar />
      </ErrorBoundary>
      
      <ErrorBoundary fallback={<div>Content error</div>}>
        <MainContent />
      </ErrorBoundary>
    </ErrorBoundary>
  );
}
```

### Advanced Error Boundary with Reset

```javascript
class ErrorBoundary extends React.Component {
  state = { hasError: false, error: null };
  
  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }
  
  componentDidCatch(error, errorInfo) {
    this.props.onError?.(error, errorInfo);
  }
  
  reset = () => {
    this.setState({ hasError: false, error: null });
  };
  
  render() {
    if (this.state.hasError) {
      return this.props.fallback({
        error: this.state.error,
        reset: this.reset
      });
    }
    
    return this.props.children;
  }
}

// Usage
function App() {
  return (
    <ErrorBoundary
      fallback={({ error, reset }) => (
        <div>
          <h2>Error: {error.message}</h2>
          <button onClick={reset}>Try again</button>
        </div>
      )}
      onError={(error, errorInfo) => {
        logToSentry(error, errorInfo);
      }}
    >
      <Dashboard />
    </ErrorBoundary>
  );
}
```

### What Error Boundaries DON'T Catch

- Event handlers (use try-catch)
- Asynchronous code (setTimeout, promises)
- Server-side rendering errors
- Errors in the error boundary itself

```javascript
// Handle event errors manually
function MyComponent() {
  const handleClick = async () => {
    try {
      await api.fetchData();
    } catch (error) {
      // Handle error
      showNotification('Error occurred');
    }
  };
  
  return <button onClick={handleClick}>Fetch</button>;
}
```

---

## React Performance Optimization

### Question: How do you optimize React rendering performance?

**Answer:**

### 1. React.memo()

Prevent unnecessary re-renders by memoizing components.

```javascript
const ExpensiveComponent = React.memo(({ data }) => {
  // Only re-renders if data changes
  return <div>{/* expensive rendering */}</div>;
});
```

### 2. useMemo and useCallback

```javascript
function ProductList({ products, category }) {
  // Memoize expensive calculations
  const filteredProducts = useMemo(() => {
    return products.filter(p => p.category === category);
  }, [products, category]);
  
  // Memoize callbacks passed to children
  const handleClick = useCallback((id) => {
    console.log('Clicked', id);
  }, []);
  
  return filteredProducts.map(product => (
    <Product key={product.id} data={product} onClick={handleClick} />
  ));
}
```

### 3. Code Splitting and Lazy Loading

```javascript
const Dashboard = React.lazy(() => import('./Dashboard'));
const Profile = React.lazy(() => import('./Profile'));

function App() {
  return (
    <Suspense fallback={<Loading />}>
      <Routes>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
    </Suspense>
  );
}
```

### 4. Virtualization for Long Lists

```javascript
import { FixedSizeList } from 'react-window';

function VirtualizedList({ items }) {
  const Row = ({ index, style }) => (
    <div style={style}>
      {items[index].name}
    </div>
  );
  
  return (
    <FixedSizeList
      height={600}
      itemCount={items.length}
      itemSize={35}
      width="100%"
    >
      {Row}
    </FixedSizeList>
  );
}
```

### 5. Avoid Inline Objects and Functions

```javascript
// ❌ Bad
function Parent() {
  return (
    <Child
      style={{ color: 'red' }}
      onClick={() => console.log('click')}
    />
  );
}

// ✅ Good
const style = { color: 'red' };
function Parent() {
  const handleClick = useCallback(() => {
    console.log('click');
  }, []);
  
  return <Child style={style} onClick={handleClick} />;
}
```

### 6. Proper Key Usage

```javascript
// ❌ Bad - using index
{items.map((item, index) => <Item key={index} {...item} />)}

// ✅ Good - using unique ID
{items.map(item => <Item key={item.id} {...item} />)}
```

### 7. State Colocation

```javascript
// ❌ Bad - state at top level causes unnecessary re-renders
function App() {
  const [formData, setFormData] = useState({});
  return (
    <>
      <Header />
      <Form data={formData} onChange={setFormData} />
      <Footer />
    </>
  );
}

// ✅ Good - state close to where it's used
function App() {
  return (
    <>
      <Header />
      <Form />
      <Footer />
    </>
  );
}

function Form() {
  const [formData, setFormData] = useState({});
  // Form logic here
}
```

### 8. Use React DevTools Profiler

```javascript
import { Profiler } from 'react';

function onRenderCallback(
  id, // component id
  phase, // "mount" or "update"
  actualDuration, // time spent rendering
  baseDuration, // estimated time without memoization
  startTime, // when React began rendering
  commitTime, // when React committed the update
  interactions // Set of interactions for this update
) {
  console.log(`${id}'s ${phase} phase took ${actualDuration}ms`);
}

function App() {
  return (
    <Profiler id="App" onRender={onRenderCallback}>
      <Dashboard />
    </Profiler>
  );
}
```

### 9. Debounce/Throttle Expensive Operations

```javascript
function SearchInput() {
  const [query, setQuery] = useState('');
  
  const debouncedSearch = useMemo(
    () => debounce((value) => {
      // Expensive search operation
      searchAPI(value);
    }, 300),
    []
  );
  
  const handleChange = (e) => {
    setQuery(e.target.value);
    debouncedSearch(e.target.value);
  };
  
  return <input value={query} onChange={handleChange} />;
}
```

### 10. Production Build

Always test performance with production build:

```bash
npm run build
npm install -g serve
serve -s build
```

Development mode includes warnings and is slower!

---

## Additional Resources

- [React Official Documentation](https://react.dev)
- [React DevTools](https://react.dev/learn/react-developer-tools)
- [React Performance Optimization](https://react.dev/reference/react/memo)
- [React Hooks Reference](https://react.dev/reference/react)
