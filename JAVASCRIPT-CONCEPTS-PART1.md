# Core JavaScript Concepts - Frontend Interview Guide

## 🎯 Master These 20 JavaScript Concepts

These concepts appear in **90% of frontend interviews**. Master them and you're set!

---

## 1️⃣ CLOSURES ⭐⭐⭐

### **What:** Function that remembers variables from its outer scope

### **Why Important:** Most asked JS concept, used everywhere

```javascript
// ===== BASIC CLOSURE =====
function outer() {
  let count = 0;
  
  function inner() {
    count++;
    console.log(count);
  }
  
  return inner;
}

const counter = outer();
counter(); // 1
counter(); // 2
counter(); // 3
// 'count' is remembered even after outer() finished!
```

### **Interview Question: Counter with Closures**
```javascript
// Create a counter that can increment, decrement, and reset
function createCounter() {
  let count = 0;
  
  return {
    increment() {
      return ++count;
    },
    decrement() {
      return --count;
    },
    reset() {
      count = 0;
      return count;
    },
    getValue() {
      return count;
    }
  };
}

const counter = createCounter();
console.log(counter.increment()); // 1
console.log(counter.increment()); // 2
console.log(counter.getValue());  // 2
console.log(counter.reset());     // 0
```

### **Common Interview Questions:**

**Q1: Private Variables**
```javascript
function BankAccount(initialBalance) {
  let balance = initialBalance; // Private!
  
  return {
    deposit(amount) {
      balance += amount;
      return balance;
    },
    withdraw(amount) {
      if (amount <= balance) {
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

const account = BankAccount(100);
account.deposit(50);        // 150
account.withdraw(30);       // 120
console.log(account.balance); // undefined (private!)
```

**Q2: Function Factory**
```javascript
function multiplier(factor) {
  return function(number) {
    return number * factor;
  };
}

const double = multiplier(2);
const triple = multiplier(3);

console.log(double(5));  // 10
console.log(triple(5));  // 15
```

**Q3: Classic Loop Issue (Interview Trap!)**
```javascript
// ❌ WRONG - Common mistake
for (var i = 0; i < 3; i++) {
  setTimeout(() => {
    console.log(i); // Prints 3, 3, 3
  }, 1000);
}

// ✅ FIX 1: Use let
for (let i = 0; i < 3; i++) {
  setTimeout(() => {
    console.log(i); // Prints 0, 1, 2
  }, 1000);
}

// ✅ FIX 2: Use IIFE (Immediately Invoked Function Expression)
for (var i = 0; i < 3; i++) {
  (function(j) {
    setTimeout(() => {
      console.log(j); // Prints 0, 1, 2
    }, 1000);
  })(i);
}

// ✅ FIX 3: Use closure
for (var i = 0; i < 3; i++) {
  setTimeout(
    ((i) => () => console.log(i))(i),
    1000
  );
}
```

---

## 2️⃣ PROMISES & ASYNC/AWAIT ⭐⭐⭐

### **What:** Handle asynchronous operations

### **Why Important:** API calls, async operations in every app

```javascript
// ===== BASIC PROMISE =====
const promise = new Promise((resolve, reject) => {
  setTimeout(() => {
    const success = true;
    if (success) {
      resolve('Success!');
    } else {
      reject('Error!');
    }
  }, 1000);
});

promise
  .then(result => console.log(result))
  .catch(error => console.log(error));
```

### **Interview Question: Implement Promise.all**
```javascript
function promiseAll(promises) {
  return new Promise((resolve, reject) => {
    if (!Array.isArray(promises)) {
      reject(new TypeError('Argument must be an array'));
    }
    
    const results = [];
    let completedPromises = 0;
    
    if (promises.length === 0) {
      resolve(results);
      return;
    }
    
    promises.forEach((promise, index) => {
      Promise.resolve(promise)
        .then(value => {
          results[index] = value;
          completedPromises++;
          
          if (completedPromises === promises.length) {
            resolve(results);
          }
        })
        .catch(reject);
    });
  });
}

// Usage
promiseAll([
  Promise.resolve(1),
  Promise.resolve(2),
  Promise.resolve(3)
]).then(console.log); // [1, 2, 3]
```

