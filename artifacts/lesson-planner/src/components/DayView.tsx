import React from "react";
import { motion } from "framer-motion";
import { ActivitySection } from "@/components/ActivitySection";
import { Day, DAY_CATEGORIES } from "@/context/PlannerContext";

export function DayView({ day }: { day: Day }) {
  const categories = DAY_CATEGORIES[day];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4 }}
      className="space-y-8"
    >
      <div>
        <h2 className="text-3xl font-display text-foreground">{day}'s Plan</h2>
        <p className="text-muted-foreground mt-2">
          Select activities for each section to build {day}'s lesson.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {categories.map((category) => (
          <ActivitySection key={category} day={day} category={category} />
        ))}
      </div>
    </motion.div>
  );
}
