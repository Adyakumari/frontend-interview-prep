# React Concepts - Part 2

## Advanced React Topics (Concepts 11-20)

---

## 1️⃣1️⃣ ERROR BOUNDARIES ⭐⭐

### **Catch JavaScript Errors in Component Tree**

```jsx
// Error Boundary (Class Component - only way to catch errors)
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }
  
  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }
  
  componentDidCatch(error, errorInfo) {
    // Log to error reporting service
    console.error('Error caught:', error, errorInfo);
  }
  
  render() {
    if (this.state.hasError) {
      return (
        <div>
          <h1>Something went wrong</h1>
          <p>{this.state.error?.message}</p>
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
      <UserProfile />
      <Posts />
    </ErrorBoundary>
  );
}

// Component that might error
function BuggyComponent() {
  const [explode, setExplode] = useState(false);
  
  if (explode) {
    throw new Error('BOOM!');
  }
  
  return <button onClick={() => setExplode(true)}>Break me</button>;
}
```

### **Limitations:**
```jsx
// ❌ Error boundaries DON'T catch errors in:
- Event handlers (use try/catch)
- Async code (setTimeout, promises)
- Server-side rendering
- Errors thrown in error boundary itself

// ✅ Error boundaries DO catch errors in:
- Render phase
- Lifecycle methods
- Constructors
```

---

## 1️⃣2️⃣ PORTALS ⭐⭐

### **Render Component Outside Parent DOM Hierarchy**

```jsx
import { createPortal } from 'react-dom';

function Modal({ isOpen, onClose, children }) {
  if (!isOpen) return null;
  
  // Renders into <div id="modal-root"> instead of parent
  return createPortal(
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        {children}
        <button onClick={onClose}>Close</button>
      </div>
    </div>,
    document.getElementById('modal-root')
  );
}

// Usage
function App() {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <div>
      <button onClick={() => setIsOpen(true)}>Open Modal</button>
      
      <Modal isOpen={isOpen} onClose={() => setIsOpen(false)}>
        <h2>Modal Content</h2>
        <p>This renders outside the parent DOM hierarchy!</p>
      </Modal>
    </div>
  );
}

// HTML
<body>
  <div id="root"></div>
  <div id="modal-root"></div> <!-- Portal target -->
</body>
```

### **Interview Question: Tooltip with Portal**
```jsx
function Tooltip({ children, text }) {
  const [isVisible, setIsVisible] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const ref = useRef();
  
  const handleMouseEnter = () => {
    const rect = ref.current.getBoundingClientRect();
    setPosition({ x: rect.left, y: rect.bottom + 5 });
    setIsVisible(true);
  };
  
  return (
    <>
      <span
        ref={ref}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={() => setIsVisible(false)}
      >
        {children}
      </span>
      
      {isVisible && createPortal(
        <div 
          style={{
            position: 'fixed',
            left: position.x,
            top: position.y,
            background: '#333',
            color: '#fff',
            padding: '8px',
            borderRadius: '4px'
          }}
        >
          {text}
        </div>,
        document.body
      )}
    </>
  );
}
```

---

## 1️⃣3️⃣ CODE SPLITTING & LAZY LOADING ⭐⭐⭐

### **Load Components On-Demand**

```jsx
import { lazy, Suspense } from 'react';

// ===== LAZY LOADING =====
// Instead of: import HeavyComponent from './HeavyComponent';
const HeavyComponent = lazy(() => import('./HeavyComponent'));

function App() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <HeavyComponent />
    </Suspense>
  );
}

// ===== ROUTE-BASED CODE SPLITTING =====
const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));
const Dashboard = lazy(() => import('./pages/Dashboard'));

function App() {
  return (
    <Router>
      <Suspense fallback={<LoadingSpinner />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/dashboard" element={<Dashboard />} />
        </Routes>
      </Suspense>
    </Router>
  );
}

// ===== CONDITIONAL LOADING =====
function AdminPanel() {
  const [showChart, setShowChart] = useState(false);
  
  // Only load chart library when needed
  const Chart = lazy(() => import('./Chart'));
  
  return (
    <div>
      <button onClick={() => setShowChart(true)}>Show Chart</button>
      
      {showChart && (
        <Suspense fallback={<div>Loading chart...</div>}>
          <Chart />
        </Suspense>
      )}
    </div>
  );
}
```

