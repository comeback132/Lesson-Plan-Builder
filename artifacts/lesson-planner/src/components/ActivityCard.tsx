import React from "react";
import { motion } from "framer-motion";
import { BookOpen, Users, MessageCircle, Lightbulb, Globe, CheckCircle2 } from "lucide-react";
import { Category } from "@/context/PlannerContext";
import { cn } from "@/lib/utils";

interface ActivityCardProps {
  category: Category;
  value: string;
}

const categoryConfig: Record<Category, { icon: React.ReactNode; color: string; imageKeyword: string }> = {
  "Warmup": {
    icon: <Lightbulb className="w-5 h-5" />,
    color: "text-amber-500 bg-amber-50 border-amber-200",
    imageKeyword: "classroom,students,creative",
  },
  "Needs Analysis": {
    icon: <CheckCircle2 className="w-5 h-5" />,
    color: "text-emerald-500 bg-emerald-50 border-emerald-200",
    imageKeyword: "writing,notes,analysis",
  },
  "Discussion": {
    icon: <MessageCircle className="w-5 h-5" />,
    color: "text-blue-500 bg-blue-50 border-blue-200",
    imageKeyword: "discussion,people,talking",
  },
  "Warm Up Short": {
    icon: <BookOpen className="w-5 h-5" />,
    color: "text-purple-500 bg-purple-50 border-purple-200",
    imageKeyword: "learning,books,quick",
  },
  "British Culture": {
    icon: <Globe className="w-5 h-5" />,
    color: "text-rose-500 bg-rose-50 border-rose-200",
    imageKeyword: "london,british,culture",
  },
  "Group Work": {
    icon: <Users className="w-5 h-5" />,
    color: "text-indigo-500 bg-indigo-50 border-indigo-200",
    imageKeyword: "teamwork,group,collaboration",
  },
};

export function ActivityCard({ category, value }: ActivityCardProps) {
  if (!value) return null;

  const config = categoryConfig[category];
  // Stable random image based on value
  const imageId = (value.length * 17) % 1000 + 100;
  const imageUrl = `https://images.unsplash.com/featured/800x600?${config.imageKeyword}&sig=${imageId}`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="mt-4 bg-white rounded-2xl overflow-hidden border border-border shadow-lg shadow-slate-200/50 group hover:shadow-xl hover:border-primary/30 transition-all duration-300"
    >
      <div className="relative h-48 overflow-hidden">
        {/* Placeholder image from Unsplash with descriptive comment */}
        {/* activity preview image matching category */}
        <img
          src={imageUrl}
          alt={`${category} preview`}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute bottom-4 left-4 right-4 flex items-center space-x-3">
          <div className={cn("p-2 rounded-xl backdrop-blur-md shadow-sm", config.color)}>
            {config.icon}
          </div>
          <h4 className="text-white font-display font-semibold text-lg drop-shadow-md">
            {value}
          </h4>
        </div>
      </div>
      <div className="p-4 bg-white">
        <p className="text-sm text-muted-foreground">
          Selected activity for <span className="font-semibold text-foreground">{category}</span>. 
          This will take approximately 15-20 minutes of class time.
        </p>
      </div>
    </motion.div>
  );
}
