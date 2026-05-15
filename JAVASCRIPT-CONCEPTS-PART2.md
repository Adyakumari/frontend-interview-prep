# Core JavaScript Concepts - Part 2

## Concepts 11-20 (Continued)

---

## 1️⃣1️⃣ EVENT DELEGATION ⭐⭐⭐

### **What:** Handle events on parent instead of each child

### **Why:** Performance, dynamic elements

```javascript
// ❌ BAD (Memory intensive)
document.querySelectorAll('.item').forEach(item => {
  item.addEventListener('click', handleClick);
});
// Creates 1000 event listeners for 1000 items!

// ✅ GOOD (Event Delegation)
document.querySelector('.list').addEventListener('click', (e) => {
  if (e.target.matches('.item')) {
    handleClick(e);
  }
});
// Only 1 event listener!
```

### **Interview Question: Todo List with Delegation**
```javascript
// HTML: <ul id="todoList"></ul>

const todoList = document.getElementById('todoList');

// Add event listener to parent
todoList.addEventListener('click', (e) => {
  // Delete button clicked
  if (e.target.classList.contains('delete-btn')) {
    const todoId = e.target.closest('.todo-item').dataset.id;
    deleteTodo(todoId);
  }
  
  // Checkbox clicked
  if (e.target.classList.contains('todo-checkbox')) {
    const todoId = e.target.closest('.todo-item').dataset.id;
    toggleTodo(todoId);
  }
});

// Add new todos dynamically - events work automatically!
function addTodo(text) {
  const todoItem = `
    <li class="todo-item" data-id="${Date.now()}">
      <input type="checkbox" class="todo-checkbox" />
      <span>${text}</span>
      <button class="delete-btn">Delete</button>
    </li>
  `;
  todoList.innerHTML += todoItem;
}
```

---

## 1️⃣2️⃣ DEEP vs SHALLOW COPY ⭐⭐⭐

### **Critical for avoiding bugs!**

```javascript
// ===== SHALLOW COPY =====
const original = {
  name: 'John',
  age: 25,
  address: {
    city: 'NYC'
  }
};

// Method 1: Spread operator (shallow)
const copy1 = { ...original };

// Method 2: Object.assign (shallow)
const copy2 = Object.assign({}, original);

// Problem: Nested objects are still referenced!
copy1.address.city = 'LA';
console.log(original.address.city); // 'LA' - CHANGED! 😱

// ===== DEEP COPY =====

// Method 1: JSON (simple but has limitations)
const deepCopy1 = JSON.parse(JSON.stringify(original));
// ⚠️ Loses: functions, undefined, Date objects, circular references

// Method 2: Structured Clone (Modern browsers)
const deepCopy2 = structuredClone(original);
// ✅ Better! Handles most data types

// Method 3: Manual recursive
function deepClone(obj) {
  if (obj === null || typeof obj !== 'object') {
    return obj;
  }
  
  if (obj instanceof Date) {
    return new Date(obj);
  }
  
  if (obj instanceof Array) {
    return obj.map(item => deepClone(item));
  }
  
  const cloned = {};
  for (let key in obj) {
    if (obj.hasOwnProperty(key)) {
      cloned[key] = deepClone(obj[key]);
    }
  }
  return cloned;
}
```

### **Interview Question: Compare Objects**
```javascript
function deepEqual(obj1, obj2) {
  // Same reference
  if (obj1 === obj2) return true;
  
  // Null or not objects
  if (obj1 == null || obj2 == null) return false;
  if (typeof obj1 !== 'object' || typeof obj2 !== 'object') return false;
  
  // Different number of keys
  const keys1 = Object.keys(obj1);
  const keys2 = Object.keys(obj2);
  if (keys1.length !== keys2.length) return false;
  
  // Compare each key
  for (let key of keys1) {
    if (!keys2.includes(key)) return false;
    if (!deepEqual(obj1[key], obj2[key])) return false;
  }
  
  return true;
}

const a = { x: 1, y: { z: 2 } };
const b = { x: 1, y: { z: 2 } };
console.log(deepEqual(a, b)); // true
```

