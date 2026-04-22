# Frontend Machine Coding - Master List
## 🎯 20 Questions That Cover EVERYTHING

This strategic list covers ALL common patterns. Master these 20, and you can handle 100+ variations.

---

## 📊 Priority Matrix

```
┌─────────────────────────────────────────────────────────────┐
│                    MUST PRACTICE (Top 10)                    │
│  These cover 80% of all interview patterns                   │
└─────────────────────────────────────────────────────────────┘

HIGH PRIORITY (Do First) ⭐⭐⭐
├─ 1. Autocomplete/Typeahead
├─ 2. Infinite Scroll
├─ 3. Modal/Popup
├─ 4. Accordion
└─ 5. Tabs Component

MEDIUM PRIORITY (Do Next) ⭐⭐
├─ 6. Star Rating
├─ 7. Image Carousel
├─ 8. Nested Comments
├─ 9. Todo List with Filters
└─ 10. Pagination

GOOD TO KNOW ⭐
├─ 11-20. Advanced patterns below
```

---

## 🔥 THE CORE 10 (Master These First!)

### **1. Autocomplete / Typeahead Search** ⭐⭐⭐
**Time:** 45-60 min | **Difficulty:** Medium

**What It Teaches:**
- Debouncing (performance)
- API calls
- Async state management
- Keyboard navigation
- Click outside detection

**Core Pattern:**
```javascript
// Debounce function
const debounce = (fn, delay) => {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
};

// Usage
const handleSearch = debounce((query) => {
  fetchResults(query);
}, 300);
```

**Variations This Solves:**
- Google Search suggestion
- Tag input with suggestions
- Location search
- Product search
- User mention (@username)

**Asked By:** Google, Amazon, Flipkart, Microsoft, Meta

---

### **2. Infinite Scroll / Virtual Scrolling** ⭐⭐⭐
**Time:** 45-60 min | **Difficulty:** Medium-Hard

**What It Teaches:**
- Intersection Observer API
- Performance optimization
- Lazy loading
- Pagination logic
- Memory management

**Core Pattern:**
```javascript
// Intersection Observer
const observer = new IntersectionObserver((entries) => {
  if (entries[0].isIntersecting) {
    loadMoreItems();
  }
}, { threshold: 1.0 });

observer.observe(lastItemRef.current);
```

**Variations This Solves:**
- Social media feed (Twitter, Instagram)
- Product listing (Amazon)
- Image gallery (Pinterest)
- Chat message history
- News feed

**Asked By:** Meta, Twitter, LinkedIn, Netflix, Airbnb

---

### **3. Modal / Dialog / Popup** ⭐⭐⭐
**Time:** 30-45 min | **Difficulty:** Easy-Medium

**What It Teaches:**
- Focus trap (accessibility)
- ESC key handling
- Click outside to close
- Body scroll lock
- Portal rendering (React)

**Core Pattern:**
```javascript
// Focus trap
useEffect(() => {
  const handleEscape = (e) => {
    if (e.key === 'Escape') onClose();
  };
  
  document.addEventListener('keydown', handleEscape);
  document.body.style.overflow = 'hidden'; // Lock scroll
  
  return () => {
    document.removeEventListener('keydown', handleEscape);
    document.body.style.overflow = '';
  };
}, []);
```

**Variations This Solves:**
- Confirmation dialog
- Image lightbox
- Login form modal
- Cookie consent banner
- Tooltip/Popover

**Asked By:** All companies (very common!)

---

### **4. Accordion / Collapsible Panel** ⭐⭐⭐
**Time:** 30 min | **Difficulty:** Easy

**What It Teaches:**
- Toggle state management
- Single vs multiple expansion
- Smooth animations (CSS transitions)
- Controlled components

**Core Pattern:**
```javascript
const [openId, setOpenId] = useState(null);

const toggle = (id) => {
  setOpenId(openId === id ? null : id); // Single open
  // OR for multiple:
  // setOpenIds(prev => prev.includes(id) 
  //   ? prev.filter(i => i !== id) 
  //   : [...prev, id]
  // );
};
```

