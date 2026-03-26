import React from "react";
import { motion } from "framer-motion";
import { Select } from "@/components/ui/Select";
import { usePlanner, Day } from "@/context/PlannerContext";
import { Calendar, Layers, Clock, GraduationCap } from "lucide-react";
import { cn } from "@/lib/utils";

const LEVELS = ["A2-B1 (Pre-Intermediate)", "B1+ (Intermediate)", "B2-C1 (Upper Intermediate)"];
const DAYS: Day[] = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];

export function WeeklyOverview() {
  const { level, setLevel, selections } = usePlanner();

  const getDayCompletion = (day: Day) => {
    const daySelections = Object.values(selections[day]);
    const completed = daySelections.filter(Boolean).length;
    return Math.round((completed / 6) * 100);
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
          <Select
            label="Class Level"
            options={LEVELS}
            value={level}
            onChange={(e) => setLevel(e.target.value)}
            placeholder="Select Level..."
            className="bg-secondary/50"
          />
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-xl font-display font-semibold flex items-center gap-2 px-2">
          <Calendar className="w-5 h-5 text-accent" />
          Schedule Grid
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {DAYS.map((day, index) => {
            const completion = getDayCompletion(day);
            const isFullyPlanned = completion === 100;
            
            return (
              <motion.div
                key={day}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className={cn(
                  "relative overflow-hidden bg-white p-6 rounded-2xl border transition-all duration-300",
                  isFullyPlanned 
                    ? "border-emerald-200 shadow-md shadow-emerald-100" 
                    : "border-border shadow-sm hover:shadow-md hover:border-primary/30"
                )}
              >
                {/* Progress Background */}
                <div 
                  className={cn(
                    "absolute bottom-0 left-0 right-0 h-1 transition-all duration-1000",
                    isFullyPlanned ? "bg-emerald-500" : "bg-primary/20"
                  )}
                />
                <div 
                  className={cn(
                    "absolute bottom-0 left-0 h-1 transition-all duration-1000",
                    !isFullyPlanned && "bg-primary"
                  )}
                  style={{ width: `${completion}%` }}
                />

                <div className="flex justify-between items-start mb-6">
                  <h4 className="font-display font-bold text-lg">{day}</h4>
                  <span className={cn(
                    "text-xs font-bold px-2 py-1 rounded-full",
                    isFullyPlanned ? "bg-emerald-100 text-emerald-700" : "bg-secondary text-muted-foreground"
                  )}>
                    {completion}%
                  </span>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Layers className="w-4 h-4" />
                    <span>6 Activities</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock className="w-4 h-4" />
                    <span>~90 mins</span>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-border">
                  <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Preview</p>
                  <div className="mt-2 flex flex-col gap-1">
                    {Object.entries(selections[day])
                      .filter(([_, val]) => val)
                      .slice(0, 3)
                      .map(([cat, val]) => (
                        <div key={cat} className="text-sm truncate text-foreground/80">
                          • {val.split(':')[0]}
                        </div>
                      ))}
                    {completion === 0 && (
                      <div className="text-sm italic text-muted-foreground">No activities planned</div>
                    )}
                    {Object.values(selections[day]).filter(Boolean).length > 3 && (
                      <div className="text-xs text-primary font-medium mt-1">
                        +{Object.values(selections[day]).filter(Boolean).length - 3} more
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}