---

## 1️⃣3️⃣ OBJECT METHODS ⭐⭐⭐

### **Essential Object Operations**

```javascript
const user = {
  name: 'John',
  age: 25,
  city: 'NYC'
};

// ===== Object.keys() =====
const keys = Object.keys(user);
// ['name', 'age', 'city']

// ===== Object.values() =====
const values = Object.values(user);
// ['John', 25, 'NYC']

// ===== Object.entries() =====
const entries = Object.entries(user);
// [['name', 'John'], ['age', 25], ['city', 'NYC']]

// ===== Object.fromEntries() =====
const obj = Object.fromEntries([
  ['name', 'Jane'],
  ['age', 30]
]);
// { name: 'Jane', age: 30 }

// ===== Object.assign() =====
const target = { a: 1 };
const source = { b: 2, c: 3 };
Object.assign(target, source);
// target is now { a: 1, b: 2, c: 3 }

// ===== Object.freeze() =====
const frozen = Object.freeze({ x: 1 });
frozen.x = 2; // Silently fails (or throws in strict mode)
console.log(frozen.x); // 1

// ===== Object.seal() =====
const sealed = Object.seal({ x: 1 });
sealed.x = 2;     // ✅ Can modify existing
sealed.y = 3;     // ❌ Cannot add new properties
delete sealed.x;  // ❌ Cannot delete

// ===== hasOwnProperty() =====
console.log(user.hasOwnProperty('name')); // true
console.log(user.hasOwnProperty('toString')); // false (inherited)
```

### **Interview Question: Group By**
```javascript
// Group array of objects by property
function groupBy(array, key) {
  return array.reduce((result, item) => {
    const group = item[key];
    if (!result[group]) {
      result[group] = [];
    }
    result[group].push(item);
    return result;
  }, {});
}

const users = [
  { name: 'John', role: 'admin' },
  { name: 'Jane', role: 'user' },
  { name: 'Bob', role: 'admin' }
];

const grouped = groupBy(users, 'role');
/* {
  admin: [{ name: 'John', role: 'admin' }, { name: 'Bob', role: 'admin' }],
  user: [{ name: 'Jane', role: 'user' }]
} */
```

---

## 1️⃣4️⃣ LOCALSTORAGE & SESSIONSTORAGE ⭐⭐

### **Client-side Data Persistence**

```javascript
// ===== LOCALSTORAGE (Persists after browser close) =====

// Set item
localStorage.setItem('username', 'John');

// Get item
const username = localStorage.getItem('username');

// Remove item
localStorage.removeItem('username');

// Clear all
localStorage.clear();

// Store objects (must stringify)
const user = { name: 'John', age: 25 };
localStorage.setItem('user', JSON.stringify(user));

// Retrieve objects (must parse)
const storedUser = JSON.parse(localStorage.getItem('user'));

// ===== SESSIONSTORAGE (Clears when tab closes) =====
sessionStorage.setItem('token', 'abc123');
const token = sessionStorage.getItem('token');
```

### **Interview Question: Create Storage Utility**
```javascript
class StorageUtil {
  static set(key, value, expiryMinutes = null) {
    const item = {
      value: value,
      timestamp: Date.now(),
      expiry: expiryMinutes ? Date.now() + (expiryMinutes * 60 * 1000) : null
    };
    localStorage.setItem(key, JSON.stringify(item));
  }
  
  static get(key) {
    const itemStr = localStorage.getItem(key);
    if (!itemStr) return null;
    
    const item = JSON.parse(itemStr);
    
    // Check expiry
    if (item.expiry && Date.now() > item.expiry) {
      localStorage.removeItem(key);
      return null;
    }
    
    return item.value;
  }
  
  static remove(key) {
    localStorage.removeItem(key);
  }
  
  static clear() {
    localStorage.clear();
  }
}

// Usage
StorageUtil.set('token', 'abc123', 30); // Expires in 30 minutes
const token = StorageUtil.get('token');
```

