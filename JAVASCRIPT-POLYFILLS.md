# JavaScript Polyfills - Interview Guide

## 🎯 Most Asked Polyfills in Interviews

Master these 20 polyfills and you're ready for any interview!

---

## 📋 Table of Contents

**MUST KNOW (Top 10)** ⭐⭐⭐
1. Array.prototype.map()
2. Array.prototype.filter()
3. Array.prototype.reduce()
4. Function.prototype.bind()
5. Function.prototype.call()
6. Function.prototype.apply()
7. Promise.all()
8. Array.prototype.forEach()
9. Array.prototype.flat()
10. Promise.prototype.finally()

**IMPORTANT (Next 10)** ⭐⭐
11. Array.prototype.find()
12. Array.prototype.findIndex()
13. Array.prototype.some()
14. Array.prototype.every()
15. Array.prototype.includes()
16. Object.create()
17. Promise.race()
18. Promise.allSettled()
19. Array.from()
20. Object.assign()

---

## 1️⃣ Array.prototype.map() ⭐⭐⭐

### **Most Asked! - Transform each element**

```javascript
// ===== BASIC IMPLEMENTATION =====
Array.prototype.myMap = function(callback) {
  const result = [];
  
  for (let i = 0; i < this.length; i++) {
    result.push(callback(this[i], i, this));
  }
  
  return result;
};

// ===== COMPLETE IMPLEMENTATION =====
Array.prototype.myMap = function(callback, thisArg) {
  // Edge case: null or undefined
  if (this == null) {
    throw new TypeError('Array.prototype.map called on null or undefined');
  }
  
  // Edge case: callback not a function
  if (typeof callback !== 'function') {
    throw new TypeError(callback + ' is not a function');
  }
  
  const array = Object(this);
  const length = array.length >>> 0; // Convert to unsigned 32-bit integer
  const result = new Array(length);
  
  for (let i = 0; i < length; i++) {
    // Check if property exists (sparse arrays)
    if (i in array) {
      result[i] = callback.call(thisArg, array[i], i, array);
    }
  }
  
  return result;
};

// ===== USAGE =====
const numbers = [1, 2, 3, 4, 5];
const doubled = numbers.myMap(x => x * 2);
console.log(doubled); // [2, 4, 6, 8, 10]

// With thisArg
const multiplier = {
  factor: 3,
  multiply: function(num) {
    return num * this.factor;
  }
};

const tripled = numbers.myMap(function(num) {
  return this.multiply(num);
}, multiplier);
console.log(tripled); // [3, 6, 9, 12, 15]
```

---

## 2️⃣ Array.prototype.filter() ⭐⭐⭐

### **Filter elements based on condition**

```javascript
// ===== BASIC IMPLEMENTATION =====
Array.prototype.myFilter = function(callback) {
  const result = [];
  
  for (let i = 0; i < this.length; i++) {
    if (callback(this[i], i, this)) {
      result.push(this[i]);
    }
  }
  
  return result;
};

// ===== COMPLETE IMPLEMENTATION =====
Array.prototype.myFilter = function(callback, thisArg) {
  if (this == null) {
    throw new TypeError('Array.prototype.filter called on null or undefined');
  }
  
  if (typeof callback !== 'function') {
    throw new TypeError(callback + ' is not a function');
  }
  
  const array = Object(this);
  const length = array.length >>> 0;
  const result = [];
  
  for (let i = 0; i < length; i++) {
    if (i in array) {
      const value = array[i];
      if (callback.call(thisArg, value, i, array)) {
        result.push(value);
      }
    }
  }
  
  return result;
};

// ===== USAGE =====
const numbers = [1, 2, 3, 4, 5, 6];
const evens = numbers.myFilter(x => x % 2 === 0);
console.log(evens); // [2, 4, 6]

const users = [
  { name: 'John', age: 25 },
  { name: 'Jane', age: 30 },
  { name: 'Bob', age: 20 }
];

const adults = users.myFilter(user => user.age >= 25);
console.log(adults); // [{ name: 'John', age: 25 }, { name: 'Jane', age: 30 }]
```

---

## 3️⃣ Array.prototype.reduce() ⭐⭐⭐

### **Reduce array to single value**

