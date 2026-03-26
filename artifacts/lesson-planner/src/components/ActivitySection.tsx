import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { usePlanner, Day, Category, LEVELS } from "@/context/PlannerContext";
import { ImageIcon, X, ZoomIn, Printer } from "lucide-react";

interface ActivitySectionProps {
  day: Day;
  category: Category;
}

export function ActivitySection({ day, category }: ActivitySectionProps) {
  const { level, selections, setSelection, getImagesForCategory } = usePlanner();
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const currentValue = selections[day]?.[category] ?? "";
  const images = getImagesForCategory(category);
  const selectedImage = images.find((img) => img.id === currentValue);

  const handlePrint = () => {
    if (!selectedImage) return;
    const win = window.open("", "_blank");
    if (!win) return;
    win.document.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>${selectedImage.title}</title>
          <style>
            body { margin: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; min-height: 100vh; background: #fff; font-family: sans-serif; }
            img { max-width: 100%; max-height: 90vh; object-fit: contain; }
            h2 { margin: 16px 0 4px; font-size: 18px; color: #111; }
            p { margin: 0; font-size: 13px; color: #666; }
          </style>
        </head>
        <body>
          <img src="${selectedImage.dataUrl}" alt="${selectedImage.title}" />
          <h2>${selectedImage.title}</h2>
          <p>${category}</p>
          <script>window.onload = () => { window.print(); }</script>
        </body>
      </html>
    `);
    win.document.close();
  };

  return (
    <>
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
                {!level ? "Select a level in Overview first" : images.length === 0 ? `No images for ${level} yet` : `Select ${category}...`}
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
              initial={{ opacity: 0, y: 12, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.3 }}
              className="mt-4 bg-white rounded-2xl overflow-hidden border border-border shadow-lg shadow-slate-200/50 group cursor-zoom-in hover:shadow-xl hover:border-primary/30 transition-all duration-300"
              onClick={() => setLightboxOpen(true)}
            >
              <div className="relative overflow-hidden bg-slate-50" style={{ height: "260px" }}>
                <img
                  src={selectedImage.dataUrl}
                  alt={selectedImage.title}
                  className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="bg-white/90 backdrop-blur-sm rounded-full p-3 shadow-lg">
                    <ZoomIn className="w-6 h-6 text-primary" />
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 px-4 py-3 bg-gradient-to-t from-black/60 to-transparent">
                  <p className="text-white font-semibold text-sm drop-shadow">{selectedImage.title}</p>
                  <p className="text-white/70 text-xs mt-0.5">{category} · click to enlarge</p>
                </div>
              </div>
            </motion.div>
          )}

          {!selectedImage && images.length === 0 && (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="mt-4 flex flex-col items-center justify-center gap-2 py-10 rounded-2xl border-2 border-dashed border-border/60 text-muted-foreground"
            >
              <ImageIcon className="w-8 h-8 opacity-40" />
              <p className="text-sm text-center px-4">
                Upload images in the <span className="font-semibold text-primary">Upload</span> tab
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {lightboxOpen && selectedImage && (
          <motion.div
            key="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8"
            onClick={() => setLightboxOpen(false)}
          >
            <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" />

            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="relative z-10 bg-white rounded-3xl overflow-hidden shadow-2xl max-w-5xl w-full max-h-[90vh] flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between px-5 py-4 border-b border-border shrink-0">
                <div>
                  <h3 className="font-semibold text-foreground text-lg">{selectedImage.title}</h3>
                  <p className="text-sm text-muted-foreground">{category}</p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={handlePrint}
                    className="flex items-center gap-2 px-4 py-2 rounded-xl bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity shadow-sm"
                  >
                    <Printer className="w-4 h-4" />
                    Print
                  </button>
                  <button
                    onClick={() => setLightboxOpen(false)}
                    className="p-2 rounded-xl hover:bg-secondary text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <div className="overflow-auto flex-1 bg-slate-50 flex items-center justify-center p-4">
                <img
                  src={selectedImage.dataUrl}
                  alt={selectedImage.title}
                  className="max-w-full max-h-full object-contain rounded-xl shadow-sm"
                  style={{ maxHeight: "calc(90vh - 100px)" }}
                  onContextMenu={(e) => e.stopPropagation()}
                />
              </div>

              <div className="px-5 py-3 border-t border-border text-xs text-muted-foreground text-center shrink-0">
                Right-click the image to save · Use the Print button to print
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
