import React from "react";
import { motion } from "framer-motion";
import { ActivitySection } from "@/components/ActivitySection";
import { Day, Category } from "@/context/PlannerContext";

const ACTIVITY_OPTIONS: Record<Category, string[]> = {
  "Warmup": ["Warmup 1: Two Truths and a Lie", "Warmup 2: Brainstorming", "Warmup 3: Vocabulary Bingo", "Warmup 4: Picture Description", "Warmup 5: Story Chain"],
  "Needs Analysis": ["Needs Analysis 1: Survey", "Needs Analysis 2: Pair Interview", "Needs Analysis 3: Goal Setting"],
  "Discussion": ["Discussion 1: Current Events", "Discussion 2: Debate Topic", "Discussion 3: Roleplay", "Discussion 4: Opinion Poll"],
  "Warm Up Short": ["Short Warmup 1: Tongue Twisters", "Short Warmup 2: Anagrams", "Short Warmup 3: Quick Quiz"],
  "British Culture": ["British Culture 1: Tea Time Etiquette", "British Culture 2: London Landmarks", "British Culture 3: British Slang", "British Culture 4: Pub Culture"],
  "Group Work": ["Group Work 1: Project Planning", "Group Work 2: Problem Solving", "Group Work 3: Presentation Prep"],
};

export function DayView({ day }: { day: Day }) {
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
        <p className="text-muted-foreground mt-2">Select the activities to structure your lesson for {day}.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {(Object.entries(ACTIVITY_OPTIONS) as [Category, string[]][]).map(([category, options]) => (
          <ActivitySection 
            key={category} 
            day={day} 
            category={category} 
            options={options} 
          />
        ))}
      </div>
    </motion.div>
  );
}
