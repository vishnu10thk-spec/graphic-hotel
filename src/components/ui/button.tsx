import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-semibold tracking-[0.18em] uppercase transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d6b25e]/70 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        gold: "bg-[linear-gradient(135deg,#f6e7ad,#c59b3b_48%,#8b5d16)] text-[#120b05] shadow-[0_22px_70px_rgba(214,178,94,0.28)] hover:scale-[1.03] hover:shadow-[0_26px_90px_rgba(214,178,94,0.45)]",
        glass:
          "border border-[#d6b25e]/35 bg-white/[0.04] text-[#f7edd1] backdrop-blur-2xl hover:border-[#f6e7ad]/70 hover:bg-white/[0.08]",
        ghost:
          "text-[#f7edd1] hover:bg-white/[0.06] hover:text-[#f6e7ad]",
      },
      size: {
        default: "h-12 px-7",
        lg: "h-14 px-9 text-[0.8rem]",
        icon: "size-11",
      },
    },
    defaultVariants: {
      variant: "gold",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";

    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