### **Named Exports with Lazy:**
```jsx
// Component.js
export function MyComponent() { return <div>Hello</div>; }

// App.js - Need default export for lazy
const MyComponent = lazy(() => 
  import('./Component').then(module => ({ default: module.MyComponent }))
);
```

---

## 1️⃣4️⃣ PERFORMANCE OPTIMIZATION ⭐⭐⭐

### **Common Optimization Techniques**

```jsx
// ===== 1. LIST VIRTUALIZATION (Large Lists) =====
import { FixedSizeList } from 'react-window';

function VirtualList({ items }) {
  return (
    <FixedSizeList
      height={600}
      itemCount={items.length}
      itemSize={50}
      width="100%"
    >
      {({ index, style }) => (
        <div style={style}>
          {items[index].name}
        </div>
      )}
    </FixedSizeList>
  );
}

// ===== 2. DEBOUNCE INPUT =====
function SearchInput() {
  const [query, setQuery] = useState('');
  const debouncedQuery = useDebounce(query, 300);
  
  useEffect(() => {
    if (debouncedQuery) {
      // API call
      searchAPI(debouncedQuery);
    }
  }, [debouncedQuery]);
  
  return (
    <input 
      value={query}
      onChange={(e) => setQuery(e.target.value)}
    />
  );
}

// ===== 3. INTERSECTION OBSERVER (Lazy Load Images) =====
function LazyImage({ src, alt }) {
  const [isVisible, setIsVisible] = useState(false);
  const imgRef = useRef();
  
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        observer.disconnect();
      }
    });
    
    if (imgRef.current) {
      observer.observe(imgRef.current);
    }
    
    return () => observer.disconnect();
  }, []);
  
  return (
    <div ref={imgRef}>
      {isVisible ? (
        <img src={src} alt={alt} />
      ) : (
        <div style={{ width: 200, height: 200, background: '#ccc' }} />
      )}
    </div>
  );
}

// ===== 4. MEMOIZATION =====
function ExpensiveComponent({ data, filter }) {
  // Only recalculate when data or filter changes
  const processedData = useMemo(() => {
    console.log('Processing data...');
    return data.filter(item => item.category === filter);
  }, [data, filter]);
  
  // Stable callback reference
  const handleClick = useCallback((id) => {
    console.log('Clicked:', id);
  }, []);
  
  return (
    <div>
      {processedData.map(item => (
        <Item key={item.id} item={item} onClick={handleClick} />
      ))}
    </div>
  );
}

// Child component wrapped in memo
const Item = React.memo(({ item, onClick }) => {
  return <div onClick={() => onClick(item.id)}>{item.name}</div>;
});

// ===== 5. AVOID INLINE FUNCTIONS/OBJECTS =====
// ❌ BAD: Creates new object on every render
function BadComponent() {
  return <Child style={{ color: 'red' }} />;
}

// ✅ GOOD: Stable reference
const style = { color: 'red' };
function GoodComponent() {
  return <Child style={style} />;
}
```

---

## 1️⃣5️⃣ COMMON REACT PATTERNS ⭐⭐⭐