**Variations This Solves:**
- FAQ section
- Sidebar navigation
- Tree view (nested accordion)
- Collapsible table rows
- Expandable cards

**Asked By:** Walmart, Amazon, Flipkart, Adobe

---

### **5. Tabs Component** ⭐⭐⭐
**Time:** 30-45 min | **Difficulty:** Easy-Medium

**What It Teaches:**
- State-driven UI
- Deep linking (URL sync)
- Keyboard navigation (arrow keys)
- Lazy loading content
- Active state management

**Core Pattern:**
```javascript
const [activeTab, setActiveTab] = useState('tab1');

// URL sync
useEffect(() => {
  const tab = new URLSearchParams(location.search).get('tab');
  if (tab) setActiveTab(tab);
}, []);

// Lazy load content
{activeTab === 'tab1' && <Tab1Content />}
```

**Variations This Solves:**
- Navigation tabs
- Settings panel
- Product details (description, reviews, specs)
- Dashboard sections
- Multi-step forms (stepper)

**Asked By:** LinkedIn, Microsoft, Salesforce, Oracle

---

### **6. Star Rating Component** ⭐⭐
**Time:** 30 min | **Difficulty:** Easy

**What It Teaches:**
- Hover state management
- Half-star support
- Read-only vs interactive
- Controlled vs uncontrolled
- Event handling

**Core Pattern:**
```javascript
const [rating, setRating] = useState(0);
const [hover, setHover] = useState(0);

const handleClick = (index) => {
  setRating(index);
};

// Display: hover || rating
```

**Variations This Solves:**
- Product rating
- Review system
- Feedback form
- Skill level indicator
- Priority selector

**Asked By:** Amazon, Swiggy, Zomato, BookMyShow

---

### **7. Image Carousel / Slider** ⭐⭐⭐
**Time:** 45-60 min | **Difficulty:** Medium

**What It Teaches:**
- Current index state
- Auto-play with intervals
- Touch/swipe events
- Keyboard navigation
- Infinite loop logic

**Core Pattern:**
```javascript
const [currentIndex, setCurrentIndex] = useState(0);

const next = () => {
  setCurrentIndex((prev) => (prev + 1) % images.length);
};

const prev = () => {
  setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
};

// Auto-play
useEffect(() => {
  const interval = setInterval(next, 3000);
  return () => clearInterval(interval);
}, []);
```

**Variations This Solves:**
- Product image gallery
- Testimonial slider
- Banner carousel
- Story viewer (Instagram-style)
- Onboarding screens

**Asked By:** Flipkart, Amazon, Myntra, Uber, Netflix

---

### **8. Nested Comments (Reddit/HN Style)** ⭐⭐⭐
**Time:** 60 min | **Difficulty:** Medium-Hard

**What It Teaches:**
- Recursive rendering
- Tree data structure
- Reply threading
- Collapse/expand nested items
- Add/delete in nested structure

**Core Pattern:**
```javascript
function Comment({ comment, depth }) {
  const [collapsed, setCollapsed] = useState(false);
  
  return (
    <div style={{ marginLeft: depth * 20 }}>
      <div>{comment.text}</div>
      <button onClick={() => setCollapsed(!collapsed)}>
        {collapsed ? 'Expand' : 'Collapse'}
      </button>
      
      {!collapsed && comment.replies?.map(reply => (
        <Comment key={reply.id} comment={reply} depth={depth + 1} />
      ))}
    </div>
  );
}
```

**Variations This Solves:**
- Comment system (Reddit, Hacker News)
- File explorer
- Organization chart
- Category tree
- JSON viewer

**Asked By:** Reddit, Hacker News, Slack, Discord, GitHub

---

### **9. Todo List with Filters** ⭐⭐
**Time:** 45 min | **Difficulty:** Easy-Medium

**What It Teaches:**
- CRUD operations
- Array manipulation
- Filter/sort logic
- LocalStorage persistence
- Input validation

