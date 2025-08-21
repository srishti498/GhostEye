import React from 'react';
import { Card } from '@/components/ui/card';
import { AlertTriangle, Shield, TrendingUp, Users } from 'lucide-react';
import { ThreatMetrics } from '@/data/mockData';

interface ThreatMetricsProps {
  metrics: ThreatMetrics;
}

export const ThreatMetricsCards: React.FC<ThreatMetricsProps> = ({ metrics }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {/* Total Threats */}
      <Card className="p-6 bg-gradient-to-br from-card to-secondary/20 border-border hover:border-primary/30 transition-all duration-300">
        <div className="flex items-center justify-between mb-4">
          <div className="p-3 bg-primary/10 rounded-lg">
            <AlertTriangle className="w-6 h-6 text-primary" />
          </div>
          <span className="text-sm text-muted-foreground">Total</span>
        </div>
        <div>
          <h3 className="text-3xl font-bold text-foreground mb-1">{metrics.totalThreats}</h3>
          <p className="text-sm text-muted-foreground">Active Threats</p>
        </div>
      </Card>

      {/* Critical Threats */}
      <Card className="p-6 bg-gradient-to-br from-card to-red-500/5 border-border hover:border-red-500/30 transition-all duration-300">
        <div className="flex items-center justify-between mb-4">
          <div className="p-3 bg-red-500/10 rounded-lg">
            <Shield className="w-6 h-6 text-red-400" />
          </div>
          <span className="text-sm text-red-400/70">Critical</span>
        </div>
        <div>
          <h3 className="text-3xl font-bold text-red-400 mb-1">{metrics.criticalThreats}</h3>
          <p className="text-sm text-muted-foreground">High Priority</p>
        </div>
      </Card>

      {/* Risk Score */}
      <Card className="p-6 bg-gradient-to-br from-card to-orange-500/5 border-border hover:border-orange-500/30 transition-all duration-300">
        <div className="flex items-center justify-between mb-4">
          <div className="p-3 bg-orange-500/10 rounded-lg">
            <TrendingUp className="w-6 h-6 text-orange-400" />
          </div>
          <span className="text-sm text-orange-400/70">Score</span>
        </div>
        <div>
          <h3 className="text-3xl font-bold text-orange-400 mb-1">{metrics.riskScore.toFixed(1)}</h3>
          <p className="text-sm text-muted-foreground">Risk Level</p>
        </div>
      </Card>

      {/* Monitored Credentials */}
      <Card className="p-6 bg-gradient-to-br from-card to-green-500/5 border-border hover:border-green-500/30 transition-all duration-300">
        <div className="flex items-center justify-between mb-4">
          <div className="p-3 bg-green-500/10 rounded-lg">
            <Users className="w-6 h-6 text-green-400" />
          </div>
          <span className="text-sm text-green-400/70">Protected</span>
        </div>
        <div>
          <h3 className="text-3xl font-bold text-green-400 mb-1">{metrics.totalCredentialsMonitored.toLocaleString()}</h3>
          <p className="text-sm text-muted-foreground">Credentials</p>
        </div>
      </Card>
    </div>
  );
};