### **1. Compound Components**
```jsx
// Parent manages state, children use context
const AccordionContext = createContext();

function Accordion({ children }) {
  const [openId, setOpenId] = useState(null);
  
  return (
    <AccordionContext.Provider value={{ openId, setOpenId }}>
      <div className="accordion">{children}</div>
    </AccordionContext.Provider>
  );
}

function AccordionItem({ id, children }) {
  const { openId, setOpenId } = useContext(AccordionContext);
  const isOpen = openId === id;
  
  return (
    <div className="accordion-item">
      <button onClick={() => setOpenId(isOpen ? null : id)}>
        {id}
      </button>
      {isOpen && <div>{children}</div>}
    </div>
  );
}

// Usage
<Accordion>
  <AccordionItem id="1">Content 1</AccordionItem>
  <AccordionItem id="2">Content 2</AccordionItem>
  <AccordionItem id="3">Content 3</AccordionItem>
</Accordion>
```

### **2. Render Props**
```jsx
function MouseTracker({ render }) {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  
  useEffect(() => {
    const handleMove = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };
    
    window.addEventListener('mousemove', handleMove);
    return () => window.removeEventListener('mousemove', handleMove);
  }, []);
  
  return render(position);
}

// Usage
<MouseTracker 
  render={({ x, y }) => (
    <div>Mouse position: {x}, {y}</div>
  )}
/>
```

### **3. Higher-Order Components (HOC)**
```jsx
function withLoading(Component) {
  return function WithLoadingComponent({ isLoading, ...props }) {
    if (isLoading) {
      return <div>Loading...</div>;
    }
    return <Component {...props} />;
  };
}

// Usage
const UserListWithLoading = withLoading(UserList);

function App() {
  const [loading, setLoading] = useState(true);
  const [users, setUsers] = useState([]);
  
  return <UserListWithLoading isLoading={loading} users={users} />;
}
```

### **4. Container/Presentational Pattern**
```jsx
// Container (Logic)
function UserListContainer() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    fetchUsers().then(data => {
      setUsers(data);
      setLoading(false);
    });
  }, []);
  
  const handleDelete = (id) => {
    setUsers(users.filter(u => u.id !== id));
  };
  
  return (
    <UserListView 
      users={users}
      loading={loading}
      onDelete={handleDelete}
    />
  );
}

// Presentational (UI only)
function UserListView({ users, loading, onDelete }) {
  if (loading) return <div>Loading...</div>;
  
  return (
    <ul>
      {users.map(user => (
        <li key={user.id}>
          {user.name}
          <button onClick={() => onDelete(user.id)}>Delete</button>
        </li>
      ))}
    </ul>
  );
}
```

---

## 1️⃣6️⃣ FORMS & VALIDATION ⭐⭐⭐

### **Common Form Patterns**

```jsx
// ===== BASIC FORM =====
function SignupForm() {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: ''
  });
  const [errors, setErrors] = useState({});
  
  const validate = () => {
    const newErrors = {};
    
    if (!formData.username) {
      newErrors.username = 'Username is required';
    }
    
    if (!formData.email.includes('@')) {
      newErrors.email = 'Invalid email';
    }
    
    if (formData.password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error on change
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };
  
  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validate()) {
      // Submit form
      console.log('Form submitted:', formData);
    }
  };
  
  return (
    <form onSubmit={handleSubmit}>
      <div>
        <input
          name="username"
          value={formData.username}
          onChange={handleChange}
          placeholder="Username"
        />
        {errors.username && <span className="error">{errors.username}</span>}
      </div>
      
      <div>
        <input
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Email"
        />
        {errors.email && <span className="error">{errors.email}</span>}
      </div>
      
      <div>
        <input
          name="password"
          type="password"
          value={formData.password}
          onChange={handleChange}
          placeholder="Password"
        />
        {errors.password && <span className="error">{errors.password}</span>}
      </div>
      
      <button type="submit">Sign Up</button>
    </form>
  );
}

// ===== CUSTOM FORM HOOK =====
function useForm(initialValues, validate) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  
  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues(prev => ({ ...prev, [name]: value }));
  };
  
  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched(prev => ({ ...prev, [name]: true }));
    
    const fieldErrors = validate({ [name]: values[name] });
    setErrors(prev => ({ ...prev, ...fieldErrors }));
  };
  
  const handleSubmit = (onSubmit) => (e) => {
    e.preventDefault();
    
    const allErrors = validate(values);
    setErrors(allErrors);
    
    if (Object.keys(allErrors).length === 0) {
      onSubmit(values);
    }
  };
  
  return {
    values,
    errors,
    touched,
    handleChange,
    handleBlur,
    handleSubmit
  };
}
```