---

## 1️⃣5️⃣ ERROR HANDLING ⭐⭐⭐

### **try/catch, Error Objects, Custom Errors**

```javascript
// ===== BASIC TRY/CATCH =====
try {
  const data = JSON.parse('invalid json');
} catch (error) {
  console.error('Error:', error.message);
} finally {
  console.log('This always runs');
}

// ===== ASYNC ERROR HANDLING =====
async function fetchData() {
  try {
    const response = await fetch('/api/data');
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Fetch failed:', error);
    throw error; // Re-throw for caller to handle
  }
}

// ===== CUSTOM ERRORS =====
class ValidationError extends Error {
  constructor(message) {
    super(message);
    this.name = 'ValidationError';
  }
}

class APIError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.name = 'APIError';
    this.statusCode = statusCode;
  }
}

function validateUser(user) {
  if (!user.email) {
    throw new ValidationError('Email is required');
  }
  if (!user.password || user.password.length < 8) {
    throw new ValidationError('Password must be at least 8 characters');
  }
}

// Usage with specific error handling
try {
  validateUser({ email: '', password: '123' });
} catch (error) {
  if (error instanceof ValidationError) {
    console.log('Validation failed:', error.message);
  } else {
    console.log('Unknown error:', error);
  }
}
```

### **Interview Question: Retry Mechanism**
```javascript
async function fetchWithRetry(url, options = {}, retries = 3, delay = 1000) {
  for (let i = 0; i < retries; i++) {
    try {
      const response = await fetch(url, options);
      
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      
      return await response.json();
    } catch (error) {
      const isLastAttempt = i === retries - 1;
      
      if (isLastAttempt) {
        throw new Error(`Failed after ${retries} attempts: ${error.message}`);
      }
      
      console.log(`Attempt ${i + 1} failed, retrying in ${delay}ms...`);
      await new Promise(resolve => setTimeout(resolve, delay * (i + 1)));
    }
  }
}

// Usage
fetchWithRetry('/api/data', {}, 3, 1000)
  .then(data => console.log(data))
  .catch(error => console.error(error));
```

---

## 1️⃣6️⃣ MEMOIZATION ⭐⭐

### **Cache function results for performance**

```javascript
// ===== BASIC MEMOIZATION =====
function memoize(fn) {
  const cache = {};
  
  return function(...args) {
    const key = JSON.stringify(args);
    
    if (key in cache) {
      console.log('Returning from cache');
      return cache[key];
    }
    
    console.log('Computing result');
    const result = fn.apply(this, args);
    cache[key] = result;
    return result;
  };
}

// Usage: Expensive calculation
function fibonacci(n) {
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
}

const memoizedFib = memoize(fibonacci);

console.log(memoizedFib(40)); // Slow first time
console.log(memoizedFib(40)); // Instant from cache!
```

### **Interview Question: LRU Cache**
```javascript
class LRUCache {
  constructor(capacity) {
    this.capacity = capacity;
    this.cache = new Map();
  }
  
  get(key) {
    if (!this.cache.has(key)) return -1;
    
    // Move to end (most recently used)
    const value = this.cache.get(key);
    this.cache.delete(key);
    this.cache.set(key, value);
    
    return value;
  }
  
  put(key, value) {
    // Delete if exists (to re-insert at end)
    if (this.cache.has(key)) {
      this.cache.delete(key);
    }
    
    // If at capacity, remove least recently used (first item)
    if (this.cache.size >= this.capacity) {
      const firstKey = this.cache.keys().next().value;
      this.cache.delete(firstKey);
    }
    
    this.cache.set(key, value);
  }
}

// Usage
const cache = new LRUCache(2);
cache.put(1, 'a');
cache.put(2, 'b');
console.log(cache.get(1)); // 'a'
cache.put(3, 'c'); // Evicts key 2
console.log(cache.get(2)); // -1 (not found)
```

