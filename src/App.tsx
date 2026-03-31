import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Gavel, 
  ShieldCheck, 
  MapPin, 
  History, 
  AlertCircle, 
  ChevronRight, 
  LayoutDashboard, 
  FileSearch, 
  Bell, 
  Settings, 
  User,
  ArrowLeft,
  Download,
  Share2,
  Printer
} from 'lucide-react';
import { SearchForm } from './components/SearchForm';
import { RiskCard } from './components/RiskCard';
import { CaseList } from './components/CaseList';
import { LandDetails } from './components/LandDetails';
import { Heatmap } from './components/Heatmap';
import { analyzeLandRecord } from './services/geminiService';
import { SearchResult } from './types';
import { cn } from './lib/utils';

export default function App() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<SearchResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'overview' | 'legal' | 'spatial'>('overview');

  const handleSearch = async (village: string, surveyNumber: string) => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await analyzeLandRecord(village, surveyNumber);
      setResult(data);
    } catch (err) {
      console.error(err);
      setError('Failed to analyze land record. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const resetSearch = () => {
    setResult(null);
    setError(null);
    setActiveTab('overview');
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans selection:bg-orange-500 selection:text-white">
      {/* Navigation Rail */}
      <nav className="fixed left-0 top-0 bottom-0 w-20 bg-white/5 border-r border-white/10 flex flex-col items-center py-8 gap-8 z-50">
        <div className="w-12 h-12 bg-orange-600 rounded-2xl flex items-center justify-center shadow-lg shadow-orange-900/40">
          <Gavel className="w-6 h-6 text-white" />
        </div>
        
        <div className="flex flex-col gap-4">
          <button className="p-3 bg-white/10 rounded-xl text-white transition-all"><LayoutDashboard className="w-6 h-6" /></button>
          <button className="p-3 hover:bg-white/5 rounded-xl text-white/40 transition-all"><FileSearch className="w-6 h-6" /></button>
          <button className="p-3 hover:bg-white/5 rounded-xl text-white/40 transition-all"><Bell className="w-6 h-6" /></button>
        </div>

        <div className="mt-auto flex flex-col gap-4">
          <button className="p-3 hover:bg-white/5 rounded-xl text-white/40 transition-all"><Settings className="w-6 h-6" /></button>
          <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-red-600 rounded-full border-2 border-white/20 flex items-center justify-center overflow-hidden">
            <User className="w-6 h-6 text-white" />
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="pl-20 min-h-screen relative overflow-hidden">
        {/* Background Accents */}
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-orange-600/10 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-blue-600/5 blur-[100px] rounded-full translate-y-1/2 -translate-x-1/2 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-8 py-12 relative z-10">
          <AnimatePresence mode="wait">
            {!result ? (
              <motion.div
                key="search"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="min-h-[80vh] flex flex-col items-center justify-center space-y-12"
              >
                <div className="text-center space-y-4">
                  <div className="inline-flex items-center gap-2 px-4 py-2 bg-orange-500/10 border border-orange-500/20 rounded-full text-orange-500 text-xs font-bold uppercase tracking-widest mb-4">
                    <ShieldCheck className="w-4 h-4" />
                    Predictive Legal Intelligence
                  </div>
                  <h1 className="text-7xl md:text-8xl font-black tracking-tighter leading-none">
                    BHOOMICHECK <span className="text-orange-600">AI</span>
                  </h1>
                  <p className="text-white/40 text-xl max-w-2xl mx-auto leading-relaxed">
                    Transforming fragmented judicial and land registry data into actionable risk analytics. 
                    Verify ownership, encumbrance, and litigation history in seconds.
                  </p>
                </div>

                <SearchForm onSearch={handleSearch} isLoading={isLoading} />

                {error && (
                  <div className="flex items-center gap-3 p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-500 text-sm">
                    <AlertCircle className="w-5 h-5" />
                    {error}
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-5xl pt-12">
                  {[
                    { icon: Gavel, title: "Legal Text Mining", desc: "NLP-driven extraction of land references from unstructured court judgments." },
                    { icon: History, title: "Ownership Lineage", desc: "Automated mapping of historical geo-tagged survey records and transfers." },
                    { icon: MapPin, title: "Geospatial Heatmaps", desc: "GIS-based identification of high-risk zones and emerging litigation hotspots." }
                  ].map((feature, idx) => (
                    <div key={idx} className="p-6 bg-white/5 border border-white/10 rounded-2xl space-y-4 hover:bg-white/10 transition-all cursor-default group">
                      <div className="p-3 bg-white/5 rounded-xl text-white/40 group-hover:text-orange-500 group-hover:bg-orange-500/10 transition-all w-fit">
                        <feature.icon className="w-6 h-6" />
                      </div>
                      <h3 className="text-lg font-bold text-white">{feature.title}</h3>
                      <p className="text-white/40 text-sm leading-relaxed">{feature.desc}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="results"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="space-y-8"
              >
                {/* Results Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div className="space-y-2">
                    <button 
                      onClick={resetSearch}
                      className="flex items-center gap-2 text-white/40 hover:text-white transition-all text-sm font-bold uppercase tracking-widest mb-4"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      Back to Search
                    </button>
                    <div className="flex items-center gap-4">
                      <h1 className="text-4xl font-black text-white">
                        Survey No: {result.landRecord.surveyNumber}
                      </h1>
                      <span className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-white/40 text-xs font-mono">
                        ID: BC-AI-{Math.floor(Math.random() * 100000)}
                      </span>
                    </div>
                    <p className="text-white/40 flex items-center gap-2">
                      <MapPin className="w-4 h-4" />
                      {result.landRecord.village}, {result.landRecord.district}, {result.landRecord.state}
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <button className="p-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-white/60 transition-all"><Printer className="w-5 h-5" /></button>
                    <button className="p-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-white/60 transition-all"><Share2 className="w-5 h-5" /></button>
                    <button className="flex items-center gap-2 px-6 py-3 bg-orange-600 hover:bg-orange-500 text-white font-bold rounded-xl transition-all shadow-lg shadow-orange-900/20">
                      <Download className="w-5 h-5" />
                      Export Report
                    </button>
                  </div>
                </div>

                {/* Tabs */}
                <div className="flex items-center gap-2 p-1 bg-white/5 border border-white/10 rounded-2xl w-fit">
                  {[
                    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
                    { id: 'legal', label: 'Legal Records', icon: Gavel },
                    { id: 'spatial', label: 'Spatial Analysis', icon: MapPin }
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id as any)}
                      className={cn(
                        "flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold transition-all",
                        activeTab === tab.id 
                          ? "bg-white/10 text-white shadow-xl" 
                          : "text-white/40 hover:text-white/60"
                      )}
                    >
                      <tab.icon className="w-4 h-4" />
                      {tab.label}
                    </button>
                  ))}
                </div>

                {/* Dashboard Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                  {activeTab === 'overview' && (
                    <>
                      <div className="lg:col-span-8 space-y-8">
                        <LandDetails record={result.landRecord} />
                        <CaseList cases={result.courtCases.slice(0, 2)} />
                      </div>
                      <div className="lg:col-span-4 space-y-8">
                        <RiskCard analysis={result.riskAnalysis} />
                        <div className="p-6 bg-white/5 border border-white/10 rounded-3xl space-y-4">
                          <h3 className="text-lg font-bold text-white flex items-center gap-2">
                            <Bell className="w-5 h-5 text-orange-500" />
                            Active Monitoring
                          </h3>
                          <p className="text-white/40 text-sm leading-relaxed">
                            BhoomiCheck AI is monitoring this survey number for new filings, encumbrance changes, and spatial alerts.
                          </p>
                          <button className="w-full py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-white/60 text-xs font-bold transition-all">
                            Enable Real-time Alerts
                          </button>
                        </div>
                      </div>
                    </>
                  )}

                  {activeTab === 'legal' && (
                    <div className="lg:col-span-12">
                      <CaseList cases={result.courtCases} />
                    </div>
                  )}

                  {activeTab === 'spatial' && (
                    <div className="lg:col-span-12">
                      <Heatmap village={result.landRecord.village} />
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Footer */}
        <footer className="max-w-7xl mx-auto px-8 py-12 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-8 text-white/20 text-xs font-bold uppercase tracking-[0.2em]">
          <div>© 2026 BHOOMICHECK AI • GOVTECH INNOVATION</div>
          <div className="flex items-center gap-8">
            <a href="#" className="hover:text-white transition-all">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-all">Data Sources</a>
            <a href="#" className="hover:text-white transition-all">API Documentation</a>
          </div>
        </footer>
      </main>
    </div>
  );
}
