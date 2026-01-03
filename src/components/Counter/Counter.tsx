// Import useState hook from React for managing component state
import { useState } from "react";
// Import CSS module for scoped styling
import styles from "./counter.module.css";

// Counter component: A simple interactive counter with increment, decrement, and reset functionality
// User sees: A card displaying a number that changes when clicking +, -, or Reset buttons
export default function Counter() {
  // State hook to track the current count value, initialized to 0
  // count: current value, setCount: function to update the value
  const [count, setCount] = useState<number>(0);

  return (
    // Outer container with card styling (border, padding, rounded corners)
    <section className={styles.card}>
      {/* Component title */}
      <h2>Counter Component</h2>

      {/* Display current count value in bold */}
      <p>
        Count: <b>{count}</b>
      </p>

      {/* Button row container - uses flexbox to arrange buttons horizontally */}
      <div className={styles.row}>
        {/* Decrement button: subtracts 1 from current count */}
        {/* Uses functional update (c => c-1) to ensure we work with latest value */}
        <button onClick={() => setCount((c: number) => c - 1)}>-</button>

        {/* Reset button: sets count back to 0 */}
        <button onClick={() => setCount(0)}>Reset</button>

        {/* Increment button: adds 1 to current count */}
        {/* Uses functional update (c => c+1) to ensure we work with latest value */}
        <button onClick={() => setCount((c: number) => c + 1)}>+</button>
      </div>
    </section>
  );
}
