import React, { useState } from 'react';
import { Navigation } from '@/components/Navigation';
import { ThreatMetricsCards } from '@/components/ThreatMetrics';
import { ThreatTable } from '@/components/ThreatTable';
import { ThreatCharts } from '@/components/ThreatCharts';
import { ScannerInterface } from '@/components/ScannerInterface';
import { SearchInterface } from '@/components/SearchInterface';
import { 
  mockThreatAlerts, 
  mockThreatMetrics, 
  mockRiskTrendsData, 
  mockScanningActivity 
} from '@/data/mockData';

export const Dashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <div className="space-y-8">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">Threat Intelligence Dashboard</h1>
              <p className="text-muted-foreground">Real-time monitoring of dark web threats and credential leaks</p>
            </div>
            
            <ThreatMetricsCards metrics={mockThreatMetrics} />
            <ThreatCharts 
              riskTrendsData={mockRiskTrendsData} 
              scanningActivity={mockScanningActivity} 
            />
            <ThreatTable threats={mockThreatAlerts.slice(0, 5)} />
          </div>
        );
      
      case 'threats':
        return (
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">Threat Alerts</h1>
              <p className="text-muted-foreground">Comprehensive view of all detected threats and compromised credentials</p>
            </div>
            <ThreatTable threats={mockThreatAlerts} />
          </div>
        );
      
      case 'scan':
        return (
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">Dark Web Scanner</h1>
              <p className="text-muted-foreground">Initiate scans of dark web marketplaces and forums</p>
            </div>
            <ScannerInterface />
          </div>
        );
      
      case 'search':
        return (
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">Credential Search</h1>
              <p className="text-muted-foreground">Search for specific credentials in our threat intelligence database</p>
            </div>
            <SearchInterface />
          </div>
        );
      
      case 'settings':
        return (
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">Settings</h1>
              <p className="text-muted-foreground">Configure monitoring parameters and notifications</p>
            </div>
            <div className="bg-card border border-border rounded-lg p-8 text-center">
              <p className="text-muted-foreground">Settings panel coming soon...</p>
            </div>
          </div>
        );
      
      default:
        return null;
    }
  };

  return (
    <div className="flex min-h-screen bg-background">
      <Navigation activeTab={activeTab} onTabChange={setActiveTab} />
      
      <main className="flex-1 p-8 overflow-auto">
        <div className="max-w-7xl mx-auto">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};