import React, { createContext, useContext, useState, ReactNode } from "react";

export type Day = "Monday" | "Tuesday" | "Wednesday" | "Thursday" | "Friday";
export type Category = 
  | "Warmup" 
  | "Needs Analysis" 
  | "Discussion" 
  | "Warm Up Short" 
  | "British Culture" 
  | "Group Work";

export type Selections = Record<Day, Record<Category, string>>;

interface PlannerState {
  level: string;
  setLevel: (level: string) => void;
  selections: Selections;
  setSelection: (day: Day, category: Category, value: string) => void;
}

const defaultSelections: Selections = {
  Monday: { "Warmup": "", "Needs Analysis": "", "Discussion": "", "Warm Up Short": "", "British Culture": "", "Group Work": "" },
  Tuesday: { "Warmup": "", "Needs Analysis": "", "Discussion": "", "Warm Up Short": "", "British Culture": "", "Group Work": "" },
  Wednesday: { "Warmup": "", "Needs Analysis": "", "Discussion": "", "Warm Up Short": "", "British Culture": "", "Group Work": "" },
  Thursday: { "Warmup": "", "Needs Analysis": "", "Discussion": "", "Warm Up Short": "", "British Culture": "", "Group Work": "" },
  Friday: { "Warmup": "", "Needs Analysis": "", "Discussion": "", "Warm Up Short": "", "British Culture": "", "Group Work": "" },
};

const PlannerContext = createContext<PlannerState | undefined>(undefined);

export function PlannerProvider({ children }: { children: ReactNode }) {
  const [level, setLevel] = useState<string>("");
  const [selections, setSelections] = useState<Selections>(defaultSelections);

  const setSelection = (day: Day, category: Category, value: string) => {
    setSelections((prev) => ({
      ...prev,
      [day]: {
        ...prev[day],
        [category]: value,
      },
    }));
  };

  return (
    <PlannerContext.Provider value={{ level, setLevel, selections, setSelection }}>
      {children}
    </PlannerContext.Provider>
  );
}

export function usePlanner() {
  const context = useContext(PlannerContext);
  if (!context) {
    throw new Error("usePlanner must be used within a PlannerProvider");
  }
  return context;
}
