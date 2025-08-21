import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Scan, Play, Pause, RotateCcw, AlertTriangle } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ScanResult {
  source: string;
  status: 'scanning' | 'completed' | 'failed';
  threatsFound: number;
  progress: number;
}

export const ScannerInterface: React.FC = () => {
  const [isScanning, setIsScanning] = useState(false);
  const [scanResults, setScanResults] = useState<ScanResult[]>([]);
  const [targetDomain, setTargetDomain] = useState('');

  const darkWebSources = [
    'DarkMarket_v3.onion',
    'LeakDB_forum.onion', 
    'BreachCollection.onion',
    'CyberMarket.onion',
    'DeepWebDB.onion',
    'EliteHackers.onion',
    'ShadowNet_forum.onion',
    'DataBreach_market.onion'
  ];

  const startScan = () => {
    if (!targetDomain.trim()) return;
    
    setIsScanning(true);
    const initialResults: ScanResult[] = darkWebSources.map(source => ({
      source,
      status: 'scanning' as const,
      threatsFound: 0,
      progress: 0
    }));
    
    setScanResults(initialResults);

    // Simulate scanning progress
    initialResults.forEach((result, index) => {
      setTimeout(() => {
        const interval = setInterval(() => {
          setScanResults(prevResults => {
            const newResults = [...prevResults];
            const currentResult = newResults[index];
            
            if (currentResult.progress >= 100) {
              clearInterval(interval);
              currentResult.status = 'completed';
              currentResult.threatsFound = Math.floor(Math.random() * 5);
              
              // Check if all scans are complete
              const allCompleted = newResults.every(r => r.status === 'completed');
              if (allCompleted) {
                setIsScanning(false);
              }
              return newResults;
            }
            
            currentResult.progress += Math.random() * 15;
            return newResults;
          });
        }, 500);
      }, index * 300);
    });
  };

  const stopScan = () => {
    setIsScanning(false);
    setScanResults(prev => prev.map(result => ({
      ...result,
      status: result.progress >= 100 ? 'completed' : 'failed'
    })));
  };

  const resetScan = () => {
    setIsScanning(false);
    setScanResults([]);
  };

  const getStatusBadge = (status: string, threatsFound: number) => {
    switch (status) {
      case 'scanning':
        return <Badge className="bg-primary/10 text-primary border-primary/20">Scanning...</Badge>;
      case 'completed':
        return threatsFound > 0 
          ? <Badge className="risk-critical border">Threats Found</Badge>
          : <Badge className="risk-low border">Clean</Badge>;
      case 'failed':
        return <Badge className="bg-secondary text-muted-foreground border">Failed</Badge>;
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      {/* Scanner Controls */}
      <Card className="p-6 bg-card border-border">
        <div className="flex items-center space-x-3 mb-6">
          <Scan className="w-6 h-6 text-primary" />
          <h2 className="text-xl font-bold text-foreground">Dark Web Scanner</h2>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <Input
            placeholder="Enter domain to monitor (e.g., company.com)"
            value={targetDomain}
            onChange={(e) => setTargetDomain(e.target.value)}
            className="flex-1 bg-secondary/20 border-border"
            disabled={isScanning}
          />
          <div className="flex gap-2">
            {!isScanning ? (
              <Button 
                onClick={startScan} 
                disabled={!targetDomain.trim()}
                className="bg-primary hover:bg-primary/80 text-primary-foreground"
              >
                <Play className="w-4 h-4 mr-2" />
                Start Scan
              </Button>
            ) : (
              <Button onClick={stopScan} variant="destructive">
                <Pause className="w-4 h-4 mr-2" />
                Stop
              </Button>
            )}
            <Button onClick={resetScan} variant="outline" disabled={isScanning}>
              <RotateCcw className="w-4 h-4 mr-2" />
              Reset
            </Button>
          </div>
        </div>

        {/* Overall Progress */}
        {isScanning && (
          <div className="mb-6">
            <div className="flex justify-between text-sm text-muted-foreground mb-2">
              <span>Scanning Progress</span>
              <span>{Math.round((scanResults.filter(r => r.status === 'completed').length / scanResults.length) * 100)}%</span>
            </div>
            <Progress 
              value={(scanResults.filter(r => r.status === 'completed').length / scanResults.length) * 100}
              className="h-2"
            />
          </div>
        )}
      </Card>

      {/* Scan Results */}
      {scanResults.length > 0 && (
        <Card className="p-6 bg-card border-border">
          <h3 className="text-lg font-bold text-foreground mb-4 flex items-center">
            <AlertTriangle className="w-5 h-5 mr-2 text-orange-400" />
            Scan Results - {targetDomain}
          </h3>
          
          <div className="space-y-4">
            {scanResults.map((result, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-secondary/20 rounded-lg border border-border">
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <code className="text-sm text-muted-foreground">{result.source}</code>
                    {getStatusBadge(result.status, result.threatsFound)}
                  </div>
                  
                  {result.status === 'scanning' && (
                    <Progress value={result.progress} className="h-1" />
                  )}
                  
                  {result.status === 'completed' && result.threatsFound > 0 && (
                    <p className="text-sm text-red-400 mt-2">
                      {result.threatsFound} potential threat{result.threatsFound !== 1 ? 's' : ''} detected
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
          
          {/* Summary */}
          {scanResults.every(r => r.status !== 'scanning') && (
            <div className="mt-6 p-4 bg-primary/10 border border-primary/20 rounded-lg">
              <h4 className="font-semibold text-foreground mb-2">Scan Summary</h4>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-muted-foreground">Sources Scanned:</span>
                  <span className="ml-2 text-foreground font-medium">{scanResults.length}</span>
                </div>
                <div>
                  <span className="text-muted-foreground">Total Threats:</span>
                  <span className="ml-2 text-red-400 font-medium">
                    {scanResults.reduce((total, r) => total + r.threatsFound, 0)}
                  </span>
                </div>
              </div>
            </div>
          )}
        </Card>
      )}
    </div>
  );
};