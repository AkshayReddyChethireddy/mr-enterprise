import { useState } from 'react';
import { Save, User, Bell, Shield } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

export function Settings() {
  const { state, setTheme, setUser } = useAppContext();
  const [formData, setFormData] = useState({
    name: state.user?.name || '',
    email: '',
    notificationsEnabled: true
  });
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const apiUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:18000';
      await fetch(`${apiUrl}/api/v1/settings/profile`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      // Update global context with the new name
      if (formData.name.trim()) {
        setUser({ name: formData.name });
      }
      // Simulate network delay for UI polish
      await new Promise(r => setTimeout(r, 600));
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="animate-in fade-in duration-500 max-w-4xl mx-auto">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Settings</h1>
        <p className="text-slate-500 mt-2">Manage your account and preferences.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Settings Nav (Visual only for layout structure) */}
        <div className="space-y-1 hidden md:block">
          <a href="#" className="flex items-center space-x-3 bg-blue-50 text-blue-700 px-3 py-2 rounded-lg font-medium">
            <User size={18} /> <span>Profile</span>
          </a>
          <a href="#" className="flex items-center space-x-3 text-slate-600 hover:bg-slate-50 px-3 py-2 rounded-lg font-medium transition">
            <Bell size={18} /> <span>Notifications</span>
          </a>
          <a href="#" className="flex items-center space-x-3 text-slate-600 hover:bg-slate-50 px-3 py-2 rounded-lg font-medium transition">
            <Shield size={18} /> <span>Security</span>
          </a>
        </div>

        {/* Main Settings Form */}
        <div className="md:col-span-3">
          <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
            <div className="p-6 md:p-8 space-y-8">
              
              {/* Profile Section */}
              <section>
                <h3 className="text-lg font-semibold text-slate-900 mb-4 border-b border-slate-100 pb-2">Personal Information</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
                    <input 
                      type="text" 
                      value={formData.name}
                      onChange={e => setFormData({...formData, name: e.target.value})}
                      className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-shadow outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Email Address</label>
                    <input 
                      type="email" 
                      value={formData.email}
                      onChange={e => setFormData({...formData, email: e.target.value})}
                      className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-shadow outline-none"
                    />
                  </div>
                </div>
              </section>

              {/* Preferences Section */}
              <section>
                <h3 className="text-lg font-semibold text-slate-900 mb-4 border-b border-slate-100 pb-2">Preferences</h3>
                
                <div className="flex items-center justify-between py-2">
                  <div>
                    <p className="font-medium text-slate-900">Email Notifications</p>
                    <p className="text-sm text-slate-500">Receive daily analytics summaries.</p>
                  </div>
                  <button 
                    type="button"
                    onClick={() => setFormData({...formData, notificationsEnabled: !formData.notificationsEnabled})}
                    className={`${formData.notificationsEnabled ? 'bg-blue-600' : 'bg-slate-200'} relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none`}
                  >
                    <span className={`${formData.notificationsEnabled ? 'translate-x-5' : 'translate-x-0'} pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out`} />
                  </button>
                </div>

                <div className="flex items-center justify-between py-2 mt-4">
                  <div>
                    <p className="font-medium text-slate-900">Dark Mode</p>
                    <p className="text-sm text-slate-500">Toggle dark mode appearance.</p>
                  </div>
                  <button 
                    type="button"
                    onClick={() => setTheme(state.theme === 'light' ? 'dark' : 'light')}
                    className={`${state.theme === 'dark' ? 'bg-blue-600' : 'bg-slate-200'} relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none`}
                  >
                    <span className={`${state.theme === 'dark' ? 'translate-x-5' : 'translate-x-0'} pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out`} />
                  </button>
                </div>
              </section>

              {/* Developer Settings Section */}
              <section>
                <h3 className="text-lg font-semibold text-slate-900 mb-4 border-b border-slate-100 pb-2">Developer Settings</h3>
                
                <div className="space-y-4">
                  <div className="bg-slate-50 p-4 rounded-lg border border-slate-200 flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-slate-900 text-sm">Production API Key</p>
                      <p className="font-mono text-xs text-slate-500 mt-1">pk_live_*************************a92f</p>
                    </div>
                    <button type="button" className="text-blue-600 hover:text-blue-700 text-sm font-medium px-3 py-1 bg-white border border-slate-200 rounded shadow-sm">Reveal</button>
                  </div>

                  <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
                    <div className="flex items-center justify-between mb-2">
                      <p className="font-semibold text-slate-900 text-sm">Active Webhooks</p>
                      <button type="button" className="text-blue-600 hover:text-blue-700 text-sm font-medium">+ Add Endpoint</button>
                    </div>
                    <div className="flex items-center space-x-2 text-sm text-slate-600 bg-white p-2 rounded border border-slate-100">
                      <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                      <span className="truncate">https://hooks.slack.com/services/T00...</span>
                    </div>
                  </div>
                </div>
              </section>

            </div>
            
            <div className="bg-slate-50 px-6 py-4 border-t border-slate-100 flex justify-end">
              <button 
                type="submit" 
                disabled={saving}
                className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-lg font-medium transition-colors focus:ring-4 focus:ring-blue-100 disabled:opacity-70"
              >
                {saving ? (
                  <>
                    <div className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>Saving...</span>
                  </>
                ) : (
                  <>
                    <Save size={18} />
                    <span>Save Changes</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
