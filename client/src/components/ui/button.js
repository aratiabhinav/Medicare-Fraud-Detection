import { jsx as _jsx } from "react/jsx-runtime";
import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";
const buttonVariants = cva("inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-semibold ring-offset-background transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 active:scale-[0.98]", {
    variants: {
        variant: {
            default: "bg-primary text-primary-foreground hover:shadow-glow hover:brightness-110",
            destructive: "bg-destructive text-destructive-foreground hover:brightness-110",
            outline: "border border-border bg-surface/70 text-foreground hover:border-primary/70 hover:bg-accent",
            secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/85",
            ghost: "text-foreground hover:bg-accent hover:text-accent-foreground",
            link: "text-primary underline-offset-4 hover:underline",
            hero: "bg-gradient-medical text-primary-foreground shadow-glow hover:-translate-y-0.5 hover:brightness-110",
            glow: "border border-primary/30 bg-primary/15 text-foreground shadow-glow hover:border-primary/60 hover:bg-primary/22",
        },
        size: {
            default: "h-11 px-5 py-2.5",
            sm: "h-9 px-4",
            lg: "h-12 px-7 text-base",
            icon: "h-11 w-11",
        },
    },
    defaultVariants: {
        variant: "default",
        size: "default",
    },
});
const Button = React.forwardRef(({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return _jsx(Comp, { className: cn(buttonVariants({ variant, size, className })), ref: ref, ...props });
});
Button.displayName = "Button";
export { Button, buttonVariants };
