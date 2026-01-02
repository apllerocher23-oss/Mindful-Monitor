import { useState } from "react";
import { useAnalyzeSentiment } from "@/hooks/use-sentiment";
import { Button } from "@/components/ui/button";
import { SentimentGauge } from "@/components/SentimentGauge";
import { EmotionChart } from "@/components/EmotionChart";
import { ResourceCard } from "@/components/ResourceCard";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Heart, 
  ShieldAlert, 
  Phone, 
  ExternalLink, 
  Activity, 
  Sparkles,
  MessageSquareHeart
} from "lucide-react";

export default function Home() {
  const [text, setText] = useState("");
  const { mutate, data: result, isPending, error } = useAnalyzeSentiment();

  const handleAnalyze = () => {
    if (!text.trim()) return;
    mutate({ text });
  };

  const isCrisis = result?.isCrisis;
  const riskColor = result?.riskLevel === "High" 
    ? "text-rose-600 bg-rose-50 border-rose-200" 
    : result?.riskLevel === "Medium"
    ? "text-amber-600 bg-amber-50 border-amber-200"
    : "text-emerald-600 bg-emerald-50 border-emerald-200";

  return (
    <div className="min-h-screen pb-20 px-4 md:px-8 max-w-7xl mx-auto pt-8 md:pt-16">
      
      {/* Header */}
      <header className="text-center mb-12 md:mb-20">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center justify-center p-3 bg-white/60 backdrop-blur-xl rounded-2xl shadow-lg mb-6 border border-white/40">
            <Heart className="w-8 h-8 text-primary mr-3 fill-primary/20" />
            <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-slate-900 to-slate-600">
              Mindful<span className="text-primary">Monitor</span>
            </h1>
          </div>
          <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Understand the emotional tone of your messages. 
            Detect hidden sentiment patterns and get support when you need it most.
          </p>
        </motion.div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Input */}
        <div className="lg:col-span-5 space-y-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="glass-panel rounded-3xl p-6 md:p-8"
          >
            <div className="flex justify-between items-center mb-4">
              <label className="text-sm font-bold text-slate-500 uppercase tracking-wider flex items-center gap-2">
                <MessageSquareHeart className="w-4 h-4" />
                Input Text
              </label>
              <span className={`text-xs font-mono font-medium ${text.length > 800 ? "text-amber-500" : "text-slate-400"}`}>
                {text.length}/1000
              </span>
            </div>
            
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value.slice(0, 1000))}
              placeholder="Paste a social media post, message, or journal entry here to analyze its emotional tone..."
              className="w-full h-64 p-4 rounded-xl bg-slate-50/50 border-2 border-slate-100 focus:border-primary/50 focus:ring-4 focus:ring-primary/10 focus:bg-white transition-all duration-300 resize-none text-lg text-slate-800 placeholder:text-slate-400 leading-relaxed"
            />

            <div className="mt-6 flex items-center justify-end">
              <Button 
                onClick={handleAnalyze} 
                disabled={isPending || !text.trim()}
                size="lg"
                className="w-full md:w-auto font-bold text-lg shadow-xl shadow-primary/20"
              >
                {isPending ? (
                  <>
                    <Sparkles className="w-5 h-5 mr-2 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <Activity className="w-5 h-5 mr-2" />
                    Analyze Sentiment
                  </>
                )}
              </Button>
            </div>
            
            {error && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="mt-4 p-4 rounded-xl bg-rose-50 text-rose-600 border border-rose-100 text-sm font-medium"
              >
                {error.message}
              </motion.div>
            )}
          </motion.div>

          {/* Tips Card */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="p-6 rounded-2xl bg-white/40 border border-white/40 text-sm text-slate-600"
          >
            <h4 className="font-bold text-slate-800 mb-2 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-500" />
              How it works
            </h4>
            <p>
              Our AI analyzes the emotional weight of your words using advanced natural language processing. 
              We detect sentiment polarity and potential risk indicators to provide helpful resources.
            </p>
          </motion.div>
        </div>

        {/* Right Column: Results */}
        <div className="lg:col-span-7 space-y-6">
          <AnimatePresence mode="wait">
            {!result ? (
              // Empty State
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="h-full min-h-[400px] flex flex-col items-center justify-center p-8 text-center text-slate-400 border-2 border-dashed border-slate-200 rounded-3xl"
              >
                <div className="w-24 h-24 rounded-full bg-slate-100 flex items-center justify-center mb-4">
                  <Activity className="w-10 h-10 text-slate-300" />
                </div>
                <p className="text-lg font-medium">Ready to analyze</p>
                <p className="text-sm mt-1">Enter text on the left to see emotional breakdown</p>
              </motion.div>
            ) : (
              // Results Dashboard
              <motion.div
                key="results"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="space-y-6"
              >
                {/* Top Stats Row */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Gauge Card */}
                  <div className="glass-panel rounded-3xl p-6 flex flex-col items-center justify-between">
                    <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider w-full mb-2">Overall Sentiment</h3>
                    <div className="flex-1 flex items-center">
                      <SentimentGauge score={result.score} label={result.label} />
                    </div>
                  </div>

                  {/* Risk & Breakdown Card */}
                  <div className="glass-panel rounded-3xl p-6 flex flex-col">
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider">Analysis Result</h3>
                      <span className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wide border ${riskColor}`}>
                        {result.riskLevel} Risk
                      </span>
                    </div>
                    
                    <div className="flex-1 min-h-[200px] relative">
                      <EmotionChart data={result.breakdown} />
                      {/* Center label for donut chart */}
                      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                        <div className="text-center opacity-30 scale-75">
                          <Activity className="w-12 h-12 mx-auto" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Crisis Support Section - Only shows if High Risk/Crisis */}
                {isCrisis && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="overflow-hidden"
                  >
                    <div className="p-1 bg-gradient-to-r from-rose-400 to-orange-400 rounded-3xl shadow-xl shadow-rose-200/50">
                      <div className="bg-white rounded-[20px] p-6 md:p-8">
                        <div className="flex items-start gap-4 mb-8">
                          <div className="p-3 bg-rose-100 rounded-xl text-rose-600">
                            <ShieldAlert className="w-8 h-8" />
                          </div>
                          <div>
                            <h2 className="text-2xl font-bold text-slate-800 font-display">Support Resources Detected</h2>
                            <p className="text-slate-600 mt-1">
                              Based on the analysis, this text contains indicators of high distress. 
                              If you or someone else is going through a hard time, support is available.
                            </p>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <ResourceCard
                            title="Suicide & Crisis Lifeline"
                            description="Free, confidential support for people in distress, 24/7."
                            icon={Phone}
                            phone="988"
                            colorClass="border-rose-500"
                            delay={0.1}
                          />
                          <ResourceCard
                            title="Crisis Text Line"
                            description="Text HOME to 741741 to connect with a Crisis Counselor."
                            icon={MessageSquareHeart}
                            phone="741741"
                            colorClass="border-blue-500"
                            delay={0.2}
                          />
                          <ResourceCard
                            title="Find a Therapist"
                            description="Psychology Today's directory of mental health professionals."
                            icon={ExternalLink}
                            link="https://www.psychologytoday.com/us/therapists"
                            colorClass="border-teal-500"
                            delay={0.3}
                          />
                          <ResourceCard
                            title="Self-Care Resources"
                            description="Guided meditations and grounding techniques."
                            icon={Heart}
                            link="https://www.calm.com/blog/mindfulness-resources"
                            colorClass="border-purple-500"
                            delay={0.4}
                          />
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
