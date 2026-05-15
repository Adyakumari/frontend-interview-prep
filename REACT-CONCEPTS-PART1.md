# React Concepts - Frontend Interview Guide

## 🎯 Master These 20 React Concepts

Essential React knowledge for frontend interviews.

---

## 1️⃣ HOOKS - useState ⭐⭐⭐

### **Most Basic Hook - State Management**

```jsx
import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);
  
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
      <button onClick={() => setCount(prev => prev + 1)}>
        Increment (functional)
      </button>
    </div>
  );
}
```

### **Interview Question: Form Handling**
```jsx
function Form() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    age: ''
  });
  
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };
  
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
  };
  
  return (
    <form onSubmit={handleSubmit}>
      <input
        name="name"
        value={formData.name}
        onChange={handleChange}
        placeholder="Name"
      />
      <input
        name="email"
        value={formData.email}
        onChange={handleChange}
        placeholder="Email"
      />
      <input
        name="age"
        value={formData.age}
        onChange={handleChange}
        placeholder="Age"
      />
      <button type="submit">Submit</button>
    </form>
  );
}
```

### **Common Mistakes:**
```jsx
// ❌ WRONG: Direct mutation
const [user, setUser] = useState({ name: 'John' });
user.name = 'Jane'; // Don't mutate!

// ✅ CORRECT: Create new object
setUser({ ...user, name: 'Jane' });

// ❌ WRONG: Multiple setState calls (batched but confusing)
setCount(count + 1);
setCount(count + 1); // Still only increments by 1!

// ✅ CORRECT: Use functional update
setCount(prev => prev + 1);
setCount(prev => prev + 1); // Increments by 2!
```

---

## 2️⃣ HOOKS - useEffect ⭐⭐⭐

### **Side Effects: API Calls, Subscriptions, DOM Updates**

```jsx
import { useState, useEffect } from 'react';

function UserProfile({ userId }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    // This runs after render
    setLoading(true);
    
    fetch(`/api/users/${userId}`)
      .then(res => res.json())
      .then(data => {
        setUser(data);
        setLoading(false);
      });
    
    // Cleanup function (runs before next effect and on unmount)
    return () => {
      // Cancel request, clear timers, etc.
    };
  }, [userId]); // Dependencies: re-run when userId changes
  
  if (loading) return <div>Loading...</div>;
  return <div>{user?.name}</div>;
}
```

### **Dependency Array Rules:**

```jsx
// ===== 1. NO DEPENDENCY ARRAY (runs every render) =====
useEffect(() => {
  console.log('Runs on every render');
});

// ===== 2. EMPTY ARRAY (runs once on mount) =====
useEffect(() => {
  console.log('Runs only once');
  
  // Cleanup runs on unmount
  return () => {
    console.log('Component unmounted');
  };
}, []);

// ===== 3. WITH DEPENDENCIES (runs when deps change) =====
useEffect(() => {
  console.log('Runs when count changes');
}, [count]);

// ===== 4. MULTIPLE DEPENDENCIES =====
useEffect(() => {
  console.log('Runs when count OR name changes');
}, [count, name]);
```

### **Interview Question: Timer/Interval**
```jsx
function Timer() {
  const [seconds, setSeconds] = useState(0);
  const [isActive, setIsActive] = useState(false);
  
  useEffect(() => {
    let interval = null;
    
    if (isActive) {
      interval = setInterval(() => {
        setSeconds(prev => prev + 1);
      }, 1000);
    }
    
    // IMPORTANT: Cleanup to avoid memory leak!
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isActive]);
  
  return (
    <div>
      <p>Time: {seconds}s</p>
      <button onClick={() => setIsActive(!isActive)}>
        {isActive ? 'Pause' : 'Start'}
      </button>
      <button onClick={() => setSeconds(0)}>Reset</button>
    </div>
  );
}
```

### **Interview Question: Debounced Search**
```jsx
function SearchComponent() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  
  useEffect(() => {
    // Debounce search
    const timeoutId = setTimeout(() => {
      if (query) {
        fetch(`/api/search?q=${query}`)
          .then(res => res.json())
          .then(data => setResults(data));
      }
    }, 300);
    
    return () => clearTimeout(timeoutId);
  }, [query]);
  
  return (
    <div>
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search..."
      />
      <ul>
        {results.map(item => (
          <li key={item.id}>{item.name}</li>
        ))}
      </ul>
    </div>
  );
}
```