```javascript
// ===== BASIC IMPLEMENTATION =====
Array.prototype.myReduce = function(callback, initialValue) {
  let accumulator = initialValue;
  let startIndex = 0;
  
  // If no initial value, use first element
  if (initialValue === undefined) {
    accumulator = this[0];
    startIndex = 1;
  }
  
  for (let i = startIndex; i < this.length; i++) {
    accumulator = callback(accumulator, this[i], i, this);
  }
  
  return accumulator;
};

// ===== COMPLETE IMPLEMENTATION =====
Array.prototype.myReduce = function(callback, initialValue) {
  if (this == null) {
    throw new TypeError('Array.prototype.reduce called on null or undefined');
  }
  
  if (typeof callback !== 'function') {
    throw new TypeError(callback + ' is not a function');
  }
  
  const array = Object(this);
  const length = array.length >>> 0;
  let accumulator;
  let k = 0;
  
  if (arguments.length >= 2) {
    accumulator = initialValue;
  } else {
    // Find first element
    let kPresent = false;
    while (k < length && !kPresent) {
      kPresent = k in array;
      if (kPresent) {
        accumulator = array[k];
      }
      k++;
    }
    
    if (!kPresent) {
      throw new TypeError('Reduce of empty array with no initial value');
    }
  }
  
  while (k < length) {
    if (k in array) {
      accumulator = callback(accumulator, array[k], k, array);
    }
    k++;
  }
  
  return accumulator;
};

// ===== USAGE =====
// Sum
const numbers = [1, 2, 3, 4, 5];
const sum = numbers.myReduce((acc, num) => acc + num, 0);
console.log(sum); // 15

// Max value
const max = numbers.myReduce((acc, num) => Math.max(acc, num));
console.log(max); // 5

// Group by
const users = [
  { name: 'John', role: 'admin' },
  { name: 'Jane', role: 'user' },
  { name: 'Bob', role: 'admin' }
];

const grouped = users.myReduce((acc, user) => {
  if (!acc[user.role]) {
    acc[user.role] = [];
  }
  acc[user.role].push(user);
  return acc;
}, {});

console.log(grouped);
// { admin: [{...}, {...}], user: [{...}] }

// Flatten array
const nested = [[1, 2], [3, 4], [5, 6]];
const flat = nested.myReduce((acc, arr) => acc.concat(arr), []);
console.log(flat); // [1, 2, 3, 4, 5, 6]
```

---

## 4️⃣ Function.prototype.bind() ⭐⭐⭐

### **Most Asked! - Create bound function**

```javascript
// ===== BASIC IMPLEMENTATION =====
Function.prototype.myBind = function(context, ...args) {
  const fn = this;
  
  return function(...newArgs) {
    return fn.apply(context, [...args, ...newArgs]);
  };
};

// ===== COMPLETE IMPLEMENTATION =====
Function.prototype.myBind = function(context, ...args) {
  if (typeof this !== 'function') {
    throw new TypeError('Bind must be called on a function');
  }
  
  const fn = this;
  
  const boundFunction = function(...newArgs) {
    // If called with 'new', use new instance as context
    return fn.apply(
      this instanceof boundFunction ? this : context,
      [...args, ...newArgs]
    );
  };
  
  // Maintain prototype chain
  if (fn.prototype) {
    boundFunction.prototype = Object.create(fn.prototype);
  }
  
  return boundFunction;
};

// ===== USAGE =====
const person = {
  name: 'John',
  greet: function(greeting, punctuation) {
    console.log(`${greeting}, ${this.name}${punctuation}`);
  }
};

// Bind with context
const greetJohn = person.greet.myBind(person);
greetJohn('Hello', '!'); // "Hello, John!"

// Bind with partial application
const sayHello = person.greet.myBind(person, 'Hello');
sayHello('!!!'); // "Hello, John!!!"

// Bind different context
const anotherPerson = { name: 'Jane' };
const greetJane = person.greet.myBind(anotherPerson, 'Hi');
greetJane('!'); // "Hi, Jane!"
```

---

## 5️⃣ Function.prototype.call() ⭐⭐⭐

### **Call function with given context**

