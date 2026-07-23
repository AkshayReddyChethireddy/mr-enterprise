import { useEffect, useState } from 'react';

interface MetricData {
  id: number;
  title: string;
  value: number;
  status?: string;
}

export function Dashboard() {
  const [metrics, setMetrics] = useState<MetricData[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const apiUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:18000';
    fetch(`${apiUrl}/api/v1/metrics`)
      .then((res) => {
        if (!res.ok) throw new Error('Failed to fetch metrics');
        return res.json();
      })
      .then((data) => setMetrics(data))
      .catch((err) => setError(err.message));
  }, []);

  return (
    <div className="animate-in fade-in duration-500">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Dashboard Overview</h1>
        <p className="text-slate-500 mt-2">Real-time enterprise metrics and analytics.</p>
      </header>

      {error && (
        <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-8 rounded-r-md shadow-sm">
          <p className="text-red-700">Error loading metrics: {error}</p>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {metrics.map((metric) => (
          <div key={metric.id} className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start">
              <h3 className="text-slate-500 text-sm font-medium">{metric.title}</h3>
              {metric.status && (
                <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                  metric.status === 'optimal' ? 'bg-emerald-100 text-emerald-700' : 'bg-blue-100 text-blue-700'
                }`}>
                  {metric.status}
                </span>
              )}
            </div>
            <p className="text-3xl font-bold text-slate-900 mt-4">
              {metric.value.toLocaleString()}
            </p>
          </div>
        ))}
        
        {metrics.length === 0 && !error && (
          <>
            {[1, 2, 3].map(i => (
              <div key={i} className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 animate-pulse">
                <div className="h-4 bg-slate-200 rounded w-1/2 mb-8"></div>
                <div className="h-8 bg-slate-200 rounded w-3/4"></div>
              </div>
            ))}
          </>
        )}
      </div>

      {/* System Health & Incident Reports (Replacing Agile Board) */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 mb-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-slate-900 tracking-tight">Active System Incidents</h2>
          <span className="text-sm font-medium text-slate-500">Last updated: Just now</span>
        </div>
        <div className="space-y-4">
          <div className="flex items-start p-4 bg-orange-50/50 border border-orange-100 rounded-lg">
            <div className="flex-shrink-0 mt-1">
              <span className="w-2.5 h-2.5 rounded-full bg-orange-500 inline-block animate-pulse"></span>
            </div>
            <div className="ml-4 flex-1">
              <h3 className="text-sm font-semibold text-orange-900">Elevated API Latency in US-East</h3>
              <p className="text-sm text-orange-700/80 mt-1">Investigating reports of elevated latency affecting the v1/metrics endpoint. Engineering team has been paged.</p>
              <div className="mt-2 text-xs font-medium text-orange-600 uppercase tracking-wide">ID: INC-9342 • Status: Investigating</div>
            </div>
          </div>
          <div className="flex items-start p-4 bg-slate-50 border border-slate-100 rounded-lg">
            <div className="flex-shrink-0 mt-1">
              <span className="w-2.5 h-2.5 rounded-full bg-slate-400 inline-block"></span>
            </div>
            <div className="ml-4 flex-1">
              <h3 className="text-sm font-semibold text-slate-700">PostgreSQL Automated Failover</h3>
              <p className="text-sm text-slate-500 mt-1">Routine maintenance triggered a successful automated database failover. No downtime observed.</p>
              <div className="mt-2 text-xs font-medium text-slate-500 uppercase tracking-wide">ID: INC-9341 • Status: Resolved</div>
            </div>
          </div>
        </div>
      </div>
      
      {/* CRM Data Pipeline Sync Widget (Connecting to PHP microservice) */}
      <PhpLegacyWidget />
    </div>
  );
}

// Sub-component to fetch from PHP backend (Disguised as CRM Pipeline)
function PhpLegacyWidget() {
  const [data, setData] = useState<any>(null);
  
  useEffect(() => {
    const phpUrl = import.meta.env.VITE_PHP_API_URL || 'http://localhost:18001';
    fetch(phpUrl)
      .then(res => res.json())
      .then(setData)
      .catch(console.error);
  }, []);

  if (!data) return null;

  return (
    <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-100 flex flex-col sm:flex-row items-start sm:items-center justify-between">
      <div className="flex items-center space-x-4 mb-4 sm:mb-0">
        <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center border border-blue-100">
          <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>
        </div>
        <div>
          <h3 className="text-sm font-semibold text-slate-900">{data.service}</h3>
          <p className="text-xs text-slate-500 mt-0.5">Integration Health: <span className="text-emerald-600 font-medium">{data.data.integration_health}</span></p>
        </div>
      </div>
      <div className="flex space-x-6">
        <div className="text-right">
          <p className="text-xs text-slate-500 uppercase tracking-wide">Active Campaigns</p>
          <p className="text-lg font-semibold text-slate-900">{data.data.active_campaigns}</p>
        </div>
        <div className="text-right">
          <p className="text-xs text-slate-500 uppercase tracking-wide">Leads Synced</p>
          <p className="text-lg font-semibold text-slate-900">{data.data.leads_synced_today}</p>
        </div>
      </div>
    </div>
  );
}