**Core Pattern:**
```javascript
const [todos, setTodos] = useState([]);
const [filter, setFilter] = useState('all'); // all, active, completed

const addTodo = (text) => {
  setTodos([...todos, { id: Date.now(), text, completed: false }]);
};

const filteredTodos = todos.filter(todo => {
  if (filter === 'active') return !todo.completed;
  if (filter === 'completed') return todo.completed;
  return true;
});
```

**Variations This Solves:**
- Task manager
- Shopping list
- Notes app
- Bookmark manager
- Kanban board (Trello)

**Asked By:** Most companies (classic problem!)

---

### **10. Pagination** ⭐⭐
**Time:** 30-45 min | **Difficulty:** Medium

**What It Teaches:**
- Client-side vs server-side pagination
- Page calculation logic
- Slice/offset calculations
- Navigation logic (first, last, prev, next)
- Ellipsis for many pages

**Core Pattern:**
```javascript
const [currentPage, setCurrentPage] = useState(1);
const itemsPerPage = 10;

// Calculate
const totalPages = Math.ceil(data.length / itemsPerPage);
const startIndex = (currentPage - 1) * itemsPerPage;
const currentData = data.slice(startIndex, startIndex + itemsPerPage);

// Render page numbers with ellipsis
const pageNumbers = getPageNumbers(currentPage, totalPages);
```

**Variations This Solves:**
- Product listing pagination
- Search results
- Table pagination
- Blog posts
- User list

**Asked By:** Amazon, Flipkart, Shopify, eBay

---

## 🎯 ADVANCED 10 (After Mastering Core)

### **11. Drag and Drop (Sortable List)** ⭐⭐
**Time:** 60-90 min | **Difficulty:** Hard

**What It Teaches:**
- Drag events (dragStart, dragOver, drop)
- State reordering
- Visual feedback
- Touch events
- Accessibility

**Variations:** Kanban board, file uploader, reorder priorities

**Asked By:** Trello, Asana, Notion, Monday.com

---

### **12. Data Table / Grid with Sorting & Filtering** ⭐⭐⭐
**Time:** 60-90 min | **Difficulty:** Medium-Hard

**What It Teaches:**
- Sort algorithms
- Filter logic
- Column resize
- Row selection
- Pagination integration

**Variations:** Product catalog, admin panel, analytics dashboard

**Asked By:** Salesforce, SAP, Oracle, Microsoft

---

### **13. Multi-Step Form / Wizard** ⭐⭐
**Time:** 45-60 min | **Difficulty:** Medium

**What It Teaches:**
- Step navigation
- Form validation
- State persistence
- Progress indicator
- Conditional steps

**Variations:** Checkout flow, survey, onboarding

**Asked By:** Airbnb, Booking.com, Stripe, PayPal

---

### **14. Calendar / Date Picker** ⭐⭐
**Time:** 60-90 min | **Difficulty:** Hard

**What It Teaches:**
- Date manipulation (Date API)
- Grid layout for days
- Month/year navigation
- Date range selection
- Disable past/future dates

**Variations:** Event scheduler, booking system, availability calendar

**Asked By:** Google Calendar, Airbnb, Booking.com

---

### **15. Dropdown / Select with Search** ⭐⭐
**Time:** 45 min | **Difficulty:** Medium

**What It Teaches:**
- Click outside to close
- Filter options
- Multi-select
- Keyboard navigation (arrow keys)
- Custom rendering

**Variations:** Tag selector, country picker, user picker

**Asked By:** Dropbox, Slack, GitHub, GitLab

---

### **16. Toast / Notification System** ⭐⭐
**Time:** 45 min | **Difficulty:** Medium

**What It Teaches:**
- Queue management
- Auto-dismiss timers
- Position variants
- Stack/group notifications
- Animation in/out

**Variations:** Snackbar, alert banner, notification center

**Asked By:** All companies (very common)

---

### **17. Progress Bar / File Upload** ⭐⭐
**Time:** 45 min | **Difficulty:** Medium

