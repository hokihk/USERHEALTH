import React, { useState } from 'react';
import DashboardLayout from '@/src/components/DashboardLayout.tsx';
import { motion, AnimatePresence } from 'motion/react';
import { useT } from '@/src/i18n.ts';
import {
  FileText, Search, Download, Eye, BookOpen, ShieldCheck,
  ExternalLink, Sparkles, Filter, X, ChevronRight, FileCode
} from 'lucide-react';

interface DocumentFile {
  id: string;
  title: string;
  category: 'Regulatory Directive' | 'Clinical Guideline' | 'Form Template';
  version: string;
  lastUpdated: string;
  size: string;
  description: string;
  content: string;
}

const templates: DocumentFile[] = [
  {
    id: 'doc-01',
    title: 'Directive 89/391/EEC - Occupational Health & Safety Framework',
    category: 'Regulatory Directive',
    version: 'v4.2',
    lastUpdated: '2025-10-12',
    size: '1.2 MB',
    description: 'The fundamental European directive outlining employer obligations, risk assessments, and proactive physical checks.',
    content: 'This document outline the regulatory standard of worker safety. Employers MUST execute preemptive stress checkups for workers operating in offshore high-hazard zones. Lead thresholds are capped at 50 µg/dL.'
  },
  {
    id: 'doc-02',
    title: 'State Chemical Dust & Toxic Heavy Metals exposure limits',
    category: 'Clinical Guideline',
    version: 'v8.1',
    lastUpdated: '2026-02-18',
    size: '840 KB',
    description: 'Reference thresholds, clinical ranges, and administrative reassignment guides for workers testing positive for elevated lead counts.',
    content: 'Reference values: Lead blood tests MUST remain below 10 µg/dL. Levels above 40 µg/dL require automated clinical physician reviews and physical shielding with immediate temporary administrative reassignments.'
  },
  {
    id: 'doc-03',
    title: 'Pulmonary Spirometry Baseline Screening Reference Chart',
    category: 'Clinical Guideline',
    version: 'v2.0',
    lastUpdated: '2026-01-05',
    size: '410 KB',
    description: 'Ideal Forced Vital Capacity (FVC) normal values cataloged by patient age range, gender demographics, and physical height baseline.',
    content: 'Normal baseline Forced Vital Capacity (FVC) resides between 3.5 Liters and 5.5 Liters. FEV1/FVC ratios below 70% indicate obstructive pulmonary conditions. Rest and medical shielding is mandated.'
  },
  {
    id: 'doc-04',
    title: 'Mandatory Reassignment Authorization Request Form',
    category: 'Form Template',
    version: 'v1.1',
    lastUpdated: '2026-05-10',
    size: '180 KB',
    description: 'Standardized administrative clearance templates issued by clinics to shift unfit workers into low-risk workplace positions.',
    content: 'FORM OHS-RE-99: Request for administrative position shift. Issued by the chief certified clinical physician. Restricts worker from heavy machinery and toxic chemical dust zones for 30-90 days.'
  }
];