---

## 3️⃣ HOOKS - useMemo ⭐⭐⭐

### **Memoize Expensive Calculations**

```jsx
import { useState, useMemo } from 'react';

function ExpensiveComponent({ items }) {
  const [filter, setFilter] = useState('');
  
  // Without useMemo: Recalculates on EVERY render (slow!)
  const filteredItems = items.filter(item => 
    item.name.includes(filter)
  );
  
  // With useMemo: Only recalculates when items or filter changes
  const filteredItemsMemo = useMemo(() => {
    console.log('Filtering items...');
    return items.filter(item => item.name.includes(filter));
  }, [items, filter]); // Dependencies
  
  return (
    <div>
      <input 
        value={filter} 
        onChange={(e) => setFilter(e.target.value)} 
      />
      {filteredItemsMemo.map(item => (
        <div key={item.id}>{item.name}</div>
      ))}
    </div>
  );
}
```

### **Interview Question: Fibonacci with useMemo**
```jsx
function FibonacciCalculator() {
  const [num, setNum] = useState(10);
  const [dark, setDark] = useState(false);
  
  const fibonacci = useMemo(() => {
    console.log('Calculating fibonacci...');
    
    function fib(n) {
      if (n <= 1) return n;
      return fib(n - 1) + fib(n - 2);
    }
    
    return fib(num);
  }, [num]); // Only recalculates when num changes, NOT when dark changes
  
  return (
    <div style={{ background: dark ? '#333' : '#FFF' }}>
      <input 
        type="number" 
        value={num} 
        onChange={(e) => setNum(parseInt(e.target.value))} 
      />
      <p>Fibonacci of {num} is: {fibonacci}</p>
      <button onClick={() => setDark(!dark)}>Toggle Theme</button>
    </div>
  );
}
```

### **When to Use:**
```jsx
// ✅ USE useMemo for:
- Expensive calculations (sorting, filtering large arrays)
- Referential equality (preventing re-renders)
- Computed values from props/state

// ❌ DON'T use useMemo for:
- Simple calculations (addition, string concat)
- Every single value (over-optimization)
- Side effects (use useEffect instead)
```

---

## 4️⃣ HOOKS - useCallback ⭐⭐⭐

### **Memoize Functions (Prevent Re-creation)**

```jsx
import { useState, useCallback } from 'react';

function ParentComponent() {
  const [count, setCount] = useState(0);
  const [otherState, setOtherState] = useState('');
  
  // ❌ WITHOUT useCallback: Creates NEW function on every render
  const handleClick = () => {
    setCount(count + 1);
  };
  
  // ✅ WITH useCallback: Same function reference
  const handleClickMemo = useCallback(() => {
    setCount(prev => prev + 1);
  }, []); // Empty deps = never changes
  
  return (
    <div>
      <ChildComponent onClick={handleClickMemo} />
      <input value={otherState} onChange={(e) => setOtherState(e.target.value)} />
    </div>
  );
}

// Child only re-renders if onClick prop REFERENCE changes
const ChildComponent = React.memo(({ onClick }) => {
  console.log('Child rendered');
  return <button onClick={onClick}>Click me</button>;
});
```

### **Interview Question: Search with useCallback**
```jsx
function SearchableList({ items }) {
  const [query, setQuery] = useState('');
  
  // Memoize filter function
  const filterItems = useCallback((searchQuery) => {
    return items.filter(item => 
      item.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [items]); // Recreate only when items change
  
  const filteredItems = useMemo(() => {
    return filterItems(query);
  }, [query, filterItems]);
  
  return (
    <div>
      <SearchBar onSearch={setQuery} />
      <ItemList items={filteredItems} />
    </div>
  );
}
```

