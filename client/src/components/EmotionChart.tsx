import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { motion } from 'framer-motion';

interface EmotionBreakdown {
  name: string;
  value: number;
  fill: string;
}

interface EmotionChartProps {
  data: EmotionBreakdown[];
}

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white/90 backdrop-blur-sm p-3 rounded-xl shadow-xl border border-white/50 text-xs font-semibold">
        <p className="text-slate-800">{payload[0].name}</p>
        <p className="text-primary">{(payload[0].value * 100).toFixed(1)}%</p>
      </div>
    );
  }
  return null;
};

export function EmotionChart({ data }: EmotionChartProps) {
  // Filter out very small values for cleaner chart
  const filteredData = data.filter(d => d.value > 0.05);

  return (
    <div className="h-[250px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={filteredData}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={80}
            paddingAngle={5}
            dataKey="value"
            stroke="none"
          >
            {filteredData.map((entry, index) => (
              <Cell 
                key={`cell-${index}`} 
                fill={entry.fill} 
                className="drop-shadow-sm hover:opacity-80 transition-opacity cursor-pointer"
              />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
          <Legend 
            verticalAlign="bottom" 
            height={36}
            formatter={(value) => <span className="text-slate-600 text-xs font-medium ml-1">{value}</span>}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
