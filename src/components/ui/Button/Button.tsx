import type { ButtonHTMLAttributes } from "react";
import styles from "./button.module.css";

type Variant = "primary" | "secondary"| "danger";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
    variant?: Variant;
    fullWidth?: boolean;
}

export default function Button({
    variant = "primary",
    fullWidth = false,
    className = '',
    ...props
}: Props) {
    const classes = [
        styles.button,
        styles[variant],
        fullWidth ? styles.fullWidth : '',
        className
    ]
    .filter(Boolean)
    .join(" ")

    return <button className={classes} {...props} />;
}