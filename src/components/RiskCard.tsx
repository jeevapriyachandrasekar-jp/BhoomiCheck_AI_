import React from 'react';
import { ShieldCheck, ShieldAlert, ShieldX, Info } from 'lucide-react';
import { RiskAnalysis } from '../types';
import { cn } from '../lib/utils';

interface RiskCardProps {
  analysis: RiskAnalysis;
}

export function RiskCard({ analysis }: RiskCardProps) {
  const getRiskLevel = (score: number) => {
    if (score < 30) return { label: 'Low Risk', color: 'text-green-400', bg: 'bg-green-400/10', border: 'border-green-400/20', icon: ShieldCheck };
    if (score < 70) return { label: 'Moderate Risk', color: 'text-yellow-400', bg: 'bg-yellow-400/10', border: 'border-yellow-400/20', icon: ShieldAlert };
    return { label: 'High Risk', color: 'text-red-400', bg: 'bg-red-400/10', border: 'border-red-400/20', icon: ShieldX };
  };

  const risk = getRiskLevel(analysis.overallScore);
  const Icon = risk.icon;

  return (
    <div className={cn("p-8 rounded-3xl border backdrop-blur-xl shadow-2xl space-y-6", risk.bg, risk.border)}>
      <div className="flex items-start justify-between">
        <div className="space-y-2">
          <div className={cn("flex items-center gap-2 font-bold uppercase tracking-widest text-sm", risk.color)}>
            <Icon className="w-5 h-5" />
            {risk.label}
          </div>
          <h2 className="text-4xl font-black text-white">{analysis.overallScore}% Risk Score</h2>
        </div>
        <div className="w-16 h-16 rounded-full border-4 border-white/10 flex items-center justify-center relative">
           <svg className="w-full h-full -rotate-90">
             <circle
               cx="32"
               cy="32"
               r="28"
               fill="transparent"
               stroke="currentColor"
               strokeWidth="4"
               strokeDasharray={175.9}
               strokeDashoffset={175.9 * (1 - analysis.overallScore / 100)}
               className={risk.color}
             />
           </svg>
        </div>
      </div>

      <div className="space-y-4">
        <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
          <div className="flex items-center gap-2 text-white/60 text-sm mb-2">
            <Info className="w-4 h-4" />
            AI Recommendation
          </div>
          <p className="text-white/90 leading-relaxed italic">
            "{analysis.recommendation}"
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {analysis.factors.map((factor, idx) => (
            <div key={idx} className="p-4 bg-black/20 rounded-xl border border-white/5 space-y-1">
              <div className="flex justify-between items-center">
                <span className="text-white/50 text-xs font-bold uppercase">{factor.label}</span>
                <span className={cn("text-xs font-mono", factor.score > 50 ? 'text-red-400' : 'text-green-400')}>
                  {factor.score}%
                </span>
              </div>
              <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                <div 
                  className={cn("h-full transition-all duration-1000", factor.score > 50 ? 'bg-red-500' : 'bg-green-500')}
                  style={{ width: `${factor.score}%` }}
                />
              </div>
              <p className="text-white/40 text-[10px] leading-tight mt-2">{factor.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
