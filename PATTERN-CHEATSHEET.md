# Frontend Patterns - Code Snippet Cheat Sheet
## 🔥 Copy-Paste Ready Solutions

Master these patterns, use them in ANY interview.

---

## 1️⃣ DEBOUNCING (Most Important!)

### **Problem:** Too many API calls on every keystroke
### **Solution:** Wait until user stops typing

```javascript
// ===== VANILLA JS =====
function debounce(func, delay) {
  let timeoutId;
  return function (...args) {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func.apply(this, args), delay);
  };
}

// Usage
const handleSearch = debounce((query) => {
  fetch(`/api/search?q=${query}`)
    .then(res => res.json())
    .then(data => console.log(data));
}, 300);

input.addEventListener('input', (e) => handleSearch(e.target.value));
```

```javascript
// ===== REACT =====
import { useState, useEffect } from 'react';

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

// Usage in component
function SearchComponent() {
  const [searchTerm, setSearchTerm] = useState('');
  const debouncedSearch = useDebounce(searchTerm, 300);

  useEffect(() => {
    if (debouncedSearch) {
      // API call here
      fetch(`/api/search?q=${debouncedSearch}`);
    }
  }, [debouncedSearch]);

  return <input onChange={(e) => setSearchTerm(e.target.value)} />;
}
```

**Use in:** Autocomplete, Live Search, Auto-save

---

## 2️⃣ THROTTLING

### **Problem:** Function called too frequently (scroll, resize)
### **Solution:** Limit execution to once per interval

```javascript
// ===== VANILLA JS =====
function throttle(func, limit) {
  let inThrottle;
  return function (...args) {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
}

// Usage
const handleScroll = throttle(() => {
  console.log('Scroll position:', window.scrollY);
}, 1000);

window.addEventListener('scroll', handleScroll);
```

**Use in:** Scroll handlers, Window resize, Mouse move tracking

---

## 3️⃣ INTERSECTION OBSERVER (Infinite Scroll)

### **Problem:** Know when element enters viewport
### **Solution:** Intersection Observer API

```javascript
// ===== VANILLA JS =====
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        console.log('Element visible!');
        loadMoreItems();
      }
    });
  },
  {
    root: null, // viewport
    rootMargin: '0px',
    threshold: 1.0 // 100% visible
  }
);

const target = document.querySelector('.load-more-trigger');
observer.observe(target);
```

```jsx
// ===== REACT =====
import { useEffect, useRef } from 'react';

function InfiniteScroll({ loadMore }) {
  const loaderRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          loadMore();
        }
      },
      { threshold: 1.0 }
    );

    if (loaderRef.current) {
      observer.observe(loaderRef.current);
    }

    return () => observer.disconnect();
  }, [loadMore]);

  return (
    <div>
      {/* Your list items */}
      <div ref={loaderRef}>Loading...</div>
    </div>
  );
}
```

**Use in:** Infinite scroll, Lazy loading images, View tracking

---

## 4️⃣ CLICK OUTSIDE TO CLOSE

### **Problem:** Close dropdown/modal when clicking outside
### **Solution:** Event listener on document

```javascript
// ===== VANILLA JS =====
const dropdown = document.querySelector('.dropdown');
const button = document.querySelector('.dropdown-button');

button.addEventListener('click', (e) => {
  e.stopPropagation();
  dropdown.classList.toggle('open');
});

document.addEventListener('click', (e) => {
  if (!dropdown.contains(e.target)) {
    dropdown.classList.remove('open');
  }
});
```

```jsx
// ===== REACT =====
import { useEffect, useRef } from 'react';

function useClickOutside(handler) {
  const ref = useRef();

  useEffect(() => {
    const listener = (event) => {
      if (!ref.current || ref.current.contains(event.target)) {
        return;
      }
      handler(event);
    };

    document.addEventListener('mousedown', listener);
    document.addEventListener('touchstart', listener);

    return () => {
      document.removeEventListener('mousedown', listener);
      document.removeEventListener('touchstart', listener);
    };
  }, [handler]);

  return ref;
}

// Usage
function Dropdown() {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useClickOutside(() => setIsOpen(false));

  return (
    <div ref={dropdownRef}>
      <button onClick={() => setIsOpen(!isOpen)}>Toggle</button>
      {isOpen && <div>Dropdown content</div>}
    </div>
  );
}
```

