import type { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  variant?: "primary" | "ghost";
};

export function Button({
  children,
  variant = "primary",
  type = "button",
  style,
  ...props
}: ButtonProps) {
  const base: React.CSSProperties = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "0.5rem",
    padding: "0.75rem 1.25rem",
    borderRadius: "0.25rem",
    border: "1px solid transparent",
    fontFamily: "var(--gym-font-body)",
    fontWeight: 600,
    fontSize: "0.95rem",
    cursor: props.disabled ? "not-allowed" : "pointer",
    textDecoration: "none",
    opacity: props.disabled ? 0.6 : 1,
  };

  const variants: Record<NonNullable<ButtonProps["variant"]>, React.CSSProperties> = {
    primary: {
      background: "var(--gym-accent)",
      color: "var(--gym-accent-ink)",
    },
    ghost: {
      background: "transparent",
      color: "var(--gym-text)",
      borderColor: "var(--gym-border)",
    },
  };

  return (
    <button type={type} style={{ ...base, ...variants[variant], ...style }} {...props}>
      {children}
    </button>
  );
}
