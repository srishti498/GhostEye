import React from 'react';
import { Shield, Search, AlertTriangle, BarChart3, Settings, Scan } from 'lucide-react';
import { cn } from '@/lib/utils';

interface NavigationProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const navigationItems = [
  { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
  { id: 'threats', label: 'Threat Alerts', icon: AlertTriangle },
  { id: 'scan', label: 'Dark Web Scan', icon: Scan },
  { id: 'search', label: 'Credential Search', icon: Search },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export const Navigation: React.FC<NavigationProps> = ({ activeTab, onTabChange }) => {
  return (
    <nav className="w-64 bg-card border-r border-border flex flex-col">
      {/* Logo/Brand */}
      <div className="p-6 border-b border-border">
        <div className="flex items-center space-x-3">
          <Shield className="w-8 h-8 text-primary glow-primary" />
          <div>
            <h1 className="text-xl font-bold text-foreground">DarkWeb</h1>
            <p className="text-sm text-muted-foreground">Threat Monitor</p>
          </div>
        </div>
      </div>

      {/* Navigation Items */}
      <div className="flex-1 p-4">
        <ul className="space-y-2">
          {navigationItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            
            return (
              <li key={item.id}>
                <button
                  onClick={() => onTabChange(item.id)}
                  className={cn(
                    "w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200",
                    "hover:bg-secondary/50 hover:text-primary",
                    isActive 
                      ? "bg-primary/10 text-primary border border-primary/20 glow-primary" 
                      : "text-muted-foreground"
                  )}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{item.label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Status Indicator */}
      <div className="p-4 border-t border-border">
        <div className="flex items-center space-x-3 p-3 bg-secondary/20 rounded-lg">
          <div className="w-3 h-3 rounded-full bg-primary animate-pulse"></div>
          <div>
            <p className="text-sm font-medium text-foreground">System Active</p>
            <p className="text-xs text-muted-foreground">Monitoring 24/7</p>
          </div>
        </div>
      </div>
    </nav>
  );
};