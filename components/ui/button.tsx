import { ButtonHTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";
export const Button = forwardRef<
  HTMLButtonElement,
  ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "dark" | "lime" | "outline" }
>(({ className, variant = "dark", ...props }, ref) => (
  <button
    ref={ref}
    className={cn(
      "inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 text-sm font-bold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15211d] disabled:opacity-50",
      variant === "dark" && "bg-[#15211d] text-white hover:bg-[#314139]",
      variant === "lime" && "bg-[#d8fa63] text-[#15211d] hover:bg-[#c9ec52]",
      variant === "outline" && "border border-[#15211d] bg-transparent hover:bg-[#15211d] hover:text-white",
      className,
    )}
    {...props}
  />
));
Button.displayName = "Button";
