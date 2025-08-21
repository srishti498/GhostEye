import React from 'react';
import { Card } from '@/components/ui/card';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';

interface ThreatChartsProps {
  riskTrendsData: any[];
  scanningActivity: any[];
}

const RISK_COLORS = {
  critical: '#ef4444',
  high: '#f97316', 
  medium: '#eab308',
  low: '#22c55e'
};

const PIE_DATA = [
  { name: 'Critical', value: 23, color: '#ef4444' },
  { name: 'High', value: 45, color: '#f97316' },
  { name: 'Medium', value: 32, color: '#eab308' },
  { name: 'Low', value: 47, color: '#22c55e' },
];

export const ThreatCharts: React.FC<ThreatChartsProps> = ({ riskTrendsData, scanningActivity }) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
      {/* Risk Trends Chart */}
      <Card className="p-6 bg-card border-border">
        <h3 className="text-lg font-bold text-foreground mb-4">Risk Trends (7 Days)</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={riskTrendsData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis 
                dataKey="date" 
                stroke="hsl(var(--muted-foreground))"
                fontSize={12}
                tickFormatter={(date) => new Date(date).toLocaleDateString().slice(0, -5)}
              />
              <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
              <Line 
                type="monotone" 
                dataKey="critical" 
                stroke={RISK_COLORS.critical} 
                strokeWidth={2}
                dot={{ fill: RISK_COLORS.critical, r: 4 }}
              />
              <Line 
                type="monotone" 
                dataKey="high" 
                stroke={RISK_COLORS.high} 
                strokeWidth={2}
                dot={{ fill: RISK_COLORS.high, r: 4 }}
              />
              <Line 
                type="monotone" 
                dataKey="medium" 
                stroke={RISK_COLORS.medium} 
                strokeWidth={2}
                dot={{ fill: RISK_COLORS.medium, r: 4 }}
              />
              <Line 
                type="monotone" 
                dataKey="low" 
                stroke={RISK_COLORS.low} 
                strokeWidth={2}
                dot={{ fill: RISK_COLORS.low, r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
        
        {/* Legend */}
        <div className="flex flex-wrap gap-4 mt-4">
          {Object.entries(RISK_COLORS).map(([level, color]) => (
            <div key={level} className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: color }}></div>
              <span className="text-sm text-muted-foreground capitalize">{level}</span>
            </div>
          ))}
        </div>
      </Card>

      {/* Risk Distribution Pie Chart */}
      <Card className="p-6 bg-card border-border">
        <h3 className="text-lg font-bold text-foreground mb-4">Risk Distribution</h3>
        <div className="h-64 flex items-center justify-center">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={PIE_DATA}
                cx="50%"
                cy="50%"
                innerRadius={40}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
              >
                {PIE_DATA.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Legend */}
        <div className="grid grid-cols-2 gap-3 mt-4">
          {PIE_DATA.map((entry) => (
            <div key={entry.name} className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: entry.color }}></div>
                <span className="text-sm text-muted-foreground">{entry.name}</span>
              </div>
              <span className="text-sm font-medium text-foreground">{entry.value}</span>
            </div>
          ))}
        </div>
      </Card>

      {/* Scanning Activity Chart */}
      <Card className="p-6 bg-card border-border lg:col-span-2">
        <h3 className="text-lg font-bold text-foreground mb-4">Scanning Activity (24H)</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={scanningActivity}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis 
                dataKey="hour" 
                stroke="hsl(var(--muted-foreground))" 
                fontSize={12}
              />
              <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
              <Bar 
                dataKey="scans" 
                fill="hsl(var(--primary))" 
                opacity={0.7}
                radius={[4, 4, 0, 0]}
              />
              <Bar 
                dataKey="threats" 
                fill={RISK_COLORS.critical}
                opacity={0.8}
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
        
        {/* Legend */}
        <div className="flex gap-4 mt-4">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 rounded bg-primary opacity-70"></div>
            <span className="text-sm text-muted-foreground">Scans Completed</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 rounded" style={{ backgroundColor: RISK_COLORS.critical, opacity: 0.8 }}></div>
            <span className="text-sm text-muted-foreground">Threats Found</span>
          </div>
        </div>
      </Card>
    </div>
  );
};