### **useCallback vs useMemo:**
```jsx
// useCallback: Memoizes FUNCTION
const memoizedFunction = useCallback(() => {
  doSomething();
}, [dependency]);

// useMemo: Memoizes RETURN VALUE
const memoizedValue = useMemo(() => {
  return computeExpensiveValue();
}, [dependency]);

// Equivalent:
const memoizedFunction = useMemo(() => {
  return () => doSomething();
}, [dependency]);
```

---

## 5️⃣ HOOKS - useRef ⭐⭐⭐

### **Persist Values, Access DOM Elements**

```jsx
import { useRef, useEffect } from 'react';

function InputFocus() {
  const inputRef = useRef(null);
  
  useEffect(() => {
    // Focus input on mount
    inputRef.current.focus();
  }, []);
  
  return <input ref={inputRef} />;
}
```

### **Interview Question: Previous Value**
```jsx
function Counter() {
  const [count, setCount] = useState(0);
  const prevCountRef = useRef();
  
  useEffect(() => {
    prevCountRef.current = count;
  }, [count]);
  
  const prevCount = prevCountRef.current;
  
  return (
    <div>
      <p>Current: {count}</p>
      <p>Previous: {prevCount}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  );
}
```

### **Interview Question: Interval with useRef**
```jsx
function Timer() {
  const [count, setCount] = useState(0);
  const intervalRef = useRef();
  
  const start = () => {
    if (intervalRef.current) return; // Already running
    
    intervalRef.current = setInterval(() => {
      setCount(c => c + 1);
    }, 1000);
  };
  
  const stop = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };
  
  useEffect(() => {
    return () => stop(); // Cleanup on unmount
  }, []);
  
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={start}>Start</button>
      <button onClick={stop}>Stop</button>
    </div>
  );
}
```

### **useRef vs useState:**
```jsx
// useState: Re-renders component when updated
const [state, setState] = useState(0);

// useRef: Does NOT re-render when updated
const ref = useRef(0);

// Use useRef for:
- DOM references
- Storing mutable values that don't need to trigger re-renders
- Previous values
- Timers/intervals

// Use useState for:
- Values that should trigger re-renders
- UI state
```

---

## 6️⃣ HOOKS - useContext ⭐⭐⭐

### **Share Data Without Prop Drilling**

```jsx
import { createContext, useContext, useState } from 'react';

// 1. Create Context
const ThemeContext = createContext();

// 2. Provider Component
function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('light');
  
  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };
  
  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

// 3. Consumer Component
function ThemedButton() {
  const { theme, toggleTheme } = useContext(ThemeContext);
  
  return (
    <button 
      onClick={toggleTheme}
      style={{ 
        background: theme === 'light' ? '#FFF' : '#333',
        color: theme === 'light' ? '#000' : '#FFF'
      }}
    >
      Toggle Theme
    </button>
  );
}

// 4. App
function App() {
  return (
    <ThemeProvider>
      <ThemedButton />
    </ThemeProvider>
  );
}
```

### **Interview Question: Auth Context**
```jsx
const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    // Check if user is logged in
    const token = localStorage.getItem('token');
    if (token) {
      fetchUser(token).then(setUser).finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, []);
  
  const login = async (credentials) => {
    const response = await fetch('/api/login', {
      method: 'POST',
      body: JSON.stringify(credentials)
    });
    const data = await response.json();
    localStorage.setItem('token', data.token);
    setUser(data.user);
  };
  
  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
  };
  
  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

// Custom hook for easier usage
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}

// Usage in components
function Profile() {
  const { user, logout } = useAuth();
  
  return (
    <div>
      <h1>{user.name}</h1>
      <button onClick={logout}>Logout</button>
    </div>
  );
}
```

---

## 7️⃣ CUSTOM HOOKS ⭐⭐⭐

### **Reusable Logic Across Components**

