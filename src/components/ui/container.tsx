import type { ComponentPropsWithoutRef, ReactNode } from "react";

import { cn } from "@/lib/cn";

const sizes = {
  page: "max-w-page",
  measure: "max-w-measure",
  wide: "max-w-wide",
} as const;

export type ContainerSize = keyof typeof sizes;

export interface ContainerProps extends Omit<ComponentPropsWithoutRef<"div">, "className"> {
  size?: ContainerSize;
  className?: string;
  children: ReactNode;
}

/** Centered, horizontally padded content column shared by every section. */
export function Container({ size = "page", className, children, ...rest }: ContainerProps) {
  return (
    <div {...rest} className={cn("mx-auto w-full px-5 sm:px-8 lg:px-10", sizes[size], className)}>
      {children}
    </div>
  );
}
