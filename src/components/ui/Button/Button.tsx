// Import ButtonHTMLAttributes to inherit all native HTML button attributes (onClick, type, disabled, etc.)
import type { ButtonHTMLAttributes } from "react";
// Import CSS module for scoped styling
import styles from "./button.module.css";

// Define button visual variants (color schemes)
type Variant = "primary" | "secondary" | "danger";

// Define Props type that extends all native button attributes plus custom ones
type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant; // Optional style variant: primary (blue), secondary (gray), danger (red)
  fullWidth?: boolean; // Optional flag to make button stretch to full container width
};

// Button component: A reusable, styled button with different visual variants
// User sees: A clickable button with styling based on variant and optional full-width layout
export default function Button({
  variant = "primary", // Default to primary (blue) styling if not specified
  fullWidth = false, // Default to auto width based on content
  className = "", // Allow additional custom CSS classes to be passed in
  ...props // Spread remaining props (onClick, type, disabled, children, etc.)
}: Props) {
  // Build the final className string by combining multiple style classes
  const classes = [
    styles.button, // Base button styles (shared by all buttons)
    styles[variant], // Variant-specific styles (primary/secondary/danger)
    fullWidth ? styles.fullWidth : "", // Conditional full-width class
    className, // Any additional custom classes passed from parent
  ]
    .filter(Boolean) // Remove empty strings and falsy values from the array
    .join(" "); // Join all classes into a single space-separated string

  // Render the native button element with combined classes and all native props
  // Children (button text) comes from props automatically via spread operator
  return <button className={classes} {...props} />;
}
