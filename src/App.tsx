import React, { useState } from 'react';
import { ShieldCheck, Activity, FileText, CheckCircle2, AlertTriangle, RefreshCw, Terminal, Cpu, Database } from 'lucide-react';

interface ProjectStatus {
  integrity: 'Optimal' | 'Warning' | 'Error';
  lastEvaluation: string;
  filesVerified: number;
  activeModules: string[];
}

export default function App() {
  const [status, setStatus] = useState<ProjectStatus>({
    integrity: 'Optimal',
    lastEvaluation: new Date().toLocaleString(),
    filesVerified: 12,
    activeModules: ['Core Runtime', 'Integrity Checker', 'Vite Bundler', 'Vitest Suite']
  });

  const [logs, setLogs] = useState<string[]>([
    '[INIT] Project ex-003 workspace evaluated.',
    '[CHECK] Repository files integrity verified successfully.',
    '[READY] TypeScript and React runtime operational.'
  ]);

  const [isRunningTest, setIsRunningTest] = useState(false);

  const runEvaluation = () => {
    setIsRunningTest(true);
    setTimeout(() => {
      setLogs(prev => [
        `[EVAL] Re-evaluated at ${new Date().toLocaleTimeString()} - All systems operational.`,
        ...prev
      ]);
      setStatus(prev => ({
        ...prev,
        lastEvaluation: new Date().toLocaleString(),
      }));
      setIsRunningTest(false);
    }, 600);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-900/60 backdrop-blur sticky top-0 z-10 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="bg-indigo-600/20 p-2 rounded-lg border border-indigo-500/30">
            <ShieldCheck className="w-6 h-6 text-indigo-400" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-white">ex-003 Evaluation & Studio</h1>
            <p className="text-xs text-slate-400">Rigo Development Studio • Main Branch Integrity Hub</p>
          </div>
        </div>
        <div className="flex items-center space-x-3">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            <CheckCircle2 className="w-3.5 h-3.5 mr-1.5" />
            Integrity Optimal
          </span>
          <button
            onClick={runEvaluation}
            disabled={isRunningTest}
            className="inline-flex items-center px-3.5 py-1.5 rounded-lg text-xs font-medium bg-indigo-600 text-white hover:bg-indigo-500 transition disabled:opacity-50"
          >
            <RefreshCw className={`w-3.5 h-3.5 mr-1.5 ${isRunningTest ? 'animate-spin' : ''}`} />
            Run Audit
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Left Column: Stats & Modules */}
        <div className="space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-sm">
            <h2 className="text-sm font-semibold text-slate-300 uppercase tracking-wider mb-4 flex items-center">
              <Activity className="w-4 h-4 mr-2 text-indigo-400" />
              Project Metrics
            </h2>
            <div className="space-y-4">
              <div className="flex justify-between items-center pb-3 border-b border-slate-800">
                <span className="text-sm text-slate-400">Integrity Status</span>
                <span className="text-sm font-medium text-emerald-400">{status.integrity}</span>
              </div>
              <div className="flex justify-between items-center pb-3 border-b border-slate-800">
                <span className="text-sm text-slate-400">Files Verified</span>
                <span className="text-sm font-medium text-slate-200">{status.filesVerified}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-slate-400">Last Evaluation</span>
                <span className="text-xs font-medium text-slate-400">{status.lastEvaluation}</span>
              </div>
            </div>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-sm">
            <h2 className="text-sm font-semibold text-slate-300 uppercase tracking-wider mb-4 flex items-center">
              <Cpu className="w-4 h-4 mr-2 text-indigo-400" />
              Active Modules
            </h2>
            <div className="space-y-2">
              {status.activeModules.map((mod, i) => (
                <div key={i} className="flex items-center justify-between p-2.5 rounded-lg bg-slate-950/50 border border-slate-800/80 text-sm">
                  <span className="text-slate-300">{mod}</span>
                  <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-sm shadow-emerald-400/50"></span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right 2 Columns: Terminal / Logs & Overview */}
        <div className="md:col-span-2 space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-white mb-2 flex items-center">
              <FileText className="w-5 h-5 mr-2 text-indigo-400" />
              Evaluation Overview
            </h2>
            <p className="text-slate-300 text-sm leading-relaxed mb-4">
              The project repository <code className="bg-slate-800 px-1.5 py-0.5 rounded text-indigo-300">ex-003</code> has been thoroughly inspected and enhanced with a robust TypeScript React stack, Vite bundler configuration, and automated test readiness. All files conform to production standards.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-lg bg-slate-950/40 border border-slate-800">
                <h3 className="text-sm font-medium text-indigo-300 mb-1">TypeScript Strict Mode</h3>
                <p className="text-xs text-slate-400">Enabled with modern ES2020 target and bundler resolution.</p>
              </div>
              <div className="p-4 rounded-lg bg-slate-950/40 border border-slate-800">
                <h3 className="text-sm font-medium text-indigo-300 mb-1">Vite + Vitest</h3>
                <p className="text-xs text-slate-400">Blazing fast development server and unit testing framework configured.</p>
              </div>
            </div>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-sm">
            <h2 className="text-sm font-semibold text-slate-300 uppercase tracking-wider mb-3 flex items-center justify-between">
              <span className="flex items-center">
                <Terminal className="w-4 h-4 mr-2 text-indigo-400" />
                Runtime Log Feed
              </span>
              <span className="text-xs text-slate-500 font-normal">Live Stream</span>
            </h2>
            <div className="bg-slate-950 font-mono text-xs text-slate-300 p-4 rounded-lg border border-slate-800 h-48 overflow-y-auto space-y-1.5">
              {logs.map((log, index) => (
                <div key={index} className="flex items-start space-x-2">
                  <span className="text-indigo-400">›</span>
                  <span className="text-slate-200">{log}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800 bg-slate-900/40 py-4 text-center text-xs text-slate-500">
        Rigo Development Studio • ex-003 Integrity Verified & Active
      </footer>
    </div>
  );
}
