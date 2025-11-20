
import { forwardRef } from "react";

const styles = {
  default: "bg-neutral-900 text-white hover:opacity-90",
  secondary: "bg-neutral-200 text-black hover:opacity-90",

  // ⭐ tema biru sesuai UI dashboard kamu
  primary: "bg-blue-600 text-white hover:bg-blue-700",

  destructive: "bg-red-600 text-white hover:opacity-90",
};

const Button = forwardRef(({ className, variant = "default", ...props }, ref) => {
  return (
    <button
      ref={ref}
      className={`inline-flex items-center justify-center rounded-md px-3 py-2 text-sm font-medium ${styles[variant]} ${className ?? ""}`}
      {...props}
    />
  );
});

Button.displayName = "Button";

export default Button;
