import React, { createContext, useContext, useState, ReactNode, useEffect } from "react";

export type Day = "Monday" | "Tuesday" | "Wednesday" | "Thursday" | "Friday";

export type Category =
  | "Warmup"
  | "Needs Analysis"
  | "Discussion"
  | "Warm Up Short"
  | "British Culture"
  | "Group Work"
  | "Intro"
  | "Vocabulary"
  | "Grammar"
  | "Listening"
  | "Pronunciation Short"
  | "Speaking"
  | "Pronunciation"
  | "Reading"
  | "Project Work"
  | "Writing"
  | "Extension"
  | "Review"
  | "Outdoor Lesson";

export const DAY_CATEGORIES: Record<Day, Category[]> = {
  Monday: ["Warmup", "Needs Analysis", "Discussion", "Warm Up Short", "British Culture", "Group Work"],
  Tuesday: ["Intro", "Vocabulary", "Grammar", "Listening", "Pronunciation Short", "Speaking"],
  Wednesday: ["Pronunciation", "Reading", "Project Work"],
  Thursday: ["Writing", "Project Work", "Extension"],
  Friday: ["Review", "Pronunciation Short", "Outdoor Lesson"],
};

export const ALL_CATEGORIES: Category[] = [
  "Warmup", "Needs Analysis", "Discussion", "Warm Up Short", "British Culture", "Group Work",
  "Intro", "Vocabulary", "Grammar", "Listening", "Pronunciation Short", "Speaking",
  "Pronunciation", "Reading", "Project Work", "Writing", "Extension",
  "Review", "Outdoor Lesson",
];

export interface UploadedImage {
  id: string;
  category: Category;
  title: string;
  dataUrl: string;
}

type DaySelections = Partial<Record<Category, string>>;
type Selections = Record<Day, DaySelections>;

interface PlannerState {
  level: string;
  setLevel: (level: string) => void;
  selections: Selections;
  setSelection: (day: Day, category: Category, value: string) => void;
  uploadedImages: UploadedImage[];
  addUploadedImage: (img: UploadedImage) => void;
  removeUploadedImage: (id: string) => void;
  getImagesForCategory: (category: Category) => UploadedImage[];
}

const defaultSelections: Selections = {
  Monday: {},
  Tuesday: {},
  Wednesday: {},
  Thursday: {},
  Friday: {},
};

const PlannerContext = createContext<PlannerState | undefined>(undefined);

export function PlannerProvider({ children }: { children: ReactNode }) {
  const [level, setLevel] = useState<string>("");
  const [selections, setSelections] = useState<Selections>(defaultSelections);
  const [uploadedImages, setUploadedImages] = useState<UploadedImage[]>(() => {
    try {
      const stored = localStorage.getItem("lessonPlannerImages");
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("lessonPlannerImages", JSON.stringify(uploadedImages));
    } catch {}
  }, [uploadedImages]);

  const setSelection = (day: Day, category: Category, value: string) => {
    setSelections((prev) => ({
      ...prev,
      [day]: { ...prev[day], [category]: value },
    }));
  };

  const addUploadedImage = (img: UploadedImage) => {
    setUploadedImages((prev) => [...prev, img]);
  };

  const removeUploadedImage = (id: string) => {
    setUploadedImages((prev) => prev.filter((img) => img.id !== id));
    setSelections((prev) => {
      const next = { ...prev };
      (Object.keys(next) as Day[]).forEach((day) => {
        const daySelections = { ...next[day] };
        (Object.keys(daySelections) as Category[]).forEach((cat) => {
          if (daySelections[cat] === id) delete daySelections[cat];
        });
        next[day] = daySelections;
      });
      return next;
    });
  };

  const getImagesForCategory = (category: Category) =>
    uploadedImages.filter((img) => img.category === category);

  return (
    <PlannerContext.Provider
      value={{
        level, setLevel,
        selections, setSelection,
        uploadedImages, addUploadedImage, removeUploadedImage, getImagesForCategory,
      }}
    >
      {children}
    </PlannerContext.Provider>
  );
}

export function usePlanner() {
  const context = useContext(PlannerContext);
  if (!context) throw new Error("usePlanner must be used within a PlannerProvider");
  return context;
}
