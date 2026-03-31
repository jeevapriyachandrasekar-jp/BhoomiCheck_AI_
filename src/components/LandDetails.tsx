import React from 'react';
import { Map, User, Ruler, FileCheck, History, ArrowRight } from 'lucide-react';
import { LandRecord } from '../types';
import { cn } from '../lib/utils';

interface LandDetailsProps {
  record: LandRecord;
}

export function LandDetails({ record }: LandDetailsProps) {
  const getStatusColor = (status: LandRecord['encumbranceStatus']) => {
    switch (status) {
      case 'Clear': return 'text-green-400 bg-green-400/10 border-green-400/20';
      case 'Pending': return 'text-yellow-400 bg-yellow-400/10 border-yellow-400/20';
      case 'Disputed': return 'text-red-400 bg-red-400/10 border-red-400/20';
    }
  };

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-6 bg-white/5 border border-white/10 rounded-2xl space-y-4">
          <div className="flex items-center gap-2 text-white/40 text-xs font-bold uppercase tracking-widest">
            <Map className="w-4 h-4" />
            Location
          </div>
          <div className="space-y-1">
            <h3 className="text-xl font-bold text-white">{record.village}</h3>
            <p className="text-white/40 text-sm">{record.district}, {record.state}</p>
          </div>
        </div>

        <div className="p-6 bg-white/5 border border-white/10 rounded-2xl space-y-4">
          <div className="flex items-center gap-2 text-white/40 text-xs font-bold uppercase tracking-widest">
            <User className="w-4 h-4" />
            Current Owner
          </div>
          <div className="space-y-1">
            <h3 className="text-xl font-bold text-white">{record.ownerName}</h3>
            <p className="text-white/40 text-sm">Pattadhar / Registered Owner</p>
          </div>
        </div>

        <div className="p-6 bg-white/5 border border-white/10 rounded-2xl space-y-4">
          <div className="flex items-center gap-2 text-white/40 text-xs font-bold uppercase tracking-widest">
            <Ruler className="w-4 h-4" />
            Area & Type
          </div>
          <div className="space-y-1">
            <h3 className="text-xl font-bold text-white">{record.area}</h3>
            <p className="text-white/40 text-sm">{record.landType}</p>
          </div>
        </div>

        <div className="p-6 bg-white/5 border border-white/10 rounded-2xl space-y-4">
          <div className="flex items-center gap-2 text-white/40 text-xs font-bold uppercase tracking-widest">
            <FileCheck className="w-4 h-4" />
            Encumbrance
          </div>
          <div className="space-y-1">
            <div className={cn("inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase border", getStatusColor(record.encumbranceStatus))}>
              {record.encumbranceStatus}
            </div>
            <p className="text-white/40 text-[10px] mt-2">Verified via Sub-Registrar Office</p>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-blue-500/10 rounded-xl text-blue-500">
            <History className="w-6 h-6" />
          </div>
          <h2 className="text-2xl font-bold text-white">Ownership Lineage</h2>
        </div>

        <div className="relative space-y-4 before:absolute before:left-8 before:top-4 before:bottom-4 before:w-0.5 before:bg-white/10">
          {record.ownershipLineage.map((history, idx) => (
            <div key={idx} className="flex items-center gap-6 group">
              <div className="w-16 h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white font-bold text-sm z-10 group-hover:bg-blue-500/20 group-hover:border-blue-500/50 transition-all">
                {history.year}
              </div>
              <div className="flex-1 p-5 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-between group-hover:bg-white/10 transition-all">
                <div className="space-y-1">
                  <h4 className="text-white font-bold">{history.owner}</h4>
                  <p className="text-white/40 text-xs uppercase tracking-widest">{history.transferType}</p>
                </div>
                <ArrowRight className="w-5 h-5 text-white/20 group-hover:text-blue-500 transition-all" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
