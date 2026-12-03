import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

import { cn } from "@/lib/cn";

const variants = {
  primary: "bg-ink text-page hover:bg-accent hover:text-on-accent",
  secondary: "border border-line-strong text-ink hover:border-ink hover:bg-sunken",
  ghost: "text-ink-muted hover:bg-sunken hover:text-ink",
} as const;

const sizes = {
  sm: "h-9 px-3",
  md: "h-11 px-5",
} as const;

interface ButtonOwnProps {
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
  className?: string;
  children?: ReactNode;
}

type ButtonAsButtonProps = ButtonOwnProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof ButtonOwnProps> & {
    href?: undefined;
  };

type ButtonAsAnchorProps = ButtonOwnProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof ButtonOwnProps> & {
    href: string;
  };

export type ButtonProps = ButtonAsButtonProps | ButtonAsAnchorProps;

/**
 * Shared action styling. Passing `href` renders an anchor, otherwise a button.
 */
export function Button(props: ButtonProps) {
  const classes = cn(
    "inline-flex select-none items-center justify-center gap-2 rounded-sm text-body-sm font-medium tracking-tight transition-colors duration-150 ease-out-soft disabled:pointer-events-none disabled:opacity-50",
    variants[props.variant ?? "primary"],
    sizes[props.size ?? "md"],
    props.className,
  );

  if (props.href !== undefined) {
    // The union has already been narrowed to the anchor variant.
    const anchorProps = props as ButtonAsAnchorProps;

    return (
      <a {...anchorProps} className={classes}>
        {anchorProps.children}
      </a>
    );
  }

  // The union has already been narrowed to the button variant.
  const buttonProps = props as ButtonAsButtonProps;

  return (
    <button {...buttonProps} type={buttonProps.type ?? "button"} className={classes}>
      {buttonProps.children}
    </button>
  );
}
