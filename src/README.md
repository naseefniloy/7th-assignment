1. What is JSX, and why is it used?
JSX (JavaScript XML) is a syntax extension for JavaScript that allows you to write HTML-like code within JavaScript. It's used with React to describe what the UI should look like.

Key Points:
* Not a template language: JSX gets compiled to regular JavaScript function calls (React.createElement())

* JavaScript power: You can embed JavaScript expressions within JSX using curly braces {}

* Component structure: Makes component code more readable and intuitive

Why use JSX?
* Readability: More intuitive than plain React.createElement calls

* Developer experience: Familiar HTML-like syntax

* Type safety: Better error messages and tooling support

* Performance: Compiles to optimized JavaScript

2. What is the difference between State and Props?
Props (Properties)
* Immutable: Passed from parent to child components (read-only)

* External control: Determined by parent component

* Function parameters: Like function arguments in JavaScript

State
* Mutable: Managed within the component itself

* Internal control: Component-specific data that can change over time

* Reactive: Changes trigger component re-renders

3. What is the useState hook, and how does it work?
useState is a React Hook that allows functional components to manage state.

How it works:
* Initialization: Called once when component mounts

* Returns array: Current state value + function to update it

* Re-renders: Calling setState triggers component re-render

* Functional updates: Can pass function to setState for previous state

4. How can you share state between components in React?
1. Lifting State Up
Move state to the closest common ancestor.
2. Context API
For deeply nested components or global state.
3. State Management Libraries
Redux: Predictable state container
Zustand: Minimal state management
Recoil: Facebook's experimental state management
4. Component Composition
Pass components as props to share state.

5. How is event handling done in React?
* Basic Event Handling
* Common Events
* Passing Parameters
* Synthetic Events
* compatibility
* Event Pooling