**What It Teaches:**
- Progress tracking
- File API
- Drag-drop zone
- Multiple file handling
- Cancel upload

**Variations:** Multi-step progress, circular progress, upload manager

**Asked By:** Dropbox, Google Drive, Box, OneDrive

---

### **18. Search with Debounce + Filters** ⭐⭐⭐
**Time:** 60 min | **Difficulty:** Medium-Hard

**What It Teaches:**
- Debouncing (already covered)
- Multiple filters
- Filter combination logic
- Clear filters
- URL state sync

**Variations:** E-commerce search, job search, real estate filters

**Asked By:** Amazon, Airbnb, Zillow, Indeed

---

### **19. Tree View / File Explorer** ⭐⭐
**Time:** 60 min | **Difficulty:** Medium-Hard

**What It Teaches:**
- Recursive rendering (like comments)
- Expand/collapse
- Lazy loading children
- Nested state management
- Icons based on type

**Variations:** Folder structure, sitemap, org chart

**Asked By:** Dropbox, Google Drive, VS Code, Figma

---

### **20. OTP Input** ⭐
**Time:** 30-45 min | **Difficulty:** Medium

**What It Teaches:**
- Auto-focus management
- Input masking
- Paste handling
- Timer countdown
- Resend logic

**Variations:** PIN input, verification code, password reset

**Asked By:** Banks, payment apps, auth systems

---

## 🗺️ Pattern Mapping Guide

### **Learn One Pattern → Solve Many Problems**

```
┌─────────────────────────────────────────────────┐
│ DEBOUNCING Pattern                              │
├─────────────────────────────────────────────────┤
│ ✓ Autocomplete (search)                         │
│ ✓ Live search                                   │
│ ✓ Auto-save editor                              │
│ ✓ Window resize handler                         │
│ ✓ Scroll handler                                │
└─────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────┐
│ TOGGLE STATE Pattern                            │
├─────────────────────────────────────────────────┤
│ ✓ Accordion                                     │
│ ✓ Modal                                         │
│ ✓ Dropdown                                      │
│ ✓ Dark mode toggle                              │
│ ✓ Sidebar collapse                              │
└─────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────┐
│ RECURSIVE RENDERING Pattern                     │
├─────────────────────────────────────────────────┤
│ ✓ Nested comments                               │
│ ✓ File explorer                                 │
│ ✓ Tree view                                     │
│ ✓ Organization chart                            │
│ ✓ JSON viewer                                   │
└─────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────┐
│ PAGINATION/INFINITE SCROLL Pattern              │
├─────────────────────────────────────────────────┤
│ ✓ Product listing                               │
│ ✓ Social media feed                             │
│ ✓ Image gallery                                 │
│ ✓ Search results                                │
│ ✓ Chat history                                  │
└─────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────┐
│ KEYBOARD NAVIGATION Pattern                     │
├─────────────────────────────────────────────────┤
│ ✓ Autocomplete                                  │
│ ✓ Dropdown                                      │
│ ✓ Tabs                                          │
│ ✓ Modal (ESC to close)                          │
│ ✓ Carousel (arrow keys)                         │
└─────────────────────────────────────────────────┘
```

---

## 📅 30-Day Practice Plan

### **Week 1: Foundation (Easy)**
- Day 1-2: Star Rating
- Day 3-4: Accordion
- Day 5-6: Tabs Component
- Day 7: Modal/Popup

### **Week 2: Core Patterns (Medium)**
- Day 8-9: Autocomplete/Typeahead
- Day 10-11: Todo List with Filters
- Day 12-13: Pagination
- Day 14: Image Carousel

### **Week 3: Advanced (Medium-Hard)**
- Day 15-16: Infinite Scroll
- Day 17-18: Nested Comments
- Day 19-20: Data Table
- Day 21: Multi-step Form

### **Week 4: Expert Level (Hard)**
- Day 22-23: Drag and Drop
- Day 24-25: Calendar/Date Picker
- Day 26-27: Tree View
- Day 28-30: Build 3 variations of any component

