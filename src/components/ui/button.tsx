import * as React from "react";
import { Slot } from "@radix-ui/react-slot"; // We don't have radix installed, so I'll implement a simple button
import { cva, type VariantProps } from "class-variance-authority"; // I don't have cva installed either.

// I will implement a simple Button component without extra dependencies for now to keep it lightweight
// unless I install them. The user asked for "Shadcn/ui (Mobile optimized)".
// Shadcn usually requires `class-variance-authority`, `clsx`, `tailwind-merge`.
// I installed clsx and tailwind-merge. I will install class-variance-authority to make it easier.

import { cn } from "@/lib/utils";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "outline" | "ghost" | "link" | "neon";
  size?: "default" | "sm" | "lg" | "icon";
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "default", ...props }, ref) => {
    const variants = {
      default: "bg-white text-black hover:bg-gray-200",
      outline: "border border-input bg-transparent hover:bg-accent hover:text-accent-foreground",
      ghost: "hover:bg-accent hover:text-accent-foreground",
      link: "text-primary underline-offset-4 hover:underline",
      neon: "bg-neon-green text-black font-bold hover:opacity-90 shadow-[0_0_15px_rgba(204,255,0,0.4)]",
    };

    const sizes = {
      default: "h-12 px-4 py-2",
      sm: "h-9 rounded-md px-3",
      lg: "h-14 rounded-md px-8",
      icon: "h-10 w-10",
    };

    return (
      <button
        className={cn(
          "inline-flex items-center justify-center rounded-xl text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
          variants[variant],
          sizes[size],
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button };
