import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { usePlanner, Day, Category } from "@/context/PlannerContext";
import { ImageIcon, X, ZoomIn, Printer, ChevronLeft, ChevronRight, FileImage } from "lucide-react";
import { cn } from "@/lib/utils";

interface ActivitySectionProps {
  day: Day;
  category: Category;
}

export function ActivitySection({ day, category }: ActivitySectionProps) {
  const { level, selections, setSelection, getImagesForCategory } = usePlanner();
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxPage, setLightboxPage] = useState(0);

  const currentValue = selections[day]?.[category] ?? "";
  const images = getImagesForCategory(category);
  const selectedImage = images.find((img) => img.id === currentValue);
  const totalPages = selectedImage?.pages.length ?? 0;

  const openLightbox = (pageIndex = 0) => {
    setLightboxPage(pageIndex);
    setLightboxOpen(true);
  };

  const handlePrint = () => {
    if (!selectedImage) return;
    const win = window.open("", "_blank");
    if (!win) return;
    const pageImgs = selectedImage.pages
      .map(
        (src, i) => `
        <div style="page-break-after:${i < selectedImage.pages.length - 1 ? "always" : "avoid"}; display:flex; flex-direction:column; align-items:center; justify-content:center; min-height:100vh;">
          <img src="${src}" style="max-width:100%; max-height:90vh; object-fit:contain;" />
          ${i === 0 ? `<h2 style="margin:12px 0 4px;font-size:16px;color:#111;">${selectedImage.title}</h2><p style="margin:0;font-size:12px;color:#666;">${category} · Page ${i + 1} of ${selectedImage.pages.length}</p>` : `<p style="margin:8px 0 0;font-size:12px;color:#999;">Page ${i + 1} of ${selectedImage.pages.length}</p>`}
        </div>`
      )
      .join("");
    win.document.write(`<!DOCTYPE html><html><head><title>${selectedImage.title}</title><style>body{margin:0;font-family:sans-serif;}@media print{@page{margin:8mm;}}</style></head><body>${pageImgs}<script>window.onload=()=>{window.print();}<\/script></body></html>`);
    win.document.close();
  };

  return (
    <>
      <div className="flex flex-col bg-secondary/30 p-5 rounded-3xl border border-border/50 hover:bg-secondary/50 transition-colors">
        <div className="w-full flex flex-col space-y-2">
          <label className="text-sm font-semibold text-foreground/80 ml-1">{category}</label>
          <div className="relative group">
            <select
              className="w-full appearance-none bg-white border-2 border-border text-foreground px-4 py-3 rounded-xl focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 hover:border-primary/50 transition-all duration-200 cursor-pointer"
              value={currentValue}
              onChange={(e) => { setSelection(day, category, e.target.value); setLightboxPage(0); }}
            >
              <option value="" disabled hidden>
                {!level ? "Select a level in Overview first" : images.length === 0 ? `No activities for ${level} yet` : `Select ${category}...`}
              </option>
              {images.map((img) => (
                <option key={img.id} value={img.id}>
                  {img.title}{img.pages.length > 1 ? ` (${img.pages.length} pages)` : ""}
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
              className="mt-4 space-y-2"
            >
              {totalPages > 1 && (
                <div className="flex items-center gap-2 px-1">
                  <FileImage className="w-3.5 h-3.5 text-muted-foreground" />
                  <span className="text-xs text-muted-foreground font-medium">{totalPages} pages — click any page to enlarge</span>
                </div>
              )}

              <div className={cn(
                "grid gap-2",
                totalPages === 1 ? "grid-cols-1" : totalPages === 2 ? "grid-cols-2" : "grid-cols-2"
              )}>
                {selectedImage.pages.map((pageUrl, pageIdx) => (
                  <div
                    key={pageIdx}
                    onClick={() => openLightbox(pageIdx)}
                    className="group relative bg-white rounded-2xl overflow-hidden border border-border shadow-md cursor-zoom-in hover:shadow-xl hover:border-primary/30 transition-all duration-300"
                  >
                    <div className="relative bg-slate-50 overflow-hidden" style={{ height: totalPages === 1 ? 260 : 160 }}>
                      <img
                        src={pageUrl}
                        alt={`${selectedImage.title} – page ${pageIdx + 1}`}
                        className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <div className="bg-white/90 backdrop-blur-sm rounded-full p-2 shadow-lg">
                          <ZoomIn className="w-5 h-5 text-primary" />
                        </div>
                      </div>
                      <div className="absolute top-2 left-2">
                        <span className="bg-black/50 text-white text-xs font-semibold px-2 py-0.5 rounded-md">
                          p.{pageIdx + 1}
                        </span>
                      </div>
                    </div>
                    {totalPages === 1 && (
                      <div className="px-3 py-2 bg-white border-t border-border">
                        <p className="text-xs font-semibold text-foreground truncate">{selectedImage.title}</p>
                        <p className="text-xs text-muted-foreground">{category} · click to enlarge</p>
                      </div>
                    )}
                  </div>
                ))}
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
                Upload activities in the <span className="font-semibold text-primary">Upload</span> tab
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
            <div className="absolute inset-0 bg-black/85 backdrop-blur-sm" />

            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="relative z-10 bg-white rounded-3xl overflow-hidden shadow-2xl max-w-5xl w-full max-h-[92vh] flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between px-5 py-4 border-b border-border shrink-0">
                <div>
                  <h3 className="font-semibold text-foreground text-lg">{selectedImage.title}</h3>
                  <p className="text-sm text-muted-foreground">
                    {category}
                    {totalPages > 1 && ` · Page ${lightboxPage + 1} of ${totalPages}`}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={handlePrint}
                    className="flex items-center gap-2 px-4 py-2 rounded-xl bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity shadow-sm"
                  >
                    <Printer className="w-4 h-4" />
                    Print all
                  </button>
                  <button
                    onClick={() => setLightboxOpen(false)}
                    className="p-2 rounded-xl hover:bg-secondary text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <div className="relative flex-1 bg-slate-50 flex items-center justify-center overflow-hidden p-4">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={lightboxPage}
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -30 }}
                    transition={{ duration: 0.2 }}
                    src={selectedImage.pages[lightboxPage]}
                    alt={`${selectedImage.title} page ${lightboxPage + 1}`}
                    className="max-w-full object-contain rounded-xl shadow-sm"
                    style={{ maxHeight: "calc(92vh - 160px)" }}
                  />
                </AnimatePresence>

                {totalPages > 1 && (
                  <>
                    <button
                      onClick={() => setLightboxPage((p) => Math.max(0, p - 1))}
                      disabled={lightboxPage === 0}
                      className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white disabled:opacity-30 rounded-full p-2.5 shadow-lg border border-border transition-all"
                    >
                      <ChevronLeft className="w-5 h-5 text-foreground" />
                    </button>
                    <button
                      onClick={() => setLightboxPage((p) => Math.min(totalPages - 1, p + 1))}
                      disabled={lightboxPage === totalPages - 1}
                      className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white disabled:opacity-30 rounded-full p-2.5 shadow-lg border border-border transition-all"
                    >
                      <ChevronRight className="w-5 h-5 text-foreground" />
                    </button>
                  </>
                )}
              </div>

              <div className="px-5 py-3 border-t border-border shrink-0 flex items-center justify-between">
                {totalPages > 1 ? (
                  <div className="flex items-center gap-2">
                    {selectedImage.pages.map((pageUrl, i) => (
                      <button
                        key={i}
                        onClick={() => setLightboxPage(i)}
                        className={cn(
                          "w-12 h-9 rounded-lg overflow-hidden border-2 transition-all",
                          i === lightboxPage ? "border-primary shadow-md" : "border-border opacity-60 hover:opacity-100"
                        )}
                      >
                        <img src={pageUrl} alt={`p${i + 1}`} className="w-full h-full object-contain" />
                      </button>
                    ))}
                  </div>
                ) : (
                  <span />
                )}
                <p className="text-xs text-muted-foreground">Right-click image to save</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