### **Interview Question: Sequential vs Parallel**
```javascript
// ===== SEQUENTIAL (Slow - 3 seconds total) =====
async function sequential() {
  const result1 = await fetch('/api/1'); // 1 sec
  const result2 = await fetch('/api/2'); // 1 sec
  const result3 = await fetch('/api/3'); // 1 sec
  return [result1, result2, result3];
}

// ===== PARALLEL (Fast - 1 second total) =====
async function parallel() {
  const [result1, result2, result3] = await Promise.all([
    fetch('/api/1'),
    fetch('/api/2'),
    fetch('/api/3')
  ]);
  return [result1, result2, result3];
}

// ===== WITH ERROR HANDLING =====
async function fetchWithRetry(url, retries = 3) {
  for (let i = 0; i < retries; i++) {
    try {
      const response = await fetch(url);
      if (response.ok) return response.json();
    } catch (error) {
      if (i === retries - 1) throw error;
      await new Promise(resolve => setTimeout(resolve, 1000 * (i + 1)));
    }
  }
}
```

### **Interview Question: Promise Chain**
```javascript
// Convert callback hell to promises
function getData() {
  return fetch('/api/user')
    .then(response => response.json())
    .then(user => fetch(`/api/posts/${user.id}`))
    .then(response => response.json())
    .then(posts => {
      return posts.map(post => post.title);
    })
    .catch(error => {
      console.error('Error:', error);
      throw error;
    });
}

// Better with async/await
async function getDataAsync() {
  try {
    const userResponse = await fetch('/api/user');
    const user = await userResponse.json();
    
    const postsResponse = await fetch(`/api/posts/${user.id}`);
    const posts = await postsResponse.json();
    
    return posts.map(post => post.title);
  } catch (error) {
    console.error('Error:', error);
    throw error;
  }
}
```

---

## 3️⃣ EVENT LOOP & CALL STACK ⭐⭐⭐

### **What:** How JavaScript handles asynchronous code

### **Why Important:** Understand execution order, debugging

```javascript
// ===== EXECUTION ORDER =====
console.log('1');

setTimeout(() => {
  console.log('2');
}, 0);

Promise.resolve().then(() => {
  console.log('3');
});

console.log('4');

// Output: 1, 4, 3, 2
// Why? 
// - Synchronous code runs first (1, 4)
// - Microtasks (Promises) run next (3)
// - Macrotasks (setTimeout) run last (2)
```

### **Interview Question: Predict Output**
```javascript
// Q1: What's the output?
async function async1() {
  console.log('async1 start');
  await async2();
  console.log('async1 end');
}

async function async2() {
  console.log('async2');
}

console.log('script start');

setTimeout(() => {
  console.log('setTimeout');
}, 0);

async1();

new Promise(resolve => {
  console.log('promise1');
  resolve();
}).then(() => {
  console.log('promise2');
});

console.log('script end');

/* OUTPUT:
script start
async1 start
async2
promise1
script end
async1 end
promise2
setTimeout
*/
```

### **Task Queue Priority**
```javascript
// Priority: Synchronous > Microtasks (Promises) > Macrotasks (setTimeout)

console.log('1'); // Synchronous

queueMicrotask(() => {
  console.log('2'); // Microtask
});

Promise.resolve().then(() => {
  console.log('3'); // Microtask
});

setTimeout(() => {
  console.log('4'); // Macrotask
}, 0);

console.log('5'); // Synchronous

// Output: 1, 5, 2, 3, 4
```

---

## 4️⃣ THIS KEYWORD ⭐⭐⭐

### **What:** Refers to the execution context

### **Why Important:** Common interview question, tricky behavior