```javascript
// ===== IMPLEMENTATION =====
Function.prototype.myCall = function(context, ...args) {
  if (typeof this !== 'function') {
    throw new TypeError('myCall must be called on a function');
  }
  
  // If context is null or undefined, use global object
  context = context || globalThis;
  
  // Convert primitive to object
  if (typeof context !== 'object') {
    context = Object(context);
  }
  
  // Create unique symbol to avoid property collision
  const fnSymbol = Symbol();
  
  // Assign function to context
  context[fnSymbol] = this;
  
  // Call function with context
  const result = context[fnSymbol](...args);
  
  // Clean up
  delete context[fnSymbol];
  
  return result;
};

// ===== USAGE =====
function greet(greeting, punctuation) {
  console.log(`${greeting}, ${this.name}${punctuation}`);
}

const person = { name: 'John' };

greet.myCall(person, 'Hello', '!'); // "Hello, John!"

// With numbers
function add(a, b) {
  return a + b + this.base;
}

const obj = { base: 10 };
console.log(add.myCall(obj, 5, 3)); // 18
```

---

## 6️⃣ Function.prototype.apply() ⭐⭐⭐

### **Call function with array of arguments**

```javascript
// ===== IMPLEMENTATION =====
Function.prototype.myApply = function(context, args = []) {
  if (typeof this !== 'function') {
    throw new TypeError('myApply must be called on a function');
  }
  
  if (!Array.isArray(args)) {
    throw new TypeError('CreateListFromArrayLike called on non-object');
  }
  
  context = context || globalThis;
  
  if (typeof context !== 'object') {
    context = Object(context);
  }
  
  const fnSymbol = Symbol();
  context[fnSymbol] = this;
  
  const result = context[fnSymbol](...args);
  
  delete context[fnSymbol];
  
  return result;
};

// ===== USAGE =====
function greet(greeting, punctuation) {
  console.log(`${greeting}, ${this.name}${punctuation}`);
}

const person = { name: 'Jane' };

greet.myApply(person, ['Hi', '!']); // "Hi, Jane!"

// Find max in array
const numbers = [5, 2, 9, 1, 7];
const max = Math.max.myApply(null, numbers);
console.log(max); // 9
```

---

## 7️⃣ Promise.all() ⭐⭐⭐

### **Most Asked! - Wait for all promises**

```javascript
// ===== IMPLEMENTATION =====
Promise.myAll = function(promises) {
  return new Promise((resolve, reject) => {
    // Validate input
    if (!Array.isArray(promises)) {
      return reject(new TypeError('Argument must be an array'));
    }
    
    if (promises.length === 0) {
      return resolve([]);
    }
    
    const results = [];
    let completedPromises = 0;
    
    promises.forEach((promise, index) => {
      // Wrap non-promises in Promise.resolve
      Promise.resolve(promise)
        .then(value => {
          results[index] = value;
          completedPromises++;
          
          // All promises completed
          if (completedPromises === promises.length) {
            resolve(results);
          }
        })
        .catch(error => {
          // Reject immediately on first error
          reject(error);
        });
    });
  });
};

// ===== USAGE =====
const promise1 = Promise.resolve(1);
const promise2 = new Promise(resolve => setTimeout(() => resolve(2), 1000));
const promise3 = Promise.resolve(3);

Promise.myAll([promise1, promise2, promise3])
  .then(results => console.log(results)) // [1, 2, 3]
  .catch(error => console.error(error));

// With rejection
const failingPromise = Promise.reject('Error!');

Promise.myAll([promise1, failingPromise, promise3])
  .then(results => console.log(results))
  .catch(error => console.error(error)); // "Error!"

// With non-promises
Promise.myAll([1, 2, Promise.resolve(3), 4])
  .then(results => console.log(results)); // [1, 2, 3, 4]
```

---

## 8️⃣ Array.prototype.forEach() ⭐⭐⭐

### **Execute function for each element**

```javascript
// ===== IMPLEMENTATION =====
Array.prototype.myForEach = function(callback, thisArg) {
  if (this == null) {
    throw new TypeError('Array.prototype.forEach called on null or undefined');
  }
  
  if (typeof callback !== 'function') {
    throw new TypeError(callback + ' is not a function');
  }
  
  const array = Object(this);
  const length = array.length >>> 0;
  
  for (let i = 0; i < length; i++) {
    if (i in array) {
      callback.call(thisArg, array[i], i, array);
    }
  }
  
  // forEach returns undefined
  return undefined;
};

// ===== USAGE =====
const numbers = [1, 2, 3, 4, 5];

numbers.myForEach((num, index) => {
  console.log(`Index ${index}: ${num}`);
});

// With thisArg
const obj = {
  multiplier: 2,
  process: function(num) {
    console.log(num * this.multiplier);
  }
};

numbers.myForEach(function(num) {
  this.process(num);
}, obj);
```

