# Polling Widget - Frontend Machine Coding Demo

A complete, production-ready polling widget implementation demonstrating best practices for frontend machine coding interviews.

## 🎯 Features Implemented

- ✅ **Single vote per user** - Prevents multiple voting
- ✅ **Real-time result visualization** - Animated progress bars
- ✅ **Percentage calculation** - Dynamic vote percentage display
- ✅ **Responsive design** - Works on mobile, tablet, and desktop
- ✅ **Keyboard accessible** - Full keyboard navigation support
- ✅ **Loading states** - Simulated API call with spinner
- ✅ **Error handling** - Graceful error state display
- ✅ **Empty state** - Handles no data scenario
- ✅ **Data persistence** - Uses localStorage
- ✅ **Animations** - Smooth transitions and effects

## 📁 File Structure

```
polling-widget/
├── index.html      # HTML structure
├── styles.css      # All CSS with comments
├── script.js       # JavaScript logic
└── README.md       # This file
```

## 🚀 How to Run

### Option 1: Direct File Opening
1. Open `index.html` in your browser
2. That's it!

### Option 2: Local Server (Recommended)
```bash
# Using Python
python3 -m http.server 8000

# Using Node.js
npx serve

# Using PHP
php -S localhost:8000
```

Then visit: `http://localhost:8000`

## 🧠 Code Structure Explained

### 1. **Data Structure** (Step 1)
```javascript
{
  id: 1,
  question: "What's your favorite framework?",
  options: [
    { id: 'a', text: 'React', votes: 0 },
    { id: 'b', text: 'Vue', votes: 0 }
  ],
  totalVotes: 0,
  userVoted: false,
  selectedOption: null
}
```

### 2. **State Management** (Step 2)
- `PollWidget` class manages all state
- State changes trigger re-renders
- LocalStorage for persistence

### 3. **Rendering Logic** (Step 3)
- Conditional rendering based on state
- Separate views for voting vs results
- Loading/error/empty states

### 4. **Event Handling** (Step 4)
- Option selection
- Vote submission
- Reset functionality
- Keyboard navigation

### 5. **Edge Cases** (Step 5)
- No options available
- Already voted state
- Network errors (simulated)
- Disabled interactions

## 🎨 CSS Patterns Used

### 1. **CSS Variables** - Easy theming
```css
:root {
  --primary-color: #2196f3;
  --spacing-unit: 8px;
}
```

### 2. **Flexbox & Grid** - Modern layouts
```css
.poll-option {
  display: flex;
  align-items: center;
}
```

### 3. **Transitions** - Smooth animations
```css
.result-bar {
  transition: width 0.8s cubic-bezier(0.4, 0, 0.2, 1);
}
```

### 4. **Media Queries** - Responsive design
```css
@media (max-width: 768px) {
  .poll-widget { padding: 16px; }
}
```

### 5. **Accessibility** - ARIA and keyboard
```css
input[type="radio"]:focus {
  outline: 2px solid var(--primary-color);
}
```

## 📋 Approach Checklist

When building any component, follow this order:

- [ ] **Step 1:** Define data structure
- [ ] **Step 2:** HTML structure (static first)
- [ ] **Step 3:** CSS styling (layout → colors → interactions)
- [ ] **Step 4:** Add sample data
- [ ] **Step 5:** JavaScript logic (make it work)
- [ ] **Step 6:** Event handlers (make it interactive)
- [ ] **Step 7:** Edge cases (empty, error, loading)
- [ ] **Step 8:** Polish (animations, accessibility)
- [ ] **Step 9:** Test manually
- [ ] **Step 10:** Refactor if needed

## 🎓 Learning Points

### CSS Concepts Demonstrated
1. **Box Model** - Padding, margin, border
2. **Flexbox** - Centering, alignment
3. **Animations** - Keyframes, transitions
4. **Pseudo-classes** - :hover, :focus, :disabled
5. **Pseudo-elements** - ::after for shimmer effect
6. **Responsive** - Mobile-first approach
7. **Variables** - Reusable values
8. **Accessibility** - Focus states, reduced motion

### JavaScript Concepts Demonstrated
1. **Class-based architecture** - OOP approach
2. **Event delegation** - Efficient event handling
3. **State management** - Single source of truth
4. **Rendering patterns** - Template strings
5. **Error handling** - Try-catch blocks
6. **Data persistence** - LocalStorage
7. **DOM manipulation** - Query selectors, innerHTML
8. **Async operations** - setTimeout (simulated API)

## 🔧 Customization

### Change Colors
Edit CSS variables in `styles.css`:
```css
:root {
  --primary-color: #2196f3; /* Change this */
  --success-color: #4caf50; /* And this */
}
```

### Add More Options
Edit `pollData` in `script.js`:
```javascript
options: [
  { id: 'a', text: 'React', votes: 0 },
  { id: 'e', text: 'Your Framework', votes: 0 } // Add new
]
```

### Change Question
```javascript
question: "Your question here?"
```

## 🚀 Extensions (Practice Ideas)

1. **Multiple Polls** - Array of polls, switch between them
2. **Real API Integration** - Fetch from backend
3. **WebSocket** - Real-time vote updates
4. **Authentication** - User login to vote
5. **Admin Panel** - Create/edit/delete polls
6. **Charts** - Use Chart.js for visualization
7. **Social Sharing** - Share results
8. **Comments** - Add comments to options
9. **Voting History** - Track user's votes
10. **Themes** - Dark mode toggle

## 📚 Interview Tips

### What Interviewers Look For
1. **Clean code structure** - Organized, readable
2. **Edge case handling** - Empty, error states
3. **Accessibility** - Keyboard, screen readers
4. **Performance** - Efficient rendering
5. **Naming conventions** - Clear variable names
6. **Comments** - Explain complex logic
7. **Scalability** - Easy to extend
8. **Testing mindset** - Think about test cases

### Common Questions to Ask
1. Should users vote multiple times?
2. Where does data come from? (API/props/static)
3. Mobile support required?
4. Real-time updates needed?
5. Accessibility requirements?
6. Browser support? (IE11?)

## 🎯 Time Management (45-60 min interview)

- **0-5 min:** Clarify requirements, ask questions
- **5-10 min:** Design data structure, sketch UI
- **10-25 min:** HTML + CSS (static version)
- **25-40 min:** JavaScript (make it work)
- **40-50 min:** Edge cases, polish
- **50-60 min:** Testing, explain approach

## 📖 Related Problems

Try building these next:
- Star Rating Component
- Autocomplete Search
- Infinite Scroll
- Drag & Drop Kanban
- Multi-step Form
- Calendar/Date Picker
- Image Carousel
- Tree View / File Explorer

---

**Built with:** Vanilla JavaScript, HTML5, CSS3

**No frameworks required** - Pure web fundamentals!

Happy Coding! 🚀
