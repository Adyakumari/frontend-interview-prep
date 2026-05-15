# Polling Widget - React Version

A complete, production-ready polling widget built with **React 18** and modern hooks, demonstrating best practices for frontend machine coding interviews.

## 🆚 React vs Vanilla JS

| Feature | Vanilla JS | React |
|---------|-----------|-------|
| **Structure** | Single file, class-based | Multiple components |
| **State** | Manual state management | useState, useEffect hooks |
| **Rendering** | innerHTML manipulation | Virtual DOM, declarative |
| **Reusability** | Functions/classes | Components with props |
| **Performance** | Good | Optimized with React |
| **Type Safety** | JSDoc comments | Easy to add TypeScript |
| **Learning Curve** | Easier to start | Need React knowledge |

## 🎯 React Concepts Demonstrated

### **1. Hooks**
```jsx
// State management
const [selectedOption, setSelectedOption] = useState(null)
const [hasVoted, setHasVoted] = useState(false)

// Side effects (localStorage, data fetching)
useEffect(() => {
  // Load from localStorage
}, [])

// Memoization for performance
const maxVotes = useMemo(() => {
  return Math.max(...options.map(opt => opt.votes))
}, [options])
```

### **2. Component Composition**
```jsx
<PollWidget>
  <PollQuestion />
  <PollOptions>
    <PollOption />
    <PollOption />
  </PollOptions>
  <PollResults />
</PollWidget>
```

### **3. Props & State**
```jsx
// Parent passes data down
<PollWidget pollData={data} onUpdate={handler} />

// Child receives via props
function PollWidget({ pollData, onUpdate }) {
  // Local state for UI
  const [selected, setSelected] = useState(null)
}
```

### **4. Conditional Rendering**
```jsx
{!hasVoted ? (
  <PollOptions />
) : (
  <PollResults />
)}
```

### **5. Event Handling**
```jsx
const handleVote = async () => {
  setIsLoading(true)
  try {
    await submitVote()
  } catch (err) {
    setError(err.message)
  } finally {
    setIsLoading(false)
  }
}
```

## 📁 Component Structure

```
src/
├── App.jsx                    # Main app component
├── components/
│   ├── PollWidget.jsx        # Main poll logic
│   ├── PollQuestion.jsx      # Question display
│   ├── PollOptions.jsx       # Options list
│   ├── PollResults.jsx       # Results with bars
│   ├── LoadingState.jsx      # Loading spinner
│   ├── EmptyState.jsx        # No data state
│   ├── ErrorState.jsx        # Error display
│   ├── InfoPanel.jsx         # Info sidebar
│   └── PollWidget.css        # Component styles
├── App.css                    # App layout
└── index.css                  # Global styles
```

## 🚀 How to Run

### **Option 1: Install & Run**
```bash
cd polling-widget-react

# Install dependencies
npm install

# Run dev server
npm run dev

# Open http://localhost:5173
```

### **Option 2: Build for Production**
```bash
npm run build
npm run preview
```

## 🧠 React Patterns Used

### **1. Lifting State Up**
```jsx
// State lives in parent (App.jsx)
function App() {
  const [pollData, setPollData] = useState(initial)
  
  // Pass down as props
  return <PollWidget data={pollData} onUpdate={setPollData} />
}
```

### **2. Controlled Components**
```jsx
// React controls input value
<input 
  type="radio"
  checked={isSelected}
  onChange={handleChange}
/>
```

### **3. Custom Hooks (Bonus)**
```jsx
// Could extract to custom hook
function usePoll(initialData) {
  const [data, setData] = useState(initialData)
  const [hasVoted, setHasVoted] = useState(false)
  
  const vote = (optionId) => {
    // voting logic
  }
  
  return { data, hasVoted, vote }
}
```

### **4. Component Separation**
- **Container Components** - Logic & state (PollWidget)
- **Presentational Components** - UI only (PollQuestion, PollOption)
- **State Components** - Loading, Error, Empty

## 📊 Comparison: Vanilla vs React

