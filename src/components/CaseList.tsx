import React from 'react';
import { Gavel, Clock, CheckCircle, AlertTriangle, FileText, ExternalLink } from 'lucide-react';
import { CourtCase } from '../types';
import { cn } from '../lib/utils';

interface CaseListProps {
  cases: CourtCase[];
}

export function CaseList({ cases }: CaseListProps) {
  const getStatusIcon = (status: CourtCase['status']) => {
    switch (status) {
      case 'Ongoing': return { icon: Clock, color: 'text-yellow-400', bg: 'bg-yellow-400/10' };
      case 'Resolved': return { icon: CheckCircle, color: 'text-green-400', bg: 'bg-green-400/10' };
      case 'Appealed': return { icon: AlertTriangle, color: 'text-red-400', bg: 'bg-red-400/10' };
    }
  };

  if (cases.length === 0) {
    return (
      <div className="p-12 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl flex flex-col items-center justify-center text-center space-y-4">
        <div className="w-16 h-16 rounded-full bg-green-400/10 flex items-center justify-center text-green-400">
          <CheckCircle className="w-8 h-8" />
        </div>
        <div className="space-y-1">
          <h3 className="text-xl font-bold text-white">No Litigation Found</h3>
          <p className="text-white/40 max-w-xs">No historical or ongoing court cases were detected for this survey number.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-orange-500/10 rounded-xl text-orange-500">
            <Gavel className="w-6 h-6" />
          </div>
          <h2 className="text-2xl font-bold text-white">Judicial Records</h2>
        </div>
        <span className="px-3 py-1 bg-white/5 rounded-full border border-white/10 text-white/40 text-xs font-mono">
          {cases.length} RECORDS FOUND
        </span>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {cases.map((c, idx) => {
          const status = getStatusIcon(c.status);
          const StatusIcon = status.icon;
          
          return (
            <div key={idx} className="group p-6 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl transition-all duration-300 relative overflow-hidden">
              <div className={cn("absolute top-0 right-0 w-1 h-full", status.color.replace('text', 'bg'))} />
              
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                <div className="space-y-3 flex-1">
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-mono text-white/30 uppercase tracking-widest">{c.caseNumber}</span>
                    <div className={cn("flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase", status.bg, status.color)}>
                      <StatusIcon className="w-3 h-3" />
                      {c.status}
                    </div>
                  </div>
                  
                  <h3 className="text-lg font-bold text-white group-hover:text-orange-400 transition-colors">{c.court}</h3>
                  <p className="text-white/60 text-sm leading-relaxed">{c.summary}</p>
                  
                  <div className="flex items-center gap-4 pt-2">
                    <div className="flex items-center gap-1.5 text-white/30 text-xs">
                      <FileText className="w-3.5 h-3.5" />
                      Parties: <span className="text-white/60">{c.parties}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-white/30 text-xs">
                      <Clock className="w-3.5 h-3.5" />
                      Year: <span className="text-white/60">{c.year}</span>
                    </div>
                  </div>
                </div>
                
                <button className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-white/60 text-xs font-bold transition-all">
                  View Judgment
                  <ExternalLink className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
