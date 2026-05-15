# UI/Styling Technologies - Interview Preparation

## Table of Contents
1. [CSS-in-JS vs Traditional CSS](#css-in-js-vs-traditional-css)
2. [Flexbox vs Grid](#flexbox-vs-grid)
3. [CSS Specificity and Cascade](#css-specificity-and-cascade)
4. [CSS Custom Properties](#css-custom-properties)
5. [Responsive Design](#responsive-design)
6. [CSS Preprocessors](#css-preprocessors)
7. [CSS Methodologies](#css-methodologies)
8. [Modern CSS Features](#modern-css-features)
9. [Animation and Transitions](#animation-and-transitions)
10. [CSS Performance](#css-performance)

---

## CSS-in-JS vs Traditional CSS

### Question: Explain CSS-in-JS vs traditional CSS. What are pros and cons?

**Answer:**

### CSS-in-JS

**Libraries:** styled-components, Emotion, JSS, Linaria

```javascript
// styled-components
import styled from 'styled-components';

const Button = styled.button`
  background: ${props => props.primary ? 'blue' : 'gray'};
  color: white;
  padding: 10px 20px;
  border-radius: 4px;
  
  &:hover {
    opacity: 0.8;
  }
  
  @media (max-width: 768px) {
    padding: 8px 16px;
  }
`;

// Usage
<Button primary>Click me</Button>

// Emotion
import { css } from '@emotion/react';

const buttonStyle = css`
  background: blue;
  color: white;
`;

<button css={buttonStyle}>Click me</button>
```

**Pros:**
- ✅ Scoped styles (no naming conflicts)
- ✅ Dynamic styling based on props
- ✅ Co-location with components
- ✅ Type safety with TypeScript
- ✅ Dead code elimination
- ✅ Automatic vendor prefixing
- ✅ Critical CSS extraction
- ✅ No class name bugs

**Cons:**
- ❌ Runtime overhead (style injection)
- ❌ Larger JavaScript bundle
- ❌ Learning curve
- ❌ Debugging can be harder
- ❌ SSR complexity
- ❌ Styles not cached separately
- ❌ IDE support varies

### Traditional CSS/SCSS

```css
/* styles.css */
.button {
  background: gray;
  color: white;
  padding: 10px 20px;
  border-radius: 4px;
}

.button:hover {
  opacity: 0.8;
}

.button--primary {
  background: blue;
}

@media (max-width: 768px) {
  .button {
    padding: 8px 16px;
  }
}
```

```javascript
import './styles.css';

<button className="button button--primary">Click me</button>
```

**Pros:**
- ✅ No JavaScript dependency
- ✅ Better performance (cached separately)
- ✅ Familiar syntax
- ✅ Excellent IDE support
- ✅ Smaller bundle size
- ✅ Can be loaded progressively
- ✅ Works with any framework

**Cons:**
- ❌ Global scope (naming conflicts)
- ❌ Manual naming conventions (BEM, SMACSS)
- ❌ Harder to make dynamic
- ❌ Dead styles harder to identify
- ❌ No type safety
- ❌ Vendor prefixing manual

### CSS Modules (Middle Ground)

```css
/* Button.module.css */
.button {
  background: gray;
  color: white;
}

.primary {
  background: blue;
}
```

```javascript
import styles from './Button.module.css';

<button className={`${styles.button} ${styles.primary}`}>
  Click me
</button>

// Or with classnames library
import classNames from 'classnames';

<button className={classNames(styles.button, {
  [styles.primary]: isPrimary
})}>
  Click me
</button>
```

**Pros:**
- ✅ Scoped styles (hashed class names)
- ✅ Traditional CSS syntax
- ✅ No runtime overhead
- ✅ Works with preprocessors

**Cons:**
- ❌ Still need to import styles
- ❌ Composing styles more verbose
- ❌ Dynamic styling harder

### Comparison Table

| Feature | CSS-in-JS | CSS Modules | Traditional CSS |
|---------|-----------|-------------|-----------------|
| Scope | Component | Component | Global |
| Dynamic styles | Excellent | Limited | Poor |
| Performance | Good | Excellent | Excellent |
| Bundle size | Larger | Smaller | Smallest |
| Type safety | Yes | Partial | No |
| Learning curve | Steep | Moderate | Gentle |
| SSR | Complex | Simple | Simple |

### When to Use

**CSS-in-JS:**
- Component libraries
- Highly dynamic styling needs
- TypeScript projects
- No designer CSS files

**CSS Modules:**
- Balanced approach
- Existing CSS codebase
- Need scoping without runtime

**Traditional CSS:**
- Simple projects
- Performance-critical apps
- Existing CSS expertise
- Static sites

---

## Flexbox vs Grid

### Question: What is Flexbox and when would you use it over Grid?

**Answer:**

### Flexbox

**One-dimensional layout** - arranges items in a row OR column.

```css
.container {
  display: flex;
  flex-direction: row; /* or column */
  justify-content: center; /* main axis */
  align-items: center; /* cross axis */
  gap: 10px;
}

.item {
  flex: 1; /* flex-grow flex-shrink flex-basis */
}
```

**Properties:**

**Container:**
- `flex-direction`: row | column | row-reverse | column-reverse
- `justify-content`: flex-start | center | space-between | space-around | space-evenly
- `align-items`: stretch | flex-start | center | flex-end | baseline
- `flex-wrap`: nowrap | wrap | wrap-reverse
- `gap`: spacing between items

**Items:**
- `flex-grow`: growth factor
- `flex-shrink`: shrink factor
- `flex-basis`: initial size
- `flex`: shorthand (grow shrink basis)
- `align-self`: override align-items
- `order`: visual order

**Use Cases:**
- Navigation bars
- Card layouts (one direction)
- Centering items
- Equal-height columns
- Space distribution
- Form layouts

**Examples:**

```css
/* Navigation bar */
.nav {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

/* Center content */
.center {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
}

/* Equal-width cards */
.cards {
  display: flex;
  gap: 20px;
}

.card {
  flex: 1; /* All cards equal width */
}

/* Holy Grail Layout */
.container {
  display: flex;
  min-height: 100vh;
  flex-direction: column;
}

.main {
  display: flex;
  flex: 1;
}

.sidebar {
  flex: 0 0 200px;
}

.content {
  flex: 1;
}
```

### CSS Grid

**Two-dimensional layout** - arranges items in rows AND columns simultaneously.

```css
.container {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-template-rows: auto;
  gap: 20px;
}

.item {
  grid-column: span 2; /* spans 2 columns */
}
```

**Properties:**

**Container:**
- `grid-template-columns`: column sizes
- `grid-template-rows`: row sizes
- `grid-template-areas`: named areas
- `gap`: row-gap and column-gap
- `justify-items`: horizontal alignment
- `align-items`: vertical alignment
- `justify-content`: grid horizontal alignment
- `align-content`: grid vertical alignment

**Items:**
- `grid-column`: start / end
- `grid-row`: start / end
- `grid-area`: named area
- `justify-self`: override justify-items
- `align-self`: override align-items

**Use Cases:**
- Page layouts
- Complex grids
- Magazine-style layouts
- Dashboard layouts
- Overlapping elements
- Responsive designs

**Examples:**

```css
/* Basic grid */
.grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

/* Responsive grid */
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
}

/* Named areas */
.layout {
  display: grid;
  grid-template-areas:
    "header header header"
    "sidebar content content"
    "footer footer footer";
  grid-template-columns: 200px 1fr 1fr;
  gap: 10px;
}

.header { grid-area: header; }
.sidebar { grid-area: sidebar; }
.content { grid-area: content; }
.footer { grid-area: footer; }

/* Spanning items */
.featured {
  grid-column: 1 / 3; /* spans columns 1-2 */
  grid-row: 1 / 3; /* spans rows 1-2 */
}

/* Magazine layout */
.magazine {
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  gap: 20px;
}

.hero {
  grid-column: 1 / 13;
  grid-row: 1 / 3;
}

.article1 {
  grid-column: 1 / 7;
  grid-row: 3 / 5;
}

.article2 {
  grid-column: 7 / 13;
  grid-row: 3 / 5;
}
```

### Flexbox vs Grid Comparison

| Feature | Flexbox | Grid |
|---------|---------|------|
| Dimensions | 1D (row or column) | 2D (rows and columns) |
| Content-first | Yes | No |
| Layout-first | No | Yes |
| Alignment | Excellent | Excellent |
| Item order | Can change | Can change |
| Nested layouts | Often needed | Less needed |
| Browser support | Excellent | Very good |
| Best for | Components | Page layouts |

### Combining Flexbox and Grid

```css
/* Grid for overall layout */
.page {
  display: grid;
  grid-template-areas:
    "header"
    "main"
    "footer";
  min-height: 100vh;
}

/* Flexbox for header */
.header {
  grid-area: header;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

/* Grid for main content */
.main {
  grid-area: main;
  display: grid;
  grid-template-columns: 250px 1fr;
  gap: 20px;
}

/* Flexbox for cards */
.cards {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
}

.card {
  flex: 1 1 300px;
  display: flex;
  flex-direction: column;
}
```

### Decision Tree

**Use Flexbox when:**
- Layout is in one direction
- Content size determines layout
- Need to space items evenly
- Building components (buttons, navs)
- Centering items
- Order of items matters

**Use Grid when:**
- Layout is in two dimensions
- Layout structure is predetermined
- Building page layouts
- Need precise placement
- Items overlap
- Complex responsive patterns

---

## CSS Specificity and Cascade

### Question: Explain CSS specificity and cascade.

**Answer:**

### Specificity

Specificity determines which CSS rule applies when multiple rules target the same element.

**Calculation (A, B, C, D):**
- **A**: Inline styles (`style=""`) = 1000
- **B**: IDs (`#id`) = 100
- **C**: Classes (`.class`), attributes (`[type="text"]`), pseudo-classes (`:hover`) = 10
- **D**: Elements (`div`, `p`), pseudo-elements (`::before`) = 1

**Examples:**

```css
/* (0, 0, 0, 1) = 1 */
p { color: red; }

/* (0, 0, 1, 0) = 10 */
.text { color: blue; }

/* (0, 0, 1, 1) = 11 */
p.text { color: green; }

/* (0, 1, 0, 0) = 100 */
#title { color: yellow; }

/* (0, 1, 1, 1) = 111 */
#title.text p { color: purple; }

/* (1, 0, 0, 0) = 1000 */
<p style="color: orange;">Text</p>
```

**Calculation Examples:**

```css
/* (0, 0, 1, 3) = 13 */
div ul li.active { }

/* (0, 1, 2, 1) = 121 */
#nav .menu li { }

/* (0, 0, 2, 0) = 20 */
.header .nav { }

/* (0, 2, 1, 2) = 212 */
#main #content .text p { }
```

### Important Rule

`!important` overrides specificity (avoid using).

```css
p { color: red !important; }
#text { color: blue; } /* red wins because of !important */

/* Only way to override !important is with another !important */
p { color: green !important; } /* Last !important wins */
```

### Cascade Order

When specificity is equal, the last rule wins.

```css
/* These have equal specificity */
.button { color: red; }
.button { color: blue; } /* Blue wins (last declared) */
```

**Cascade Priority (top to bottom):**

1. **Origin and importance:**
   - User agent (browser) !important
   - User !important
   - Author (your code) !important
   - Author
   - User
   - User agent

2. **Specificity** (higher wins)

3. **Source order** (last wins)

### Inheritance

Some properties inherit from parent elements.

**Inherited properties:**
- Text: `color`, `font-family`, `font-size`, `line-height`
- Lists: `list-style`
- Cursor: `cursor`

**Non-inherited properties:**
- Box model: `margin`, `padding`, `border`
- Layout: `display`, `position`, `width`, `height`
- Background: `background-*`

```css
/* Inherited */
body {
  color: black; /* All text elements inherit this */
  font-family: Arial;
}

/* Not inherited */
div {
  margin: 10px; /* Child divs don't inherit margin */
}

/* Force inheritance */
button {
  font-family: inherit; /* Inherit from parent */
}

/* Reset inheritance */
p {
  color: initial; /* Reset to initial value */
}
```

### Special Keywords

```css
.element {
  /* inherit - use parent's value */
  color: inherit;
  
  /* initial - use CSS default */
  display: initial;
  
  /* unset - inherit if inherited property, else initial */
  margin: unset;
  
  /* revert - use user agent style */
  color: revert;
}
```

### Practical Tips

```css
/* ❌ Bad - too specific */
body div.container ul li.item a.link { }

/* ✅ Good - minimal specificity */
.link { }

/* ❌ Bad - overusing IDs */
#header #nav #menu { }

/* ✅ Good - use classes */
.header-nav-menu { }

/* ❌ Bad - !important overuse */
.text { color: red !important; }

/* ✅ Good - increase specificity naturally */
.container .text { color: red; }

/* ✅ Good - use specific selectors */
.button--primary { }
.card__title { }
```

### Debugging Specificity

```css
/* Chrome DevTools shows specificity */
/* Hover over selector to see (0,1,2,1) notation */

/* Use specificity calculator */
/* https://specificity.keegan.st/ */

/* Use :where() to reduce specificity to 0 */
:where(.button) { } /* (0, 0, 0, 0) */
.text { } /* (0, 0, 1, 0) - wins even though declared first */

/* Use :is() or :where() for grouping */
:is(h1, h2, h3) { margin: 0; }
/* Same as */
h1, h2, h3 { margin: 0; }
```

---

## CSS Custom Properties

### Question: What are CSS custom properties (variables) and their advantages?

**Answer:**

CSS custom properties (CSS variables) allow storing and reusing values throughout stylesheets.

### Basic Syntax

```css
:root {
  --primary-color: #007bff;
  --secondary-color: #6c757d;
  --spacing: 1rem;
  --border-radius: 4px;
}

.button {
  background: var(--primary-color);
  padding: var(--spacing);
  border-radius: var(--border-radius);
}

/* Fallback value */
.text {
  color: var(--text-color, black);
}
```

### Scoping

```css
:root {
  --color: blue; /* Global */
}

.component {
  --color: red; /* Local to .component */
}

.component .child {
  color: var(--color); /* Uses red */
}

.other {
  color: var(--color); /* Uses blue */
}
```

### Dynamic Updates with JavaScript

```javascript
// Get value
const root = document.documentElement;
const primaryColor = getComputedStyle(root)
  .getPropertyValue('--primary-color');

// Set value
root.style.setProperty('--primary-color', '#ff0000');

// React example
function ThemeToggle() {
  const setTheme = (theme) => {
    if (theme === 'dark') {
      document.documentElement.style.setProperty('--bg-color', '#000');
      document.documentElement.style.setProperty('--text-color', '#fff');
    } else {
      document.documentElement.style.setProperty('--bg-color', '#fff');
      document.documentElement.style.setProperty('--text-color', '#000');
    }
  };
  
  return (
    <button onClick={() => setTheme('dark')}>Dark Mode</button>
  );
}
```

### Use Cases

#### 1. Theming

```css
:root {
  --primary: #007bff;
  --secondary: #6c757d;
  --success: #28a745;
  --danger: #dc3545;
  --warning: #ffc107;
  --info: #17a2b8;
}

[data-theme="dark"] {
  --primary: #0d6efd;
  --background: #000;
  --text: #fff;
}

[data-theme="light"] {
  --primary: #007bff;
  --background: #fff;
  --text: #000;
}

body {
  background: var(--background);
  color: var(--text);
}
```

#### 2. Responsive Design

```css
:root {
  --container-width: 1200px;
  --spacing: 2rem;
}

@media (max-width: 768px) {
  :root {
    --container-width: 100%;
    --spacing: 1rem;
  }
}

.container {
  max-width: var(--container-width);
  padding: var(--spacing);
}
```

#### 3. Component Variations

```css
.button {
  --button-bg: var(--primary);
  --button-color: white;
  --button-padding: 10px 20px;
  
  background: var(--button-bg);
  color: var(--button-color);
  padding: var(--button-padding);
}

.button--large {
  --button-padding: 15px 30px;
}

.button--danger {
  --button-bg: var(--danger);
}
```

#### 4. Calculations

```css
:root {
  --base-spacing: 8px;
}

.spacing-1 { margin: calc(var(--base-spacing) * 1); }
.spacing-2 { margin: calc(var(--base-spacing) * 2); }
.spacing-3 { margin: calc(var(--base-spacing) * 3); }
```

#### 5. Animation

```css
.box {
  --rotation: 0deg;
  transform: rotate(var(--rotation));
  transition: transform 0.3s;
}

.box:hover {
  --rotation: 180deg;
}
```

### Advantages

1. **Dynamic updates**: Change with JavaScript
2. **Inheritance**: Follow CSS cascade
3. **Scoping**: Component-level overrides
4. **Calculations**: Use with calc()
5. **No build step**: Native CSS feature
6. **Maintainability**: Single source of truth
7. **Theming**: Easy theme switching

### Limitations

```css
/* ❌ Can't use in media queries */
@media (max-width: var(--breakpoint)) { }

/* ❌ Can't use in selectors */
.class-var(--name) { }

/* ❌ Can't concatenate strings */
--path: 'assets/';
background: url(var(--path)image.jpg); /* Doesn't work */

/* ✅ Workaround */
--image: url('assets/image.jpg');
background: var(--image);
```

### Real-World Example

```css
:root {
  /* Colors */
  --color-primary: #007bff;
  --color-secondary: #6c757d;
  --color-success: #28a745;
  --color-danger: #dc3545;
  
  /* Spacing scale */
  --space-xs: 0.25rem;
  --space-sm: 0.5rem;
  --space-md: 1rem;
  --space-lg: 2rem;
  --space-xl: 4rem;
  
  /* Typography */
  --font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  --font-size-sm: 0.875rem;
  --font-size-base: 1rem;
  --font-size-lg: 1.25rem;
  --font-size-xl: 1.5rem;
  
  /* Border radius */
  --radius-sm: 0.25rem;
  --radius-md: 0.5rem;
  --radius-lg: 1rem;
  
  /* Shadows */
  --shadow-sm: 0 1px 2px rgba(0,0,0,0.05);
  --shadow-md: 0 4px 6px rgba(0,0,0,0.1);
  --shadow-lg: 0 10px 15px rgba(0,0,0,0.1);
  
  /* Z-index scale */
  --z-dropdown: 1000;
  --z-modal: 2000;
  --z-tooltip: 3000;
}

.button {
  font-family: var(--font-family);
  font-size: var(--font-size-base);
  padding: var(--space-sm) var(--space-md);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-sm);
}
```

---

## Responsive Design

### Question: Explain responsive design approaches: Mobile-first vs Desktop-first.

**Answer:**

### Mobile-First

Start with mobile styles, add complexity for larger screens using `min-width` media queries.

```css
/* Base styles - Mobile (0-768px) */
.container {
  width: 100%;
  padding: 1rem;
}

.grid {
  display: block;
}

/* Tablet (768px+) */
@media (min-width: 768px) {
  .container {
    padding: 2rem;
  }
  
  .grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
  }
}

/* Desktop (1024px+) */
@media (min-width: 1024px) {
  .container {
    max-width: 1200px;
    margin: 0 auto;
  }
  
  .grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

/* Large Desktop (1440px+) */
@media (min-width: 1440px) {
  .grid {
    grid-template-columns: repeat(4, 1fr);
  }
}
```

**Benefits:**
- ✅ Progressive enhancement
- ✅ Better mobile performance (less CSS to override)
- ✅ Forces prioritization of content
- ✅ Smaller mobile bundle
- ✅ Future-proof (mobile traffic increasing)

### Desktop-First

Start with desktop styles, simplify for smaller screens using `max-width` media queries.

```css
/* Base styles - Desktop */
.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
}

.grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 2rem;
}

/* Laptop (1024px and below) */
@media (max-width: 1024px) {
  .grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

/* Tablet (768px and below) */
@media (max-width: 768px) {
  .container {
    padding: 1rem;
  }
  
  .grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 1rem;
  }
}

/* Mobile (480px and below) */
@media (max-width: 480px) {
  .grid {
    display: block;
  }
}
```

**Drawbacks:**
- ❌ More CSS overrides for mobile
- ❌ Larger mobile bundle
- ❌ Can lead to bloated mobile styles

### Common Breakpoints

```css
/* Standard breakpoints */
--breakpoint-xs: 0;      /* Extra small devices */
--breakpoint-sm: 576px;  /* Small devices (phones) */
--breakpoint-md: 768px;  /* Medium devices (tablets) */
--breakpoint-lg: 992px;  /* Large devices (desktops) */
--breakpoint-xl: 1200px; /* Extra large devices */
--breakpoint-xxl: 1400px; /* Extra extra large */

/* Mobile-first media queries */
@media (min-width: 576px) { }  /* sm and up */
@media (min-width: 768px) { }  /* md and up */
@media (min-width: 992px) { }  /* lg and up */
@media (min-width: 1200px) { } /* xl and up */
```

### Responsive Techniques

#### 1. Fluid Typography

```css
/* Using clamp() */
h1 {
  font-size: clamp(1.5rem, 5vw, 3rem);
  /* min: 1.5rem, preferred: 5vw, max: 3rem */
}

/* Using calc() */
body {
  font-size: calc(16px + 0.5vw);
}

/* Using CSS variables */
:root {
  --font-size-base: clamp(1rem, 2.5vw, 1.25rem);
}
```

#### 2. Fluid Spacing

```css
.section {
  padding: clamp(2rem, 5vw, 5rem) 0;
}

.container {
  padding: clamp(1rem, 3vw, 3rem);
}
```

#### 3. Responsive Images

```css
/* Fluid images */
img {
  max-width: 100%;
  height: auto;
}

/* Art direction */
<picture>
  <source media="(min-width: 1024px)" srcset="large.jpg">
  <source media="(min-width: 768px)" srcset="medium.jpg">
  <img src="small.jpg" alt="Description">
</picture>

/* Srcset for resolution */
<img
  srcset="image-320w.jpg 320w,
          image-640w.jpg 640w,
          image-1280w.jpg 1280w"
  sizes="(max-width: 640px) 100vw,
         (max-width: 1024px) 50vw,
         33vw"
  src="image-640w.jpg"
  alt="Description"
>
```

#### 4. Container Queries

```css
.card-container {
  container-type: inline-size;
  container-name: card;
}

.card {
  display: block;
}

/* When container is > 400px */
@container card (min-width: 400px) {
  .card {
    display: flex;
  }
}
```

#### 5. Responsive Grid

```css
/* Auto-fit - creates as many columns as fit */
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1rem;
}

/* Auto-fill - creates empty columns */
.grid {
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
}
```

### Viewport Meta Tag

```html
<!-- Essential for responsive design -->
<meta name="viewport" content="width=device-width, initial-scale=1">

<!-- Disable zoom (not recommended) -->
<meta name="viewport" content="width=device-width, initial-scale=1, user-scalable=no">
```

### Testing Responsive Design

```javascript
// JavaScript for responsive behavior
function handleResize() {
  if (window.innerWidth < 768) {
    // Mobile behavior
  } else {
    // Desktop behavior
  }
}

window.addEventListener('resize', handleResize);

// Use matchMedia
const mediaQuery = window.matchMedia('(min-width: 768px)');

function handleMediaChange(e) {
  if (e.matches) {
    // Desktop
  } else {
    // Mobile
  }
}

mediaQuery.addListener(handleMediaChange);
handleMediaChange(mediaQuery); // Initial check
```

### Best Practices

```css
/* ✅ Use relative units */
.element {
  padding: 1rem; /* Not 16px */
  width: 50%; /* Not 500px */
}

/* ✅ Touch-friendly tap targets (44x44px minimum) */
.button {
  min-height: 44px;
  min-width: 44px;
}

/* ✅ Readable line length */
.text {
  max-width: 65ch; /* 65 characters */
}

/* ✅ Accessible font sizes */
body {
  font-size: clamp(1rem, 2vw, 1.25rem);
  /* Minimum 16px for accessibility */
}

/* ❌ Don't rely on hover for mobile */
.menu:hover .submenu { display: block; }

/* ✅ Use click/tap events */
.menu.active .submenu { display: block; }
```

---

## Additional Resources

- [CSS Tricks](https://css-tricks.com/)
- [MDN CSS Documentation](https://developer.mozilla.org/en-US/docs/Web/CSS)
- [Can I Use](https://caniuse.com/)
- [Flexbox Froggy](https://flexboxfroggy.com/)
- [Grid Garden](https://cssgridgarden.com/)
- [CSS Specificity Calculator](https://specificity.keegan.st/)