### **Vanilla JS (What we had)**
```javascript
class PollWidget {
  render() {
    this.container.innerHTML = `
      <div class="poll-widget">...</div>
    `
    this.attachEventListeners()
  }
}
```

### **React (What we have now)**
```jsx
function PollWidget({ pollData, onUpdate }) {
  const [selected, setSelected] = useState(null)
  
  return (
    <div className="poll-widget">
      <PollOptions onSelect={setSelected} />
    </div>
  )
}
```

## ✅ React Best Practices Followed

1. ✅ **Functional Components** - Modern React (no classes)
2. ✅ **Hooks** - useState, useEffect, useMemo
3. ✅ **Single Responsibility** - Each component does one thing
4. ✅ **Props Validation** - Could add PropTypes/TypeScript
5. ✅ **Key Props** - In lists for performance
6. ✅ **Accessibility** - ARIA labels, roles
7. ✅ **Error Boundaries** - Could add for production
8. ✅ **Code Splitting** - Ready for React.lazy()

## 🎓 Interview Tips for React

### **What to Mention**
1. "I'm using functional components with hooks"
2. "State is lifted up to the parent component"
3. "I'm using controlled components for forms"
4. "Each component has a single responsibility"
5. "I've added accessibility with ARIA attributes"

### **Questions to Ask**
1. Should I use TypeScript instead?
2. Do you want Redux for state management?
3. Should I add PropTypes validation?
4. Need unit tests with React Testing Library?
5. Want me to add error boundaries?

### **Show You Know More**
- "I could optimize with React.memo for expensive renders"
- "We could add Suspense for loading states"
- "Context API could replace prop drilling"
- "Custom hooks could extract reusable logic"

## 🔧 Possible Extensions

### **1. Add TypeScript**
```tsx
interface PollData {
  id: number
  question: string
  options: PollOption[]
}

interface PollOption {
  id: string
  text: string
  votes: number
}
```

### **2. Add Context API**
```jsx
const PollContext = createContext()

function PollProvider({ children }) {
  const [pollData, setPollData] = useState(initial)
  return (
    <PollContext.Provider value={{ pollData, setPollData }}>
      {children}
    </PollContext.Provider>
  )
}
```

### **3. Add React Query**
```jsx
const { data, isLoading, error } = useQuery('poll', fetchPoll)
```

### **4. Add Tests**
```jsx
import { render, screen, fireEvent } from '@testing-library/react'

test('selects option when clicked', () => {
  render(<PollWidget data={mockData} />)
  fireEvent.click(screen.getByText('React'))
  expect(screen.getByRole('radio', { checked: true }))
})
```

## 🎯 Time Breakdown (Interview)

**45-60 min React interview:**

- **0-5 min:** Requirements, ask about React version/patterns
- **5-15 min:** Component structure planning
- **15-35 min:** Implement main components
- **35-45 min:** Add hooks, state management
- **45-55 min:** Edge cases, loading states
- **55-60 min:** Polish, explain decisions

## 📚 Learn More

### **React Concepts Covered**
- ✅ Functional Components
- ✅ Hooks (useState, useEffect, useMemo)
- ✅ Props & State
- ✅ Event Handling
- ✅ Conditional Rendering
- ✅ Lists & Keys
- ✅ Controlled Components
- ✅ Lifting State Up
- ✅ Component Composition

### **Next Steps**
1. Add TypeScript types
2. Add unit tests (Jest + React Testing Library)
3. Add E2E tests (Cypress/Playwright)
4. Add Storybook for component documentation
5. Add Redux/Zustand for complex state
6. Add React Router for multiple polls
7. Integrate with real API

## 🔗 Related Components to Build

Try these next with React:
- ⭐ Star Rating
- 🔍 Autocomplete Search
- ♾️ Infinite Scroll
- 🎠 Image Carousel
- 📅 Date Picker
- 🌳 Tree View
- 📋 Kanban Board

---

**Built with:** React 18, Vite, Modern Hooks

**No class components!** Pure functional React ⚛️

Happy Coding! 🚀
