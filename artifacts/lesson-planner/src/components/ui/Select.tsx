import React from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  options: string[];
  placeholder?: string;
}

export function Select({ label, options, placeholder = "Select an option", className, ...props }: SelectProps) {
  return (
    <div className="w-full flex flex-col space-y-2">
      {label && (
        <label className="text-sm font-semibold text-foreground/80 ml-1">
          {label}
        </label>
      )}
      <div className="relative group">
        <select
          className={cn(
            "w-full appearance-none bg-white border-2 border-border text-foreground px-4 py-3 rounded-xl",
            "focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10",
            "hover:border-primary/50 transition-all duration-200 cursor-pointer",
            "disabled:opacity-50 disabled:cursor-not-allowed",
            !props.value && "text-muted-foreground",
            className
          )}
          {...props}
        >
          <option value="" disabled hidden>
            {placeholder}
          </option>
          {options.map((opt) => (
            <option key={opt} value={opt} className="text-foreground">
              {opt}
            </option>
          ))}
        </select>
        <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-muted-foreground group-hover:text-primary transition-colors">
          <ChevronDown className="w-5 h-5" />
        </div>
      </div>
    </div>
  );
}
