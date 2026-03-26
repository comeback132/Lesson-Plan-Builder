import React from "react";
import { AnimatePresence } from "framer-motion";
import { Select } from "@/components/ui/Select";
import { ActivityCard } from "@/components/ActivityCard";
import { usePlanner, Day, Category } from "@/context/PlannerContext";

interface ActivitySectionProps {
  day: Day;
  category: Category;
  options: string[];
}

export function ActivitySection({ day, category, options }: ActivitySectionProps) {
  const { selections, setSelection } = usePlanner();
  const currentValue = selections[day][category];

  return (
    <div className="flex flex-col bg-secondary/30 p-5 rounded-3xl border border-border/50 hover:bg-secondary/50 transition-colors">
      <Select
        label={category}
        options={options}
        value={currentValue}
        onChange={(e) => setSelection(day, category, e.target.value)}
        placeholder={`Select ${category}...`}
      />
      <AnimatePresence mode="popLayout">
        {currentValue && (
          <ActivityCard key={currentValue} category={category} value={currentValue} />
        )}
      </AnimatePresence>
    </div>
  );
}
