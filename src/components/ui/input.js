import { forwardRef } from "react";

const Input = forwardRef(({ className, ...props }, ref) => {
  return (
    <input
      ref={ref}
      className={`w-full rounded-md border border-neutral-300 px-3 py-2 text-sm bg-white text-black ${className ?? ""}`}
      {...props}
    />
  );
});

Input.displayName = "Input";

export default Input;