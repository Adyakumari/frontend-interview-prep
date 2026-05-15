# JavaScript and TypeScript Skills - Interview Preparation

## Table of Contents
1. [Closures](#closures)
2. [Event Loop](#event-loop)
3. [Promises and Async/Await](#promises-and-async-await)
4. [TypeScript Generics](#typescript-generics)
5. [This Keyword](#this-keyword)
6. [TypeScript Utility Types](#typescript-utility-types)
7. [Debouncing vs Throttling](#debouncing-vs-throttling)
8. [Prototypal Inheritance](#prototypal-inheritance)
9. [ES6+ Features](#es6-features)
10. [Type Guards and Type Narrowing](#type-guards-and-type-narrowing)

---

## Closures

### Question: Explain closures with a practical example.

**Answer:**

A closure is a function that retains access to variables from its outer (enclosing) scope even after the outer function has finished executing.

### Basic Example

```javascript
function createCounter() {
  let count = 0; // Private variable
  
  return {
    increment: () => ++count,
    decrement: () => --count,
    getCount: () => count
  };
}

const counter1 = createCounter();
const counter2 = createCounter();

console.log(counter1.increment()); // 1
console.log(counter1.increment()); // 2
console.log(counter2.increment()); // 1 (independent instance)
console.log(counter1.getCount());  // 2

// Can't access count directly
console.log(counter1.count); // undefined
```

### How Closures Work

```javascript
function outer() {
  const message = 'Hello';
  
  function inner() {
    console.log(message); // Access to outer scope
  }
  
  return inner;
}

const myFunc = outer(); // outer() has finished executing
myFunc(); // Still logs "Hello" - closure preserved the scope
```

### Practical Use Cases

#### 1. Data Privacy / Encapsulation

```javascript
function createBankAccount(initialBalance) {
  let balance = initialBalance;
  
  return {
    deposit(amount) {
      if (amount > 0) {
        balance += amount;
        return balance;
      }
    },
    withdraw(amount) {
      if (amount > 0 && amount <= balance) {
        balance -= amount;
        return balance;
      }
      return 'Insufficient funds';
    },
    getBalance() {
      return balance;
    }
  };
}

const account = createBankAccount(1000);
account.deposit(500);  // 1500
account.withdraw(200); // 1300
// Can't directly modify balance
account.balance = 0; // Won't work
```

#### 2. Function Factories

```javascript
function makeMultiplier(multiplier) {
  return function(number) {
    return number * multiplier;
  };
}

const double = makeMultiplier(2);
const triple = makeMultiplier(3);

console.log(double(5));  // 10
console.log(triple(5));  // 15
```

#### 3. Event Handlers with State

```javascript
function setupButton(buttonId) {
  let clickCount = 0;
  
  document.getElementById(buttonId).addEventListener('click', function() {
    clickCount++;
    console.log(`Button clicked ${clickCount} times`);
  });
}

setupButton('myButton');
```

#### 4. Memoization

```javascript
function memoize(fn) {
  const cache = {};
  
  return function(...args) {
    const key = JSON.stringify(args);
    
    if (key in cache) {
      console.log('Returning cached result');
      return cache[key];
    }
    
    console.log('Computing result');
    const result = fn(...args);
    cache[key] = result;
    return result;
  };
}

const expensiveCalculation = memoize((n) => {
  let sum = 0;
  for (let i = 0; i < n; i++) {
    sum += i;
  }
  return sum;
});

expensiveCalculation(1000); // Computing result
expensiveCalculation(1000); // Returning cached result
```

### Common Pitfall: Closures in Loops

```javascript
// ❌ Problem - all callbacks reference same i
for (var i = 1; i <= 3; i++) {
  setTimeout(function() {
    console.log(i); // Logs: 4, 4, 4
  }, i * 1000);
}

// ✅ Solution 1: Use let (block scope)
for (let i = 1; i <= 3; i++) {
  setTimeout(function() {
    console.log(i); // Logs: 1, 2, 3
  }, i * 1000);
}

// ✅ Solution 2: IIFE (Immediately Invoked Function Expression)
for (var i = 1; i <= 3; i++) {
  (function(j) {
    setTimeout(function() {
      console.log(j); // Logs: 1, 2, 3
    }, j * 1000);
  })(i);
}

// ✅ Solution 3: Pass argument to setTimeout
for (var i = 1; i <= 3; i++) {
  setTimeout(function(j) {
    console.log(j); // Logs: 1, 2, 3
  }, i * 1000, i);
}
```

### Memory Considerations

```javascript
// ⚠️ Be careful with large closures
function createHeavyClosure() {
  const largeArray = new Array(1000000).fill('data');
  
  return function() {
    // Even if we don't use largeArray here,
    // it stays in memory because of closure
    console.log('Hello');
  };
}

// Better: only capture what you need
function createLightClosure() {
  const largeArray = new Array(1000000).fill('data');
  const neededValue = largeArray[0];
  
  return function() {
    console.log(neededValue); // Only captures neededValue
  };
}
```

---

## Event Loop

### Question: What is the event loop? Explain call stack, task queue, and microtask queue.

**Answer:**

The Event Loop is the mechanism that allows JavaScript to perform non-blocking operations despite being single-threaded.

### Components

1. **Call Stack**: Executes synchronous code (LIFO - Last In, First Out)
2. **Web APIs**: Browser-provided APIs (setTimeout, fetch, DOM events)
3. **Task Queue (Macro Task Queue)**: Callbacks from setTimeout, setInterval, I/O
4. **Microtask Queue**: Promises, queueMicrotask, MutationObserver
5. **Event Loop**: Monitors and coordinates the execution

### Execution Order

```
1. Execute all synchronous code (call stack)
2. Execute ALL microtasks
3. Execute ONE macrotask
4. Execute ALL microtasks (again)
5. Repeat steps 3-4
```

### Visual Example

```javascript
console.log('1: Sync');

setTimeout(() => {
  console.log('2: Timeout 0');
}, 0);

Promise.resolve().then(() => {
  console.log('3: Promise 1');
}).then(() => {
  console.log('4: Promise 2');
});

setTimeout(() => {
  console.log('5: Timeout 10');
}, 10);

console.log('6: Sync');

// Output:
// 1: Sync
// 6: Sync
// 3: Promise 1
// 4: Promise 2
// 2: Timeout 0
// 5: Timeout 10
```

### Detailed Explanation

```javascript
// Step-by-step execution
console.log('Start'); // Call stack

setTimeout(() => {
  console.log('Timeout 1');
}, 0); // Goes to Task Queue

Promise.resolve()
  .then(() => {
    console.log('Promise 1');
    return Promise.resolve();
  }) // Goes to Microtask Queue
  .then(() => {
    console.log('Promise 2');
  });

queueMicrotask(() => {
  console.log('Microtask');
}); // Goes to Microtask Queue

setTimeout(() => {
  console.log('Timeout 2');
}, 0); // Goes to Task Queue

console.log('End'); // Call stack

/*
Execution:
1. Call Stack: 'Start' → 'End'
2. Microtask Queue: 'Promise 1' → 'Microtask' → 'Promise 2'
3. Task Queue: 'Timeout 1'
4. Microtask Queue: (empty)
5. Task Queue: 'Timeout 2'

Output:
Start
End
Promise 1
Microtask
Promise 2
Timeout 1
Timeout 2
*/
```

### Macrotasks vs Microtasks

**Macrotasks (Task Queue):**
- setTimeout
- setInterval
- setImmediate (Node.js)
- I/O operations
- UI rendering
- requestAnimationFrame

**Microtasks (Microtask Queue):**
- Promise callbacks (.then, .catch, .finally)
- queueMicrotask
- MutationObserver
- process.nextTick (Node.js) - higher priority than other microtasks

### Complex Example

```javascript
console.log('1');

setTimeout(() => {
  console.log('2');
  Promise.resolve().then(() => console.log('3'));
}, 0);

Promise.resolve()
  .then(() => {
    console.log('4');
    setTimeout(() => console.log('5'), 0);
  })
  .then(() => console.log('6'));

console.log('7');

/*
Output:
1
7
4
6
2
3
5

Explanation:
1. Stack: '1', '7'
2. Microtasks: '4', '6'
3. Macrotask: '2'
4. Microtask (from '2'): '3'
5. Macrotask (from '4'): '5'
*/
```

### Real-World Example: Rendering

```javascript
// Browser needs to render between macrotasks
button.addEventListener('click', () => {
  // Macrotask 1
  element.style.transform = 'translateX(100px)';
  
  // This will execute before render
  Promise.resolve().then(() => {
    console.log('Microtask: transform applied');
  });
  
  // This allows render to happen
  setTimeout(() => {
    console.log('Macrotask: after render');
    element.style.transform = 'translateX(200px)';
  }, 0);
});

/*
Flow:
1. Click handler executes (macrotask)
2. All microtasks execute
3. Browser renders
4. Next macrotask (setTimeout)
*/
```

### Starvation Example

```javascript
// ⚠️ Microtasks can starve rendering
function recursiveMicrotask() {
  return Promise.resolve().then(() => {
    console.log('Microtask');
    recursiveMicrotask(); // Creates another microtask
  });
}

recursiveMicrotask();
// Browser won't render until this stops!

// Better: Use macrotask to allow rendering
function recursiveMacrotask() {
  console.log('Macrotask');
  setTimeout(recursiveMacrotask, 0); // Allows rendering between iterations
}
```

### Node.js Event Loop

Node.js has a more complex event loop with multiple phases:

```
┌───────────────────────────┐
┌─>│           timers          │ (setTimeout, setInterval)
│  └─────────────┬─────────────┘
│  ┌─────────────┴─────────────┐
│  │     pending callbacks     │ (I/O callbacks)
│  └─────────────┬─────────────┘
│  ┌─────────────┴─────────────┐
│  │       idle, prepare       │ (internal)
│  └─────────────┬─────────────┘
│  ┌─────────────┴─────────────┐
│  │           poll            │ (retrieve I/O events)
│  └─────────────┬─────────────┘
│  ┌─────────────┴─────────────┐
│  │           check           │ (setImmediate)
│  └─────────────┬─────────────┘
│  ┌─────────────┴─────────────┐
└──┤      close callbacks      │ (socket.on('close'))
   └───────────────────────────┘
```

```javascript
// Node.js specific
setTimeout(() => console.log('timeout'), 0);
setImmediate(() => console.log('immediate'));
process.nextTick(() => console.log('nextTick'));

/*
Output:
nextTick (highest priority microtask)
timeout
immediate
*/
```

---

## Promises and Async/Await

### Question: Explain promises, async/await, and error handling.

**Answer:**

### Promises

A Promise represents the eventual completion (or failure) of an asynchronous operation.

**States:**
- **Pending**: Initial state
- **Fulfilled**: Operation completed successfully
- **Rejected**: Operation failed

```javascript
// Creating a promise
const myPromise = new Promise((resolve, reject) => {
  // Async operation
  const success = true;
  
  if (success) {
    resolve('Success!');
  } else {
    reject('Error!');
  }
});

// Consuming a promise
myPromise
  .then(result => console.log(result))
  .catch(error => console.error(error))
  .finally(() => console.log('Cleanup'));
```

### Promise Chaining

```javascript
fetch('/api/user/1')
  .then(response => response.json())
  .then(user => fetch(`/api/posts/${user.id}`))
  .then(response => response.json())
  .then(posts => console.log(posts))
  .catch(error => console.error('Error:', error))
  .finally(() => console.log('Request complete'));
```

### Common Promise Methods

#### Promise.all()

Waits for all promises to resolve (or any to reject).

```javascript
const promise1 = fetch('/api/users');
const promise2 = fetch('/api/posts');
const promise3 = fetch('/api/comments');

Promise.all([promise1, promise2, promise3])
  .then(([users, posts, comments]) => {
    console.log('All requests completed');
  })
  .catch(error => {
    console.error('One request failed:', error);
  });

// ⚠️ If any promise rejects, Promise.all immediately rejects
```

#### Promise.allSettled()

Waits for all promises to settle (resolve or reject).

```javascript
Promise.allSettled([
  fetch('/api/users'),
  fetch('/api/posts'),
  fetch('/invalid-endpoint')
]).then(results => {
  results.forEach(result => {
    if (result.status === 'fulfilled') {
      console.log('Success:', result.value);
    } else {
      console.log('Error:', result.reason);
    }
  });
});
```

#### Promise.race()

Returns the first promise that settles.

```javascript
Promise.race([
  fetch('/api/fast'),
  fetch('/api/slow'),
  new Promise((_, reject) => 
    setTimeout(() => reject('Timeout'), 5000)
  )
]).then(result => {
  console.log('First to complete:', result);
}).catch(error => {
  console.error('Error or timeout:', error);
});
```

#### Promise.any()

Returns the first fulfilled promise (ignores rejections).

```javascript
Promise.any([
  fetch('/api/server1'),
  fetch('/api/server2'),
  fetch('/api/server3')
]).then(result => {
  console.log('First successful response:', result);
}).catch(error => {
  console.error('All requests failed:', error);
});
```

### Async/Await

Syntactic sugar over Promises, making async code look synchronous.

```javascript
// Promise version
function getUser() {
  return fetch('/api/user')
    .then(response => response.json())
    .then(user => {
      return fetch(`/api/posts/${user.id}`);
    })
    .then(response => response.json())
    .then(posts => {
      console.log(posts);
    })
    .catch(error => {
      console.error(error);
    });
}

// Async/await version
async function getUser() {
  try {
    const response = await fetch('/api/user');
    const user = await response.json();
    
    const postsResponse = await fetch(`/api/posts/${user.id}`);
    const posts = await postsResponse.json();
    
    console.log(posts);
  } catch (error) {
    console.error(error);
  }
}
```

### Error Handling

#### Try/Catch with Async/Await

```javascript
async function fetchData() {
  try {
    const response = await fetch('/api/data');
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    if (error instanceof TypeError) {
      console.error('Network error:', error);
    } else if (error instanceof SyntaxError) {
      console.error('JSON parsing error:', error);
    } else {
      console.error('Unknown error:', error);
    }
    throw error; // Re-throw if needed
  } finally {
    console.log('Cleanup');
  }
}
```

#### Promise .catch()

```javascript
fetch('/api/data')
  .then(response => {
    if (!response.ok) {
      throw new Error('Network response was not ok');
    }
    return response.json();
  })
  .then(data => console.log(data))
  .catch(error => {
    // Catches any error in the chain
    console.error('Error:', error);
  })
  .finally(() => {
    console.log('Cleanup');
  });
```

### Parallel vs Sequential Execution

```javascript
// ❌ Sequential - slow (6 seconds total)
async function sequential() {
  const user = await fetch('/api/user');    // 2 seconds
  const posts = await fetch('/api/posts');  // 2 seconds
  const comments = await fetch('/api/comments'); // 2 seconds
}

// ✅ Parallel - fast (2 seconds total)
async function parallel() {
  const [user, posts, comments] = await Promise.all([
    fetch('/api/user'),
    fetch('/api/posts'),
    fetch('/api/comments')
  ]);
}

// ✅ Parallel with individual error handling
async function parallelWithErrors() {
  const [userResult, postsResult] = await Promise.allSettled([
    fetch('/api/user'),
    fetch('/api/posts')
  ]);
  
  if (userResult.status === 'fulfilled') {
    const user = await userResult.value.json();
  }
  
  if (postsResult.status === 'fulfilled') {
    const posts = await postsResult.value.json();
  }
}
```

### Advanced Patterns

#### Retry Logic

```javascript
async function fetchWithRetry(url, maxRetries = 3) {
  for (let i = 0; i < maxRetries; i++) {
    try {
      const response = await fetch(url);
      if (response.ok) {
        return await response.json();
      }
      throw new Error(`HTTP ${response.status}`);
    } catch (error) {
      if (i === maxRetries - 1) throw error;
      
      // Exponential backoff
      const delay = Math.pow(2, i) * 1000;
      await new Promise(resolve => setTimeout(resolve, delay));
    }
  }
}
```

#### Timeout Wrapper

```javascript
function timeoutPromise(promise, ms) {
  return Promise.race([
    promise,
    new Promise((_, reject) =>
      setTimeout(() => reject(new Error('Timeout')), ms)
    )
  ]);
}

// Usage
try {
  const data = await timeoutPromise(
    fetch('/api/slow-endpoint'),
    5000
  );
} catch (error) {
  console.error('Request timed out or failed:', error);
}
```

#### Concurrent Limit

```javascript
async function fetchWithConcurrencyLimit(urls, limit) {
  const results = [];
  const executing = [];
  
  for (const [index, url] of urls.entries()) {
    const promise = fetch(url).then(res => {
      results[index] = res;
    });
    
    executing.push(promise);
    
    if (executing.length >= limit) {
      await Promise.race(executing);
      executing.splice(executing.findIndex(p => p === promise), 1);
    }
  }
  
  await Promise.all(executing);
  return results;
}

// Fetch 100 URLs with max 5 concurrent requests
fetchWithConcurrencyLimit(urls, 5);
```

### Common Mistakes

```javascript
// ❌ Forgot to await
async function bad1() {
  const data = fetch('/api/data'); // Returns Promise, not data!
  console.log(data.results); // undefined
}

// ❌ Not returning promise
async function bad2() {
  fetch('/api/data')
    .then(res => res.json())
    .then(data => console.log(data));
  // Function returns undefined, not the promise
}

// ✅ Correct
async function good() {
  const response = await fetch('/api/data');
  const data = await response.json();
  return data;
}

// ❌ Async without await
async function useless() {
  return 'hello'; // No need for async here
}

// ✅ Correct
function better() {
  return 'hello';
}
```

---

## TypeScript Generics

### Question: What are TypeScript generics and why are they useful?

**Answer:**

Generics allow creating reusable components that work with multiple types while maintaining type safety.

### Basic Generic Function

```typescript
// Without generics - not type-safe
function identity(arg: any): any {
  return arg;
}

// With generics - type-safe
function identity<T>(arg: T): T {
  return arg;
}

const num = identity<number>(42);        // number
const str = identity<string>("hello");   // string
const bool = identity(true);             // boolean (inferred)
```

### Generic Functions

```typescript
function getFirstElement<T>(arr: T[]): T | undefined {
  return arr[0];
}

const firstNum = getFirstElement([1, 2, 3]);      // number | undefined
const firstStr = getFirstElement(['a', 'b']);     // string | undefined

// Multiple type parameters
function pair<T, U>(first: T, second: U): [T, U] {
  return [first, second];
}

const p = pair('age', 25);  // [string, number]
```

### Generic Interfaces

```typescript
interface ApiResponse<T> {
  data: T;
  status: number;
  message: string;
}

interface User {
  id: number;
  name: string;
}

const userResponse: ApiResponse<User> = {
  data: { id: 1, name: 'John' },
  status: 200,
  message: 'Success'
};

const usersResponse: ApiResponse<User[]> = {
  data: [
    { id: 1, name: 'John' },
    { id: 2, name: 'Jane' }
  ],
  status: 200,
  message: 'Success'
};
```

### Generic Classes

```typescript
class DataStore<T> {
  private data: T[] = [];
  
  add(item: T): void {
    this.data.push(item);
  }
  
  get(index: number): T | undefined {
    return this.data[index];
  }
  
  getAll(): T[] {
    return this.data;
  }
}

const numberStore = new DataStore<number>();
numberStore.add(1);
numberStore.add(2);
numberStore.add('text'); // ❌ Error: Argument of type 'string' not assignable

const userStore = new DataStore<User>();
userStore.add({ id: 1, name: 'John' });
```

### Generic Constraints

```typescript
// Constrain to types with length property
interface HasLength {
  length: number;
}

function logLength<T extends HasLength>(arg: T): void {
  console.log(arg.length);
}

logLength('hello');        // ✅ string has length
logLength([1, 2, 3]);      // ✅ array has length
logLength({ length: 10 }); // ✅ object with length
logLength(123);            // ❌ Error: number doesn't have length

// Constrain to object keys
function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

const user = { id: 1, name: 'John', age: 30 };
const name = getProperty(user, 'name');  // string
const age = getProperty(user, 'age');    // number
const invalid = getProperty(user, 'email'); // ❌ Error: 'email' doesn't exist
```

### Real-World Examples

#### HTTP Client

```typescript
class HttpClient {
  async get<T>(url: string): Promise<T> {
    const response = await fetch(url);
    return response.json();
  }
  
  async post<T, U = void>(url: string, data: T): Promise<U> {
    const response = await fetch(url, {
      method: 'POST',
      body: JSON.stringify(data),
      headers: { 'Content-Type': 'application/json' }
    });
    return response.json();
  }
}

interface User {
  id: number;
  name: string;
}

const client = new HttpClient();

// Type-safe responses
const users = await client.get<User[]>('/api/users');
const user = await client.get<User>('/api/users/1');

// Type-safe requests
await client.post<{ name: string }, User>('/api/users', {
  name: 'John'
});
```

#### State Management

```typescript
interface State<T> {
  value: T;
  loading: boolean;
  error: string | null;
}

class Store<T> {
  private state: State<T>;
  private listeners: Array<(state: State<T>) => void> = [];
  
  constructor(initialValue: T) {
    this.state = {
      value: initialValue,
      loading: false,
      error: null
    };
  }
  
  getState(): State<T> {
    return this.state;
  }
  
  setState(newValue: T): void {
    this.state.value = newValue;
    this.notify();
  }
  
  subscribe(listener: (state: State<T>) => void): () => void {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }
  
  private notify(): void {
    this.listeners.forEach(listener => listener(this.state));
  }
}

// Usage
const userStore = new Store<User | null>(null);
userStore.subscribe(state => {
  console.log('User changed:', state.value);
});
```

#### Form Validation

```typescript
interface FormField<T> {
  value: T;
  error: string | null;
  touched: boolean;
}

type FormState<T> = {
  [K in keyof T]: FormField<T[K]>;
};

interface LoginForm {
  email: string;
  password: string;
}

const formState: FormState<LoginForm> = {
  email: {
    value: '',
    error: null,
    touched: false
  },
  password: {
    value: '',
    error: null,
    touched: false
  }
};
```

### Advanced Generic Patterns

#### Conditional Types

```typescript
type ApiResponse<T> = T extends { data: infer U } ? U : T;

interface SuccessResponse {
  data: { id: number; name: string };
}

type Data = ApiResponse<SuccessResponse>; // { id: number; name: string }
type Direct = ApiResponse<string>;         // string
```

#### Generic Type Inference

```typescript
function map<T, U>(array: T[], fn: (item: T) => U): U[] {
  return array.map(fn);
}

const numbers = [1, 2, 3];
const strings = map(numbers, n => n.toString()); // string[] (inferred)
const doubled = map(numbers, n => n * 2);        // number[] (inferred)
```

### Default Generic Types

```typescript
interface Response<T = unknown> {
  data: T;
  status: number;
}

const response1: Response = { data: 'anything', status: 200 };
const response2: Response<User> = { data: { id: 1, name: 'John' }, status: 200 };
```

---

## This Keyword

### Question: Explain the `this` keyword in JavaScript and how arrow functions differ.

**Answer:**

The `this` keyword refers to the execution context in which a function is called.

### Rules for `this`

#### 1. Global Context

```javascript
console.log(this); // Window (browser) or global (Node.js)

function globalFunction() {
  console.log(this); // Window (non-strict) or undefined (strict mode)
}
```

#### 2. Object Method

```javascript
const person = {
  name: 'John',
  greet() {
    console.log(`Hello, ${this.name}`);
  }
};

person.greet(); // "Hello, John" - this = person

// Lost context
const greetFn = person.greet;
greetFn(); // "Hello, undefined" - this = undefined (strict) or Window
```

#### 3. Constructor Function

```javascript
function Person(name) {
  this.name = name;
  this.greet = function() {
    console.log(`Hello, ${this.name}`);
  };
}

const john = new Person('John');
john.greet(); // "Hello, John" - this = new instance
```

#### 4. Explicit Binding: call, apply, bind

```javascript
function greet(greeting, punctuation) {
  console.log(`${greeting}, ${this.name}${punctuation}`);
}

const person = { name: 'John' };

// call - immediate invocation
greet.call(person, 'Hello', '!');  // "Hello, John!"

// apply - immediate invocation with array
greet.apply(person, ['Hi', '.']);  // "Hi, John."

// bind - returns new function
const boundGreet = greet.bind(person, 'Hey');
boundGreet('!');  // "Hey, John!"
```

#### 5. Arrow Functions

Arrow functions don't have their own `this`. They lexically bind `this` from the enclosing scope.

```javascript
const person = {
  name: 'John',
  
  // Regular function - has its own `this`
  greet: function() {
    console.log(`Hello, ${this.name}`);
    
    // ❌ Problem with nested function
    setTimeout(function() {
      console.log(`Delayed: ${this.name}`); // undefined - `this` is lost
    }, 100);
    
    // ✅ Solution 1: Arrow function
    setTimeout(() => {
      console.log(`Delayed: ${this.name}`); // "John" - inherits `this`
    }, 100);
    
    // ✅ Solution 2: Store `this`
    const self = this;
    setTimeout(function() {
      console.log(`Delayed: ${self.name}`); // "John"
    }, 100);
    
    // ✅ Solution 3: bind
    setTimeout(function() {
      console.log(`Delayed: ${this.name}`);
    }.bind(this), 100);
  }
};
```

### Arrow Functions vs Regular Functions

```javascript
// Regular function
const obj1 = {
  name: 'Regular',
  greet: function() {
    console.log(this.name);
  }
};
obj1.greet(); // "Regular"

// Arrow function - doesn't work as method
const obj2 = {
  name: 'Arrow',
  greet: () => {
    console.log(this.name); // undefined - `this` from outer scope
  }
};
obj2.greet(); // undefined

// Arrow function in class - works correctly
class Person {
  name = 'John';
  
  // Regular method
  greetRegular() {
    console.log(this.name);
  }
  
  // Arrow function (class field)
  greetArrow = () => {
    console.log(this.name);
  };
}

const p = new Person();
p.greetRegular(); // "John"
p.greetArrow();   // "John"

// Loses context with regular function
const greet1 = p.greetRegular;
greet1(); // undefined

// Keeps context with arrow function
const greet2 = p.greetArrow;
greet2(); // "John" - arrow function retains `this`
```

### React Class Components

```javascript
class Button extends React.Component {
  constructor(props) {
    super(props);
    this.state = { count: 0 };
    
    // Need to bind in constructor
    this.handleClick1 = this.handleClick1.bind(this);
  }
  
  // Method 1: Bind in constructor
  handleClick1() {
    this.setState({ count: this.state.count + 1 });
  }
  
  // Method 2: Arrow function (class field) - recommended
  handleClick2 = () => {
    this.setState({ count: this.state.count + 1 });
  };
  
  render() {
    return (
      <>
        <button onClick={this.handleClick1}>Click 1</button>
        <button onClick={this.handleClick2}>Click 2</button>
        
        {/* ❌ Bad - creates new function on every render */}
        <button onClick={this.handleClick3.bind(this)}>Click 3</button>
        <button onClick={() => this.handleClick3()}>Click 4</button>
      </>
    );
  }
  
  handleClick3() {
    this.setState({ count: this.state.count + 1 });
  }
}
```

### Event Handlers

```javascript
// DOM event handler
document.getElementById('btn').addEventListener('click', function() {
  console.log(this); // The button element
});

document.getElementById('btn').addEventListener('click', () => {
  console.log(this); // Window (or outer scope)
});

// jQuery
$('#btn').click(function() {
  console.log(this); // The button element
});

$('#btn').click(() => {
  console.log(this); // Window (or outer scope)
});
```

### Summary

| Context | Regular Function | Arrow Function |
|---------|-----------------|----------------|
| Global | Window/global | Lexical (outer scope) |
| Method | Object | Lexical (outer scope) |
| Constructor | New instance | N/A (can't use as constructor) |
| call/apply/bind | Explicit value | Lexical (ignored) |
| Event handler | Element | Lexical (outer scope) |

**When to use:**
- **Regular functions**: Methods, constructors, event handlers needing `this`
- **Arrow functions**: Callbacks, Array methods, preserving outer `this`

---

## TypeScript Utility Types

### Question: What are TypeScript utility types? Explain Partial, Pick, Omit, Record.

**Answer:**

TypeScript provides built-in utility types to transform and manipulate existing types.

### Partial<T>

Makes all properties optional.

```typescript
interface User {
  id: number;
  name: string;
  email: string;
  age: number;
}

// All properties optional
type PartialUser = Partial<User>;
// { id?: number; name?: string; email?: string; age?: number; }

// Use case: Update functions
function updateUser(id: number, updates: Partial<User>): void {
  // Can update any combination of properties
}

updateUser(1, { name: 'John' });
updateUser(1, { email: 'john@example.com', age: 30 });
```

### Required<T>

Makes all properties required (opposite of Partial).

```typescript
interface Props {
  id?: number;
  name?: string;
}

type RequiredProps = Required<Props>;
// { id: number; name: string; }
```

### Readonly<T>

Makes all properties readonly.

```typescript
interface User {
  id: number;
  name: string;
}

type ReadonlyUser = Readonly<User>;
// { readonly id: number; readonly name: string; }

const user: ReadonlyUser = { id: 1, name: 'John' };
user.name = 'Jane'; // ❌ Error: Cannot assign to 'name' because it is read-only
```

### Pick<T, K>

Creates type by picking specific properties.

```typescript
interface User {
  id: number;
  name: string;
  email: string;
  age: number;
  password: string;
}

// Pick only specific properties
type UserPreview = Pick<User, 'id' | 'name' | 'email'>;
// { id: number; name: string; email: string; }

// Use case: API responses
function getUserPreview(id: number): UserPreview {
  return {
    id: 1,
    name: 'John',
    email: 'john@example.com'
    // Don't need to include password
  };
}
```

### Omit<T, K>

Creates type by omitting specific properties (opposite of Pick).

```typescript
interface User {
  id: number;
  name: string;
  email: string;
  password: string;
}

// Omit sensitive properties
type PublicUser = Omit<User, 'password'>;
// { id: number; name: string; email: string; }

// Use case: Create user without ID
type CreateUserInput = Omit<User, 'id'>;

function createUser(user: CreateUserInput): User {
  return {
    id: Math.random(),
    ...user
  };
}
```

### Record<K, T>

Creates object type with keys K and values T.

```typescript
// Simple record
type Roles = 'admin' | 'user' | 'guest';
type Permissions = Record<Roles, string[]>;
// {
//   admin: string[];
//   user: string[];
//   guest: string[];
// }

const permissions: Permissions = {
  admin: ['read', 'write', 'delete'],
  user: ['read', 'write'],
  guest: ['read']
};

// Dynamic keys
type PageInfo = Record<string, { title: string; views: number }>;

const pages: PageInfo = {
  home: { title: 'Home', views: 1000 },
  about: { title: 'About', views: 500 },
  contact: { title: 'Contact', views: 200 }
};
```

### Exclude<T, U>

Excludes from T types that are assignable to U.

```typescript
type AllRoles = 'admin' | 'user' | 'guest' | 'superadmin';
type RegularRoles = Exclude<AllRoles, 'superadmin'>;
// 'admin' | 'user' | 'guest'

type T0 = Exclude<string | number | boolean, boolean>;
// string | number
```

### Extract<T, U>

Extracts from T types that are assignable to U (opposite of Exclude).

```typescript
type AllRoles = 'admin' | 'user' | 'guest' | 'superadmin';
type AdminRoles = Extract<AllRoles, 'admin' | 'superadmin'>;
// 'admin' | 'superadmin'

type T0 = Extract<string | number | boolean, boolean>;
// boolean
```

### NonNullable<T>

Excludes null and undefined from T.

```typescript
type MaybeString = string | null | undefined;
type DefiniteString = NonNullable<MaybeString>;
// string
```

### ReturnType<T>

Gets the return type of a function.

```typescript
function getUser() {
  return { id: 1, name: 'John' };
}

type User = ReturnType<typeof getUser>;
// { id: number; name: string; }

// Use case: Extract return type from library function
type FetchResult = ReturnType<typeof fetch>;
// Promise<Response>
```

### Parameters<T>

Gets the parameter types of a function as a tuple.

```typescript
function createUser(name: string, age: number, role: 'admin' | 'user') {
  return { name, age, role };
}

type CreateUserParams = Parameters<typeof createUser>;
// [name: string, age: number, role: 'admin' | 'user']

// Use case: Pass parameters
function callCreateUser(...args: CreateUserParams) {
  return createUser(...args);
}
```

### Awaited<T>

Unwraps Promise type.

```typescript
type A = Awaited<Promise<string>>;
// string

type B = Awaited<Promise<Promise<number>>>;
// number

// Use case
async function fetchUser(): Promise<{ id: number; name: string }> {
  return { id: 1, name: 'John' };
}

type User = Awaited<ReturnType<typeof fetchUser>>;
// { id: number; name: string; }
```

### Real-World Combinations

```typescript
interface User {
  id: number;
  name: string;
  email: string;
  password: string;
  createdAt: Date;
  updatedAt: Date;
}

// Create user input - omit generated fields
type CreateUserInput = Omit<User, 'id' | 'createdAt' | 'updatedAt'>;

// Update user input - omit generated fields and make others optional
type UpdateUserInput = Partial<Omit<User, 'id' | 'createdAt' | 'updatedAt'>>;

// Public user - omit sensitive data and make readonly
type PublicUser = Readonly<Omit<User, 'password'>>;

// User response - pick specific fields
type UserResponse = Pick<User, 'id' | 'name' | 'email'>;

// Usage
function createUser(input: CreateUserInput): User {
  return {
    id: Math.random(),
    ...input,
    createdAt: new Date(),
    updatedAt: new Date()
  };
}

function updateUser(id: number, updates: UpdateUserInput): void {
  // Can update any combination except id, createdAt, updatedAt
}

function getPublicUser(id: number): PublicUser {
  const user = getUserFromDB(id);
  const { password, ...publicUser } = user;
  return publicUser;
}
```

### Custom Utility Types

```typescript
// Deep Partial
type DeepPartial<T> = {
  [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P];
};

// Mutable (opposite of Readonly)
type Mutable<T> = {
  -readonly [P in keyof T]: T[P];
};

// Optional by key
type Optional<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;

type User = {
  id: number;
  name: string;
  email: string;
};

type UserWithOptionalEmail = Optional<User, 'email'>;
// { id: number; name: string; email?: string; }
```

---

## Debouncing vs Throttling

### Question: Explain debouncing vs throttling.

**Answer:**

Both techniques control how often a function executes, but they work differently.

### Debouncing

Delays execution until after a period of inactivity. Resets the timer on each call.

**Use cases:**
- Search input (wait until user stops typing)
- Window resize
- Form validation
- Auto-save

```javascript
function debounce(func, delay) {
  let timeoutId;
  
  return function(...args) {
    clearTimeout(timeoutId);
    
    timeoutId = setTimeout(() => {
      func.apply(this, args);
    }, delay);
  };
}

// Usage
const searchInput = document.getElementById('search');

const handleSearch = debounce((event) => {
  console.log('Searching for:', event.target.value);
  // Make API call
  fetch(`/api/search?q=${event.target.value}`);
}, 500);

searchInput.addEventListener('input', handleSearch);

/*
User types: "h" "e" "l" "l" "o"
Without debounce: 5 API calls
With debounce (500ms): 1 API call (after user stops typing)
*/
```

### Throttling

Executes at most once per time period. Guarantees regular execution intervals.

**Use cases:**
- Scroll handlers
- Mouse move tracking
- Window resize (when you want regular updates)
- Button click prevention

```javascript
function throttle(func, limit) {
  let inThrottle;
  
  return function(...args) {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;
      
      setTimeout(() => {
        inThrottle = false;
      }, limit);
    }
  };
}

// Usage
const handleScroll = throttle(() => {
  console.log('Scroll position:', window.scrollY);
  // Update UI based on scroll
}, 200);

window.addEventListener('scroll', handleScroll);

/*
User scrolls continuously for 1 second
Without throttle: ~60 calls (60fps)
With throttle (200ms): 5 calls
*/
```

### Advanced Debounce (with leading edge)

```javascript
function debounce(func, delay, options = {}) {
  let timeoutId;
  let lastCallTime = 0;
  
  return function(...args) {
    const now = Date.now();
    
    // Leading edge
    if (options.leading && now - lastCallTime >= delay) {
      func.apply(this, args);
      lastCallTime = now;
    }
    
    clearTimeout(timeoutId);
    
    timeoutId = setTimeout(() => {
      // Trailing edge
      if (!options.leading || now - lastCallTime >= delay) {
        func.apply(this, args);
        lastCallTime = Date.now();
      }
    }, delay);
  };
}

// Execute immediately, then wait
const handleClick = debounce(saveForm, 1000, { leading: true });
```

### Advanced Throttle (with trailing edge)

```javascript
function throttle(func, limit, options = {}) {
  let inThrottle;
  let lastFunc;
  let lastTime;
  
  return function(...args) {
    const context = this;
    
    if (!inThrottle) {
      // Leading edge
      if (options.leading !== false) {
        func.apply(context, args);
      }
      
      inThrottle = true;
      lastTime = Date.now();
      
      setTimeout(() => {
        inThrottle = false;
        
        // Trailing edge
        if (options.trailing !== false && lastFunc) {
          func.apply(context, lastFunc);
          lastFunc = null;
        }
      }, limit);
    } else {
      // Store for trailing call
      lastFunc = args;
    }
  };
}
```

### React Hooks

```javascript
// Debounce hook
function useDebounce(value, delay) {
  const [debouncedValue, setDebouncedValue] = useState(value);
  
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);
    
    return () => clearTimeout(timeoutId);
  }, [value, delay]);
  
  return debouncedValue;
}

// Usage
function SearchComponent() {
  const [searchTerm, setSearchTerm] = useState('');
  const debouncedSearchTerm = useDebounce(searchTerm, 500);
  
  useEffect(() => {
    if (debouncedSearchTerm) {
      // Make API call
      fetch(`/api/search?q=${debouncedSearchTerm}`);
    }
  }, [debouncedSearchTerm]);
  
  return (
    <input
      value={searchTerm}
      onChange={e => setSearchTerm(e.target.value)}
    />
  );
}

// Throttle hook
function useThrottle(value, limit) {
  const [throttledValue, setThrottledValue] = useState(value);
  const lastRan = useRef(Date.now());
  
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (Date.now() - lastRan.current >= limit) {
        setThrottledValue(value);
        lastRan.current = Date.now();
      }
    }, limit - (Date.now() - lastRan.current));
    
    return () => clearTimeout(timeoutId);
  }, [value, limit]);
  
  return throttledValue;
}
```

### Lodash/Underscore

```javascript
import _ from 'lodash';

// Debounce
const debouncedSearch = _.debounce(search, 500);

// Throttle
const throttledScroll = _.throttle(handleScroll, 200);

// With options
const debouncedSave = _.debounce(save, 1000, {
  leading: true,    // Call on leading edge
  trailing: false,  // Don't call on trailing edge
  maxWait: 5000     // Maximum time to wait
});

const throttledResize = _.throttle(handleResize, 200, {
  leading: true,
  trailing: true
});

// Cancel
debouncedSearch.cancel();
throttledScroll.cancel();
```

### Comparison

| Feature | Debounce | Throttle |
|---------|----------|----------|
| Execution | After inactivity | At regular intervals |
| Timer reset | Yes, on each call | No |
| Use for | Search, resize | Scroll, tracking |
| Guarantees | Final call executes | Regular execution |
| Best for | Waiting for completion | Continuous monitoring |

### Visual Timeline

```
User actions:  | | | | | |       | | |
Time:          0 1 2 3 4 5 6 7 8 9 10 11 12

Debounce (2s): 
Executes:                      ✓           ✓

Throttle (2s):
Executes:      ✓     ✓     ✓     ✓
```

---

## Additional Resources

- [MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html)
- [JavaScript.info](https://javascript.info/)
- [You Don't Know JS](https://github.com/getify/You-Dont-Know-JS)
