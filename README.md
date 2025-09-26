# CS — Ticket System (Vite + React + Tailwind)

## Quick start

1. Install dependencies
```bash
npm install
```

2. Start dev server
```bash
npm run dev
```

3. Build
```bash
npm run build
```

---

## What's included
- React + Vite
- TailwindCSS
- React-Toastify for notifications
- A sample `tickets.json` with multiple tickets
- Components: Navbar, Banner, TicketCard, TaskStatus, Footer

---

## Questions & Answers

### 1. What is JSX, and why is it used?
JSX is a syntax extension for JavaScript that looks like HTML. It's used in React to describe the UI structure in a declarative way, combining markup with JavaScript expressions. The React tooling compiles JSX into `React.createElement` calls.

### 2. What is the difference between State and Props?
- **State** is internal to a component and can change over time (managed with hooks like `useState`).
- **Props** are read-only inputs passed from parent to child components.

### 3. What is the useState hook, and how does it work?
`useState` is a React hook that returns a state variable and a setter function. Example:
```js
const [count, setCount] = useState(0)
```
Calling `setCount` updates the state and causes the component to re-render.

### 4. How can you share state between components in React?
The common ways are:
- Lift state up to the nearest common parent and pass via props.
- Use Context API for global-ish state.
- Use external state managers like Redux, Zustand, or MobX.

### 5. How is event handling done in React?
React uses camelCase event handlers (e.g., `onClick`, `onChange`). You pass functions (not strings) as handlers:
```jsx
<button onClick={() => console.log('clicked')}>Click</button>
```

---