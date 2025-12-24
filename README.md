## 1. What is JSX, and why is it used?
---
- **`Ans:`**

**`JSX :`** JSX stands for JavaScript XML, basically it is a syntax extension for JavaScript used in React. 

It allows us to write HTML-like code directly inside JavaScript files. JSX makes code more readable and easier to understand because UI structure is written in a familiar HTML-like way.

---

## 2. What is the difference between State and Props?
---
- **`Ans:`** The difference between State and Props are given below :

| **State**                                                                  | **Props**                                                      |
| -------------------------------------------------------------------------- | -------------------------------------------------------------- |
| **1.** &nbsp; State is like a storage that is **managed within a component**.               | **1.** &nbsp; Props is a data that passed from **parent to child components**.               |
| **2.** &nbsp; **Mutable** (can be updated with `setState` or hooks).                     | **2.** &nbsp; **Immutable** (read-only inside the child).                    |
| **3.** &nbsp; State used for data that can change over time (example : user input, toggle states). | **3.** &nbsp; Props used to send fixed or controlled data down the component tree. |
| **4.** &nbsp; **Example:** Counter value, form input                                                  | **4.** &nbsp; **Example:** Title, button label                                            |

---

## 3. What is the useState hook, and how does it work?
---
- **`Ans:`**

**`useState`** is a react hook that lets us add state to a functional component. <br>

**It gives to values :**
- The current state value
- And a callback function to call the state

**Example:**
```js
import React, { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  const increaseCount = () => {
    setCount(count + 1);
  }

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={increaseCount}>Increment</button>
    </div>
  );
}

```
---

## 4. How can you share state between components in React?

---
- **`Ans:`**

We can share the state between components in React by **`Lifting State UP`**. We can move the state to the nearest common parent and pass it down as `props`. 

**Example:**
```js
// Here the common parent component holds the shared state
const Parent = () => {
  const [count, setCount] = useState(0);
  
  return (
    <div>
      <Child1 count={count} setCount={setCount} />
      <Child2 count={count} />
    </div>
  );
}

function Child1({ count, setCount }) {
  return <button onClick={() => setCount(count + 1)}>Increment</button>;
}

function Child2({ count }) {
  return <div>Count: {count}</div>;
}

```
---

## 5. How is event handling done in React?
---
- **`Ans:`**

React events are handled using camelCase syntax (example : **`onClick`**, **`onChange`**). And we pass a `function` as the event handler.

**Example:**
```js
function App() {
  function handleClick() {
    alert("Button Clicked!");
  }

  return <button onClick={handleClick}>Click Me</button>; 
}

```
---