export default function DocumentsPage() {
  const t = useT();
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [selectedDoc, setSelectedDoc] = useState<DocumentFile | null>(null);

  const filteredDocs = templates.filter(doc => {
    const matchesSearch = doc.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          doc.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === 'All' || doc.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  return (
    <DashboardLayout role="doctor">
      <div className="space-y-8 p-1 lg:p-4 text-left">
        {/* Title */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-4xl font-extrabold tracking-tighter text-white flex items-center gap-3">
              <BookOpen className="text-blue-500" size={36}/> {t.documents}
            </h1>
            <p className="text-slate-400 mt-1 text-sm">
              Review framework directives, check toxicological reference limit standards, and fetch standard occupational medical forms.
            </p>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-slate-900 border border-white/10 rounded-3xl p-6 shadow-2xl flex flex-col md:flex-row gap-4 justify-between items-center">
          <div className="relative w-full md:max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18}/>
            <input 
              type="text" 
              placeholder="Search documents and directives..." 
              className="w-full pl-11 pr-4 py-3 bg-slate-950/80 border border-white/15 focus:border-blue-500 rounded-2xl text-sm text-white focus:outline-none transition-all placeholder:text-slate-500" 
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="flex items-center gap-2 bg-slate-950 px-4 py-2.5 rounded-xl text-xs border border-white/5 w-full md:w-auto">
            <span className="text-slate-500">Category Filter:</span>
            <select 
              className="bg-transparent text-white font-semibold outline-none cursor-pointer"
              value={categoryFilter}
              onChange={e => setCategoryFilter(e.target.value)}
            >
              <option value="All" className="bg-slate-950">All Categories</option>
              <option value="Regulatory Directive" className="bg-slate-950 text-slate-400">Regulatory Directives</option>
              <option value="Clinical Guideline" className="bg-slate-950 text-slate-400">Clinical Guidelines</option>
              <option value="Form Template" className="bg-slate-950 text-slate-400">Form Templates</option>
            </select>
          </div>
        </div>

        {/* List & Resources */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* Main Grid List */}
          <div className="lg:col-span-2 space-y-4">
            {filteredDocs.map(doc => (
              <motion.div 
                key={doc.id}
                whileHover={{ y: -3 }}
                className="bg-slate-900 border border-white/10 rounded-2xl p-6 hover:border-blue-500/30 transition shadow-lg space-y-4"
              >
                <div className="flex justify-between items-start gap-3">
                  <div className="space-y-1">
                    <span className={`inline-block px-2.5 py-0.5 rounded text-[10px] font-extrabold uppercase ${
                      doc.category === 'Regulatory Directive' ? 'bg-indigo-500/15 text-indigo-400 border border-indigo-500/25' :
                      doc.category === 'Clinical Guideline' ? 'bg-purple-500/15 text-purple-400 border border-purple-500/25' :
                      'bg-teal-500/15 text-teal-400 border border-teal-500/25'
                    }`}>
                      {doc.category}
                    </span>
                    <h3 className="text-lg font-bold text-white mt-1.5">{doc.title}</h3>
                    <p className="text-slate-400 text-xs mt-1 leading-relaxed">{doc.description}</p>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-white/5 text-[11px] font-mono text-slate-500">
                  <span>Version {doc.version} &bull; Updated: {doc.lastUpdated}</span>
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => setSelectedDoc(doc)}
                      className="px-3 py-1.5 bg-slate-950 hover:bg-slate-800 text-slate-300 rounded-lg transition text-xs font-bold font-sans flex items-center gap-1 leading-none"
                    >
                      <Eye size={12} /> View Document
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Quick Legal Notice Sidebar */}
          <div className="bg-slate-900 border border-white/10 rounded-3xl p-6 shadow-2xl space-y-4">
            <h3 className="text-base font-bold text-white flex items-center gap-1.5">
              <ShieldCheck size={16} className="text-blue-500" /> Regulatory Notice
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed leading-normal">
              State labor law mandates strict adherence to toxic metal limits and periodic spirometry checklists for chemical operatives. 
              Signing physicians possess executive legal shielding protects patient diagnostic details from corporate sponsor disclosures.
            </p>

            <div className="p-4 bg-slate-950 rounded-2xl border border-white/5 space-y-1">
              <span className="text-[10px] text-slate-500 font-bold block">CLINICAL HELPDESK</span>
              <p className="text-xs text-slate-300">Need specific physical custom forms? Contact the OHS Regional Support Desk.</p>
            </div>
          </div>
        </div>

        {/* View Document Modal */}
        <AnimatePresence>
          {selectedDoc && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-slate-900 border border-white/10 w-full max-w-lg rounded-3xl overflow-hidden shadow-2xl text-white text-left"
              >
                <div className="p-6 bg-slate-950 flex items-center justify-between border-b border-white/5">
                  <div className="flex items-center gap-2">
                    <FileText className="text-blue-500" size={24} />
                    <h3 className="font-bold text-base truncate max-w-sm">{selectedDoc.title}</h3>
                  </div>
                  <button onClick={() => setSelectedDoc(null)} className="text-slate-500 hover:text-white transition p-1">
                    <X size={20} />
                  </button>
                </div>

                <div className="p-6 space-y-4">
                  <span className="text-[10px] bg-blue-500/10 text-blue-400 px-2 py-0.5 rounded font-extrabold tracking-wider uppercase">
                    Authorized Clinical Document Repository
                  </span>
                  <div className="bg-slate-950 p-5 rounded-2xl border border-white/5 text-xs text-slate-300 font-mono leading-relaxed max-h-60 overflow-y-auto whitespace-pre-wrap">
                    {selectedDoc.content}
                  </div>

                  <p className="text-[11px] text-slate-500">
                    Sourced from the state occupational health and safety clinical archives &bull; Size: {selectedDoc.size}
                  </p>

                  <button 
                    onClick={() => setSelectedDoc(null)}
                    className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-extrabold rounded-xl text-xs transition shadow-lg"
                  >
                    Done Reading
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </DashboardLayout>
  );
}
