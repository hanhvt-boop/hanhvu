import React, { useState } from 'react';
import { LookupTable } from './components/LookupTable';
import { OrgChart } from './components/OrgChart';
import { Assistant } from './components/Assistant';
import { LayoutGrid, Users, Building2, Sparkles } from 'lucide-react';

// Modern Tabs Component
const Tabs = ({ activeTab, setActiveTab }: { activeTab: string, setActiveTab: (t: string) => void }) => {
  const tabs = [
    { id: 'lookup', label: 'Tra cứu đầu mối', icon: Users },
    { id: 'org', label: 'Cơ cấu tổ chức', icon: LayoutGrid },
  ];

  return (
    <div className="flex p-1.5 bg-white/80 backdrop-blur-md rounded-2xl shadow-sm border border-white/50 w-fit mx-auto mb-10 ring-1 ring-gray-100">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => setActiveTab(tab.id)}
          className={`relative flex items-center gap-2 px-8 py-3 rounded-xl text-sm font-semibold transition-all duration-300 ${
            activeTab === tab.id
              ? 'bg-gradient-to-tr from-blue-600 to-blue-500 text-white shadow-lg shadow-blue-500/30'
              : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50/50'
          }`}
        >
          <tab.icon size={18} className={activeTab === tab.id ? 'animate-pulse' : ''} />
          {tab.label}
        </button>
      ))}
    </div>
  );
};

const Header = () => (
  <header className="fixed top-0 left-0 right-0 z-40 glass border-b border-white/20 shadow-sm transition-all duration-300">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <div className="bg-gradient-to-br from-blue-600 to-indigo-600 p-2.5 rounded-xl shadow-lg shadow-blue-500/20 text-white">
           <Building2 className="h-6 w-6" />
        </div>
        <div>
          <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600">
            HCNS SHC GROUP
          </h1>
          <p className="text-xs text-gray-500 font-medium tracking-wide">PORTAL NỘI BỘ</p>
        </div>
      </div>
      <div className="hidden md:flex items-center gap-4">
         <div className="px-4 py-2 rounded-xl bg-blue-50 border border-blue-100 text-blue-700 text-sm font-semibold flex flex-col items-end">
            <span className="text-[10px] uppercase tracking-wider text-blue-400">Hotline HCNS</span>
            <span>Ext: 050 / 170</span>
         </div>
      </div>
    </div>
  </header>
);

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('lookup');

  return (
    <div className="min-h-screen flex flex-col font-sans text-gray-900 pt-20">
      <Header />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10">
        
        <div className="text-center mb-10 space-y-4">
            <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight">
              Cổng thông tin <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Hành chính - Nhân sự</span>
            </h1>
            <p className="text-slate-600 max-w-3xl mx-auto text-xl md:text-2xl font-medium leading-relaxed mt-2">
                Tra cứu nhanh đầu mối liên hệ, quy trình phê duyệt phòng HCNS VPG và SPT.
            </p>
        </div>

        <Tabs activeTab={activeTab} setActiveTab={setActiveTab} />

        <div className="transition-all duration-500 animate-in fade-in slide-in-from-bottom-4">
            {activeTab === 'lookup' && <LookupTable />}
            {activeTab === 'org' && <OrgChart />}
        </div>
      </main>

      <footer className="bg-white/50 border-t border-gray-200 py-8 mt-12 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-sm font-semibold text-gray-600">© 2025 HCNS SHC GROUP</p>
          <p className="text-xs text-gray-400 mt-2">Lưu hành nội bộ. Mọi thắc mắc vui lòng liên hệ Ms. Hạnh (050) hoặc Ms. Linh (170).</p>
        </div>
      </footer>

      <Assistant />
    </div>
  );
};

export default App;