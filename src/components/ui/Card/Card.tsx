// Import ReactNode type to accept any valid React content as props
import type { ReactNode } from "react";
// Import CSS module for scoped styling
import styles from "./card.module.css";

// Define the component's prop types
type Props = {
  title?: string; // Optional title text displayed in the header (left side)
  children: ReactNode; // Main content displayed in the card body (required)
  right?: ReactNode; // Optional content displayed in the header (right side) - typically buttons
};

// Card component: A reusable container with optional header (title + right content) and a body
// User sees: A styled box with optional header bar and main content area
export default function Card({ title, right, children }: Props) {
  return (
    // Outer container with card styling (border, padding, rounded corners)
    <section className={styles.card}>
      {/* Conditionally render header only if title or right content exists */}
      {/* This prevents an empty header bar from appearing */}
      {(title || right) && (
        // Header bar using flexbox to position title left and right content right
        <header className={styles.header}>
          {/* Left side container for the title */}
          <div>
            {/* Only render h2 if title prop is provided */}
            {title && <h2 className={styles.title}>{title}</h2>}
          </div>
          {/* Right side container - pushed to the right by CSS justify-content: space-between */}
          {/* Typically contains buttons like "Clear", "Save", etc. */}
          {right && <div className={styles.right}>{right}</div>}
        </header>
      )}
      {/* Body section contains the main content passed as children */}
      {/* Always rendered regardless of header presence */}
      <div className={styles.body}>{children}</div>
    </section>
  );
}
