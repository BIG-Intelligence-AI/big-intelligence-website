"use client";

import { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  variant?: "primary" | "secondary";
  size?: "default" | "small";
  href?: string;
  onClick?: () => void;
  className?: string;
}

export default function Button({
  children,
  variant = "primary",
  size = "default",
  href,
  onClick,
  className = "",
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center font-body font-medium transition-all duration-300 rounded";

  const variants = {
    primary:
      "bg-accent-teal text-bg-primary hover:brightness-110 teal-pulse",
    secondary:
      "border border-accent-teal text-accent-teal bg-transparent hover:bg-accent-teal/10",
  };

  const sizes = {
    default: "px-8 py-3 text-base",
    small: "px-5 py-2 text-sm",
  };

  const classes = `${base} ${variants[variant]} ${sizes[size]} ${className}`;

  if (href) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    );
  }

  return (
    <button onClick={onClick} className={classes}>
      {children}
    </button>
  );
}
