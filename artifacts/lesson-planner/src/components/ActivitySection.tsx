import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { usePlanner, Day, Category } from "@/context/PlannerContext";
import { ImageIcon } from "lucide-react";

interface ActivitySectionProps {
  day: Day;
  category: Category;
}

export function ActivitySection({ day, category }: ActivitySectionProps) {
  const { selections, setSelection, getImagesForCategory } = usePlanner();
  const currentValue = selections[day]?.[category] ?? "";
  const images = getImagesForCategory(category);
  const selectedImage = images.find((img) => img.id === currentValue);

  return (
    <div className="flex flex-col bg-secondary/30 p-5 rounded-3xl border border-border/50 hover:bg-secondary/50 transition-colors">
      <div className="w-full flex flex-col space-y-2">
        <label className="text-sm font-semibold text-foreground/80 ml-1">{category}</label>
        <div className="relative group">
          <select
            className="w-full appearance-none bg-white border-2 border-border text-foreground px-4 py-3 rounded-xl focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 hover:border-primary/50 transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            value={currentValue}
            onChange={(e) => setSelection(day, category, e.target.value)}
          >
            <option value="" disabled hidden>
              {images.length === 0 ? "No images uploaded yet" : `Select ${category}...`}
            </option>
            {images.map((img) => (
              <option key={img.id} value={img.id} className="text-foreground">
                {img.title}
              </option>
            ))}
          </select>
          <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-muted-foreground group-hover:text-primary transition-colors">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>
      </div>

      <AnimatePresence mode="popLayout">
        {selectedImage && (
          <motion.div
            key={selectedImage.id}
            initial={{ opacity: 0, y: 10, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.3 }}
            className="mt-4 bg-white rounded-2xl overflow-hidden border border-border shadow-lg shadow-slate-200/50 group hover:shadow-xl hover:border-primary/30 transition-all duration-300"
          >
            <div className="relative h-52 overflow-hidden bg-slate-100">
              <img
                src={selectedImage.dataUrl}
                alt={selectedImage.title}
                className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              <div className="absolute bottom-3 left-3 right-3">
                <p className="text-white font-semibold text-base drop-shadow-md">{selectedImage.title}</p>
                <p className="text-white/75 text-xs mt-0.5">{category}</p>
              </div>
            </div>
          </motion.div>
        )}

        {!selectedImage && !currentValue && images.length === 0 && (
          <motion.div
            key="empty"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="mt-4 flex flex-col items-center justify-center gap-2 py-8 rounded-2xl border-2 border-dashed border-border/60 text-muted-foreground"
          >
            <ImageIcon className="w-8 h-8 opacity-40" />
            <p className="text-sm text-center px-4">
              Upload images in the <span className="font-semibold text-primary">Upload</span> tab to populate this dropdown
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
