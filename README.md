# React

- The library for web and native user interaction
- Built and maintained by Facebook
- Used to build single page application
- Uses virtual DOM for rendering
- Most popular frontend framework
- Huge community
- Job opportunities
- Always on way data flow

## Virtual DOM

- Light weight copy of real DOM
- Whenever state changes:
  - React updates the virtual DOM
  - Compares with the previous DOM: Diffing
  - Updates only the changed parts in the real DOM: Reconciliation
- Faster rendering
- Better performance

## JSX

- JS/HTML code

## Props

## Component

- Reusable UI block
- Functional Component and Class Component
- Stateful component: state/UI can be changed
- Stateless component: state can not be updated and UI can not be chnaged
- Hooks

## State

- Object mutable/changeable
- State is updated on user interaction, event triggers or API calls

## Hooks

- Special function
- It enables us to make functional components stateful
- Using hooks, we can implement state management in functional component

1. useState: local state management
2. useEffect: side effect
3. useRef: accessing DOM elements
4. Custom hooks

## Lifecycle methods

1. Component create: componentDidMount
2. Component update: componentDidUpdate
3. Component delete: componentWillMount

## Props drilling

## Redux

- The core concepts:

1. Store: Stores state data, only one store, to maintain single source of truth
2. Action: Function that is dispatched on user interaction, event trigger, api call (to change state)
3. Reducer: Binds store and action, stores state data, responsible for UI transition

## React Router
- Route is URL endpoint, that defines which component/page to load/show on URL match
