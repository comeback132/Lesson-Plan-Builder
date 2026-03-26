import React, { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { Tabs } from "@/components/ui/Tabs";
import { WeeklyOverview } from "@/components/WeeklyOverview";
import { DayView } from "@/components/DayView";
import { Day } from "@/context/PlannerContext";
import { BookMarked } from "lucide-react";

type TabValue = "Overview" | Day;

const TABS: TabValue[] = ["Overview", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];

export default function Planner() {
  const [activeTab, setActiveTab] = useState<TabValue>("Overview");

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Hero Header */}
      <header className="relative h-64 md:h-80 overflow-hidden flex items-end pb-8 border-b border-border shadow-sm">
        <div className="absolute inset-0 bg-secondary/80">
          <img
            src={`${import.meta.env.BASE_URL}images/header-bg.png`}
            alt="Abstract educational background"
            className="w-full h-full object-cover opacity-60 mix-blend-multiply"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
        </div>
        
        <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex items-center gap-4 mb-2">
            <div className="bg-primary p-3 rounded-2xl shadow-lg shadow-primary/20">
              <BookMarked className="w-8 h-8 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-4xl md:text-5xl font-display font-bold text-foreground">
                Lesson Planner
              </h1>
              <p className="text-lg text-muted-foreground mt-1 font-medium">
                Structure your weekly English curriculum
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        <div className="sticky top-4 z-40 mb-8 flex justify-center md:justify-start">
          <Tabs 
            tabs={TABS} 
            activeTab={activeTab} 
            onChange={(tab) => setActiveTab(tab as TabValue)} 
            className="shadow-xl shadow-black/5"
          />
        </div>

        <div className="mt-8">
          <AnimatePresence mode="wait">
            {activeTab === "Overview" ? (
              <WeeklyOverview key="overview" />
            ) : (
              <DayView key={activeTab} day={activeTab} />
            )}
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}