```javascript
// ===== 1. GLOBAL CONTEXT =====
console.log(this); // window (browser) or global (Node.js)

// ===== 2. OBJECT METHOD =====
const obj = {
  name: 'John',
  greet() {
    console.log(this.name);
  }
};
obj.greet(); // 'John'

// ===== 3. ARROW FUNCTION (Inherits 'this') =====
const obj2 = {
  name: 'Jane',
  greet: () => {
    console.log(this.name); // undefined! Arrow functions don't have own 'this'
  }
};

// ===== 4. EVENT LISTENER =====
button.addEventListener('click', function() {
  console.log(this); // <button> element
});

button.addEventListener('click', () => {
  console.log(this); // window! Arrow function inherits
});

// ===== 5. CLASS =====
class Person {
  constructor(name) {
    this.name = name;
  }
  
  greet() {
    console.log(this.name);
  }
}

const person = new Person('Alice');
person.greet(); // 'Alice'
```

### **Interview Question: Bind, Call, Apply**
```javascript
const person = {
  name: 'John',
  greet(greeting, punctuation) {
    console.log(`${greeting}, ${this.name}${punctuation}`);
  }
};

// ===== CALL (arguments separately) =====
person.greet.call({ name: 'Jane' }, 'Hello', '!');
// "Hello, Jane!"

// ===== APPLY (arguments as array) =====
person.greet.apply({ name: 'Bob' }, ['Hi', '?']);
// "Hi, Bob?"

// ===== BIND (returns new function) =====
const greetJane = person.greet.bind({ name: 'Jane' });
greetJane('Hey', '!!!');
// "Hey, Jane!!!"

// ===== COMMON TRAP =====
const obj = {
  count: 0,
  increment() {
    setTimeout(function() {
      this.count++; // ❌ 'this' is window!
      console.log(this.count);
    }, 100);
  }
};

// ✅ FIX 1: Arrow function
const obj2 = {
  count: 0,
  increment() {
    setTimeout(() => {
      this.count++; // ✅ 'this' is obj2
      console.log(this.count);
    }, 100);
  }
};

// ✅ FIX 2: Bind
const obj3 = {
  count: 0,
  increment() {
    setTimeout(function() {
      this.count++;
      console.log(this.count);
    }.bind(this), 100);
  }
};
```

---

## 5️⃣ PROTOTYPES & INHERITANCE ⭐⭐

### **What:** Objects inherit from other objects

### **Why Important:** Understand JavaScript's inheritance model

```javascript
// ===== PROTOTYPE CHAIN =====
function Person(name) {
  this.name = name;
}

Person.prototype.greet = function() {
  console.log(`Hi, I'm ${this.name}`);
};

const john = new Person('John');
john.greet(); // "Hi, I'm John"

console.log(john.__proto__ === Person.prototype); // true
console.log(Person.prototype.__proto__ === Object.prototype); // true
```

### **Interview Question: Implement Inheritance**
```javascript
// ===== ES5 WAY (Prototypal) =====
function Animal(name) {
  this.name = name;
}

Animal.prototype.eat = function() {
  console.log(`${this.name} is eating`);
};

function Dog(name, breed) {
  Animal.call(this, name); // Call parent constructor
  this.breed = breed;
}

// Set up inheritance
Dog.prototype = Object.create(Animal.prototype);
Dog.prototype.constructor = Dog;

Dog.prototype.bark = function() {
  console.log(`${this.name} barks!`);
};

const dog = new Dog('Buddy', 'Golden Retriever');
dog.eat();  // "Buddy is eating"
dog.bark(); // "Buddy barks!"

// ===== ES6 WAY (Classes) =====
class Animal {
  constructor(name) {
    this.name = name;
  }
  
  eat() {
    console.log(`${this.name} is eating`);
  }
}

class Dog extends Animal {
  constructor(name, breed) {
    super(name); // Call parent constructor
    this.breed = breed;
  }
  
  bark() {
    console.log(`${this.name} barks!`);
  }
}

