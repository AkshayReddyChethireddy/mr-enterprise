import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { ErrorBoundary } from './components/ErrorBoundary';

interface MetricData {
  id: number;
  title: string;
  value: number;
}

function App() {
  const [metrics, setMetrics] = useState<MetricData[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Example fetch to the FastAPI backend using env var
    const apiUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000';
    fetch(`${apiUrl}/api/v1/metrics`)
      .then((res) => {
        if (!res.ok) throw new Error('Failed to fetch metrics');
        return res.json();
      })
      .then((data) => setMetrics(data))
      .catch((err) => setError(err.message));
  }, []);

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-slate-50">
        <Navbar />
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <header className="mb-8">
            <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Dashboard Overview</h1>
            <p className="text-slate-500 mt-2">Real-time enterprise metrics and analytics.</p>
          </header>

          {error && (
            <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-8 rounded-r-md">
              <p className="text-red-700">Error loading metrics: {error}</p>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {metrics.map((metric) => (
              <div key={metric.id} className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                <h3 className="text-slate-500 text-sm font-medium">{metric.title}</h3>
                <p className="text-3xl font-bold text-slate-900 mt-2">
                  {metric.value.toLocaleString()}
                </p>
              </div>
            ))}
            
            {/* Fallback mock cards if backend is offline */}
            {metrics.length === 0 && !error && (
              <>
                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 animate-pulse">
                  <div className="h-4 bg-slate-200 rounded w-1/2 mb-4"></div>
                  <div className="h-8 bg-slate-200 rounded w-3/4"></div>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 animate-pulse">
                  <div className="h-4 bg-slate-200 rounded w-1/2 mb-4"></div>
                  <div className="h-8 bg-slate-200 rounded w-3/4"></div>
                </div>
              </>
            )}
          </div>
        </main>
      </div>
    </ErrorBoundary>
  );
}

export default App;
