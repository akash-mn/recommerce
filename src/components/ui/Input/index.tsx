import { InputHTMLAttributes, forwardRef } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, id, className = "", ...rest }, ref) => {
    return (
      <div className="flex flex-col gap-1.5 w-full">
        {label && (
          <label
            htmlFor={id}
            className="font-label text-label-md text-on-surface-variant"
          >
            {label}
          </label>
        )}
        <input
          ref={ref}
          id={id}
          className={`w-full rounded-input border border-outline-variant/50 bg-surface-container-lowest px-4 py-3 font-body text-body-md text-on-surface placeholder-outline input-focus focus:outline-none transition-all duration-300 ${
            error ? "border-error" : ""
          } ${className}`}
          {...rest}
        />
        {error && <p className="text-error text-label-sm font-label">{error}</p>}
      </div>
    );
  }
);
Input.displayName = "Input";