---

## 🎯 Company-Specific Patterns

### **FAANG/Big Tech**
```
Google:    Autocomplete, Infinite Scroll, Data Table
Meta:      Infinite Scroll, Nested Comments, Image Carousel
Amazon:    Pagination, Data Table, Star Rating, Filters
Apple:     Calendar, Tabs, Modal, Carousel
Netflix:   Infinite Scroll, Carousel, Video Controls
Microsoft: Tabs, Dropdown, Data Table, Multi-step Form
```

### **Indian Unicorns**
```
Flipkart:  Pagination, Filters, Autocomplete, Carousel
Swiggy:    Star Rating, Infinite Scroll, Modal
Zomato:    Star Rating, Filters, Autocomplete
Paytm:     OTP Input, Multi-step Form, Tabs
Ola:       Map integration, Autocomplete, Modal
```

### **Product Companies**
```
Atlassian: Drag-Drop, Nested Comments, Tabs
Slack:     Nested Comments, Autocomplete, Modal
Notion:    Tree View, Drag-Drop, Tabs
Figma:     Drag-Drop, Tree View, Canvas
Adobe:     Carousel, Modal, Tree View
```

---

## 💡 Pro Tips for Practice

### **1. Master One Pattern Deeply**
Don't just build it once. Build:
- Vanilla JS version
- React version
- With TypeScript
- With tests
- With accessibility

### **2. Time Yourself**
- First attempt: No time limit (understand)
- Second: 90 minutes (realistic)
- Third: 60 minutes (interview speed)
- Fourth: 45 minutes (impressive!)

### **3. Build Without Looking**
- Day 1: Follow tutorial/reference
- Day 2: Build with occasional reference
- Day 3: Build from memory
- Day 4: Build and explain out loud

### **4. Add Variations**
After building basic autocomplete:
- Add multi-select
- Add "create new" option
- Add recent searches
- Add keyboard shortcuts
- Add loading states

### **5. Code Reviews**
- Review your own code next day
- Compare with others' solutions
- Look for optimization opportunities
- Check edge cases

---

## ✅ Readiness Checklist

You're interview-ready when you can:

**Core Skills:**
- [ ] Build any of top 10 in under 60 min
- [ ] Explain time/space complexity
- [ ] Handle edge cases without prompting
- [ ] Add basic accessibility
- [ ] Style cleanly with CSS

**Advanced Skills:**
- [ ] Optimize with debounce/throttle
- [ ] Use Intersection Observer
- [ ] Handle async operations
- [ ] Manage complex state
- [ ] Write clean, readable code

**Soft Skills:**
- [ ] Think out loud while coding
- [ ] Ask clarifying questions
- [ ] Discuss trade-offs
- [ ] Suggest improvements
- [ ] Stay calm under pressure

---

## 🚀 Quick Reference Card

### **If Asked to Build X, Use Pattern Y:**

| Asked | Pattern | Key Concept |
|-------|---------|-------------|
| Search | Debounce + API | Performance |
| Feed | Infinite Scroll | Intersection Observer |
| Comments | Recursion | Tree traversal |
| Rating | Hover State | Controlled component |
| Cart | CRUD + State | Array manipulation |
| Slider | Index + Timer | State + intervals |
| Filter | Array methods | Filter/sort/reduce |
| Upload | File API | Progress tracking |
| Form | Validation | State management |

---

## 🎓 Final Advice

### **Quality > Quantity**
- Master 10 well > Know 50 poorly
- Practice same component 5 times
- Each time, improve something

### **Think in Patterns**
- "This is just autocomplete + filters"
- "This is accordion + tabs combined"
- "This is like nested comments but simpler"

### **Start Simple, Add Features**
- Get basic version working first
- Then add: loading, error, edge cases
- Then add: animations, accessibility
- Then add: optimizations

---

**Master these 20, and you can handle ANY frontend machine coding round!** 🚀

Practice smart, not hard. Focus on patterns, not memorization.
