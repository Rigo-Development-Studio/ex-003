export interface ProjectMetric {
  id: string;
  name: string;
  value: string | number;
  change: number;
  status: 'optimal' | 'warning' | 'critical';
}

export interface ActivityItem {
  id: string;
  timestamp: string;
  action: string;
  user: string;
  type: 'deploy' | 'test' | 'security' | 'config';
}

export const initialMetrics: ProjectMetric[] = [
  { id: '1', name: 'Codebase Integrity', value: '99.8%', change: 0.4, status: 'optimal' },
  { id: '2', name: 'Build Success Rate', value: '100%', change: 0, status: 'optimal' },
  { id: '3', name: 'Test Coverage', value: '94.2%', change: 2.1, status: 'optimal' },
  { id: '4', name: 'Active Webhooks', value: 3, change: 0, status: 'optimal' },
];

export const initialActivities: ActivityItem[] = [
  { id: 'a1', timestamp: '2 minutes ago', action: 'GitHub Webhook push event verified', user: 'Webhook Bot', type: 'deploy' },
  { id: 'a2', timestamp: '15 minutes ago', action: 'Automated test suite executed successfully', user: 'CI Pipeline', type: 'test' },
  { id: 'a3', timestamp: '1 hour ago', action: 'Security scan completed with 0 vulnerabilities', user: 'Security Scanner', type: 'security' },
  { id: 'a4', timestamp: '3 hours ago', action: 'Repository configuration synced', user: 'Admin', type: 'config' },
];