---

## 9️⃣ Array.prototype.flat() ⭐⭐⭐

### **Flatten nested arrays**

```javascript
// ===== BASIC IMPLEMENTATION (depth = 1) =====
Array.prototype.myFlat = function() {
  const result = [];
  
  for (let i = 0; i < this.length; i++) {
    if (Array.isArray(this[i])) {
      result.push(...this[i]);
    } else {
      result.push(this[i]);
    }
  }
  
  return result;
};

// ===== COMPLETE IMPLEMENTATION (with depth) =====
Array.prototype.myFlat = function(depth = 1) {
  if (this == null) {
    throw new TypeError('Array.prototype.flat called on null or undefined');
  }
  
  const array = Object(this);
  const length = array.length >>> 0;
  
  if (depth < 1) {
    return array.slice();
  }
  
  const result = [];
  
  const flatten = (arr, currentDepth) => {
    for (let i = 0; i < arr.length; i++) {
      const item = arr[i];
      
      if (Array.isArray(item) && currentDepth < depth) {
        flatten(item, currentDepth + 1);
      } else {
        result.push(item);
      }
    }
  };
  
  flatten(array, 0);
  
  return result;
};

// ===== USAGE =====
const nested1 = [1, [2, 3], [4, [5, 6]]];
console.log(nested1.myFlat()); // [1, 2, 3, 4, [5, 6]]
console.log(nested1.myFlat(2)); // [1, 2, 3, 4, 5, 6]

const nested2 = [1, [2, [3, [4, [5]]]]];
console.log(nested2.myFlat(Infinity)); // [1, 2, 3, 4, 5]

// With empty slots
const sparse = [1, 2, , 4, 5];
console.log(sparse.myFlat()); // [1, 2, 4, 5] - removes empty slots
```

---

## 🔟 Promise.prototype.finally() ⭐⭐⭐

### **Execute callback regardless of outcome**

```javascript
// ===== IMPLEMENTATION =====
Promise.prototype.myFinally = function(callback) {
  return this.then(
    // onFulfilled
    value => {
      return Promise.resolve(callback()).then(() => value);
    },
    // onRejected
    reason => {
      return Promise.resolve(callback()).then(() => {
        throw reason;
      });
    }
  );
};

// ===== USAGE =====
let isLoading = true;

fetch('/api/data')
  .then(response => response.json())
  .then(data => console.log(data))
  .catch(error => console.error(error))
  .myFinally(() => {
    isLoading = false;
    console.log('Cleanup done');
  });

// Finally runs on both success and failure
Promise.resolve('success')
  .myFinally(() => console.log('Finally 1'))
  .then(value => console.log(value));
// Output: "Finally 1", "success"

Promise.reject('error')
  .myFinally(() => console.log('Finally 2'))
  .catch(error => console.log(error));
// Output: "Finally 2", "error"
```

---

## 1️⃣1️⃣ Array.prototype.find() ⭐⭐

### **Find first matching element**

```javascript
// ===== IMPLEMENTATION =====
Array.prototype.myFind = function(callback, thisArg) {
  if (this == null) {
    throw new TypeError('Array.prototype.find called on null or undefined');
  }
  
  if (typeof callback !== 'function') {
    throw new TypeError(callback + ' is not a function');
  }
  
  const array = Object(this);
  const length = array.length >>> 0;
  
  for (let i = 0; i < length; i++) {
    if (i in array) {
      const value = array[i];
      if (callback.call(thisArg, value, i, array)) {
        return value;
      }
    }
  }
  
  return undefined;
};

// ===== USAGE =====
const users = [
  { id: 1, name: 'John' },
  { id: 2, name: 'Jane' },
  { id: 3, name: 'Bob' }
];

const user = users.myFind(u => u.id === 2);
console.log(user); // { id: 2, name: 'Jane' }

const notFound = users.myFind(u => u.id === 10);
console.log(notFound); // undefined
```

---

## 1️⃣2️⃣ Array.prototype.findIndex() ⭐⭐

### **Find index of first match**

