import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Search, Shield, AlertTriangle, CheckCircle } from 'lucide-react';
import { mockThreatAlerts } from '@/data/mockData';
import { cn } from '@/lib/utils';

interface SearchResult {
  email: string;
  domain: string;
  riskLevel: string;
  sources: string[];
  lastSeen: string;
}

export const SearchInterface: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [searchResults, setSearchResults] = useState<SearchResult[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  const performSearch = async () => {
    if (!searchTerm.trim()) return;
    
    setIsSearching(true);
    setHasSearched(true);
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Filter mock data based on search term
    const matches = mockThreatAlerts.filter(alert => 
      alert.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      alert.domain.toLowerCase().includes(searchTerm.toLowerCase())
    );
    
    // Transform to search results format
    const results: SearchResult[] = matches.map(alert => ({
      email: alert.email,
      domain: alert.domain,
      riskLevel: alert.riskLevel,
      sources: [alert.source],
      lastSeen: alert.dateFound
    }));
    
    setSearchResults(results);
    setIsSearching(false);
  };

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

  const getRiskIcon = (riskLevel: string) => {
    switch (riskLevel) {
      case 'critical':
      case 'high':
        return <AlertTriangle className="w-4 h-4" />;
      case 'medium':
        return <Shield className="w-4 h-4" />;
      case 'low':
        return <CheckCircle className="w-4 h-4" />;
      default:
        return <Shield className="w-4 h-4" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Search Interface */}
      <Card className="p-6 bg-card border-border">
        <div className="flex items-center space-x-3 mb-6">
          <Search className="w-6 h-6 text-primary" />
          <h2 className="text-xl font-bold text-foreground">Credential Search</h2>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4">
          <Input
            placeholder="Enter email address or domain to search..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && performSearch()}
            className="flex-1 bg-secondary/20 border-border"
            disabled={isSearching}
          />
          <Button 
            onClick={performSearch} 
            disabled={!searchTerm.trim() || isSearching}
            className="bg-primary hover:bg-primary/80 text-primary-foreground min-w-[120px]"
          >
            {isSearching ? (
              <div className="flex items-center">
                <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin mr-2"></div>
                Searching...
              </div>
            ) : (
              <>
                <Search className="w-4 h-4 mr-2" />
                Search
              </>
            )}
          </Button>
        </div>
      </Card>

      {/* Search Results */}
      {hasSearched && (
        <Card className="p-6 bg-card border-border">
          <h3 className="text-lg font-bold text-foreground mb-4">
            Search Results for "{searchTerm}"
          </h3>
          
          {searchResults.length === 0 ? (
            <div className="text-center py-12">
              <CheckCircle className="w-16 h-16 text-green-400 mx-auto mb-4" />
              <h4 className="text-xl font-semibold text-foreground mb-2">Good News!</h4>
              <p className="text-muted-foreground">
                No compromised credentials found for this search term.
              </p>
              <div className="mt-6 p-4 bg-green-500/10 border border-green-500/20 rounded-lg inline-block">
                <p className="text-green-400 text-sm font-medium">
                  ✓ Your credentials appear to be safe
                </p>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center justify-between mb-4">
                <p className="text-muted-foreground">
                  Found {searchResults.length} result{searchResults.length !== 1 ? 's' : ''}
                </p>
                <Badge className="risk-critical border">
                  Action Required
                </Badge>
              </div>

              {searchResults.map((result, index) => (
                <div key={index} className="p-4 bg-secondary/20 border border-border rounded-lg">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h4 className="font-semibold text-foreground flex items-center">
                        {getRiskIcon(result.riskLevel)}
                        <span className="ml-2">{result.email}</span>
                      </h4>
                      <p className="text-sm text-muted-foreground">{result.domain}</p>
                    </div>
                    <Badge className={cn("px-3 py-1", getRiskBadgeClass(result.riskLevel))}>
                      {result.riskLevel.toUpperCase()}
                    </Badge>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">Sources Found:</span>
                      <div className="mt-1">
                        {result.sources.map((source, idx) => (
                          <code key={idx} className="block text-xs text-orange-400 bg-orange-500/10 px-2 py-1 rounded mt-1">
                            {source}
                          </code>
                        ))}
                      </div>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Last Seen:</span>
                      <p className="text-foreground mt-1">{new Date(result.lastSeen).toLocaleDateString()}</p>
                    </div>
                  </div>

                  {/* Recommendations */}
                  <div className="mt-4 p-3 bg-red-500/10 border border-red-500/20 rounded">
                    <h5 className="text-red-400 font-medium mb-2">⚠️ Immediate Actions Required:</h5>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      <li>• Change password immediately</li>
                      <li>• Enable two-factor authentication</li>
                      <li>• Monitor account for suspicious activity</li>
                      <li>• Update passwords on all related accounts</li>
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          )}
        </Card>
      )}
    </div>
  );
};