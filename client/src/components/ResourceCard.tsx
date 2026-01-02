import { LucideIcon } from "lucide-react";
import { motion } from "framer-motion";

interface ResourceCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  phone?: string;
  link?: string;
  colorClass: string;
  delay?: number;
}

export function ResourceCard({ 
  title, 
  description, 
  icon: Icon, 
  phone, 
  link, 
  colorClass,
  delay = 0 
}: ResourceCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5 }}
      className={`relative overflow-hidden rounded-2xl p-6 bg-white shadow-lg border-l-4 ${colorClass} hover:shadow-xl hover:-translate-y-1 transition-all duration-300`}
    >
      <div className="flex items-start gap-4">
        <div className={`p-3 rounded-xl bg-opacity-10 shrink-0 ${colorClass.replace('border-', 'bg-')}`}>
          <Icon className={`w-6 h-6 ${colorClass.replace('border-', 'text-')}`} />
        </div>
        <div className="flex-1">
          <h3 className="text-lg font-bold text-slate-800 mb-1 font-display">{title}</h3>
          <p className="text-sm text-slate-600 mb-4 leading-relaxed">{description}</p>
          
          <div className="flex gap-3 mt-auto">
            {phone && (
              <a 
                href={`tel:${phone}`}
                className="px-4 py-2 rounded-lg bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 transition-colors flex items-center gap-2"
              >
                Call {phone}
              </a>
            )}
            {link && (
              <a 
                href={link}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 rounded-lg bg-slate-100 text-slate-700 text-xs font-bold hover:bg-slate-200 transition-colors"
              >
                Visit Website
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
