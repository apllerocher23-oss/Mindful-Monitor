import { motion } from "framer-motion";

interface SentimentGaugeProps {
  score: number; // 0 to 1
  label: string;
}

export function SentimentGauge({ score, label }: SentimentGaugeProps) {
  // Convert 0-1 to percentage for display
  const percentage = Math.round(score * 100);
  
  // Determine color based on label/score
  // In this model, high score usually means stronger sentiment of that label.
  // Assuming 0-1 represents confidence/intensity.
  
  // Actually, for sentiment analysis, usually it's negative -> positive spectrum or confidence.
  // The schema says `score: number` and `label: string` (POSITIVE/NEGATIVE).
  
  const getColor = () => {
    if (label === "POSITIVE") return "text-emerald-500";
    if (label === "NEGATIVE") return "text-rose-500";
    return "text-slate-500";
  };
  
  const getGradient = () => {
    if (label === "POSITIVE") return "from-emerald-400 to-teal-500";
    if (label === "NEGATIVE") return "from-rose-400 to-red-500";
    return "from-slate-400 to-slate-500";
  };

  // Calculate rotation for gauge needle (-90deg to 90deg)
  const rotation = -90 + (score * 180);

  return (
    <div className="relative flex flex-col items-center justify-center p-6">
      {/* Gauge Background */}
      <div className="relative w-48 h-24 overflow-hidden mb-4">
        <div className="absolute top-0 left-0 w-48 h-48 rounded-full border-[12px] border-slate-100 box-border"></div>
        
        {/* Active Arc - Simplified for this demo as a full semi-circle with gradient */}
        {/* In a real D3 chart we'd map the arc exactly, but for CSS-only this is tricky. 
            Instead, let's use a needle approach on a static semi-circle. */}
      </div>

      {/* Needle - Absolute positioned */}
      <motion.div 
        className="absolute top-6 w-48 h-24 flex items-end justify-center overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <motion.div
          className="w-1 h-24 bg-slate-800 origin-bottom rounded-full z-10"
          initial={{ rotate: -90 }}
          animate={{ rotate: rotation }}
          transition={{ type: "spring", stiffness: 60, damping: 15 }}
          style={{ marginBottom: "-4px" }} 
        />
        <div className="absolute bottom-0 w-4 h-4 rounded-full bg-slate-800 z-20" />
      </motion.div>

      {/* Text Display */}
      <div className="text-center mt-2 z-10">
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className={`text-4xl font-display font-bold bg-clip-text text-transparent bg-gradient-to-r ${getGradient()}`}
        >
          {percentage}%
        </motion.div>
        <p className={`text-sm font-semibold tracking-wider uppercase ${getColor()}`}>
          {label} Confidence
        </p>
      </div>
    </div>
  );
}
