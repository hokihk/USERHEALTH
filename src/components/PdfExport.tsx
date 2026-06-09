import { useState } from 'react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { Download, Loader } from 'lucide-react';

interface PdfExportProps {
  contentId: string;
  filename?: string;
  label?: string;
}

export function PdfExportButton({ contentId, filename = 'document', label = 'Export PDF' }: PdfExportProps) {
  const [loading, setLoading] = useState(false);

  const handleExport = async () => {
    const element = document.getElementById(contentId);
    if (!element) return;
    setLoading(true);
    try {
      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        backgroundColor: '#0d1117',
        logging: false,
      });
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
      const pdfWidth  = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
      const pageH = pdf.internal.pageSize.getHeight();
      let position = 0;
      pdf.addImage(imgData, 'PNG', 0, position, pdfWidth, pdfHeight);
      while (position + pdfHeight > pageH) {
        position -= pageH;
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', 0, position, pdfWidth, pdfHeight);
      }
      pdf.save(`${filename}_${new Date().toISOString().split('T')[0]}.pdf`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <button onClick={handleExport} disabled={loading} className="btn btn-secondary btn-sm">
      {loading ? <Loader size={13} className="animate-spin" /> : <Download size={13} />}
      {label}
    </button>
  );
}

/* Printable certificate wrapper */
interface CertificatePdfProps {
  employeeName: string;
  role: string;
  company: string;
  status: string;
  issuedBy: string;
  issuedDate: string;
  expiryDate: string;
  signatureHash: string;
  certId: string;
}

export function CertificatePrintView(props: CertificatePdfProps) {
  return (
    <div id={`cert-${props.certId}`} className="bg-white text-slate-900 p-10 rounded-2xl max-w-2xl mx-auto font-sans"
         style={{ fontFamily: 'Inter, sans-serif' }}>
      {/* Header */}
      <div className="flex items-center justify-between mb-8 pb-6 border-b-2 border-blue-600">
        <div>
          <h1 className="text-2xl font-bold text-blue-700">User Health Platform</h1>
          <p className="text-sm text-gray-500 mt-0.5">Occupational Health Management System</p>
        </div>
        <div className="w-14 h-14 rounded-xl bg-blue-600 flex items-center justify-center text-white text-2xl font-bold">UH</div>
      </div>

      {/* Title */}
      <div className="text-center mb-8">
        <p className="text-xs font-bold uppercase tracking-widest text-blue-600 mb-2">Official Certificate</p>
        <h2 className="text-3xl font-extrabold text-slate-900">Occupational Fitness Certificate</h2>
      </div>

      {/* Content */}
      <p className="text-base text-slate-600 mb-6 text-center leading-relaxed">
        This certifies that <strong className="text-slate-900">{props.employeeName}</strong>,
        employed as <strong>{props.role}</strong> at <strong>{props.company}</strong>,
        has been examined and declared:
      </p>

      <div className="text-center my-8">
        <span className={`inline-block px-8 py-3 rounded-xl text-xl font-bold ${props.status === 'Fit' ? 'bg-green-100 text-green-700 border-2 border-green-300' : 'bg-red-100 text-red-700 border-2 border-red-300'}`}>
          {props.status === 'Fit' ? '✓ FIT FOR WORK' : '✗ UNFIT FOR WORK'}
        </span>
      </div>

      {/* Details */}
      <div className="grid grid-cols-2 gap-4 mb-8 p-4 bg-gray-50 rounded-xl">
        {[
          { l: 'Issued By',   v: props.issuedBy },
          { l: 'Issue Date',  v: props.issuedDate },
          { l: 'Expiry Date', v: props.expiryDate },
          { l: 'Certificate ID', v: props.certId },
        ].map(item => (
          <div key={item.l}>
            <p className="text-xs text-gray-400 uppercase tracking-wider font-semibold">{item.l}</p>
            <p className="text-sm font-medium text-slate-800 mt-0.5">{item.v}</p>
          </div>
        ))}
      </div>

      {/* Signature */}
      <div className="border-t border-gray-200 pt-6">
        <p className="text-xs text-gray-400 break-all font-mono">Digital Signature: {props.signatureHash}</p>
        <p className="text-xs text-gray-400 mt-2">This document was digitally signed and is legally binding under occupational health regulations.</p>
      </div>
    </div>
  );
}
