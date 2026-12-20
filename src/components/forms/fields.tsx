import { forwardRef } from "react";
import { cn } from "@/lib/utils";

const control =
  "w-full border-0 border-b border-charcoal/35 bg-transparent px-0 py-3 text-[1rem] text-charcoal placeholder:text-ink-muted/70 focus:border-forest focus:outline-none focus:ring-0 aria-[invalid=true]:border-red-700";

export function Field({
  label,
  error,
  children,
  htmlFor,
  className,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
  htmlFor: string;
  className?: string;
}) {
  return (
    <div className={className}>
      <label htmlFor={htmlFor} className="label block text-ink-muted">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${htmlFor}-error`} role="alert" className="mt-1.5 text-[0.85rem] text-red-800">
          {error}
        </p>
      )}
    </div>
  );
}

export const TextInput = forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(function TextInput(
  { className, ...p },
  ref,
) {
  return <input ref={ref} className={cn(control, className)} {...p} />;
});

export const TextArea = forwardRef<HTMLTextAreaElement, React.TextareaHTMLAttributes<HTMLTextAreaElement>>(function TextArea(
  { className, ...p },
  ref,
) {
  return <textarea ref={ref} className={cn(control, "min-h-32 resize-y", className)} {...p} />;
});

export const SelectInput = forwardRef<HTMLSelectElement, React.SelectHTMLAttributes<HTMLSelectElement>>(function SelectInput(
  { className, children, ...p },
  ref,
) {
  return (
    <select ref={ref} className={cn(control, "cursor-pointer", className)} {...p}>
      {children}
    </select>
  );
});
