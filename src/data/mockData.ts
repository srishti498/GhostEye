// Mock data for DarkWeb Threat Monitor Demo

export interface ThreatAlert {
  id: string;
  email: string;
  domain: string;
  password: string;
  source: string;
  riskLevel: 'critical' | 'high' | 'medium' | 'low';
  dateFound: string;
  creditsUsed: number;
  status: 'active' | 'resolved' | 'investigating';
}

export interface ThreatMetrics {
  totalThreats: number;
  criticalThreats: number;
  resolvedThreats: number;
  newThreatsToday: number;
  totalCredentialsMonitored: number;
  riskScore: number;
}

export interface DomainRiskData {
  domain: string;
  riskLevel: 'critical' | 'high' | 'medium' | 'low';
  threatsFound: number;
  lastScan: string;
}

// Mock threat alerts data
export const mockThreatAlerts: ThreatAlert[] = [
  {
    id: "1",
    email: "admin@techcorp.com",
    domain: "techcorp.com",
    password: "admin123***",
    source: "DarkMarket_v3.onion",
    riskLevel: "critical",
    dateFound: "2024-01-20T10:30:00Z",
    creditsUsed: 15,
    status: "active"
  },
  {
    id: "2", 
    email: "john.doe@acmecorp.com",
    domain: "acmecorp.com",
    password: "password***",
    source: "LeakDB_forum.onion",
    riskLevel: "high",
    dateFound: "2024-01-20T08:15:00Z",
    creditsUsed: 12,
    status: "investigating"
  },
  {
    id: "3",
    email: "support@fintech.io",
    domain: "fintech.io", 
    password: "support2023***",
    source: "BreachCollection.onion",
    riskLevel: "medium",
    dateFound: "2024-01-19T14:45:00Z",
    creditsUsed: 8,
    status: "resolved"
  },
  {
    id: "4",
    email: "info@startup.dev",
    domain: "startup.dev",
    password: "welcome***",
    source: "CyberMarket.onion",
    riskLevel: "critical",
    dateFound: "2024-01-19T11:20:00Z", 
    creditsUsed: 18,
    status: "active"
  },
  {
    id: "5",
    email: "user@example.org",
    domain: "example.org",
    password: "user123***",
    source: "DeepWebDB.onion",
    riskLevel: "low",
    dateFound: "2024-01-18T16:30:00Z",
    creditsUsed: 5,
    status: "resolved"
  },
  {
    id: "6",
    email: "ceo@unicorn.com",
    domain: "unicorn.com", 
    password: "ceo2024***",
    source: "EliteHackers.onion",
    riskLevel: "critical",
    dateFound: "2024-01-18T09:10:00Z",
    creditsUsed: 20,
    status: "active"
  }
];

// Mock threat metrics
export const mockThreatMetrics: ThreatMetrics = {
  totalThreats: 147,
  criticalThreats: 23,
  resolvedThreats: 89,
  newThreatsToday: 8,
  totalCredentialsMonitored: 2847,
  riskScore: 7.3
};

// Mock domain risk data
export const mockDomainRiskData: DomainRiskData[] = [
  {
    domain: "techcorp.com",
    riskLevel: "critical",
    threatsFound: 12,
    lastScan: "2024-01-20T10:30:00Z"
  },
  {
    domain: "acmecorp.com", 
    riskLevel: "high",
    threatsFound: 8,
    lastScan: "2024-01-20T08:15:00Z"
  },
  {
    domain: "fintech.io",
    riskLevel: "medium", 
    threatsFound: 3,
    lastScan: "2024-01-19T14:45:00Z"
  },
  {
    domain: "startup.dev",
    riskLevel: "critical",
    threatsFound: 15,
    lastScan: "2024-01-19T11:20:00Z"
  },
  {
    domain: "example.org",
    riskLevel: "low",
    threatsFound: 1,
    lastScan: "2024-01-18T16:30:00Z"
  }
];

// Mock chart data for risk trends
export const mockRiskTrendsData = [
  { date: '2024-01-15', critical: 18, high: 25, medium: 12, low: 8 },
  { date: '2024-01-16', critical: 20, high: 23, medium: 15, low: 6 },
  { date: '2024-01-17', critical: 16, high: 28, medium: 18, low: 9 },
  { date: '2024-01-18', critical: 22, high: 30, medium: 14, low: 7 },
  { date: '2024-01-19', critical: 25, high: 27, medium: 16, low: 5 },
  { date: '2024-01-20', critical: 23, high: 32, medium: 20, low: 8 },
];

// Mock scanning activity data
export const mockScanningActivity = [
  { hour: '00:00', scans: 12, threats: 2 },
  { hour: '04:00', scans: 8, threats: 1 },
  { hour: '08:00', scans: 24, threats: 5 },
  { hour: '12:00', scans: 18, threats: 3 },
  { hour: '16:00', scans: 32, threats: 8 },
  { hour: '20:00', scans: 28, threats: 6 },
];