```javascript
// ===== IMPLEMENTATION =====
Array.prototype.myFindIndex = function(callback, thisArg) {
  if (this == null) {
    throw new TypeError('Array.prototype.findIndex called on null or undefined');
  }
  
  if (typeof callback !== 'function') {
    throw new TypeError(callback + ' is not a function');
  }
  
  const array = Object(this);
  const length = array.length >>> 0;
  
  for (let i = 0; i < length; i++) {
    if (i in array) {
      if (callback.call(thisArg, array[i], i, array)) {
        return i;
      }
    }
  }
  
  return -1;
};

// ===== USAGE =====
const numbers = [5, 12, 8, 130, 44];

const index = numbers.myFindIndex(num => num > 10);
console.log(index); // 1

const notFound = numbers.myFindIndex(num => num > 200);
console.log(notFound); // -1
```

---

## 1️⃣3️⃣ Array.prototype.some() ⭐⭐

### **Check if at least one element passes test**

```javascript
// ===== IMPLEMENTATION =====
Array.prototype.mySome = function(callback, thisArg) {
  if (this == null) {
    throw new TypeError('Array.prototype.some called on null or undefined');
  }
  
  if (typeof callback !== 'function') {
    throw new TypeError(callback + ' is not a function');
  }
  
  const array = Object(this);
  const length = array.length >>> 0;
  
  for (let i = 0; i < length; i++) {
    if (i in array) {
      if (callback.call(thisArg, array[i], i, array)) {
        return true;
      }
    }
  }
  
  return false;
};

// ===== USAGE =====
const numbers = [1, 2, 3, 4, 5];

console.log(numbers.mySome(num => num > 4)); // true
console.log(numbers.mySome(num => num > 10)); // false

const users = [
  { name: 'John', active: false },
  { name: 'Jane', active: true }
];

console.log(users.mySome(user => user.active)); // true
```

---

## 1️⃣4️⃣ Array.prototype.every() ⭐⭐

### **Check if all elements pass test**

```javascript
// ===== IMPLEMENTATION =====
Array.prototype.myEvery = function(callback, thisArg) {
  if (this == null) {
    throw new TypeError('Array.prototype.every called on null or undefined');
  }
  
  if (typeof callback !== 'function') {
    throw new TypeError(callback + ' is not a function');
  }
  
  const array = Object(this);
  const length = array.length >>> 0;
  
  for (let i = 0; i < length; i++) {
    if (i in array) {
      if (!callback.call(thisArg, array[i], i, array)) {
        return false;
      }
    }
  }
  
  return true;
};

// ===== USAGE =====
const numbers = [2, 4, 6, 8, 10];

console.log(numbers.myEvery(num => num % 2 === 0)); // true
console.log(numbers.myEvery(num => num > 5)); // false

// Empty array returns true
console.log([].myEvery(num => false)); // true
```

---

## 1️⃣5️⃣ Array.prototype.includes() ⭐⭐

### **Check if array contains value**

```javascript
// ===== IMPLEMENTATION =====
Array.prototype.myIncludes = function(searchElement, fromIndex = 0) {
  if (this == null) {
    throw new TypeError('Array.prototype.includes called on null or undefined');
  }
  
  const array = Object(this);
  const length = array.length >>> 0;
  
  if (length === 0) {
    return false;
  }
  
  // Convert fromIndex to integer
  let k = Math.floor(fromIndex);
  
  // Handle negative fromIndex
  if (k < 0) {
    k = Math.max(0, length + k);
  }
  
  // Search for element
  while (k < length) {
    const element = array[k];
    
    // Use SameValueZero comparison (NaN === NaN)
    if (element === searchElement || 
        (Number.isNaN(element) && Number.isNaN(searchElement))) {
      return true;
    }
    
    k++;
  }
  
  return false;
};

// ===== USAGE =====
const numbers = [1, 2, 3, 4, 5];

console.log(numbers.myIncludes(3)); // true
console.log(numbers.myIncludes(10)); // false
console.log(numbers.myIncludes(3, 3)); // false (start from index 3)

// NaN handling
console.log([1, 2, NaN].myIncludes(NaN)); // true
```

---

## 1️⃣6️⃣ Object.create() ⭐⭐

### **Create object with prototype**