const dog2 = new Dog('Max', 'Labrador');
dog2.eat();  // "Max is eating"
dog2.bark(); // "Max barks!"
```

---

## 6️⃣ SCOPE & HOISTING ⭐⭐⭐

### **What:** Where variables are accessible

### **Why Important:** Common bugs, interview questions

```javascript
// ===== HOISTING =====

// Variables declared with 'var' are hoisted
console.log(x); // undefined (not error!)
var x = 5;

// Equivalent to:
var x;
console.log(x);
x = 5;

// Functions are hoisted too
greet(); // Works!
function greet() {
  console.log('Hello');
}

// ===== let/const NOT hoisted (Temporal Dead Zone) =====
console.log(y); // ReferenceError!
let y = 10;

// ===== SCOPE CHAIN =====
const global = 'global';

function outer() {
  const outerVar = 'outer';
  
  function inner() {
    const innerVar = 'inner';
    console.log(global);    // ✅ Accessible
    console.log(outerVar);  // ✅ Accessible
    console.log(innerVar);  // ✅ Accessible
  }
  
  inner();
  console.log(innerVar); // ❌ ReferenceError!
}
```

### **Interview Question: What's the Output?**
```javascript
var a = 1;
function foo() {
  console.log(a); // What's printed?
  var a = 2;
  console.log(a); // What's printed?
}
foo();

/* OUTPUT:
undefined  (hoisting!)
2
*/

// Equivalent to:
function foo() {
  var a;
  console.log(a); // undefined
  a = 2;
  console.log(a); // 2
}
```

---

## 7️⃣ ARRAY METHODS ⭐⭐⭐

### **Essential Methods:** map, filter, reduce, forEach, find, some, every

```javascript
const users = [
  { id: 1, name: 'John', age: 25, active: true },
  { id: 2, name: 'Jane', age: 30, active: false },
  { id: 3, name: 'Bob', age: 35, active: true }
];

// ===== MAP (Transform each item) =====
const names = users.map(user => user.name);
// ['John', 'Jane', 'Bob']

// ===== FILTER (Keep items that match) =====
const activeUsers = users.filter(user => user.active);
// [{ id: 1, ... }, { id: 3, ... }]

// ===== REDUCE (Accumulate to single value) =====
const totalAge = users.reduce((sum, user) => sum + user.age, 0);
// 90

// ===== FIND (First matching item) =====
const jane = users.find(user => user.name === 'Jane');
// { id: 2, name: 'Jane', ... }

// ===== SOME (At least one matches?) =====
const hasActiveUser = users.some(user => user.active);
// true

// ===== EVERY (All match?) =====
const allActive = users.every(user => user.active);
// false

// ===== CHAINING =====
const result = users
  .filter(user => user.active)
  .map(user => user.name)
  .join(', ');
// "John, Bob"
```

### **Interview Question: Implement map()**
```javascript
Array.prototype.myMap = function(callback) {
  const result = [];
  for (let i = 0; i < this.length; i++) {
    result.push(callback(this[i], i, this));
  }
  return result;
};

[1, 2, 3].myMap(x => x * 2); // [2, 4, 6]
```

### **Interview Question: Implement filter()**
```javascript
Array.prototype.myFilter = function(callback) {
  const result = [];
  for (let i = 0; i < this.length; i++) {
    if (callback(this[i], i, this)) {
      result.push(this[i]);
    }
  }
  return result;
};

[1, 2, 3, 4].myFilter(x => x > 2); // [3, 4]
```

### **Interview Question: Implement reduce()**
```javascript
Array.prototype.myReduce = function(callback, initialValue) {
  let accumulator = initialValue !== undefined ? initialValue : this[0];
  const startIndex = initialValue !== undefined ? 0 : 1;
  
  for (let i = startIndex; i < this.length; i++) {
    accumulator = callback(accumulator, this[i], i, this);
  }
  
  return accumulator;
};

