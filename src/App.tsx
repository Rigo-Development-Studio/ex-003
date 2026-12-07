import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Activity, 
  Layers, 
  CheckCircle2, 
  AlertTriangle, 
  RefreshCw, 
  Server, 
  Database, 
  Cpu,
  Terminal,
  FileText
} from 'lucide-react';

interface MetricItem {
  id: string;
  name: string;
  status: 'operational' | 'degraded' | 'maintenance';
  latencyMs: number;
  uptime: string;
}

export function App() {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'diagnostics' | 'logs'>('dashboard');
  const [refreshing, setRefreshing] = useState(false);
  const [metrics, setMetrics] = useState<MetricItem[]>([
    { id: '1', name: 'API Gateway', status: 'operational', latencyMs: 38, uptime: '99.99%' },
    { id: '2', name: 'Auth Service', status: 'operational', latencyMs: 45, uptime: '99.95%' },
    { id: '3', name: 'Database Cluster', status: 'operational', latencyMs: 12, uptime: '100%' },
    { id: '4', name: 'Worker Pool', status: 'degraded', latencyMs: 180, uptime: '98.50%' },
  ]);

  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      setMetrics(prev => prev.map(m => ({
        ...m,
        latencyMs: Math.floor(Math.random() * 100) + 20
      })));
      setRefreshing(false);
    }, 600);
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col">
      {/* Top Navbar */}
      <header className="border-b border-slate-800 bg-slate-950/80 backdrop-blur sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="bg-indigo-600 p-2 rounded-lg text-white shadow-lg shadow-indigo-500/30">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight">Rigo Studio | Ex-003 Evaluation</h1>
              <p className="text-xs text-slate-400">System Integrity & Diagnostics Console</p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <button
              onClick={handleRefresh}
              disabled={refreshing}
              className="inline-flex items-center space-x-2 bg-slate-800 hover:bg-slate-700 active:bg-slate-600 text-slate-200 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors border border-slate-700 disabled:opacity-50"
            >
              <RefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin' : ''}`} />
              <span>{refreshing ? 'Refreshing...' : 'Refresh'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Navigation Tabs */}
        <div className="flex space-x-2 border-b border-slate-800 pb-4 mb-6">
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              activeTab === 'dashboard'
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
            }`}
          >
            <Activity className="w-4 h-4" />
            <span>Dashboard</span>
          </button>
          <button
            onClick={() => setActiveTab('diagnostics')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              activeTab === 'diagnostics'
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>Diagnostics</span>
          </button>
          <button
            onClick={() => setActiveTab('logs')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              activeTab === 'logs'
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
            }`}
          >
            <Terminal className="w-4 h-4" />
            <span>Audit Logs</span>
          </button>
        </div>

        {activeTab === 'dashboard' && (
          <div className="space-y-6">
            {/* Status Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-slate-800/60 border border-slate-700/60 rounded-xl p-5 shadow-sm">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-slate-400">System Health</span>
                  <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                </div>
                <div className="mt-3 flex items-baseline">
                  <span className="text-3xl font-bold tracking-tight text-white">99.8%</span>
                  <span className="ml-2 text-xs font-semibold text-emerald-400">Optimal</span>
                </div>
                <p className="mt-1 text-xs text-slate-400">All primary components responding normally.</p>
              </div>

              <div className="bg-slate-800/60 border border-slate-700/60 rounded-xl p-5 shadow-sm">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-slate-400">Active Services</span>
                  <Server className="w-5 h-5 text-indigo-400" />
                </div>
                <div className="mt-3 flex items-baseline">
                  <span className="text-3xl font-bold tracking-tight text-white">4 / 4</span>
                  <span className="ml-2 text-xs font-semibold text-indigo-400">Online</span>
                </div>
                <p className="mt-1 text-xs text-slate-400">Gateway, Auth, DB Cluster, Worker Pool.</p>
              </div>

              <div className="bg-slate-800/60 border border-slate-700/60 rounded-xl p-5 shadow-sm">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-slate-400">Warnings</span>
                  <AlertTriangle className="w-5 h-5 text-amber-400" />
                </div>
                <div className="mt-3 flex items-baseline">
                  <span className="text-3xl font-bold tracking-tight text-white">1</span>
                  <span className="ml-2 text-xs font-semibold text-amber-400">Degraded Latency</span>
                </div>
                <p className="mt-1 text-xs text-slate-400">Worker pool experiencing higher than average load.</p>
              </div>
            </div>

            {/* Service Status Table */}
            <div className="bg-slate-800/40 border border-slate-700/60 rounded-xl overflow-hidden shadow-sm">
              <div className="px-6 py-4 border-b border-slate-700/60 flex items-center justify-between">
                <h3 className="text-base font-semibold text-white">Microservice Status</h3>
                <span className="text-xs text-slate-400">Auto-sync active</span>
              </div>
              <div className="divide-y divide-slate-700/60">
                {metrics.map(service => (
                  <div key={service.id} className="px-6 py-4 flex items-center justify-between hover:bg-slate-800/30 transition-colors">
                    <div className="flex items-center space-x-3">
                      <div className={`w-2.5 h-2.5 rounded-full ${
                        service.status === 'operational' ? 'bg-emerald-400 shadow-sm shadow-emerald-400/50' : 'bg-amber-400 shadow-sm shadow-amber-400/50'
                      }`} />
                      <div>
                        <p className="text-sm font-medium text-white">{service.name}</p>
                        <p className="text-xs text-slate-400">Uptime: {service.uptime}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-6 text-right">
                      <div>
                        <p className="text-xs text-slate-400">Latency</p>
                        <p className="text-sm font-semibold text-slate-200">{service.latencyMs} ms</p>
                      </div>
                      <span className={`px-2.5 py-1 text-xs font-medium rounded-full ${
                        service.status === 'operational' 
                          ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                          : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                      }`}>
                        {service.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'diagnostics' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-slate-800/40 border border-slate-700/60 rounded-xl p-6 space-y-4">
              <div className="flex items-center space-x-3">
                <Cpu className="w-5 h-5 text-indigo-400" />
                <h3 className="text-base font-semibold text-white">Environment Diagnostics</h3>
              </div>
              <ul className="space-y-3 text-sm text-slate-300">
                <li className="flex justify-between py-2 border-b border-slate-700/40">
                  <span className="text-slate-400">Node Runtime</span>
                  <span className="font-mono text-slate-200">v20.x LTS</span>
                </li>
                <li className="flex justify-between py-2 border-b border-slate-700/40">
                  <span className="text-slate-400">TypeScript Engine</span>
                  <span className="font-mono text-slate-200">v5.5.3</span>
                </li>
                <li className="flex justify-between py-2 border-b border-slate-700/40">
                  <span className="text-slate-400">Test Runner</span>
                  <span className="font-mono text-slate-200">Vitest v2.0</span>
                </li>
                <li className="flex justify-between py-2">
                  <span className="text-slate-400">Build Tool</span>
                  <span className="font-mono text-slate-200">Vite v5.3</span>
                </li>
              </ul>
            </div>

            <div className="bg-slate-800/40 border border-slate-700/60 rounded-xl p-6 space-y-4">
              <div className="flex items-center space-x-3">
                <Database className="w-5 h-5 text-indigo-400" />
                <h3 className="text-base font-semibold text-white">Storage & Security</h3>
              </div>
              <ul className="space-y-3 text-sm text-slate-300">
                <li className="flex justify-between py-2 border-b border-slate-700/40">
                  <span className="text-slate-400">Database Engine</span>
                  <span className="font-mono text-slate-200">PostgreSQL 16.2</span>
                </li>
                <li className="flex justify-between py-2 border-b border-slate-700/40">
                  <span className="text-slate-400">SSL / TLS Mode</span>
                  <span className="font-mono text-emerald-400">Strict (TLS 1.3)</span>
                </li>
                <li className="flex justify-between py-2 border-b border-slate-700/40">
                  <span className="text-slate-400">Encryption at Rest</span>
                  <span className="font-mono text-emerald-400">AES-256</span>
                </li>
                <li className="flex justify-between py-2">
                  <span className="text-slate-400">Backup Status</span>
                  <span className="font-mono text-indigo-400">Synced (10m ago)</span>
                </li>
              </ul>
            </div>
          </div>
        )}

        {activeTab === 'logs' && (
          <div className="bg-slate-950 border border-slate-800 rounded-xl p-5 font-mono text-xs text-slate-300 space-y-2">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800 text-slate-400">
              <span className="flex items-center space-x-2">
                <FileText className="w-4 h-4 text-indigo-400" />
                <span>/var/log/rigo/ex-003-audit.log</span>
              </span>
              <span>LIVE TAIL</span>
            </div>
            <div className="space-y-1.5 pt-2">
              <p className="text-emerald-400">[INFO] 2025-02-19T10:00:01Z - System integrity check initialized successfully.</p>
              <p className="text-slate-300">[DEBUG] 2025-02-19T10:00:02Z - API Gateway heartbeat verified (38ms latency).</p>
              <p className="text-slate-300">[DEBUG] 2025-02-19T10:00:03Z - Auth Service token validation cache warm.</p>
              <p className="text-amber-400">[WARN] 2025-02-19T10:00:04Z - Worker pool task queue depth peaked at 42 items.</p>
              <p className="text-emerald-400">[INFO] 2025-02-19T10:00:05Z - Database cluster replication lag &lt; 2ms.</p>
              <p className="text-slate-300">[INFO] 2025-02-19T10:00:06Z - Evaluation harness ready for test execution.</p>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-4 text-center text-xs text-slate-500">
        Rigo Development Studio &bull; Ex-003 Evaluation Environment &bull; Secure Build #4092
      </footer>
    </div>
  );
}

export default App;
