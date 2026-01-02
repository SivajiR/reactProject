import { useState } from "react";
import styles from "./counter.module.css";

export default function Counter() {
    const [count, setCount] = useState<number>(0);

    return (
        <section className={styles.card}>
            <h2>Counter Component</h2>
            <p>Count: <b>{count}</b></p>

            <div className={styles.row}>
                <button onClick={() => setCount((c: number) => c-1)}>-</button>
                <button onClick={() => setCount(0)}>Reset</button>
                <button onClick={() => setCount((c: number) => c+1)}>+</button>
            </div>

        </section>
    )
}