```jsx
// ===== 1. useFetch Hook =====
function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  useEffect(() => {
    setLoading(true);
    
    fetch(url)
      .then(res => res.json())
      .then(data => {
        setData(data);
        setError(null);
      })
      .catch(err => {
        setError(err.message);
        setData(null);
      })
      .finally(() => setLoading(false));
  }, [url]);
  
  return { data, loading, error };
}

// Usage
function UserList() {
  const { data: users, loading, error } = useFetch('/api/users');
  
  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;
  
  return (
    <ul>
      {users.map(user => <li key={user.id}>{user.name}</li>)}
    </ul>
  );
}

// ===== 2. useLocalStorage Hook =====
function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : initialValue;
  });
  
  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);
  
  return [value, setValue];
}

// Usage
function Settings() {
  const [darkMode, setDarkMode] = useLocalStorage('darkMode', false);
  
  return (
    <button onClick={() => setDarkMode(!darkMode)}>
      {darkMode ? 'Light' : 'Dark'} Mode
    </button>
  );
}

// ===== 3. useDebounce Hook =====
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

// Usage
function Search() {
  const [searchTerm, setSearchTerm] = useState('');
  const debouncedSearch = useDebounce(searchTerm, 500);
  
  useEffect(() => {
    if (debouncedSearch) {
      // API call here
      console.log('Searching for:', debouncedSearch);
    }
  }, [debouncedSearch]);
  
  return (
    <input 
      value={searchTerm}
      onChange={(e) => setSearchTerm(e.target.value)}
    />
  );
}
```

---

## 8️⃣ COMPONENT LIFECYCLE ⭐⭐⭐

### **Understanding Component Phases**

```jsx
function LifecycleDemo() {
  // 1. MOUNTING (Component first appears)
  useEffect(() => {
    console.log('Component mounted');
    
    // 3. UNMOUNTING (Component removed)
    return () => {
      console.log('Component will unmount');
    };
  }, []); // Empty array = runs once on mount
  
  // 2. UPDATING (Props/state change)
  useEffect(() => {
    console.log('Component updated');
  }); // No array = runs on every render
  
  return <div>Lifecycle Demo</div>;
}
```

### **Class Component Equivalents:**
```jsx
// Mount
componentDidMount() { }
↓
useEffect(() => { }, []);

// Update
componentDidUpdate(prevProps, prevState) { }
↓
useEffect(() => { });

// Unmount
componentWillUnmount() { }
↓
useEffect(() => {
  return () => { };
}, []);

// Combined
componentDidMount() { }
componentDidUpdate() { }
↓
useEffect(() => { }, [dependency]);
```

---

## 9️⃣ CONTROLLED vs UNCONTROLLED ⭐⭐

### **Form Input Management**

```jsx
// ===== CONTROLLED (React controls value) =====
function ControlledForm() {
  const [value, setValue] = useState('');
  
  return (
    <input 
      value={value}
      onChange={(e) => setValue(e.target.value)}
    />
  );
}

// ===== UNCONTROLLED (DOM controls value) =====
function UncontrolledForm() {
  const inputRef = useRef();
  
  const handleSubmit = () => {
    console.log(inputRef.current.value);
  };
  
  return (
    <>
      <input ref={inputRef} defaultValue="Initial" />
      <button onClick={handleSubmit}>Submit</button>
    </>
  );
}
```

---

## 🔟 REACT.MEMO ⭐⭐⭐

### **Prevent Unnecessary Re-renders**

```jsx
// Without React.memo: Re-renders on every parent render
function Child({ name }) {
  console.log('Child rendered');
  return <div>{name}</div>;
}

// With React.memo: Only re-renders if props change
const ChildMemo = React.memo(({ name }) => {
  console.log('Child rendered');
  return <div>{name}</div>;
});

function Parent() {
  const [count, setCount] = useState(0);
  
  return (
    <div>
      <button onClick={() => setCount(count + 1)}>Count: {count}</button>
      <Child name="John" /> {/* Re-renders on every count change! */}
      <ChildMemo name="Jane" /> {/* Only renders once! */}
    </div>
  );
}

// Custom comparison
const Child = React.memo(
  ({ user }) => {
    return <div>{user.name}</div>;
  },
  (prevProps, nextProps) => {
    // Return true if props are equal (skip re-render)
    return prevProps.user.id === nextProps.user.id;
  }
);
```

---

**Continued in REACT-CONCEPTS-PART2.md...**

Remaining topics:
- Error Boundaries
- Portals
- Code Splitting (React.lazy, Suspense)
- Context API Patterns
- Performance Optimization
- Testing
- Common Patterns
- Interview Questions
