import type { ReactElement } from "react";

interface ButtonProps {
  variant?: "primary" | "secondary";
  text: string;
  startIcon?: ReactElement;
  onClick?: () => void;
}

const variantClasses = {
  primary: "bg-purple-600 text-white",
  secondary: "bg-purple-300 text-purple-600",
};

const defaultClasses =
  "px-4 py-2 rounded-lg border-none flex gap-2 items-center cursor-pointer font-medium text-sm whitespace-nowrap";

export default function Button({
  variant,
  text,
  startIcon,
  onClick,
}: ButtonProps) {
  return (
    <>
      <button
        onClick={onClick}
        className={variantClasses[variant || "primary"] + " " + defaultClasses}
      >
        {startIcon}
        {text}
      </button>
    </>
  );
}