**Use in:** Dropdown, Modal, Popover, Context menu

---

## 5️⃣ KEYBOARD NAVIGATION

### **Problem:** Navigate list with arrow keys
### **Solution:** Track active index, handle key events

```javascript
// ===== VANILLA JS =====
let activeIndex = -1;
const items = document.querySelectorAll('.list-item');

document.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowDown') {
    e.preventDefault();
    activeIndex = Math.min(activeIndex + 1, items.length - 1);
    updateActive();
  } else if (e.key === 'ArrowUp') {
    e.preventDefault();
    activeIndex = Math.max(activeIndex - 1, 0);
    updateActive();
  } else if (e.key === 'Enter') {
    items[activeIndex]?.click();
  }
});

function updateActive() {
  items.forEach((item, index) => {
    item.classList.toggle('active', index === activeIndex);
  });
  items[activeIndex]?.scrollIntoView({ block: 'nearest' });
}
```

```jsx
// ===== REACT =====
function KeyboardNavList({ items, onSelect }) {
  const [activeIndex, setActiveIndex] = useState(-1);

  useEffect(() => {
    const handleKeyDown = (e) => {
      switch (e.key) {
        case 'ArrowDown':
          e.preventDefault();
          setActiveIndex((prev) => Math.min(prev + 1, items.length - 1));
          break;
        case 'ArrowUp':
          e.preventDefault();
          setActiveIndex((prev) => Math.max(prev - 1, 0));
          break;
        case 'Enter':
          if (activeIndex >= 0) {
            onSelect(items[activeIndex]);
          }
          break;
        case 'Escape':
          setActiveIndex(-1);
          break;
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex, items, onSelect]);

  return (
    <ul>
      {items.map((item, index) => (
        <li
          key={item.id}
          className={index === activeIndex ? 'active' : ''}
          onClick={() => onSelect(item)}
        >
          {item.label}
        </li>
      ))}
    </ul>
  );
}
```

**Use in:** Autocomplete, Dropdown, Tabs, Command palette

---

## 6️⃣ FOCUS TRAP (Modal Accessibility)

### **Problem:** Keep focus inside modal
### **Solution:** Trap tab key navigation

```javascript
// ===== VANILLA JS =====
function trapFocus(element) {
  const focusableElements = element.querySelectorAll(
    'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
  );
  
  const firstElement = focusableElements[0];
  const lastElement = focusableElements[focusableElements.length - 1];

  element.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
      if (e.shiftKey) {
        // Shift + Tab
        if (document.activeElement === firstElement) {
          e.preventDefault();
          lastElement.focus();
        }
      } else {
        // Tab
        if (document.activeElement === lastElement) {
          e.preventDefault();
          firstElement.focus();
        }
      }
    }
  });

  firstElement.focus();
}

// Usage
const modal = document.querySelector('.modal');
trapFocus(modal);
```

```jsx
// ===== REACT =====
import { useEffect, useRef } from 'react';

function Modal({ isOpen, onClose, children }) {
  const modalRef = useRef();

  useEffect(() => {
    if (!isOpen) return;

    const modal = modalRef.current;
    const focusableElements = modal.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }

      if (e.key === 'Tab') {
        if (e.shiftKey) {
          if (document.activeElement === firstElement) {
            e.preventDefault();
            lastElement.focus();
          }
        } else {
          if (document.activeElement === lastElement) {
            e.preventDefault();
            firstElement.focus();
          }
        }
      }
    };

    // Lock body scroll
    document.body.style.overflow = 'hidden';
    
    modal.addEventListener('keydown', handleKeyDown);
    firstElement?.focus();

    return () => {
      document.body.style.overflow = '';
      modal.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div ref={modalRef} className="modal">
        {children}
      </div>
    </div>
  );
}
```

**Use in:** Modal, Dialog, Drawer, Popover

---

## 7️⃣ RECURSIVE RENDERING (Nested Structure)

### **Problem:** Render tree-like data (comments, files)
### **Solution:** Recursive component

