# API/Backend Integration - Interview Preparation

## Table of Contents
1. [REST vs GraphQL](#rest-vs-graphql)
2. [API Error Handling](#api-error-handling)
3. [HTTP Status Codes](#http-status-codes)
4. [Authentication Strategies](#authentication-strategies)
5. [CORS](#cors)
6. [API Request Optimization](#api-request-optimization)
7. [WebSockets](#websockets)
8. [State Management with APIs](#state-management-with-apis)
9. [API Security](#api-security)
10. [Caching Strategies](#caching-strategies)

---

## REST vs GraphQL

### Question: Explain REST vs GraphQL. When would you use each?

**Answer:**

### REST (Representational State Transfer)

**Architecture**: Multiple endpoints, each returning fixed data structure.

```javascript
// Multiple endpoints
GET    /api/users              // List users
GET    /api/users/1            // Get user
POST   /api/users              // Create user
PUT    /api/users/1            // Update user
DELETE /api/users/1            // Delete user
GET    /api/users/1/posts      // Get user's posts
GET    /api/posts/1/comments   // Get post's comments

// Fetch user with posts and comments (3 requests)
const user = await fetch('/api/users/1').then(r => r.json());
const posts = await fetch('/api/users/1/posts').then(r => r.json());
const comments = await fetch(`/api/posts/${posts[0].id}/comments`).then(r => r.json());

// Over-fetching: Get all user data when you only need name
GET /api/users/1
// Response: { id, name, email, address, phone, preferences, ... }
// You only needed: { name }

// Under-fetching: Need multiple requests
GET /api/users/1        // Get user
GET /api/users/1/posts  // Get posts
GET /api/users/1/followers // Get followers
```

**REST Implementation:**

```javascript
// React component with REST
function UserProfile({ userId }) {
  const [user, setUser] = useState(null);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    async function fetchData() {
      try {
        // Multiple API calls
        const [userData, postsData] = await Promise.all([
          fetch(`/api/users/${userId}`).then(r => r.json()),
          fetch(`/api/users/${userId}/posts`).then(r => r.json())
        ]);
        
        setUser(userData);
        setPosts(postsData);
      } catch (error) {
        console.error('Error:', error);
      } finally {
        setLoading(false);
      }
    }
    
    fetchData();
  }, [userId]);
  
  if (loading) return <div>Loading...</div>;
  
  return (
    <div>
      <h1>{user.name}</h1>
      <p>{user.email}</p>
      <h2>Posts</h2>
      {posts.map(post => (
        <article key={post.id}>
          <h3>{post.title}</h3>
          <p>{post.content}</p>
        </article>
      ))}
    </div>
  );
}
```

**Pros:**
- ✅ Simple, well-understood
- ✅ Excellent caching (HTTP caching)
- ✅ Standard HTTP methods
- ✅ Stateless
- ✅ Easy to version (v1, v2)
- ✅ Works with any client

**Cons:**
- ❌ Over-fetching (get unnecessary data)
- ❌ Under-fetching (multiple requests needed)
- ❌ Multiple endpoints to maintain
- ❌ API versioning complexity

### GraphQL

**Architecture**: Single endpoint, client specifies exact data needed.

```graphql
# Single query gets exactly what you need
query {
  user(id: "1") {
    name
    email
    posts {
      title
      content
      comments {
        text
        author {
          name
        }
      }
    }
  }
}

# Response: Only requested fields
{
  "data": {
    "user": {
      "name": "John Doe",
      "email": "john@example.com",
      "posts": [...]
    }
  }
}
```

**GraphQL Implementation:**

```javascript
import { useQuery, gql } from '@apollo/client';

const GET_USER = gql`
  query GetUser($userId: ID!) {
    user(id: $userId) {
      name
      email
      posts {
        id
        title
        content
      }
    }
  }
`;

function UserProfile({ userId }) {
  const { loading, error, data } = useQuery(GET_USER, {
    variables: { userId }
  });
  
  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;
  
  const { user } = data;
  
  return (
    <div>
      <h1>{user.name}</h1>
      <p>{user.email}</p>
      <h2>Posts</h2>
      {user.posts.map(post => (
        <article key={post.id}>
          <h3>{post.title}</h3>
          <p>{post.content}</p>
        </article>
      ))}
    </div>
  );
}
```

**Pros:**
- ✅ Request exactly what you need
- ✅ Single request for complex data
- ✅ Strong typing (schema)
- ✅ Real-time subscriptions
- ✅ Automatic documentation
- ✅ No versioning needed
- ✅ Great developer experience

**Cons:**
- ❌ More complex setup
- ❌ Caching more difficult
- ❌ Steeper learning curve
- ❌ Query complexity issues
- ❌ Overhead for simple use cases
- ❌ Need GraphQL client library

### Operations

```graphql
# Query (read data)
query GetUser($id: ID!) {
  user(id: $id) {
    name
    email
  }
}

# Mutation (write data)
mutation CreateUser($input: CreateUserInput!) {
  createUser(input: $input) {
    id
    name
    email
  }
}

# Subscription (real-time updates)
subscription OnMessageAdded {
  messageAdded {
    id
    text
    user {
      name
    }
  }
}
```

### Comparison

| Feature | REST | GraphQL |
|---------|------|---------|
| **Data fetching** | Multiple endpoints | Single endpoint |
| **Over-fetching** | Common | No |
| **Under-fetching** | Common | No |
| **Caching** | HTTP caching | Custom caching |
| **Real-time** | SSE, WebSockets | Built-in subscriptions |
| **Learning curve** | Gentle | Steep |
| **Tooling** | Standard | Specialized |
| **Type safety** | Optional | Built-in |
| **Versioning** | URL versioning | Schema evolution |

### When to Use

**REST:**
- ✅ Simple CRUD operations
- ✅ Public APIs
- ✅ Need HTTP caching
- ✅ File uploads/downloads
- ✅ Simple requirements
- ✅ Team familiar with REST

**GraphQL:**
- ✅ Complex data requirements
- ✅ Mobile apps (minimize requests)
- ✅ Multiple clients with different needs
- ✅ Real-time features
- ✅ Rapidly changing requirements
- ✅ Microservices aggregation

---

## API Error Handling

### Question: How do you handle API errors and retries?

**Answer:**

### Basic Error Handling

```javascript
async function fetchData(url) {
  try {
    const response = await fetch(url);
    
    // Check HTTP status
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    // Network error or parsing error
    console.error('Fetch error:', error);
    throw error;
  }
}
```

### Retry Logic

```javascript
async function fetchWithRetry(url, options = {}, maxRetries = 3) {
  for (let i = 0; i < maxRetries; i++) {
    try {
      const response = await fetch(url, options);
      
      if (response.ok) {
        return await response.json();
      }
      
      // Don't retry client errors (4xx)
      if (response.status >= 400 && response.status < 500) {
        throw new Error(`Client error: ${response.status}`);
      }
      
      // Retry server errors (5xx)
      if (i === maxRetries - 1) {
        throw new Error(`Max retries reached: ${response.status}`);
      }
      
    } catch (error) {
      if (i === maxRetries - 1) {
        throw error;
      }
      
      // Wait before retry
      await delay(Math.pow(2, i) * 1000); // Exponential backoff
    }
  }
}

function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}
```

### Exponential Backoff

```javascript
async function fetchWithBackoff(url, maxRetries = 5) {
  for (let attempt = 0; attempt < maxRetries; attempt++) {
    try {
      const response = await fetch(url);
      if (response.ok) {
        return await response.json();
      }
      
      throw new Error(`HTTP ${response.status}`);
    } catch (error) {
      if (attempt === maxRetries - 1) {
        throw error;
      }
      
      // Exponential backoff with jitter
      const baseDelay = Math.pow(2, attempt) * 1000; // 1s, 2s, 4s, 8s, 16s
      const jitter = Math.random() * 1000; // Random 0-1s
      const totalDelay = baseDelay + jitter;
      
      console.log(`Retry ${attempt + 1}/${maxRetries} after ${totalDelay}ms`);
      await delay(totalDelay);
    }
  }
}
```

### React Hook for API Calls

```javascript
function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  useEffect(() => {
    let cancelled = false;
    
    async function fetchData() {
      try {
        setLoading(true);
        setError(null);
        
        const response = await fetch(url);
        
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }
        
        const result = await response.json();
        
        if (!cancelled) {
          setData(result);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }
    
    fetchData();
    
    return () => {
      cancelled = true;
    };
  }, [url]);
  
  return { data, loading, error };
}

// Usage
function UserProfile({ userId }) {
  const { data, loading, error } = useFetch(`/api/users/${userId}`);
  
  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;
  
  return <div>{data.name}</div>;
}
```

### Error Types and Handling

```javascript
class ApiError extends Error {
  constructor(message, status, response) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.response = response;
  }
}

async function apiCall(url, options = {}) {
  try {
    const response = await fetch(url, options);
    
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new ApiError(
        errorData.message || 'API request failed',
        response.status,
        errorData
      );
    }
    
    return await response.json();
  } catch (error) {
    if (error instanceof ApiError) {
      // Handle API errors
      switch (error.status) {
        case 400:
          console.error('Bad request:', error.response);
          break;
        case 401:
          console.error('Unauthorized - redirect to login');
          // redirect to login
          break;
        case 403:
          console.error('Forbidden');
          break;
        case 404:
          console.error('Not found');
          break;
        case 500:
          console.error('Server error');
          break;
        default:
          console.error('API error:', error);
      }
    } else {
      // Handle network errors
      console.error('Network error:', error);
    }
    
    throw error;
  }
}
```

### Timeout Handling

```javascript
async function fetchWithTimeout(url, timeout = 5000) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeout);
  
  try {
    const response = await fetch(url, {
      signal: controller.signal
    });
    
    clearTimeout(timeoutId);
    
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    
    return await response.json();
  } catch (error) {
    clearTimeout(timeoutId);
    
    if (error.name === 'AbortError') {
      throw new Error('Request timeout');
    }
    
    throw error;
  }
}
```

### Circuit Breaker Pattern

```javascript
class CircuitBreaker {
  constructor(threshold = 5, timeout = 60000) {
    this.failureCount = 0;
    this.threshold = threshold;
    this.timeout = timeout;
    this.state = 'CLOSED'; // CLOSED, OPEN, HALF_OPEN
    this.nextAttempt = Date.now();
  }
  
  async call(fn) {
    if (this.state === 'OPEN') {
      if (Date.now() < this.nextAttempt) {
        throw new Error('Circuit breaker is OPEN');
      }
      this.state = 'HALF_OPEN';
    }
    
    try {
      const result = await fn();
      this.onSuccess();
      return result;
    } catch (error) {
      this.onFailure();
      throw error;
    }
  }
  
  onSuccess() {
    this.failureCount = 0;
    this.state = 'CLOSED';
  }
  
  onFailure() {
    this.failureCount++;
    
    if (this.failureCount >= this.threshold) {
      this.state = 'OPEN';
      this.nextAttempt = Date.now() + this.timeout;
    }
  }
}

// Usage
const breaker = new CircuitBreaker(5, 60000);

async function fetchData() {
  return breaker.call(() => fetch('/api/data').then(r => r.json()));
}
```

### User-Friendly Error Messages

```javascript
function getErrorMessage(error) {
  if (error instanceof ApiError) {
    switch (error.status) {
      case 400:
        return 'Please check your input and try again.';
      case 401:
        return 'Please log in to continue.';
      case 403:
        return 'You don\'t have permission to access this resource.';
      case 404:
        return 'The requested resource was not found.';
      case 500:
        return 'Server error. Please try again later.';
      case 503:
        return 'Service temporarily unavailable. Please try again later.';
      default:
        return 'An error occurred. Please try again.';
    }
  }
  
  if (error.message === 'Request timeout') {
    return 'The request took too long. Please check your connection.';
  }
  
  if (error.message.includes('NetworkError')) {
    return 'Network error. Please check your internet connection.';
  }
  
  return 'An unexpected error occurred.';
}

// React component
function DataComponent() {
  const [error, setError] = useState(null);
  
  return (
    <div>
      {error && (
        <div className="error-banner">
          {getErrorMessage(error)}
          <button onClick={retry}>Try Again</button>
        </div>
      )}
    </div>
  );
}
```

---

## HTTP Status Codes

### Question: What are HTTP status codes and their meanings?

**Answer:**

### 2xx Success

```javascript
// 200 OK - Request succeeded
fetch('/api/users')
  .then(response => {
    if (response.status === 200) {
      return response.json();
    }
  });

// 201 Created - Resource created
fetch('/api/users', {
  method: 'POST',
  body: JSON.stringify({ name: 'John' })
})
  .then(response => {
    if (response.status === 201) {
      console.log('User created');
    }
  });

// 204 No Content - Success, no response body
fetch('/api/users/1', {
  method: 'DELETE'
})
  .then(response => {
    if (response.status === 204) {
      console.log('User deleted');
    }
  });
```

### 3xx Redirection

```javascript
// 301 Moved Permanently
// Browser automatically follows redirect

// 302 Found (Temporary redirect)
// Browser automatically follows redirect

// 304 Not Modified
// Resource hasn't changed, use cached version
fetch('/api/data', {
  headers: {
    'If-None-Match': etag // From previous response
  }
})
  .then(response => {
    if (response.status === 304) {
      console.log('Use cached data');
    }
  });
```

### 4xx Client Errors

```javascript
// 400 Bad Request - Invalid request data
fetch('/api/users', {
  method: 'POST',
  body: JSON.stringify({ name: '' }) // Invalid
})
  .then(response => {
    if (response.status === 400) {
      return response.json().then(error => {
        console.log('Validation errors:', error.errors);
      });
    }
  });

// 401 Unauthorized - Authentication required
fetch('/api/protected')
  .then(response => {
    if (response.status === 401) {
      // Redirect to login
      window.location.href = '/login';
    }
  });

// 403 Forbidden - Authenticated but not authorized
fetch('/api/admin')
  .then(response => {
    if (response.status === 403) {
      console.log('You don\'t have permission');
    }
  });

// 404 Not Found - Resource doesn't exist
fetch('/api/users/999999')
  .then(response => {
    if (response.status === 404) {
      console.log('User not found');
    }
  });

// 409 Conflict - Request conflicts with current state
fetch('/api/users', {
  method: 'POST',
  body: JSON.stringify({ email: 'existing@example.com' })
})
  .then(response => {
    if (response.status === 409) {
      console.log('Email already exists');
    }
  });

// 422 Unprocessable Entity - Validation error
fetch('/api/users', {
  method: 'POST',
  body: JSON.stringify({ email: 'invalid-email' })
})
  .then(response => {
    if (response.status === 422) {
      return response.json().then(error => {
        console.log('Validation failed:', error.errors);
      });
    }
  });

// 429 Too Many Requests - Rate limit exceeded
fetch('/api/search')
  .then(response => {
    if (response.status === 429) {
      const retryAfter = response.headers.get('Retry-After');
      console.log(`Rate limited. Retry after ${retryAfter} seconds`);
    }
  });
```

### 5xx Server Errors

```javascript
// 500 Internal Server Error
fetch('/api/users')
  .then(response => {
    if (response.status === 500) {
      console.log('Server error. Try again later.');
      // Retry with backoff
    }
  });

// 502 Bad Gateway - Invalid response from upstream server
fetch('/api/users')
  .then(response => {
    if (response.status === 502) {
      console.log('Bad gateway. Try again.');
      // Retry
    }
  });

// 503 Service Unavailable - Server temporarily down
fetch('/api/users')
  .then(response => {
    if (response.status === 503) {
      const retryAfter = response.headers.get('Retry-After');
      console.log(`Service unavailable. Retry after ${retryAfter}`);
    }
  });

// 504 Gateway Timeout - Upstream server timeout
fetch('/api/long-operation')
  .then(response => {
    if (response.status === 504) {
      console.log('Gateway timeout. Operation took too long.');
    }
  });
```

### Handling Strategy

```javascript
async function handleResponse(response) {
  // Success
  if (response.ok) { // 200-299
    return await response.json();
  }
  
  // Handle specific errors
  switch (response.status) {
    case 400:
      const badRequest = await response.json();
      throw new Error(`Bad request: ${badRequest.message}`);
    
    case 401:
      // Redirect to login
      window.location.href = '/login';
      break;
    
    case 403:
      throw new Error('Forbidden: You don\'t have permission');
    
    case 404:
      throw new Error('Not found');
    
    case 422:
      const validation = await response.json();
      throw new ValidationError(validation.errors);
    
    case 429:
      const retryAfter = response.headers.get('Retry-After');
      throw new RateLimitError(retryAfter);
    
    case 500:
    case 502:
    case 503:
    case 504:
      // Retry server errors
      throw new ServerError(response.status);
    
    default:
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
  }
}

// Usage
try {
  const data = await fetch('/api/users').then(handleResponse);
  console.log(data);
} catch (error) {
  if (error instanceof ValidationError) {
    showValidationErrors(error.errors);
  } else if (error instanceof RateLimitError) {
    showRateLimitMessage(error.retryAfter);
  } else if (error instanceof ServerError) {
    retryWithBackoff();
  } else {
    showGenericError(error.message);
  }
}
```

### Summary Table

| Code | Name | When to Retry | User Action |
|------|------|---------------|-------------|
| 200 | OK | - | Continue |
| 201 | Created | - | Continue |
| 400 | Bad Request | No | Fix input |
| 401 | Unauthorized | No | Login |
| 403 | Forbidden | No | Contact admin |
| 404 | Not Found | No | Check URL |
| 409 | Conflict | No | Resolve conflict |
| 422 | Unprocessable | No | Fix validation |
| 429 | Too Many Requests | Yes (after delay) | Wait |
| 500 | Server Error | Yes | Retry |
| 502 | Bad Gateway | Yes | Retry |
| 503 | Service Unavailable | Yes | Retry later |
| 504 | Gateway Timeout | Yes | Retry |

---

## Authentication Strategies

### Question: Explain authentication strategies: JWT, OAuth, sessions.

**Answer:**

### 1. JWT (JSON Web Tokens)

**Stateless authentication** - Token contains all user info.

**Structure:** `header.payload.signature`

```javascript
// Login
async function login(email, password) {
  const response = await fetch('/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  });
  
  const { token } = await response.json();
  
  // Store token
  localStorage.setItem('token', token);
  // Or sessionStorage
  // Or httpOnly cookie (more secure)
  
  return token;
}

// Include token in requests
async function fetchProtectedData() {
  const token = localStorage.getItem('token');
  
  const response = await fetch('/api/protected', {
    headers: {
      'Authorization': `Bearer ${token}`
    }
  });
  
  return response.json();
}

// Axios interceptor
axios.interceptors.request.use(config => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Refresh token
async function refreshToken() {
  const refreshToken = localStorage.getItem('refreshToken');
  
  const response = await fetch('/api/auth/refresh', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ refreshToken })
  });
  
  const { token: newToken } = await response.json();
  localStorage.setItem('token', newToken);
  
  return newToken;
}

// Auto-refresh on 401
axios.interceptors.response.use(
  response => response,
  async error => {
    const originalRequest = error.config;
    
    if (error.response.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      
      try {
        const newToken = await refreshToken();
        originalRequest.headers.Authorization = `Bearer ${newToken}`;
        return axios(originalRequest);
      } catch (err) {
        // Refresh failed, redirect to login
        window.location.href = '/login';
      }
    }
    
    return Promise.reject(error);
  }
);
```

**Pros:**
- ✅ Stateless (no server session storage)
- ✅ Works across domains
- ✅ Scalable
- ✅ Mobile-friendly

**Cons:**
- ❌ Can't revoke tokens (until expiry)
- ❌ Token size (included in every request)
- ❌ XSS vulnerable if stored in localStorage

### 2. Session-Based Authentication

**Stateful authentication** - Server stores session data.

```javascript
// Login (server sets cookie)
async function login(email, password) {
  const response = await fetch('/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include', // Important for cookies
    body: JSON.stringify({ email, password })
  });
  
  // Server sets Set-Cookie header with session ID
  // Browser automatically includes cookie in subsequent requests
  
  return response.json();
}

// Requests automatically include cookie
async function fetchProtectedData() {
  const response = await fetch('/api/protected', {
    credentials: 'include' // Include cookies
  });
  
  return response.json();
}

// Logout
async function logout() {
  await fetch('/api/auth/logout', {
    method: 'POST',
    credentials: 'include'
  });
  
  // Server clears session
}
```

**Server-side (Express):**
```javascript
const session = require('express-session');

app.use(session({
  secret: 'your-secret-key',
  resave: false,
  saveUninitialized: false,
  cookie: {
    secure: true, // HTTPS only
    httpOnly: true, // Not accessible via JavaScript
    maxAge: 24 * 60 * 60 * 1000, // 24 hours
    sameSite: 'strict' // CSRF protection
  }
}));

app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body;
  const user = await authenticateUser(email, password);
  
  if (user) {
    req.session.userId = user.id;
    res.json({ success: true });
  } else {
    res.status(401).json({ error: 'Invalid credentials' });
  }
});

app.get('/api/protected', (req, res) => {
  if (!req.session.userId) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  
  res.json({ data: 'Protected data' });
});
```

**Pros:**
- ✅ Can revoke sessions
- ✅ Smaller request size
- ✅ More secure (httpOnly cookies)
- ✅ Server controls session

**Cons:**
- ❌ Requires server-side storage
- ❌ Doesn't scale as easily
- ❌ CORS complications
- ❌ Not ideal for mobile

### 3. OAuth 2.0

**Delegated authorization** - Third-party authentication.

```javascript
// Google OAuth flow
function loginWithGoogle() {
  const clientId = 'YOUR_CLIENT_ID';
  const redirectUri = 'http://localhost:3000/callback';
  const scope = 'profile email';
  
  const authUrl = 'https://accounts.google.com/o/oauth2/v2/auth?' +
    new URLSearchParams({
      client_id: clientId,
      redirect_uri: redirectUri,
      response_type: 'code',
      scope: scope
    });
  
  window.location.href = authUrl;
}

// Callback page
async function handleCallback() {
  const urlParams = new URLSearchParams(window.location.search);
  const code = urlParams.get('code');
  
  // Exchange code for token (on your backend)
  const response = await fetch('/api/auth/google/callback', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ code })
  });
  
  const { token } = await response.json();
  localStorage.setItem('token', token);
  
  window.location.href = '/dashboard';
}

// Using a library (react-oauth/google)
import { GoogleOAuthProvider, GoogleLogin } from '@react-oauth/google';

function App() {
  return (
    <GoogleOAuthProvider clientId="YOUR_CLIENT_ID">
      <LoginPage />
    </GoogleOAuthProvider>
  );
}

function LoginPage() {
  const handleSuccess = async (credentialResponse) => {
    // Send credential to backend
    const response = await fetch('/api/auth/google', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ credential: credentialResponse.credential })
    });
    
    const { token } = await response.json();
    localStorage.setItem('token', token);
  };
  
  return (
    <GoogleLogin
      onSuccess={handleSuccess}
      onError={() => console.log('Login Failed')}
    />
  );
}
```

**OAuth Providers:**
- Google
- GitHub
- Facebook
- Twitter/X
- Microsoft
- Apple

**Pros:**
- ✅ No password management
- ✅ Trusted providers
- ✅ User convenience
- ✅ Access to user data (with permission)

**Cons:**
- ❌ Dependent on third-party
- ❌ Complex setup
- ❌ Limited control
- ❌ Privacy concerns

### Security Best Practices

```javascript
// ✅ Use httpOnly cookies for tokens
Set-Cookie: token=xxx; HttpOnly; Secure; SameSite=Strict

// ✅ Implement CSRF protection
<meta name="csrf-token" content="xxx">

fetch('/api/data', {
  headers: {
    'X-CSRF-Token': document.querySelector('[name="csrf-token"]').content
  }
});

// ✅ Use HTTPS only
if (location.protocol !== 'https:') {
  location.replace('https:' + location.href.substring(location.protocol.length));
}

// ✅ Validate tokens on server
// ✅ Short token expiry + refresh tokens
// ✅ Don't store sensitive data in JWT payload
// ❌ Don't store tokens in localStorage (XSS vulnerable)
// ✅ Use sessionStorage or httpOnly cookies

// ✅ Implement logout
async function logout() {
  // Clear client-side storage
  localStorage.removeItem('token');
  sessionStorage.clear();
  
  // Invalidate server session
  await fetch('/api/auth/logout', {
    method: 'POST',
    credentials: 'include'
  });
  
  // Redirect to login
  window.location.href = '/login';
}
```

### Comparison

| Feature | JWT | Sessions | OAuth |
|---------|-----|----------|-------|
| **Storage** | Client | Server | Provider |
| **Scalability** | Excellent | Good | Excellent |
| **Revocation** | Difficult | Easy | Provider-dependent |
| **Mobile** | Excellent | Limited | Excellent |
| **Setup** | Simple | Simple | Complex |
| **CORS** | Easy | Challenging | Easy |
| **Security** | Good | Excellent | Provider-dependent |

---

## CORS

### Question: What is CORS and how do you handle it?

**Answer:**

CORS (Cross-Origin Resource Sharing) is a security mechanism that allows or restricts resources requested from another domain.

### Same-Origin Policy

**Origin** = Protocol + Domain + Port

```javascript
// Same origin
https://example.com:443/page1
https://example.com:443/page2

// Different origins
https://example.com:443      (HTTPS)
http://example.com:443       (HTTP - different protocol)
https://api.example.com:443  (different subdomain)
https://example.com:8080     (different port)
https://another.com:443      (different domain)
```

### CORS Error

```javascript
// Frontend (http://localhost:3000)
fetch('https://api.example.com/data')
  .then(response => response.json())
  .then(data => console.log(data))
  .catch(error => console.error(error));

// Browser console:
// ❌ Access to fetch at 'https://api.example.com/data' from origin
//    'http://localhost:3000' has been blocked by CORS policy
```

### Server-Side CORS Configuration

```javascript
// Express.js
const express = require('express');
const cors = require('cors');
const app = express();

// Allow all origins (development only)
app.use(cors());

// Allow specific origin
app.use(cors({
  origin: 'http://localhost:3000'
}));

// Allow multiple origins
app.use(cors({
  origin: ['http://localhost:3000', 'https://example.com']
}));

// Dynamic origin
app.use(cors({
  origin: (origin, callback) => {
    const allowedOrigins = ['http://localhost:3000', 'https://example.com'];
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  }
}));

// Full configuration
app.use(cors({
  origin: 'http://localhost:3000',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  exposedHeaders: ['X-Total-Count'],
  credentials: true, // Allow cookies
  maxAge: 3600 // Cache preflight for 1 hour
}));

// Manual CORS headers
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', 'http://localhost:3000');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE');
  res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  res.header('Access-Control-Allow-Credentials', 'true');
  
  // Handle preflight
  if (req.method === 'OPTIONS') {
    return res.sendStatus(204);
  }
  
  next();
});
```

### CORS Headers

```
Request Headers:
Origin: http://localhost:3000

Response Headers:
Access-Control-Allow-Origin: http://localhost:3000
Access-Control-Allow-Methods: GET, POST, PUT, DELETE
Access-Control-Allow-Headers: Content-Type, Authorization
Access-Control-Allow-Credentials: true
Access-Control-Max-Age: 3600
```

### Preflight Requests

Browser sends OPTIONS request before actual request for:
- PUT, DELETE, PATCH methods
- Custom headers
- Content-Type other than application/x-www-form-urlencoded, multipart/form-data, or text/plain

```javascript
// Browser automatically sends preflight
fetch('https://api.example.com/data', {
  method: 'DELETE',
  headers: {
    'Authorization': 'Bearer token'
  }
});

// Preflight request
OPTIONS /data HTTP/1.1
Origin: http://localhost:3000
Access-Control-Request-Method: DELETE
Access-Control-Request-Headers: authorization

// Preflight response
HTTP/1.1 204 No Content
Access-Control-Allow-Origin: http://localhost:3000
Access-Control-Allow-Methods: GET, POST, DELETE
Access-Control-Allow-Headers: authorization
Access-Control-Max-Age: 3600

// Then actual request
DELETE /data HTTP/1.1
Origin: http://localhost:3000
Authorization: Bearer token
```

### Credentials (Cookies)

```javascript
// Frontend
fetch('https://api.example.com/data', {
  credentials: 'include' // Include cookies
});

// Backend
app.use(cors({
  origin: 'http://localhost:3000', // Must be specific, not '*'
  credentials: true
}));
```

### Development Proxy

```javascript
// package.json (Create React App)
{
  "proxy": "http://localhost:8080"
}

// Now can use relative URLs
fetch('/api/data') // Proxied to http://localhost:8080/api/data

// Vite (vite.config.js)
export default {
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:8080',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, '')
      }
    }
  }
};

// Webpack (webpack.config.js)
module.exports = {
  devServer: {
    proxy: {
      '/api': {
        target: 'http://localhost:8080',
        changeOrigin: true,
        pathRewrite: { '^/api': '' }
      }
    }
  }
};
```

### Workarounds (Not Recommended)

```javascript
// ❌ CORS proxy (development only)
fetch('https://cors-anywhere.herokuapp.com/https://api.example.com/data');

// ❌ Disable CORS in browser (development only)
// Chrome: --disable-web-security --user-data-dir=/tmp/chrome

// ❌ JSONP (legacy, limited)
function handleResponse(data) {
  console.log(data);
}

const script = document.createElement('script');
script.src = 'https://api.example.com/data?callback=handleResponse';
document.head.appendChild(script);
```

### Best Practices

```javascript
// ✅ Configure CORS on server
app.use(cors({
  origin: process.env.FRONTEND_URL,
  credentials: true
}));

// ✅ Use specific origins in production
// ❌ Don't use '*' with credentials
app.use(cors({
  origin: '*', // ❌ Allows any origin
  credentials: true // ❌ Won't work with '*'
}));

// ✅ Handle preflight properly
app.options('*', cors());

// ✅ Use proxy in development
// ✅ Test with different origins
// ✅ Cache preflight responses
```

---

## Additional Resources

- [REST API Tutorial](https://restfulapi.net/)
- [GraphQL Documentation](https://graphql.org/)
- [JWT.io](https://jwt.io/)
- [OAuth 2.0](https://oauth.net/2/)
- [MDN CORS](https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS)
- [HTTP Status Codes](https://httpstatuses.com/)