---

## 1️⃣7️⃣ MODULES (Import/Export) ⭐⭐⭐

### **Code Organization**

```javascript
// ===== NAMED EXPORTS =====
// utils.js
export const add = (a, b) => a + b;
export const multiply = (a, b) => a * b;

export class Calculator {
  add(a, b) { return a + b; }
}

// main.js
import { add, multiply, Calculator } from './utils.js';
console.log(add(1, 2)); // 3

// Import all as namespace
import * as Utils from './utils.js';
console.log(Utils.add(1, 2)); // 3

// ===== DEFAULT EXPORT =====
// logger.js
export default class Logger {
  log(message) {
    console.log(message);
  }
}

// main.js
import Logger from './logger.js'; // No curly braces!
const logger = new Logger();

// ===== MIXED EXPORTS =====
// api.js
export default function fetchUser() { }
export const API_URL = 'https://api.com';

// main.js
import fetchUser, { API_URL } from './api.js';

// ===== DYNAMIC IMPORTS =====
// Lazy loading
button.addEventListener('click', async () => {
  const module = await import('./heavy-module.js');
  module.doSomething();
});

// Conditional imports
if (user.isAdmin) {
  const adminModule = await import('./admin.js');
  adminModule.showAdminPanel();
}
```

---

## 1️⃣8️⃣ COMMON WEB APIs ⭐⭐⭐

### **Essential Browser APIs**

```javascript
// ===== 1. FETCH API =====
// GET request
fetch('/api/users')
  .then(res => res.json())
  .then(data => console.log(data))
  .catch(error => console.error(error));

// POST request
fetch('/api/users', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({ name: 'John', age: 25 })
})
  .then(res => res.json())
  .then(data => console.log(data));

// ===== 2. INTERSECTION OBSERVER =====
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      console.log('Element is visible');
      entry.target.classList.add('visible');
    }
  });
}, {
  threshold: 0.5 // 50% visible
});

const element = document.querySelector('.lazy-load');
observer.observe(element);

// ===== 3. GEOLOCATION API =====
navigator.geolocation.getCurrentPosition(
  (position) => {
    console.log(position.coords.latitude);
    console.log(position.coords.longitude);
  },
  (error) => {
    console.error('Error:', error);
  }
);

// ===== 4. CLIPBOARD API =====
// Copy to clipboard
navigator.clipboard.writeText('Hello World')
  .then(() => console.log('Copied!'));

// Read from clipboard
navigator.clipboard.readText()
  .then(text => console.log(text));

// ===== 5. NOTIFICATION API =====
if (Notification.permission === 'granted') {
  new Notification('Hello!', {
    body: 'This is a notification',
    icon: '/icon.png'
  });
} else if (Notification.permission !== 'denied') {
  Notification.requestPermission().then(permission => {
    if (permission === 'granted') {
      new Notification('Hello!');
    }
  });
}
```

---

## 1️⃣9️⃣ SET & MAP ⭐⭐

### **Modern Data Structures**

```javascript
// ===== SET (Unique values) =====
const set = new Set();

set.add(1);
set.add(2);
set.add(2); // Duplicate ignored
console.log(set.size); // 2

set.has(1); // true
set.delete(2);
set.clear();

// Remove duplicates from array
const arr = [1, 2, 2, 3, 3, 4];
const unique = [...new Set(arr)];
// [1, 2, 3, 4]

// ===== MAP (Key-value pairs) =====
const map = new Map();

map.set('name', 'John');
map.set('age', 25);
map.set(1, 'number key'); // Any type as key!

console.log(map.get('name')); // 'John'
console.log(map.has('age')); // true
console.log(map.size); // 3

// Iterate
map.forEach((value, key) => {
  console.log(key, value);
});

// Or
for (let [key, value] of map) {
  console.log(key, value);
}

// Convert to array
const entries = [...map.entries()];
// [['name', 'John'], ['age', 25], [1, 'number key']]
```

