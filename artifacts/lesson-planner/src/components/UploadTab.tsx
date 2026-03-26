import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Upload, Trash2, ImageIcon, CheckCircle2, LibraryBig, X, Plus } from "lucide-react";
import { usePlanner, Category, Level, ALL_CATEGORIES, LEVELS, UploadedImage } from "@/context/PlannerContext";
import { cn } from "@/lib/utils";

const LEVEL_COLORS: Record<Level, string> = {
  "A2-B1": "bg-sky-100 text-sky-700 border-sky-200",
  "B1+": "bg-violet-100 text-violet-700 border-violet-200",
  "B2-C1": "bg-amber-100 text-amber-700 border-amber-200",
};

const MAX_PAGES = 4;

function PageSlot({
  index,
  page,
  onFile,
  onRemove,
  required,
}: {
  index: number;
  page: string | null;
  onFile: (dataUrl: string) => void;
  onRemove: () => void;
  required: boolean;
}) {
  const [dragOver, setDragOver] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = (file: File) => {
    if (!file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = (e) => onFile(e.target?.result as string);
    reader.readAsDataURL(file);
  };

  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center gap-1.5">
        <span className="text-xs font-semibold text-foreground/70">
          Page {index + 1}
        </span>
        {required && <span className="text-xs text-destructive font-semibold">*</span>}
        {!required && <span className="text-xs text-muted-foreground">(optional)</span>}
      </div>
      <div
        className={cn(
          "relative border-2 border-dashed rounded-xl transition-all cursor-pointer overflow-hidden",
          dragOver ? "border-primary bg-primary/5" : page ? "border-emerald-300" : "border-border hover:border-primary/50 hover:bg-secondary/20"
        )}
        style={{ height: 120 }}
        onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => { e.preventDefault(); setDragOver(false); const f = e.dataTransfer.files[0]; if (f) handleFile(f); }}
        onClick={() => !page && inputRef.current?.click()}
      >
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => { const f = e.target.files?.[0]; if (f) handleFile(f); }}
        />
        {page ? (
          <>
            <img src={page} alt={`Page ${index + 1}`} className="w-full h-full object-contain p-1" />
            <button
              onClick={(e) => { e.stopPropagation(); onRemove(); }}
              className="absolute top-1 right-1 bg-white/90 hover:bg-white text-destructive rounded-full p-1 shadow border border-border transition-colors"
            >
              <X className="w-3 h-3" />
            </button>
          </>
        ) : (
          <div className="flex flex-col items-center justify-center h-full gap-1 text-muted-foreground">
            <Plus className="w-5 h-5 opacity-50" />
            <p className="text-xs">Click or drag</p>
          </div>
        )}
      </div>
    </div>
  );
}

