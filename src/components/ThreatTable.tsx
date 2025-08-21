import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Search, Filter, Download, Eye, EyeOff } from 'lucide-react';
import { ThreatAlert } from '@/data/mockData';
import { cn } from '@/lib/utils';

interface ThreatTableProps {
  threats: ThreatAlert[];
}

const getRiskBadgeClass = (riskLevel: string) => {
  switch (riskLevel) {
    case 'critical':
      return 'risk-critical glow-threat border';
    case 'high':
      return 'risk-high border';
    case 'medium':
      return 'risk-medium border';
    case 'low':
      return 'risk-low border';
    default:
      return 'bg-secondary border';
  }
};

const getStatusBadgeClass = (status: string) => {
  switch (status) {
    case 'active':
      return 'bg-red-500/10 text-red-400 border-red-500/20';
    case 'investigating':
      return 'bg-orange-500/10 text-orange-400 border-orange-500/20';
    case 'resolved':
      return 'bg-green-500/10 text-green-400 border-green-500/20';
    default:
      return 'bg-secondary border';
  }
};

export const ThreatTable: React.FC<ThreatTableProps> = ({ threats }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRisk, setSelectedRisk] = useState<string>('');
  const [showPasswords, setShowPasswords] = useState(false);

  const filteredThreats = threats.filter(threat => {
    const matchesSearch = 
      threat.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      threat.domain.toLowerCase().includes(searchTerm.toLowerCase()) ||
      threat.source.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesRisk = selectedRisk === '' || threat.riskLevel === selectedRisk;
    
    return matchesSearch && matchesRisk;
  });

  return (
    <Card className="p-6 bg-card border-border">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-foreground">Threat Alerts</h2>
        <div className="flex items-center space-x-3">
          <Button variant="outline" size="sm" onClick={() => setShowPasswords(!showPasswords)}>
            {showPasswords ? <EyeOff className="w-4 h-4 mr-2" /> : <Eye className="w-4 h-4 mr-2" />}
            {showPasswords ? 'Hide' : 'Show'} Passwords
          </Button>
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Search and Filter Controls */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search by email, domain, or source..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 bg-secondary/20 border-border"
          />
        </div>
        <select
          value={selectedRisk}
          onChange={(e) => setSelectedRisk(e.target.value)}
          className="px-3 py-2 bg-secondary/20 border border-border rounded-md text-foreground"
        >
          <option value="">All Risk Levels</option>
          <option value="critical">Critical</option>
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left py-3 px-4 text-muted-foreground font-medium">Email/Domain</th>
              <th className="text-left py-3 px-4 text-muted-foreground font-medium">Password</th>
              <th className="text-left py-3 px-4 text-muted-foreground font-medium">Source</th>
              <th className="text-left py-3 px-4 text-muted-foreground font-medium">Risk Level</th>
              <th className="text-left py-3 px-4 text-muted-foreground font-medium">Status</th>
              <th className="text-left py-3 px-4 text-muted-foreground font-medium">Date Found</th>
            </tr>
          </thead>
          <tbody>
            {filteredThreats.map((threat) => (
              <tr key={threat.id} className="border-b border-border/50 hover:bg-secondary/20 transition-colors">
                <td className="py-4 px-4">
                  <div>
                    <p className="font-medium text-foreground">{threat.email}</p>
                    <p className="text-sm text-muted-foreground">{threat.domain}</p>
                  </div>
                </td>
                <td className="py-4 px-4">
                  <code className="px-2 py-1 bg-secondary/40 rounded text-sm font-mono">
                    {showPasswords ? threat.password : '•'.repeat(8) + '***'}
                  </code>
                </td>
                <td className="py-4 px-4">
                  <code className="text-sm text-muted-foreground">{threat.source}</code>
                </td>
                <td className="py-4 px-4">
                  <Badge className={cn("px-3 py-1 text-xs font-medium", getRiskBadgeClass(threat.riskLevel))}>
                    {threat.riskLevel.toUpperCase()}
                  </Badge>
                </td>
                <td className="py-4 px-4">
                  <Badge className={cn("px-3 py-1 text-xs font-medium", getStatusBadgeClass(threat.status))}>
                    {threat.status.toUpperCase()}
                  </Badge>
                </td>
                <td className="py-4 px-4 text-sm text-muted-foreground">
                  {new Date(threat.dateFound).toLocaleDateString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      {filteredThreats.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground">No threats found matching your criteria.</p>
        </div>
      )}
    </Card>
  );
};