```jsx
// ===== REACT =====
function Comment({ comment, depth = 0 }) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div style={{ marginLeft: depth * 20 }}>
      <div className="comment-content">
        <strong>{comment.author}</strong>
        <p>{comment.text}</p>
        {comment.replies?.length > 0 && (
          <button onClick={() => setCollapsed(!collapsed)}>
            {collapsed ? 'Expand' : 'Collapse'} ({comment.replies.length})
          </button>
        )}
      </div>

      {!collapsed &&
        comment.replies?.map((reply) => (
          <Comment key={reply.id} comment={reply} depth={depth + 1} />
        ))}
    </div>
  );
}

// Usage
function CommentList({ comments }) {
  return (
    <div>
      {comments.map((comment) => (
        <Comment key={comment.id} comment={comment} />
      ))}
    </div>
  );
}
```

**Data Structure:**
```javascript
const comments = [
  {
    id: 1,
    author: 'John',
    text: 'Great post!',
    replies: [
      {
        id: 2,
        author: 'Jane',
        text: 'Thanks!',
        replies: [
          {
            id: 3,
            author: 'Bob',
            text: 'Agreed',
            replies: []
          }
        ]
      }
    ]
  }
];
```

**Use in:** Comments, File explorer, Tree view, Org chart

---

## 8️⃣ PAGINATION LOGIC

### **Problem:** Split data into pages
### **Solution:** Calculate slice indices

```javascript
// ===== VANILLA JS & REACT =====
function paginate(data, currentPage, itemsPerPage) {
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  return data.slice(startIndex, endIndex);
}

function getTotalPages(totalItems, itemsPerPage) {
  return Math.ceil(totalItems / itemsPerPage);
}

function getPageNumbers(currentPage, totalPages, maxVisible = 5) {
  const pages = [];
  
  if (totalPages <= maxVisible) {
    // Show all pages
    for (let i = 1; i <= totalPages; i++) {
      pages.push(i);
    }
  } else {
    // Show with ellipsis
    const leftEllipsis = currentPage > 3;
    const rightEllipsis = currentPage < totalPages - 2;

    if (leftEllipsis) pages.push(1, '...');
    
    const start = Math.max(1, currentPage - 1);
    const end = Math.min(totalPages, currentPage + 1);
    
    for (let i = start; i <= end; i++) {
      pages.push(i);
    }
    
    if (rightEllipsis) pages.push('...', totalPages);
  }
  
  return pages;
}
```

```jsx
// ===== REACT COMPONENT =====
function Pagination({ totalItems, itemsPerPage, currentPage, onPageChange }) {
  const totalPages = getTotalPages(totalItems, itemsPerPage);
  const pageNumbers = getPageNumbers(currentPage, totalPages);

  return (
    <div className="pagination">
      <button
        disabled={currentPage === 1}
        onClick={() => onPageChange(currentPage - 1)}
      >
        Previous
      </button>

      {pageNumbers.map((page, index) =>
        page === '...' ? (
          <span key={index}>...</span>
        ) : (
          <button
            key={page}
            className={page === currentPage ? 'active' : ''}
            onClick={() => onPageChange(page)}
          >
            {page}
          </button>
        )
      )}

      <button
        disabled={currentPage === totalPages}
        onClick={() => onPageChange(currentPage + 1)}
      >
        Next
      </button>
    </div>
  );
}
```

**Use in:** Product listing, Search results, Table, Blog posts

---

## 9️⃣ AUTO-FOCUS MANAGEMENT (OTP Input)

### **Problem:** Auto-focus next input after typing
### **Solution:** Ref array + focus control

```jsx
// ===== REACT =====
function OTPInput({ length = 6, onComplete }) {
  const [otp, setOtp] = useState(Array(length).fill(''));
  const inputRefs = useRef([]);

  const handleChange = (index, value) => {
    // Only allow numbers
    if (!/^\d*$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value.slice(-1); // Take last char
    setOtp(newOtp);

    // Auto-focus next input
    if (value && index < length - 1) {
      inputRefs.current[index + 1]?.focus();
    }

    // Check if complete
    if (newOtp.every((digit) => digit !== '')) {
      onComplete(newOtp.join(''));
    }
  };

  const handleKeyDown = (index, e) => {
    // Backspace: focus previous
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text').slice(0, length);
    
    if (!/^\d+$/.test(pastedData)) return;

    const newOtp = [...otp];
    pastedData.split('').forEach((char, i) => {
      if (i < length) newOtp[i] = char;
    });
    setOtp(newOtp);

    // Focus last filled input
    const lastIndex = Math.min(pastedData.length, length - 1);
    inputRefs.current[lastIndex]?.focus();

    if (newOtp.every((digit) => digit !== '')) {
      onComplete(newOtp.join(''));
    }
  };

  return (
    <div className="otp-input">
      {otp.map((digit, index) => (
        <input
          key={index}
          ref={(el) => (inputRefs.current[index] = el)}
          type="text"
          inputMode="numeric"
          maxLength={1}
          value={digit}
          onChange={(e) => handleChange(index, e.target.value)}
          onKeyDown={(e) => handleKeyDown(index, e)}
          onPaste={handlePaste}
        />
      ))}
    </div>
  );
}
```