```javascript
// ===== IMPLEMENTATION =====
Object.myCreate = function(proto, propertiesObject) {
  // Validate prototype
  if (proto !== null && typeof proto !== 'object' && typeof proto !== 'function') {
    throw new TypeError('Object prototype may only be an Object or null');
  }
  
  // Create new constructor function
  function F() {}
  F.prototype = proto;
  
  const obj = new F();
  
  // Add properties if provided
  if (propertiesObject !== undefined) {
    Object.defineProperties(obj, propertiesObject);
  }
  
  return obj;
};

// ===== USAGE =====
const person = {
  isHuman: true,
  greet: function() {
    console.log(`Hello, I'm ${this.name}`);
  }
};

const john = Object.myCreate(person);
john.name = 'John';
john.greet(); // "Hello, I'm John"

console.log(john.isHuman); // true
console.log(john.hasOwnProperty('isHuman')); // false (inherited)

// With properties
const jane = Object.myCreate(person, {
  name: {
    value: 'Jane',
    writable: true,
    enumerable: true
  }
});
jane.greet(); // "Hello, I'm Jane"
```

---

## 1️⃣7️⃣ Promise.race() ⭐⭐

### **Return first settled promise**

```javascript
// ===== IMPLEMENTATION =====
Promise.myRace = function(promises) {
  return new Promise((resolve, reject) => {
    if (!Array.isArray(promises)) {
      return reject(new TypeError('Argument must be an array'));
    }
    
    if (promises.length === 0) {
      return; // Never settles
    }
    
    promises.forEach(promise => {
      Promise.resolve(promise)
        .then(resolve)
        .catch(reject);
    });
  });
};

// ===== USAGE =====
const promise1 = new Promise(resolve => setTimeout(() => resolve('one'), 500));
const promise2 = new Promise(resolve => setTimeout(() => resolve('two'), 100));

Promise.myRace([promise1, promise2])
  .then(value => console.log(value)); // "two"

// With rejection
const fastReject = Promise.reject('Error!');
const slowResolve = new Promise(resolve => setTimeout(() => resolve('slow'), 1000));

Promise.myRace([fastReject, slowResolve])
  .catch(error => console.log(error)); // "Error!"
```

---

## 1️⃣8️⃣ Promise.allSettled() ⭐⭐

### **Wait for all promises to settle**

```javascript
// ===== IMPLEMENTATION =====
Promise.myAllSettled = function(promises) {
  return new Promise((resolve) => {
    if (!Array.isArray(promises)) {
      return resolve([]);
    }
    
    if (promises.length === 0) {
      return resolve([]);
    }
    
    const results = [];
    let settledCount = 0;
    
    promises.forEach((promise, index) => {
      Promise.resolve(promise)
        .then(value => {
          results[index] = {
            status: 'fulfilled',
            value: value
          };
        })
        .catch(reason => {
          results[index] = {
            status: 'rejected',
            reason: reason
          };
        })
        .finally(() => {
          settledCount++;
          if (settledCount === promises.length) {
            resolve(results);
          }
        });
    });
  });
};

// ===== USAGE =====
const promise1 = Promise.resolve(1);
const promise2 = Promise.reject('Error!');
const promise3 = Promise.resolve(3);

Promise.myAllSettled([promise1, promise2, promise3])
  .then(results => console.log(results));
/*
[
  { status: 'fulfilled', value: 1 },
  { status: 'rejected', reason: 'Error!' },
  { status: 'fulfilled', value: 3 }
]
*/
```

---

## 1️⃣9️⃣ Array.from() ⭐⭐

### **Create array from iterable**

```javascript
// ===== IMPLEMENTATION =====
Array.myFrom = function(arrayLike, mapFn, thisArg) {
  // Validate
  if (arrayLike == null) {
    throw new TypeError('Array.from requires an array-like object');
  }
  
  if (mapFn !== undefined && typeof mapFn !== 'function') {
    throw new TypeError('Array.from: when provided, the second argument must be a function');
  }
  
  const result = [];
  const length = arrayLike.length;
  
  for (let i = 0; i < length; i++) {
    const value = arrayLike[i];
    
    if (mapFn) {
      result.push(mapFn.call(thisArg, value, i));
    } else {
      result.push(value);
    }
  }
  
  return result;
};

// ===== USAGE =====
// From string
console.log(Array.myFrom('hello')); // ['h', 'e', 'l', 'l', 'o']

// From Set
const set = new Set([1, 2, 3]);
console.log(Array.myFrom(set)); // [1, 2, 3]

// From NodeList
const divs = document.querySelectorAll('div');
const divsArray = Array.myFrom(divs);

// With map function
console.log(Array.myFrom([1, 2, 3], x => x * 2)); // [2, 4, 6]

