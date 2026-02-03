import { cn } from "@/lib/utils";
import React from "react";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  hoverEffect?: boolean;
}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, hoverEffect = true, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "bg-white dark:bg-neutral-900 rounded-xl border border-neutral-200 dark:border-neutral-800 p-6 shadow-sm transition-all duration-300",
          hoverEffect &&
            "hover:shadow-lg hover:border-primary/20 hover:-translate-y-1",
          className,
        )}
        {...props}
      />
    );
  },
);
Card.displayName = "Card";