export function UploadTab() {
  const { uploadedImages, addUploadedImage, removeUploadedImage } = usePlanner();

  const [uploadLevel, setUploadLevel] = useState<Level | "">("");
  const [selectedCategory, setSelectedCategory] = useState<Category | "">("");
  const [title, setTitle] = useState("");
  const [pages, setPages] = useState<(string | null)[]>([null, null, null, null]);
  const [success, setSuccess] = useState(false);

  const [filterLevel, setFilterLevel] = useState<Level | "">("");
  const [filterCategory, setFilterCategory] = useState<Category | "">("");

  const setPage = (index: number, dataUrl: string) => {
    setPages((prev) => prev.map((p, i) => (i === index ? dataUrl : p)));
  };

  const removePage = (index: number) => {
    setPages((prev) => prev.map((p, i) => (i === index ? null : p)));
  };

  const handleSubmit = () => {
    const filledPages = pages.filter(Boolean) as string[];
    if (!uploadLevel || !selectedCategory || !title.trim() || filledPages.length === 0) return;
    const img: UploadedImage = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
      level: uploadLevel as Level,
      category: selectedCategory as Category,
      title: title.trim(),
      pages: filledPages,
    };
    addUploadedImage(img);
    setTitle("");
    setPages([null, null, null, null]);
    setSuccess(true);
    setTimeout(() => setSuccess(false), 2800);
  };

  const canSubmit = uploadLevel && selectedCategory && title.trim() && pages.some(Boolean);

  const displayedImages = uploadedImages.filter((img) => {
    if (filterLevel && img.level !== filterLevel) return false;
    if (filterCategory && img.category !== filterCategory) return false;
    return true;
  });

  const countByLevel = (lvl: Level) => uploadedImages.filter((img) => img.level === lvl).length;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4 }}
      className="space-y-8"
    >
      <div>
        <h2 className="text-3xl font-display text-foreground">Upload Activity Images</h2>
        <p className="text-muted-foreground mt-2">
          Each activity can have up to <strong>4 pages</strong>. Only Page 1 is required — add more pages as needed.
        </p>
      </div>

      <div className="flex gap-3 flex-wrap">
        {LEVELS.map((lvl) => (
          <div key={lvl} className={cn("flex items-center gap-2 px-4 py-2 rounded-full border text-sm font-semibold", LEVEL_COLORS[lvl])}>
            <LibraryBig className="w-4 h-4" />
            {lvl}
            <span className="bg-white/60 rounded-full px-2 py-0.5 text-xs font-bold">{countByLevel(lvl)}</span>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-3xl border border-border p-6 shadow-sm space-y-5">
          <h3 className="text-lg font-semibold text-foreground">Add New Activity</h3>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-foreground/80">Level <span className="text-destructive">*</span></label>
            <div className="flex gap-2 flex-wrap">
              {LEVELS.map((lvl) => (
                <button
                  key={lvl}
                  onClick={() => setUploadLevel(lvl)}
                  className={cn(
                    "px-4 py-2 rounded-xl border-2 text-sm font-semibold transition-all",
                    uploadLevel === lvl
                      ? "border-primary bg-primary text-primary-foreground shadow-sm"
                      : "border-border bg-white text-foreground hover:border-primary/50"
                  )}
                >
                  {lvl}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-foreground/80">Category <span className="text-destructive">*</span></label>
            <div className="relative">
              <select
                className="w-full appearance-none bg-white border-2 border-border text-foreground px-4 py-3 rounded-xl focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 hover:border-primary/50 transition-all cursor-pointer"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value as Category)}
              >
                <option value="" disabled hidden>Select a category...</option>
                {ALL_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
              <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-muted-foreground">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-foreground/80">Title <span className="text-destructive">*</span></label>
            <input
              type="text"
              placeholder="e.g. Conversation Cards"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full bg-white border-2 border-border text-foreground px-4 py-3 rounded-xl focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 hover:border-primary/50 transition-all placeholder:text-muted-foreground"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-foreground/80">Pages</label>
            <div className="grid grid-cols-2 gap-3">
              {Array.from({ length: MAX_PAGES }).map((_, i) => (
                <PageSlot
                  key={i}
                  index={i}
                  page={pages[i]}
                  onFile={(url) => setPage(i, url)}
                  onRemove={() => removePage(i)}
                  required={i === 0}
                />
              ))}
            </div>
          </div>

          <AnimatePresence>
            {success && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="flex items-center gap-2 text-emerald-600 bg-emerald-50 border border-emerald-200 rounded-xl px-4 py-3 text-sm font-medium"
              >
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                Activity added to the <strong>{uploadLevel}</strong> library!
              </motion.div>
            )}
          </AnimatePresence>

          <button
            onClick={handleSubmit}
            disabled={!canSubmit}
            className={cn(
              "w-full py-3 rounded-xl font-semibold text-sm transition-all",
              canSubmit
                ? "bg-primary text-primary-foreground hover:opacity-90 shadow-md shadow-primary/20"
                : "bg-secondary text-muted-foreground cursor-not-allowed"
            )}
          >
            Add to Library
          </button>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between flex-wrap gap-3">
            <h3 className="text-lg font-semibold text-foreground">Library ({uploadedImages.length})</h3>
            <div className="flex gap-2 flex-wrap">
              {[
                { value: filterLevel, onChange: setFilterLevel, options: LEVELS, placeholder: "All levels" },
                { value: filterCategory, onChange: setFilterCategory, options: ALL_CATEGORIES, placeholder: "All categories" },
              ].map((sel, idx) => (
                <div key={idx} className="relative">
                  <select
                    className="appearance-none bg-white border-2 border-border text-sm text-foreground pl-3 pr-8 py-2 rounded-xl focus:outline-none focus:border-primary cursor-pointer"
                    value={sel.value}
                    onChange={(e) => sel.onChange(e.target.value as any)}
                  >
                    <option value="">{sel.placeholder}</option>
                    {sel.options.map((opt) => <option key={opt} value={opt}>{opt}</option>)}
                  </select>
                  <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-muted-foreground">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {displayedImages.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-3 py-16 rounded-3xl border-2 border-dashed border-border text-muted-foreground">
              <ImageIcon className="w-10 h-10 opacity-30" />
              <p className="text-sm">No activities found</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3 max-h-[600px] overflow-y-auto pr-1">
              <AnimatePresence>
                {displayedImages.map((img) => (
                  <motion.div
                    key={img.id}
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.2 }}
                    className="relative group bg-white rounded-2xl border border-border overflow-hidden shadow-sm hover:shadow-md transition-shadow"
                  >
                    <div className="h-28 bg-slate-50 overflow-hidden relative">
                      <img src={img.pages[0]} alt={img.title} className="w-full h-full object-contain" />
                      {img.pages.length > 1 && (
                        <span className="absolute bottom-1.5 right-1.5 bg-black/60 text-white text-xs font-bold px-1.5 py-0.5 rounded-md">
                          {img.pages.length}p
                        </span>
                      )}
                    </div>
                    <div className="p-2.5">
                      <p className="text-xs font-semibold text-foreground truncate">{img.title}</p>
                      <div className="flex items-center gap-1.5 mt-1 flex-wrap">
                        <span className={cn("text-xs px-1.5 py-0.5 rounded-md font-semibold border", LEVEL_COLORS[img.level])}>
                          {img.level}
                        </span>
                        <span className="text-xs text-muted-foreground truncate">{img.category}</span>
                      </div>
                    </div>
                    <button
                      onClick={() => removeUploadedImage(img.id)}
                      className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 bg-white/90 hover:bg-white text-destructive rounded-full p-1 shadow border border-border transition-all"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