---

## 1️⃣7️⃣ ROUTING (React Router) ⭐⭐⭐

### **Essential Routing Patterns**

```jsx
import { BrowserRouter, Routes, Route, Link, useParams, useNavigate } from 'react-router-dom';

function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/users">Users</Link>
      </nav>
      
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/users" element={<Users />} />
        <Route path="/users/:id" element={<UserDetail />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

// Dynamic route
function UserDetail() {
  const { id } = useParams();
  return <div>User ID: {id}</div>;
}

// Programmatic navigation
function LoginForm() {
  const navigate = useNavigate();
  
  const handleLogin = () => {
    // After login
    navigate('/dashboard');
  };
  
  return <button onClick={handleLogin}>Login</button>;
}

// Protected route
function ProtectedRoute({ children }) {
  const { user } = useAuth();
  
  if (!user) {
    return <Navigate to="/login" />;
  }
  
  return children;
}

// Usage
<Route 
  path="/dashboard" 
  element={
    <ProtectedRoute>
      <Dashboard />
    </ProtectedRoute>
  } 
/>
```

---

## 1️⃣8️⃣ STATE MANAGEMENT PATTERNS ⭐⭐⭐

### **useReducer for Complex State**

```jsx
// ===== useReducer (Alternative to useState) =====
const initialState = {
  items: [],
  loading: false,
  error: null
};

function reducer(state, action) {
  switch (action.type) {
    case 'FETCH_START':
      return { ...state, loading: true, error: null };
    
    case 'FETCH_SUCCESS':
      return { ...state, loading: false, items: action.payload };
    
    case 'FETCH_ERROR':
      return { ...state, loading: false, error: action.payload };
    
    case 'ADD_ITEM':
      return { ...state, items: [...state.items, action.payload] };
    
    case 'DELETE_ITEM':
      return {
        ...state,
        items: state.items.filter(item => item.id !== action.payload)
      };
    
    default:
      return state;
  }
}

function TodoList() {
  const [state, dispatch] = useReducer(reducer, initialState);
  
  useEffect(() => {
    dispatch({ type: 'FETCH_START' });
    
    fetch('/api/todos')
      .then(res => res.json())
      .then(data => {
        dispatch({ type: 'FETCH_SUCCESS', payload: data });
      })
      .catch(error => {
        dispatch({ type: 'FETCH_ERROR', payload: error.message });
      });
  }, []);
  
  const handleAdd = (todo) => {
    dispatch({ type: 'ADD_ITEM', payload: todo });
  };
  
  const handleDelete = (id) => {
    dispatch({ type: 'DELETE_ITEM', payload: id });
  };
  
  if (state.loading) return <div>Loading...</div>;
  if (state.error) return <div>Error: {state.error}</div>;
  
  return (
    <ul>
      {state.items.map(item => (
        <li key={item.id}>
          {item.text}
          <button onClick={() => handleDelete(item.id)}>Delete</button>
        </li>
      ))}
    </ul>
  );
}
```

---

## 1️⃣9️⃣ TESTING ⭐⭐

### **React Testing Library Basics**