**Use in:** OTP verification, PIN input, Credit card input

---

## 🔟 ARRAY OPERATIONS (Common Patterns)

### **Filter, Sort, Map, Reduce**

```javascript
// ===== FILTERING =====
// Multiple filters (AND logic)
const filtered = items.filter(item => {
  return (
    (!filters.category || item.category === filters.category) &&
    (!filters.minPrice || item.price >= filters.minPrice) &&
    (!filters.search || item.name.toLowerCase().includes(filters.search.toLowerCase()))
  );
});

// ===== SORTING =====
// Generic sort function
const sorted = [...items].sort((a, b) => {
  if (sortBy === 'price') {
    return sortOrder === 'asc' ? a.price - b.price : b.price - a.price;
  }
  if (sortBy === 'name') {
    return sortOrder === 'asc' 
      ? a.name.localeCompare(b.name) 
      : b.name.localeCompare(a.name);
  }
  return 0;
});

// ===== GROUPING =====
// Group by category
const grouped = items.reduce((acc, item) => {
  const key = item.category;
  if (!acc[key]) acc[key] = [];
  acc[key].push(item);
  return acc;
}, {});

// ===== TOGGLING IN ARRAY =====
// Toggle item in array (multi-select)
const toggleItem = (array, item) => {
  return array.includes(item)
    ? array.filter(i => i !== item)
    : [...array, item];
};

// ===== MOVING ITEMS =====
// Reorder array (drag-drop)
const reorder = (list, startIndex, endIndex) => {
  const result = Array.from(list);
  const [removed] = result.splice(startIndex, 1);
  result.splice(endIndex, 0, removed);
  return result;
};
```

**Use in:** Filters, Sorting, Todo list, Shopping cart

---

## 📚 CSS PATTERNS

### **Progress Bar**
```css
.progress-bar-container {
  width: 100%;
  height: 30px;
  background: #e0e0e0;
  border-radius: 4px;
  overflow: hidden;
}

.progress-bar {
  height: 100%;
  background: linear-gradient(90deg, #4caf50, #8bc34a);
  transition: width 0.6s cubic-bezier(0.4, 0, 0.2, 1);
}
```

### **Skeleton Loading**
```css
.skeleton {
  background: linear-gradient(
    90deg,
    #f0f0f0 25%,
    #e0e0e0 50%,
    #f0f0f0 75%
  );
  background-size: 200% 100%;
  animation: loading 1.5s infinite;
}

@keyframes loading {
  0% { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}
```

### **Smooth Transitions**
```css
/* Accordion content */
.content {
  max-height: 0;
  overflow: hidden;
  transition: max-height 0.3s ease-out;
}

.content.open {
  max-height: 1000px; /* Large enough */
}
```

---

## 🎯 Quick Decision Tree

```
Need to optimize performance?
  └─ Frequent calls? → Debounce/Throttle
  └─ Large lists? → Virtual scrolling/Pagination
  └─ Heavy computation? → useMemo/useCallback

Need user interaction?
  └─ Click outside? → Click outside hook
  └─ Keyboard? → Keyboard navigation
  └─ Focus management? → Focus trap

Need data manipulation?
  └─ Nested structure? → Recursion
  └─ Filter/sort? → Array methods
  └─ Pagination? → Slice + math

Need to track visibility?
  └─ Infinite scroll? → Intersection Observer
  └─ Lazy load? → Intersection Observer
```

---

**Memorize these patterns, use in ANY interview!** 🚀

Just adapt the pattern to the specific problem.
