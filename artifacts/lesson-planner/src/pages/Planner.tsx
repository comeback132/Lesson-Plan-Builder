import React, { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { WeeklyOverview } from "@/components/WeeklyOverview";
import { DayView } from "@/components/DayView";
import { UploadTab } from "@/components/UploadTab";
import { Day } from "@/context/PlannerContext";
import { BookMarked, Upload } from "lucide-react";
import { cn } from "@/lib/utils";

type TabValue = "Overview" | Day | "Upload";

const DAY_TABS: Day[] = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
const ALL_TABS: TabValue[] = ["Overview", ...DAY_TABS, "Upload"];

export default function Planner() {
  const [activeTab, setActiveTab] = useState<TabValue>("Overview");

  return (
    <div className="min-h-screen bg-background pb-20">
      <header className="bg-white border-b border-border shadow-sm py-6 px-4">
        <div className="container max-w-7xl mx-auto flex items-center gap-4">
          <div className="bg-primary p-3 rounded-2xl shadow-lg shadow-primary/20">
            <BookMarked className="w-7 h-7 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-2xl md:text-3xl font-display font-bold text-foreground">
              English Lesson Planner
            </h1>
            <p className="text-sm text-muted-foreground mt-0.5">
              Structure your weekly curriculum
            </p>
          </div>
        </div>
      </header>

      <main className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6">
        <div className="sticky top-4 z-40 mb-8">
          <div className="bg-white/90 backdrop-blur-sm border border-border rounded-2xl p-1.5 shadow-lg shadow-black/5 flex flex-wrap gap-1">
            {ALL_TABS.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200",
                  activeTab === tab
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary",
                  tab === "Upload" && activeTab !== "Upload" && "text-primary hover:bg-primary/10"
                )}
              >
                {tab === "Upload" && <Upload className="w-3.5 h-3.5" />}
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div>
          <AnimatePresence mode="wait">
            {activeTab === "Overview" && <WeeklyOverview key="overview" />}
            {activeTab === "Upload" && <UploadTab key="upload" />}
            {DAY_TABS.includes(activeTab as Day) && (
              <DayView key={activeTab} day={activeTab as Day} />
            )}
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}