[1, 2, 3, 4].myReduce((sum, num) => sum + num, 0); // 10
```

---

## 8️⃣ DESTRUCTURING & SPREAD ⭐⭐

### **What:** Extract values from arrays/objects

```javascript
// ===== ARRAY DESTRUCTURING =====
const arr = [1, 2, 3, 4, 5];

const [first, second, ...rest] = arr;
console.log(first);  // 1
console.log(second); // 2
console.log(rest);   // [3, 4, 5]

// Skip elements
const [a, , c] = arr;
console.log(a, c); // 1, 3

// ===== OBJECT DESTRUCTURING =====
const user = {
  name: 'John',
  age: 25,
  address: {
    city: 'NYC',
    country: 'USA'
  }
};

const { name, age } = user;
console.log(name, age); // 'John', 25

// Rename variables
const { name: userName, age: userAge } = user;

// Nested destructuring
const { address: { city } } = user;
console.log(city); // 'NYC'

// Default values
const { name, salary = 50000 } = user;
console.log(salary); // 50000

// ===== SPREAD OPERATOR =====
// Arrays
const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];
const combined = [...arr1, ...arr2];
// [1, 2, 3, 4, 5, 6]

// Objects
const obj1 = { a: 1, b: 2 };
const obj2 = { c: 3, d: 4 };
const merged = { ...obj1, ...obj2 };
// { a: 1, b: 2, c: 3, d: 4 }

// Clone (shallow)
const clone = { ...user };

// Override properties
const updated = { ...user, age: 26 };
```

---

## 9️⃣ DEBOUNCING & THROTTLING ⭐⭐⭐

### **Most Asked Performance Question!**

```javascript
// ===== DEBOUNCE (Wait until done) =====
function debounce(func, delay) {
  let timeoutId;
  
  return function(...args) {
    clearTimeout(timeoutId);
    
    timeoutId = setTimeout(() => {
      func.apply(this, args);
    }, delay);
  };
}

// Usage: Search as user types
const searchAPI = debounce((query) => {
  fetch(`/api/search?q=${query}`)
    .then(res => res.json())
    .then(data => console.log(data));
}, 300);

input.addEventListener('input', (e) => searchAPI(e.target.value));

// ===== THROTTLE (Limit frequency) =====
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

// Usage: Track scroll position
const handleScroll = throttle(() => {
  console.log('Scroll position:', window.scrollY);
}, 1000);

window.addEventListener('scroll', handleScroll);
```

---

## 🔟 CURRYING ⭐⭐

### **What:** Transform function with multiple args into sequence of functions

```javascript
// ===== BASIC CURRYING =====
// Normal function
function add(a, b, c) {
  return a + b + c;
}
add(1, 2, 3); // 6

// Curried version
function addCurried(a) {
  return function(b) {
    return function(c) {
      return a + b + c;
    };
  };
}
addCurried(1)(2)(3); // 6

// ES6 arrow functions
const addCurriedES6 = a => b => c => a + b + c;
addCurriedES6(1)(2)(3); // 6
```

### **Interview Question: Implement curry()**
```javascript
function curry(func) {
  return function curried(...args) {
    if (args.length >= func.length) {
      return func.apply(this, args);
    } else {
      return function(...nextArgs) {
        return curried.apply(this, args.concat(nextArgs));
      };
    }
  };
}

// Usage
function sum(a, b, c) {
  return a + b + c;
}

const curriedSum = curry(sum);

console.log(curriedSum(1)(2)(3)); // 6
console.log(curriedSum(1, 2)(3)); // 6
console.log(curriedSum(1)(2, 3)); // 6
```

---

## 📚 Continued in Part 2...

**Concepts 11-20:**
- Event Delegation
- Deep vs Shallow Copy
- Object Methods (Object.keys, values, entries)
- setTimeout vs setInterval
- LocalStorage & SessionStorage
- JSON methods
- Error Handling (try/catch)
- Strict Mode
- Modules (import/export)
- Web APIs (Fetch, IntersectionObserver)

See: `JAVASCRIPT-CONCEPTS-PART2.md`
