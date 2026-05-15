# Performance, Accessibility, and Best Practices - Interview Preparation

## Table of Contents
1. [Web Vitals](#web-vitals)
2. [Code Splitting and Lazy Loading](#code-splitting-and-lazy-loading)
3. [ARIA and Accessibility](#aria-and-accessibility)
4. [React Performance Optimization](#react-performance-optimization)
5. [Security Best Practices](#security-best-practices)
6. [Performance Monitoring](#performance-monitoring)
7. [Image Optimization](#image-optimization)
8. [SEO Best Practices](#seo-best-practices)
9. [Bundle Size Optimization](#bundle-size-optimization)
10. [Lighthouse and Auditing](#lighthouse-and-auditing)

---

## Web Vitals

### Question: What are Web Vitals and why do they matter?

**Answer:**

Web Vitals are Google's standardized metrics for measuring user experience.

### Core Web Vitals

#### 1. LCP (Largest Contentful Paint) - Loading Performance

**Target:** < 2.5 seconds

Measures when the largest content element becomes visible.

```javascript
// Measure LCP
import { getCLS, getFID, getFCP, getLCP, getTTFB } from 'web-vitals';

getLCP(metric => {
  console.log('LCP:', metric.value);
  // Send to analytics
  sendToAnalytics({
    name: 'LCP',
    value: metric.value,
    rating: metric.rating // 'good', 'needs-improvement', 'poor'
  });
});

// Optimize LCP
// ✅ Optimize images
<img 
  src="image.jpg" 
  srcset="image-320w.jpg 320w, image-640w.jpg 640w"
  sizes="(max-width: 640px) 100vw, 640px"
  loading="lazy"
  alt="Description"
/>

// ✅ Preload critical resources
<link rel="preload" href="hero.jpg" as="image" />
<link rel="preload" href="font.woff2" as="font" crossorigin />

// ✅ Use CDN for static assets
// ✅ Minimize render-blocking resources
// ✅ Server-side rendering (SSR)
// ✅ Compress images (WebP, AVIF)
```

#### 2. FID (First Input Delay) / INP (Interaction to Next Paint) - Interactivity

**FID Target:** < 100ms
**INP Target:** < 200ms (replacing FID)

Measures time from user interaction to browser response.

```javascript
// Measure FID
getFID(metric => {
  console.log('FID:', metric.value);
  sendToAnalytics({
    name: 'FID',
    value: metric.value
  });
});

// Optimize FID/INP
// ✅ Break up long tasks
function processLargeList(items) {
  // ❌ Blocks main thread
  items.forEach(item => processItem(item));
  
  // ✅ Use scheduler API
  async function processInChunks() {
    for (const item of items) {
      await scheduler.yield(); // Give browser time to respond
      processItem(item);
    }
  }
  
  // ✅ Use Web Workers for heavy computation
  const worker = new Worker('worker.js');
  worker.postMessage(items);
}

// ✅ Debounce/throttle handlers
const debouncedHandler = debounce(handleInput, 300);

// ✅ Code splitting
const HeavyComponent = lazy(() => import('./HeavyComponent'));

// ✅ Optimize JavaScript execution
// ❌ Don't block main thread
// ✅ Use requestIdleCallback for non-critical work
```

#### 3. CLS (Cumulative Layout Shift) - Visual Stability

**Target:** < 0.1

Measures unexpected layout shifts.

```javascript
// Measure CLS
getCLS(metric => {
  console.log('CLS:', metric.value);
  sendToAnalytics({
    name: 'CLS',
    value: metric.value
  });
});

// Optimize CLS
// ✅ Set image dimensions
<img 
  src="image.jpg" 
  width="640" 
  height="480" 
  alt="Description"
/>

// ✅ Set dimensions with CSS
img {
  aspect-ratio: 16 / 9;
  width: 100%;
  height: auto;
}

// ✅ Reserve space for ads
.ad-container {
  min-height: 250px;
}

// ✅ Use CSS transforms for animations
// ❌ Don't animate top/left
div {
  animation: slide 0.3s;
}

@keyframes slide {
  from { top: 0; } /* ❌ Causes layout shift */
  to { top: 100px; }
}

// ✅ Animate transform
@keyframes slide {
  from { transform: translateY(0); } /* ✅ No layout shift */
  to { transform: translateY(100px); }
}

// ✅ Avoid inserting content above existing content
// ❌ Don't add elements without reserving space
```

### Other Important Metrics

#### FCP (First Contentful Paint)

**Target:** < 1.8 seconds

```javascript
getFCP(metric => {
  console.log('FCP:', metric.value);
});
```

#### TTFB (Time to First Byte)

**Target:** < 600ms

```javascript
getTTFB(metric => {
  console.log('TTFB:', metric.value);
});
```

### Web Vitals in React

```javascript
// Report Web Vitals
import { getCLS, getFID, getFCP, getLCP, getTTFB } from 'web-vitals';

function sendToAnalytics(metric) {
  // Send to Google Analytics
  if (window.gtag) {
    window.gtag('event', metric.name, {
      value: Math.round(metric.value),
      event_category: 'Web Vitals',
      event_label: metric.id,
      non_interaction: true
    });
  }
  
  // Or send to custom analytics
  fetch('/api/analytics', {
    method: 'POST',
    body: JSON.stringify({
      metric: metric.name,
      value: metric.value,
      rating: metric.rating,
      url: window.location.href,
      timestamp: Date.now()
    })
  });
}

// Measure all vitals
function reportWebVitals() {
  getCLS(sendToAnalytics);
  getFID(sendToAnalytics);
  getFCP(sendToAnalytics);
  getLCP(sendToAnalytics);
  getTTFB(sendToAnalytics);
}

// In index.js
reportWebVitals();
```

### Why Web Vitals Matter

1. **SEO**: Google uses Core Web Vitals as ranking factors
2. **User Experience**: Better metrics = better UX
3. **Conversions**: Faster sites have higher conversion rates
4. **Revenue**: Amazon found 100ms delay costs 1% in sales

---

## Code Splitting and Lazy Loading

### Question: Explain code splitting and lazy loading strategies for performance.

**Answer:**

### Route-Based Code Splitting

```javascript
import React, { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

// Lazy load route components
const Home = lazy(() => import('./pages/Home'));
const Dashboard = lazy(() => import('./pages/Dashboard'));
const Profile = lazy(() => import('./pages/Profile'));
const Admin = lazy(() => import('./pages/Admin'));

// Loading component
function LoadingFallback() {
  return (
    <div className="loading-container">
      <div className="spinner" />
      <p>Loading...</p>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<LoadingFallback />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/admin" element={<Admin />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
```

### Component-Based Lazy Loading

```javascript
// Load heavy components only when needed
const HeavyChart = lazy(() => import('./components/HeavyChart'));
const VideoPlayer = lazy(() => import('./components/VideoPlayer'));
const RichTextEditor = lazy(() => import('./components/RichTextEditor'));

function Dashboard() {
  const [showChart, setShowChart] = useState(false);
  
  return (
    <div>
      <button onClick={() => setShowChart(true)}>
        Show Chart
      </button>
      
      {showChart && (
        <Suspense fallback={<div>Loading chart...</div>}>
          <HeavyChart />
        </Suspense>
      )}
    </div>
  );
}
```

### Named Chunks (Webpack Magic Comments)

```javascript
// Name chunks for better debugging
const Dashboard = lazy(() => 
  import(/* webpackChunkName: "dashboard" */ './pages/Dashboard')
);

// Prefetch (load during idle time)
const Analytics = lazy(() => 
  import(/* webpackPrefetch: true */ './pages/Analytics')
);

// Preload (load in parallel)
const Modal = lazy(() => 
  import(/* webpackPreload: true */ './components/Modal')
);

// Group related components
const AdminComponents = lazy(() => 
  import(/* webpackChunkName: "admin" */ './admin/components')
);
```

### Image Lazy Loading

```html
<!-- Native lazy loading -->
<img 
  src="image.jpg" 
  loading="lazy" 
  alt="Description"
  width="640"
  height="480"
/>

<!-- Only load when near viewport -->
<img 
  data-src="image.jpg" 
  class="lazy"
  alt="Description"
/>

<script>
// Intersection Observer for lazy loading
const lazyImages = document.querySelectorAll('img.lazy');

const imageObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const img = entry.target;
      img.src = img.dataset.src;
      img.classList.remove('lazy');
      observer.unobserve(img);
    }
  });
});

lazyImages.forEach(img => imageObserver.observe(img));
</script>
```

### React Image Lazy Loading

```javascript
import { useState, useEffect, useRef } from 'react';

function LazyImage({ src, alt, ...props }) {
  const [imageSrc, setImageSrc] = useState(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const imgRef = useRef();
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setImageSrc(src);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    
    if (imgRef.current) {
      observer.observe(imgRef.current);
    }
    
    return () => observer.disconnect();
  }, [src]);
  
  return (
    <div ref={imgRef} className="lazy-image-container">
      {imageSrc && (
        <img
          src={imageSrc}
          alt={alt}
          onLoad={() => setIsLoaded(true)}
          className={isLoaded ? 'loaded' : 'loading'}
          {...props}
        />
      )}
      {!isLoaded && <div className="placeholder" />}
    </div>
  );
}

// Usage
<LazyImage src="large-image.jpg" alt="Description" />
```

### Third-Party Script Lazy Loading

```javascript
// Load analytics only when needed
function loadAnalytics() {
  if (window.gtag) return; // Already loaded
  
  const script = document.createElement('script');
  script.async = true;
  script.src = 'https://www.googletagmanager.com/gtag/js?id=GA_ID';
  document.head.appendChild(script);
  
  window.dataLayer = window.dataLayer || [];
  window.gtag = function() { dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', 'GA_ID');
}

// Load on user interaction
document.addEventListener('scroll', loadAnalytics, { once: true });

// Or after delay
setTimeout(loadAnalytics, 5000);

// Or on route change
useEffect(() => {
  loadAnalytics();
}, [location.pathname]);
```

### Dynamic Imports

```javascript
// Import module dynamically
async function handleExport() {
  const { exportToPDF } = await import('./exportUtils');
  exportToPDF(data);
}

// Import with fallback
async function loadChart() {
  try {
    const ChartLibrary = await import('chart.js');
    return new ChartLibrary.Chart(/* ... */);
  } catch (error) {
    console.error('Failed to load chart library');
    return null;
  }
}

// Conditional import
async function loadPolyfills() {
  if (!window.IntersectionObserver) {
    await import('intersection-observer');
  }
  
  if (!window.fetch) {
    await import('whatwg-fetch');
  }
}
```

### Benefits

- ✅ Smaller initial bundle
- ✅ Faster page load
- ✅ Better caching
- ✅ Load code only when needed
- ✅ Reduced bandwidth usage

---

## ARIA and Accessibility

### Question: What is ARIA and how does it improve accessibility?

**Answer:**

ARIA (Accessible Rich Internet Applications) provides semantic information to assistive technologies.

### ARIA Roles

```html
<!-- Navigation -->
<nav role="navigation">
  <ul>
    <li><a href="/">Home</a></li>
    <li><a href="/about">About</a></li>
  </ul>
</nav>

<!-- Main content -->
<main role="main">
  <article role="article">
    <h1>Article Title</h1>
  </article>
</main>

<!-- Complementary content -->
<aside role="complementary">
  <h2>Related</h2>
</aside>

<!-- Search -->
<form role="search">
  <input type="search" aria-label="Search" />
  <button type="submit">Search</button>
</form>

<!-- Button -->
<div 
  role="button" 
  tabindex="0"
  onClick={handleClick}
  onKeyPress={handleKeyPress}
>
  Click me
</div>

<!-- Dialog/Modal -->
<div 
  role="dialog" 
  aria-modal="true"
  aria-labelledby="dialog-title"
>
  <h2 id="dialog-title">Confirm Action</h2>
  <p>Are you sure?</p>
  <button>Confirm</button>
  <button>Cancel</button>
</div>
```

### ARIA Properties

```html
<!-- Labels -->
<button aria-label="Close dialog">×</button>

<input 
  type="text" 
  id="name"
  aria-labelledby="name-label"
/>
<label id="name-label">Name</label>

<!-- Descriptions -->
<input 
  type="password"
  aria-describedby="password-hint"
/>
<div id="password-hint">
  Password must be at least 8 characters
</div>

<!-- Required fields -->
<input 
  type="email" 
  required
  aria-required="true"
/>

<!-- Invalid fields -->
<input 
  type="email"
  aria-invalid="true"
  aria-errormessage="email-error"
/>
<div id="email-error" role="alert">
  Please enter a valid email
</div>
```

### ARIA States

```html
<!-- Expanded/Collapsed -->
<button 
  aria-expanded="false"
  aria-controls="menu"
  onClick={() => setExpanded(!expanded)}
>
  Menu
</button>
<ul id="menu" hidden={!expanded}>
  <li>Item 1</li>
  <li>Item 2</li>
</ul>

<!-- Selected -->
<button 
  role="tab"
  aria-selected="true"
  aria-controls="panel1"
>
  Tab 1
</button>

<!-- Disabled -->
<button 
  aria-disabled="true"
  onClick={handleClick}
  disabled
>
  Submit
</button>

<!-- Hidden -->
<div aria-hidden="true">
  Decorative content
</div>

<!-- Pressed (toggle button) -->
<button 
  aria-pressed={isPressed}
  onClick={() => setPressed(!isPressed)}
>
  Toggle
</button>

<!-- Checked (checkbox) -->
<div 
  role="checkbox"
  aria-checked={isChecked}
  tabindex="0"
  onClick={() => setChecked(!isChecked)}
>
  {isChecked ? '☑' : '☐'} Option
</div>
```

### Live Regions

```html
<!-- Polite (wait for pause) -->
<div aria-live="polite" aria-atomic="true">
  {statusMessage}
</div>

<!-- Assertive (interrupt) -->
<div aria-live="assertive" role="alert">
  Error: {errorMessage}
</div>

<!-- Status -->
<div role="status" aria-live="polite">
  Loading...
</div>
```

### React Accessibility

```javascript
// Focus management
function Modal({ isOpen, onClose }) {
  const closeButtonRef = useRef();
  
  useEffect(() => {
    if (isOpen) {
      closeButtonRef.current?.focus();
    }
  }, [isOpen]);
  
  if (!isOpen) return null;
  
  return (
    <div 
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <h2 id="modal-title">Modal Title</h2>
      <button 
        ref={closeButtonRef}
        onClick={onClose}
        aria-label="Close modal"
      >
        ×
      </button>
    </div>
  );
}

// Keyboard navigation
function Tabs({ items }) {
  const [selectedTab, setSelectedTab] = useState(0);
  
  const handleKeyDown = (e, index) => {
    if (e.key === 'ArrowRight') {
      setSelectedTab((index + 1) % items.length);
    } else if (e.key === 'ArrowLeft') {
      setSelectedTab((index - 1 + items.length) % items.length);
    }
  };
  
  return (
    <div>
      <div role="tablist">
        {items.map((item, index) => (
          <button
            key={item.id}
            role="tab"
            aria-selected={selectedTab === index}
            aria-controls={`panel-${item.id}`}
            tabIndex={selectedTab === index ? 0 : -1}
            onClick={() => setSelectedTab(index)}
            onKeyDown={(e) => handleKeyDown(e, index)}
          >
            {item.label}
          </button>
        ))}
      </div>
      
      {items.map((item, index) => (
        <div
          key={item.id}
          role="tabpanel"
          id={`panel-${item.id}`}
          hidden={selectedTab !== index}
          aria-labelledby={`tab-${item.id}`}
        >
          {item.content}
        </div>
      ))}
    </div>
  );
}

// Skip to main content
function Layout({ children }) {
  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      
      <header>
        <nav aria-label="Main navigation">
          {/* Navigation */}
        </nav>
      </header>
      
      <main id="main-content" tabIndex="-1">
        {children}
      </main>
    </>
  );
}
```

### Best Practices

```html
<!-- ✅ Use semantic HTML first -->
<button>Click me</button> <!-- Instead of div with role="button" -->
<nav>...</nav> <!-- Instead of div with role="navigation" -->

<!-- ✅ Provide text alternatives -->
<img src="photo.jpg" alt="Person coding at desk" />

<!-- ✅ Ensure keyboard navigation -->
<div 
  role="button"
  tabindex="0"
  onClick={handleClick}
  onKeyPress={(e) => e.key === 'Enter' && handleClick()}
>
  Custom Button
</div>

<!-- ✅ Use proper heading hierarchy -->
<h1>Page Title</h1>
  <h2>Section</h2>
    <h3>Subsection</h3>

<!-- ✅ Label form inputs -->
<label htmlFor="email">Email</label>
<input type="email" id="email" />

<!-- ✅ Provide focus indicators -->
button:focus {
  outline: 2px solid blue;
  outline-offset: 2px;
}

<!-- ❌ Don't use ARIA when semantic HTML works -->
<!-- ❌ Don't remove focus outlines without replacement -->
<!-- ❌ Don't override native semantics unnecessarily -->
```

### Testing Accessibility

```bash
# Install axe-core for testing
npm install --save-dev @axe-core/react

# Install jest-axe
npm install --save-dev jest-axe
```

```javascript
import { render } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';

expect.extend(toHaveNoViolations);

test('should have no accessibility violations', async () => {
  const { container } = render(<MyComponent />);
  const results = await axe(container);
  expect(results).toHaveNoViolations();
});
```

### Tools

- **Lighthouse**: Built into Chrome DevTools
- **axe DevTools**: Browser extension
- **WAVE**: Web accessibility evaluation tool
- **Screen readers**: NVDA (Windows), JAWS (Windows), VoiceOver (Mac/iOS)

---

## React Performance Optimization

### Question: How do you optimize React rendering performance?

**Answer:**

### 1. React.memo()

```javascript
// Prevent re-renders when props haven't changed
const ExpensiveComponent = React.memo(function ExpensiveComponent({ data }) {
  console.log('Rendering ExpensiveComponent');
  return <div>{data.name}</div>;
});

// Custom comparison
const Component = React.memo(
  ({ user, settings }) => <div>{user.name}</div>,
  (prevProps, nextProps) => {
    // Return true if props are equal (skip render)
    return prevProps.user.id === nextProps.user.id;
  }
);
```

### 2. useMemo and useCallback

```javascript
function ProductList({ products, category }) {
  // Memoize expensive calculations
  const filteredProducts = useMemo(() => {
    console.log('Filtering products...');
    return products.filter(p => p.category === category);
  }, [products, category]);
  
  // Memoize callbacks
  const handleClick = useCallback((id) => {
    console.log('Clicked', id);
  }, []);
  
  return filteredProducts.map(product => (
    <Product 
      key={product.id} 
      data={product} 
      onClick={handleClick}
    />
  ));
}
```

### 3. Code Splitting

```javascript
const Dashboard = lazy(() => import('./Dashboard'));
const Profile = lazy(() => import('./Profile'));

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

### 4. Virtualization (Long Lists)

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
// ❌ Bad - creates new object/function on every render
function Parent() {
  return (
    <Child
      style={{ color: 'red' }}
      onClick={() => console.log('click')}
    />
  );
}

// ✅ Good - stable references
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
// ❌ Bad - using index as key
{items.map((item, index) => (
  <Item key={index} {...item} />
))}

// ✅ Good - using unique ID
{items.map(item => (
  <Item key={item.id} {...item} />
))}
```

### 7. State Colocation

```javascript
// ❌ Bad - state too high, causes unnecessary re-renders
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

### 8. Debounce Expensive Operations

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
    const value = e.target.value;
    setQuery(value);
    debouncedSearch(value);
  };
  
  useEffect(() => {
    return () => debouncedSearch.cancel();
  }, [debouncedSearch]);
  
  return <input value={query} onChange={handleChange} />;
}
```

### 9. Use React DevTools Profiler

```javascript
import { Profiler } from 'react';

function onRenderCallback(
  id,
  phase,
  actualDuration,
  baseDuration,
  startTime,
  commitTime
) {
  console.log(`${id}'s ${phase} phase took ${actualDuration}ms`);
  
  // Send to analytics
  if (actualDuration > 16) { // Slower than 60fps
    sendToAnalytics({
      component: id,
      duration: actualDuration
    });
  }
}

function App() {
  return (
    <Profiler id="App" onRender={onRenderCallback}>
      <Dashboard />
    </Profiler>
  );
}
```

### 10. Web Workers for Heavy Computation

```javascript
// worker.js
self.addEventListener('message', (e) => {
  const result = expensiveCalculation(e.data);
  self.postMessage(result);
});

// Component
function DataProcessor() {
  const [result, setResult] = useState(null);
  
  useEffect(() => {
    const worker = new Worker('worker.js');
    
    worker.postMessage(largeDataset);
    
    worker.addEventListener('message', (e) => {
      setResult(e.data);
    });
    
    return () => worker.terminate();
  }, []);
  
  return <div>{result}</div>;
}
```

### Performance Checklist

```javascript
// ✅ Memo expensive components
// ✅ Memoize callbacks passed to children
// ✅ Memoize expensive calculations
// ✅ Code split routes
// ✅ Lazy load heavy components
// ✅ Virtualize long lists
// ✅ Avoid inline objects/functions in JSX
// ✅ Use stable keys
// ✅ Colocate state
// ✅ Debounce expensive operations
// ✅ Profile with React DevTools
// ✅ Use production build for testing
// ❌ Don't premature optimize
// ❌ Don't memo everything
```

---

## Security Best Practices

### Question: Explain security best practices for frontend applications.

**Answer:**

### 1. XSS (Cross-Site Scripting) Prevention

```javascript
// ✅ React auto-escapes by default
function Component({ userInput }) {
  return <div>{userInput}</div>; // Safe - auto-escaped
}

// ❌ dangerouslySetInnerHTML is dangerous
function Component({ htmlContent }) {
  return <div dangerouslySetInnerHTML={{ __html: htmlContent }} />; // Unsafe!
}

// ✅ Sanitize HTML if you must use it
import DOMPurify from 'dompurify';

function Component({ htmlContent }) {
  const clean = DOMPurify.sanitize(htmlContent);
  return <div dangerouslySetInnerHTML={{ __html: clean }} />;
}

// ❌ eval() is dangerous
eval(userInput); // Never do this

// ❌ Don't use Function constructor with user input
new Function(userInput)();

// ✅ Validate and sanitize user input
function sanitizeInput(input) {
  return input.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '');
}
```

### 2. CSRF (Cross-Site Request Forgery) Protection

```javascript
// ✅ Use CSRF tokens
<form method="POST" action="/api/transfer">
  <input type="hidden" name="_csrf" value={csrfToken} />
  <input type="text" name="amount" />
  <button type="submit">Transfer</button>
</form>

// ✅ Send CSRF token in headers
fetch('/api/data', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'X-CSRF-Token': csrfToken
  },
  body: JSON.stringify(data)
});

// ✅ Use SameSite cookies
Set-Cookie: session=abc123; SameSite=Strict; Secure; HttpOnly

// ✅ Verify origin header on server
if (req.headers.origin !== 'https://yourdomain.com') {
  return res.status(403).send('Forbidden');
}
```

### 3. Authentication & Authorization

```javascript
// ✅ Use httpOnly cookies for tokens
// Backend sets cookie
res.cookie('token', jwtToken, {
  httpOnly: true,  // Not accessible via JavaScript
  secure: true,    // HTTPS only
  sameSite: 'strict'
});

// ❌ Don't store sensitive data in localStorage
localStorage.setItem('token', token); // Vulnerable to XSS

// ✅ Use sessionStorage for less sensitive data
sessionStorage.setItem('preferences', JSON.stringify(prefs));

// ✅ Implement proper logout
async function logout() {
  // Clear client storage
  localStorage.clear();
  sessionStorage.clear();
  
  // Invalidate server session
  await fetch('/api/auth/logout', {
    method: 'POST',
    credentials: 'include'
  });
  
  // Redirect
  window.location.href = '/login';
}

// ✅ Check authentication status
function useAuth() {
  const [user, setUser] = useState(null);
  
  useEffect(() => {
    fetch('/api/auth/me', { credentials: 'include' })
      .then(res => res.ok ? res.json() : null)
      .then(setUser);
  }, []);
  
  return user;
}
```

### 4. HTTPS Only

```javascript
// ✅ Force HTTPS
if (location.protocol !== 'https:' && location.hostname !== 'localhost') {
  location.replace('https:' + location.href.substring(location.protocol.length));
}

// ✅ Use Strict-Transport-Security header (server-side)
Strict-Transport-Security: max-age=31536000; includeSubDomains

// ✅ Use secure flag on cookies
document.cookie = 'session=abc; Secure; HttpOnly; SameSite=Strict';
```

### 5. Content Security Policy (CSP)

```html
<!-- Restrict resource loading -->
<meta 
  http-equiv="Content-Security-Policy" 
  content="
    default-src 'self';
    script-src 'self' https://cdn.example.com;
    style-src 'self' 'unsafe-inline';
    img-src 'self' data: https:;
    font-src 'self' https://fonts.gstatic.com;
    connect-src 'self' https://api.example.com;
    frame-ancestors 'none';
  "
/>
```

### 6. Input Validation

```javascript
// ✅ Validate on client AND server
function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

function validateForm(data) {
  const errors = {};
  
  if (!data.email || !validateEmail(data.email)) {
    errors.email = 'Invalid email';
  }
  
  if (!data.password || data.password.length < 8) {
    errors.password = 'Password must be at least 8 characters';
  }
  
  return errors;
}

// ✅ Sanitize file uploads
function validateFile(file) {
  const allowedTypes = ['image/jpeg', 'image/png', 'image/gif'];
  const maxSize = 5 * 1024 * 1024; // 5MB
  
  if (!allowedTypes.includes(file.type)) {
    throw new Error('Invalid file type');
  }
  
  if (file.size > maxSize) {
    throw new Error('File too large');
  }
  
  return true;
}
```

### 7. Dependency Security

```bash
# Audit dependencies regularly
npm audit

# Fix vulnerabilities
npm audit fix

# Use Dependabot or Renovate for automated updates

# Check specific package
npm view package-name versions
```

### 8. Secrets Management

```javascript
// ❌ Don't expose secrets in client code
const API_KEY = 'sk_live_abc123'; // Visible in browser

// ✅ Use environment variables
const API_URL = process.env.REACT_APP_API_URL;

// ✅ Keep secrets on backend
// Frontend
async function fetchData() {
  const response = await fetch('/api/data'); // No API key needed
  return response.json();
}

// Backend
app.get('/api/data', async (req, res) => {
  const data = await fetch('https://api.example.com/data', {
    headers: {
      'Authorization': `Bearer ${process.env.API_SECRET_KEY}`
    }
  });
  res.json(await data.json());
});

// ❌ Don't commit .env files
// .gitignore
.env
.env.local
```

### 9. Rate Limiting

```javascript
// Client-side rate limiting
class RateLimiter {
  constructor(maxRequests, timeWindow) {
    this.maxRequests = maxRequests;
    this.timeWindow = timeWindow;
    this.requests = [];
  }
  
  async limit(fn) {
    const now = Date.now();
    this.requests = this.requests.filter(
      time => now - time < this.timeWindow
    );
    
    if (this.requests.length >= this.maxRequests) {
      throw new Error('Rate limit exceeded');
    }
    
    this.requests.push(now);
    return fn();
  }
}

// Usage
const limiter = new RateLimiter(10, 60000); // 10 requests per minute

async function searchAPI(query) {
  return limiter.limit(() => fetch(`/api/search?q=${query}`));
}
```

### 10. Security Headers

```javascript
// Server-side (Express)
const helmet = require('helmet');
app.use(helmet());

// Or manually
app.use((req, res, next) => {
  // Prevent clickjacking
  res.setHeader('X-Frame-Options', 'DENY');
  
  // Prevent MIME type sniffing
  res.setHeader('X-Content-Type-Options', 'nosniff');
  
  // Enable XSS filter
  res.setHeader('X-XSS-Protection', '1; mode=block');
  
  // Referrer policy
  res.setHeader('Referrer-Policy', 'no-referrer');
  
  // Permissions policy
  res.setHeader('Permissions-Policy', 'geolocation=(), microphone=()');
  
  next();
});
```

### Security Checklist

```javascript
// ✅ Use HTTPS everywhere
// ✅ Implement CSP
// ✅ Sanitize user input
// ✅ Use httpOnly cookies for auth
// ✅ Implement CSRF protection
// ✅ Validate file uploads
// ✅ Keep dependencies updated
// ✅ Don't expose secrets
// ✅ Use security headers
// ✅ Implement rate limiting
// ✅ Use SRI for CDN resources
// ❌ Never trust user input
// ❌ Don't use eval() or Function()
// ❌ Don't store sensitive data client-side
```

---

## Additional Resources

- [Web Vitals](https://web.dev/vitals/)
- [Lighthouse](https://developers.google.com/web/tools/lighthouse)
- [WCAG Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
- [OWASP Top 10](https://owasp.org/www-project-top-ten/)
- [React Performance](https://react.dev/learn/render-and-commit)
- [MDN Web Security](https://developer.mozilla.org/en-US/docs/Web/Security)