### **Interview Question: Two Sum with Map**
```javascript
function twoSum(nums, target) {
  const map = new Map();
  
  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];
    
    if (map.has(complement)) {
      return [map.get(complement), i];
    }
    
    map.set(nums[i], i);
  }
  
  return [];
}

console.log(twoSum([2, 7, 11, 15], 9)); // [0, 1]
```

---

## 2️⃣0️⃣ COMMON POLYFILLS ⭐⭐⭐

### **Interview Favorites: Implement Native Methods**

```javascript
// ===== 1. ARRAY.PROTOTYPE.FLAT() =====
Array.prototype.myFlat = function(depth = 1) {
  const result = [];
  
  const flatten = (arr, currentDepth) => {
    for (let item of arr) {
      if (Array.isArray(item) && currentDepth < depth) {
        flatten(item, currentDepth + 1);
      } else {
        result.push(item);
      }
    }
  };
  
  flatten(this, 0);
  return result;
};

[1, [2, [3, [4]]]].myFlat(2); // [1, 2, 3, [4]]

// ===== 2. PROMISE.ALL() =====
Promise.myAll = function(promises) {
  return new Promise((resolve, reject) => {
    if (!Array.isArray(promises)) {
      return reject(new TypeError('Argument must be an array'));
    }
    
    const results = [];
    let completed = 0;
    
    if (promises.length === 0) {
      return resolve(results);
    }
    
    promises.forEach((promise, index) => {
      Promise.resolve(promise)
        .then(value => {
          results[index] = value;
          completed++;
          
          if (completed === promises.length) {
            resolve(results);
          }
        })
        .catch(reject);
    });
  });
};

// ===== 3. BIND() =====
Function.prototype.myBind = function(context, ...args) {
  const fn = this;
  
  return function(...newArgs) {
    return fn.apply(context, [...args, ...newArgs]);
  };
};

// Usage
const obj = { name: 'John' };
function greet(greeting) {
  console.log(`${greeting}, ${this.name}`);
}

const boundGreet = greet.myBind(obj);
boundGreet('Hello'); // "Hello, John"

// ===== 4. CALL() =====
Function.prototype.myCall = function(context, ...args) {
  context = context || globalThis;
  const fnSymbol = Symbol();
  context[fnSymbol] = this;
  const result = context[fnSymbol](...args);
  delete context[fnSymbol];
  return result;
};

// ===== 5. ARRAY.PROTOTYPE.FOREACH() =====
Array.prototype.myForEach = function(callback, thisArg) {
  for (let i = 0; i < this.length; i++) {
    callback.call(thisArg, this[i], i, this);
  }
};
```

---

## 🎯 Quick Reference: Must-Know JavaScript

### **Master These First:**
1. Closures
2. Promises/Async-Await
3. Event Loop
4. this keyword
5. Debounce/Throttle
6. Array methods (map, filter, reduce)
7. Event Delegation
8. Deep vs Shallow Copy
9. Error Handling
10. Prototypes

### **Common Interview Patterns:**
```javascript
// 1. Function composition
const compose = (...fns) => x => fns.reduceRight((v, f) => f(v), x);

// 2. Pipe
const pipe = (...fns) => x => fns.reduce((v, f) => f(v), x);

// 3. Once (run function only once)
const once = (fn) => {
  let called = false;
  let result;
  
  return function(...args) {
    if (!called) {
      called = true;
      result = fn.apply(this, args);
    }
    return result;
  };
};

// 4. Sleep
const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// 5. Retry
async function retry(fn, retries = 3, delay = 1000) {
  for (let i = 0; i < retries; i++) {
    try {
      return await fn();
    } catch (error) {
      if (i === retries - 1) throw error;
      await sleep(delay * (i + 1));
    }
  }
}
```

---

**Next:** `REACT-CONCEPTS.md` for React-specific topics!
