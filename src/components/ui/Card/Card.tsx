import type { ReactNode } from "react";
import styles from "./card.module.css";

type Props = {
  title?: string;
  children: ReactNode;
  right?: ReactNode;
};

export default function Card({ title, right, children }: Props) {
  return (
    <section className={styles.card}>
      {(title || right) && (
        <header className={styles.header}>
          <div>
            {title && <h2 className={styles.title}>{title}</h2>}
          </div>
          {right && <div className={styles.right}>{right}</div>}
        </header>
      )}
      <div className={styles.body}>{children}</div>
    </section>
  );
}
