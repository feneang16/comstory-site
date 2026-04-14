import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonVariant = "primary" | "secondary";
type ButtonSize = "sm" | "md" | "lg";

type BaseProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
};

type ButtonProps = BaseProps & ButtonHTMLAttributes<HTMLButtonElement>;

type ButtonLinkProps = BaseProps & {
  href: string;
};

const baseClass =
  "inline-flex items-center justify-center rounded-lg font-semibold transition-all duration-200";

const variantClassMap: Record<ButtonVariant, string> = {
  primary:
    "border border-blue-800 bg-blue-900 text-white hover:-translate-y-px hover:bg-blue-800 hover:shadow-[0_8px_20px_rgba(30,64,175,0.35)]",
  secondary:
    "border border-gray-300 bg-white text-gray-900 hover:-translate-y-px hover:bg-gray-100 hover:shadow-[0_8px_20px_rgba(15,23,42,0.15)]",
};

const sizeClassMap: Record<ButtonSize, string> = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-5 text-sm",
  lg: "h-12 px-6 text-base",
};

export function buttonClass({
  variant = "primary",
  size = "md",
  className,
}: Omit<BaseProps, "children">) {
  return `${baseClass} ${variantClassMap[variant]} ${sizeClassMap[size]} ${className ?? ""}`;
}

export function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button className={buttonClass({ variant, size, className })} {...props}>
      {children}
    </button>
  );
}

export function ButtonLink({
  href,
  variant = "primary",
  size = "md",
  className,
  children,
}: ButtonLinkProps) {
  return (
    <Link href={href} className={buttonClass({ variant, size, className })}>
      {children}
    </Link>
  );
}