// Create range
console.log(Array.myFrom({ length: 5 }, (_, i) => i)); // [0, 1, 2, 3, 4]
```

---

## 2️⃣0️⃣ Object.assign() ⭐⭐

### **Copy properties to target object**

```javascript
// ===== IMPLEMENTATION =====
Object.myAssign = function(target, ...sources) {
  // Convert target to object
  if (target == null) {
    throw new TypeError('Cannot convert undefined or null to object');
  }
  
  const to = Object(target);
  
  sources.forEach(source => {
    // Skip undefined and null
    if (source != null) {
      // Copy all enumerable own properties
      for (let key in source) {
        if (Object.prototype.hasOwnProperty.call(source, key)) {
          to[key] = source[key];
        }
      }
    }
  });
  
  return to;
};

// ===== USAGE =====
const target = { a: 1, b: 2 };
const source1 = { b: 3, c: 4 };
const source2 = { c: 5, d: 6 };

const result = Object.myAssign(target, source1, source2);
console.log(result); // { a: 1, b: 3, c: 5, d: 6 }
console.log(target === result); // true (mutates target)

// Clone object (shallow)
const obj = { a: 1, b: { c: 2 } };
const clone = Object.myAssign({}, obj);
console.log(clone); // { a: 1, b: { c: 2 } }

// Merge multiple objects
const merged = Object.myAssign({}, { a: 1 }, { b: 2 }, { c: 3 });
console.log(merged); // { a: 1, b: 2, c: 3 }
```

---

## 🎯 Quick Reference

### **Most Asked (Memorize These!):**

```javascript
// 1. map
Array.prototype.myMap = function(cb) {
  const result = [];
  for (let i = 0; i < this.length; i++) {
    result.push(cb(this[i], i, this));
  }
  return result;
};

// 2. filter
Array.prototype.myFilter = function(cb) {
  const result = [];
  for (let i = 0; i < this.length; i++) {
    if (cb(this[i], i, this)) result.push(this[i]);
  }
  return result;
};

// 3. reduce
Array.prototype.myReduce = function(cb, init) {
  let acc = init !== undefined ? init : this[0];
  let start = init !== undefined ? 0 : 1;
  for (let i = start; i < this.length; i++) {
    acc = cb(acc, this[i], i, this);
  }
  return acc;
};

// 4. bind
Function.prototype.myBind = function(context, ...args) {
  const fn = this;
  return function(...newArgs) {
    return fn.apply(context, [...args, ...newArgs]);
  };
};

// 5. Promise.all
Promise.myAll = function(promises) {
  return new Promise((resolve, reject) => {
    const results = [];
    let count = 0;
    promises.forEach((p, i) => {
      Promise.resolve(p)
        .then(val => {
          results[i] = val;
          count++;
          if (count === promises.length) resolve(results);
        })
        .catch(reject);
    });
  });
};
```

---

## 📝 Interview Tips

### **Common Questions:**

1. **"Implement Array.prototype.map()"**
   - Start with basic version
   - Add thisArg if time permits
   - Mention sparse array handling

2. **"Implement Function.prototype.bind()"**
   - Focus on closure
   - Handle partial application
   - Mention 'new' keyword edge case if asked

3. **"Implement Promise.all()"**
   - Handle empty array
   - Preserve order
   - Reject on first failure

### **What Interviewers Look For:**

✅ **Correct core logic**  
✅ **Edge case handling**  
✅ **Clean, readable code**  
✅ **Explanation while coding**  
✅ **Time/space complexity discussion**  

### **Common Mistakes to Avoid:**

❌ Not handling null/undefined  
❌ Not checking if callback is function  
❌ Forgetting thisArg parameter  
❌ Not preserving array order (Promise.all)  
❌ Mutating original array  

---

## 🎓 Study Plan

### **Day 1-2: Array Methods**
- map, filter, reduce
- forEach, find, findIndex
- some, every, includes

### **Day 3-4: Function Methods**
- bind, call, apply
- Understand context binding

### **Day 5-6: Promise Methods**
- Promise.all
- Promise.race
- Promise.allSettled
- finally

### **Day 7: Object & Array Utils**
- Object.create
- Object.assign
- Array.from
- Array.flat

---

**Master these 20 polyfills and you're ready!** 🚀

Practice writing them from scratch without looking at the code!