```jsx
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';

// Component
function Counter() {
  const [count, setCount] = useState(0);
  
  return (
    <div>
      <p data-testid="count">Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  );
}

// Test
test('increments counter', () => {
  render(<Counter />);
  
  // Find elements
  const button = screen.getByText('Increment');
  const count = screen.getByTestId('count');
  
  // Initial state
  expect(count).toHaveTextContent('Count: 0');
  
  // Click button
  fireEvent.click(button);
  
  // Updated state
  expect(count).toHaveTextContent('Count: 1');
});

// Async test
test('fetches and displays user', async () => {
  render(<UserProfile userId="1" />);
  
  // Wait for async operation
  const username = await screen.findByText('John Doe');
  expect(username).toBeInTheDocument();
});

// Custom hook test
function useCounter(initial = 0) {
  const [count, setCount] = useState(initial);
  const increment = () => setCount(c => c + 1);
  return { count, increment };
}

import { renderHook, act } from '@testing-library/react';

test('useCounter hook', () => {
  const { result } = renderHook(() => useCounter(5));
  
  expect(result.current.count).toBe(5);
  
  act(() => {
    result.current.increment();
  });
  
  expect(result.current.count).toBe(6);
});
```

---

## 2️⃣0️⃣ COMMON INTERVIEW QUESTIONS ⭐⭐⭐

### **1. Build Autocomplete**
```jsx
function Autocomplete() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  
  const debouncedQuery = useDebounce(query, 300);
  
  useEffect(() => {
    if (debouncedQuery) {
      fetch(`/api/search?q=${debouncedQuery}`)
        .then(res => res.json())
        .then(setResults);
    }
  }, [debouncedQuery]);
  
  const handleKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      setSelectedIndex(i => Math.min(i + 1, results.length - 1));
    } else if (e.key === 'ArrowUp') {
      setSelectedIndex(i => Math.max(i - 1, 0));
    } else if (e.key === 'Enter' && selectedIndex >= 0) {
      setQuery(results[selectedIndex]);
      setResults([]);
    }
  };
  
  return (
    <div>
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onKeyDown={handleKeyDown}
      />
      {results.length > 0 && (
        <ul>
          {results.map((result, index) => (
            <li
              key={result}
              className={index === selectedIndex ? 'selected' : ''}
              onClick={() => setQuery(result)}
            >
              {result}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
```

### **2. Implement useDebounce**
```jsx
function useDebounce(value, delay) {
  const [debouncedValue, setDebouncedValue] = useState(value);
  
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);
    
    return () => clearTimeout(handler);
  }, [value, delay]);
  
  return debouncedValue;
}
```

### **3. Infinite Scroll**
```jsx
function InfiniteScroll() {
  const [items, setItems] = useState([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const loaderRef = useRef();
  
  useEffect(() => {
    fetch(`/api/items?page=${page}`)
      .then(res => res.json())
      .then(data => {
        setItems(prev => [...prev, ...data.items]);
        setHasMore(data.hasMore);
      });
  }, [page]);
  
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && hasMore) {
        setPage(p => p + 1);
      }
    });
    
    if (loaderRef.current) {
      observer.observe(loaderRef.current);
    }
    
    return () => observer.disconnect();
  }, [hasMore]);
  
  return (
    <div>
      {items.map(item => <div key={item.id}>{item.name}</div>)}
      {hasMore && <div ref={loaderRef}>Loading...</div>}
    </div>
  );
}
```

---

## 🎯 React Interview Checklist

### **Must Know:**
- [ ] useState, useEffect
- [ ] useCallback, useMemo
- [ ] useRef, useContext
- [ ] Custom hooks
- [ ] Component lifecycle
- [ ] Controlled vs uncontrolled
- [ ] React.memo
- [ ] Error boundaries
- [ ] Code splitting
- [ ] Performance optimization

### **Good to Know:**
- [ ] useReducer
- [ ] Portals
- [ ] HOCs, Render props
- [ ] Testing basics
- [ ] Routing
- [ ] Form handling

### **Common Questions:**
1. Explain virtual DOM
2. What are hooks?
3. When to use useCallback vs useMemo?
4. How to optimize performance?
5. Controlled vs uncontrolled components?
6. What is React reconciliation?
7. How does useEffect work?
8. What are pure components?

---

**You're now ready for React interviews!** 🚀
