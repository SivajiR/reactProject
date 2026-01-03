// Import InputHTMLAttributes to inherit all native HTML input attributes (type, placeholder, value, onChange, etc.)
import type { InputHTMLAttributes } from "react";
// Import CSS module for scoped styling
import styles from "./input.module.css";

// Define Props type that extends all native input attributes plus custom ones
type Props = InputHTMLAttributes<HTMLInputElement> & {
  label?: string; // Optional label text displayed above the input field
  hint?: string; // Optional helper text displayed below input (for guidance)
  error?: string; // Optional error message displayed below input (replaces hint when present)
};

// Input component: A reusable text input with optional label, hint, and error message
// User sees: A labeled input field with helpful text or error feedback below it
export default function Input({
  label,
  hint,
  error,
  className = "",
  ...props
}: Props) {
  return (
    // Wrapper label element - makes entire area clickable to focus the input
    <label className={styles.wrapper}>
      {/* Conditionally render label text above input if provided */}
      {label && <span className={styles.label}>{label}</span>}

      {/* The actual input field with merged styles and all native HTML input props */}
      {/* ...props spreads all remaining props (value, onChange, placeholder, type, etc.) */}
      <input className={`${styles.input} ${className}`} {...props} />

      {/* Conditional rendering for feedback text below input */}
      {/* Priority: error message (red) > hint text (gray) > nothing */}
      {error ? (
        // Show error message in red if error prop exists
        <span className={styles.error}>{error}</span>
      ) : hint ? (
        // Show hint text in gray if no error and hint exists
        <span className={styles.hint}>{hint}</span>
      ) : null}
    </label>
  );
}
