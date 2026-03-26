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

export const LEVELS = ["A2-B1", "B1+", "B2-C1"] as const;
export type Level = (typeof LEVELS)[number];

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
  level: Level;
  category: Category;
  title: string;
  pages: string[];
}

type DaySelections = Partial<Record<Category, string>>;
type Selections = Record<Day, DaySelections>;
type LevelSelections = Record<string, Selections>;

const emptyDaySelections = (): Selections => ({
  Monday: {}, Tuesday: {}, Wednesday: {}, Thursday: {}, Friday: {},
});

interface PlannerState {
  level: Level | "";
  setLevel: (level: Level | "") => void;
  selections: Selections;
  setSelection: (day: Day, category: Category, value: string) => void;
  uploadedImages: UploadedImage[];
  addUploadedImage: (img: UploadedImage) => void;
  removeUploadedImage: (id: string) => void;
  getImagesForCategory: (category: Category) => UploadedImage[];
}

const PlannerContext = createContext<PlannerState | undefined>(undefined);

export function PlannerProvider({ children }: { children: ReactNode }) {
  const [level, setLevelState] = useState<Level | "">("");

  const [allSelections, setAllSelections] = useState<LevelSelections>({});

  const [uploadedImages, setUploadedImages] = useState<UploadedImage[]>(() => {
    try {
      const stored = localStorage.getItem("lessonPlannerImages");
      if (!stored) return [];
      const parsed = JSON.parse(stored);
      return (parsed as any[]).map((img) => {
        if (Array.isArray(img.pages)) return img as UploadedImage;
        const dataUrl: string | undefined = (img as any).dataUrl;
        return { ...img, pages: dataUrl ? [dataUrl] : [] } as UploadedImage;
      });
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("lessonPlannerImages", JSON.stringify(uploadedImages));
    } catch {}
  }, [uploadedImages]);

  const setLevel = (newLevel: Level | "") => {
    setLevelState(newLevel);
  };

  const selections: Selections = level ? (allSelections[level] ?? emptyDaySelections()) : emptyDaySelections();

  const setSelection = (day: Day, category: Category, value: string) => {
    if (!level) return;
    setAllSelections((prev) => ({
      ...prev,
      [level]: {
        ...(prev[level] ?? emptyDaySelections()),
        [day]: {
          ...((prev[level] ?? emptyDaySelections())[day] ?? {}),
          [category]: value,
        },
      },
    }));
  };

  const addUploadedImage = (img: UploadedImage) => {
    setUploadedImages((prev) => [...prev, img]);
  };

  const removeUploadedImage = (id: string) => {
    setUploadedImages((prev) => prev.filter((img) => img.id !== id));
    setAllSelections((prev) => {
      const next = { ...prev };
      Object.keys(next).forEach((lvl) => {
        const lvlSel = { ...next[lvl] };
        (Object.keys(lvlSel) as Day[]).forEach((day) => {
          const daySelections = { ...lvlSel[day] };
          (Object.keys(daySelections) as Category[]).forEach((cat) => {
            if (daySelections[cat] === id) delete daySelections[cat];
          });
          lvlSel[day] = daySelections;
        });
        next[lvl] = lvlSel;
      });
      return next;
    });
  };

  const getImagesForCategory = (category: Category): UploadedImage[] => {
    if (!level) return [];
    return uploadedImages.filter((img) => img.category === category && img.level === level);
  };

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
