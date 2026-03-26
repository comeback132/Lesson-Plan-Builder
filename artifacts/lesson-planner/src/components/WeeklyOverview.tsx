import React from "react";
import { motion } from "framer-motion";
import { usePlanner, Day, DAY_CATEGORIES } from "@/context/PlannerContext";
import { Calendar, Layers, GraduationCap } from "lucide-react";
import { cn } from "@/lib/utils";

const LEVELS = ["A2-B1 (Pre-Intermediate)", "B1+ (Intermediate)", "B2-C1 (Upper Intermediate)"];
const DAYS: Day[] = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];

const DAY_COLORS: Record<Day, string> = {
  Monday: "border-blue-200 bg-blue-50",
  Tuesday: "border-violet-200 bg-violet-50",
  Wednesday: "border-emerald-200 bg-emerald-50",
  Thursday: "border-amber-200 bg-amber-50",
  Friday: "border-rose-200 bg-rose-50",
};

const DAY_ACCENT: Record<Day, string> = {
  Monday: "bg-blue-500",
  Tuesday: "bg-violet-500",
  Wednesday: "bg-emerald-500",
  Thursday: "bg-amber-500",
  Friday: "bg-rose-500",
};

export function WeeklyOverview() {
  const { level, setLevel, selections } = usePlanner();

  const getDayCompletion = (day: Day) => {
    const cats = DAY_CATEGORIES[day];
    const completed = cats.filter((cat) => selections[day]?.[cat]).length;
    return { completed, total: cats.length, pct: Math.round((completed / cats.length) * 100) };
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4 }}
      className="space-y-8"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 bg-white p-6 md:p-8 rounded-3xl border border-border shadow-lg shadow-primary/5">
        <div className="space-y-2 max-w-xl">
          <h2 className="text-3xl font-display text-foreground flex items-center gap-3">
            <GraduationCap className="w-8 h-8 text-primary" />
            Weekly Overview
          </h2>
          <p className="text-muted-foreground">
            Set your target language level and review your weekly progression at a glance.
          </p>
        </div>

        <div className="w-full md:w-72">
          <label className="text-sm font-semibold text-foreground/80 ml-1 block mb-2">Class Level</label>
          <div className="relative">
            <select
              className="w-full appearance-none bg-white border-2 border-border text-foreground px-4 py-3 rounded-xl focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 hover:border-primary/50 transition-all duration-200 cursor-pointer"
              value={level}
              onChange={(e) => setLevel(e.target.value)}
            >
              <option value="" disabled hidden>Select Level...</option>
              {LEVELS.map((l) => (
                <option key={l} value={l}>{l}</option>
              ))}
            </select>
            <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-muted-foreground">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-xl font-display font-semibold flex items-center gap-2 px-2">
          <Calendar className="w-5 h-5 text-accent" />
          Schedule Grid
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {DAYS.map((day, index) => {
            const { completed, total, pct } = getDayCompletion(day);
            const isFullyPlanned = pct === 100;

            return (
              <motion.div
                key={day}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.08 }}
                className={cn(
                  "relative overflow-hidden bg-white p-5 rounded-2xl border transition-all duration-300",
                  isFullyPlanned ? DAY_COLORS[day] : "border-border shadow-sm hover:shadow-md"
                )}
              >
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-border/30" />
                <div
                  className={cn("absolute bottom-0 left-0 h-1 transition-all duration-700", DAY_ACCENT[day])}
                  style={{ width: `${pct}%` }}
                />

                <div className="flex justify-between items-start mb-4">
                  <h4 className="font-display font-bold text-base">{day}</h4>
                  <span className={cn(
                    "text-xs font-bold px-2 py-0.5 rounded-full",
                    isFullyPlanned ? "bg-emerald-100 text-emerald-700" : "bg-secondary text-muted-foreground"
                  )}>
                    {pct}%
                  </span>
                </div>

                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
                  <Layers className="w-4 h-4" />
                  <span>{completed}/{total} activities</span>
                </div>

                <div className="mt-2 flex flex-col gap-1">
                  {DAY_CATEGORIES[day].slice(0, 3).map((cat) => (
                    <div
                      key={cat}
                      className={cn(
                        "text-xs px-2 py-1 rounded-lg truncate",
                        selections[day]?.[cat]
                          ? "bg-primary/10 text-primary font-medium"
                          : "bg-secondary/50 text-muted-foreground"
                      )}
                    >
                      {cat}
                    </div>
                  ))}
                  {total > 3 && (
                    <div className="text-xs text-muted-foreground mt-1 pl-1">
                      +{total - 3} more sections
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}
