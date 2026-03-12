import React, { useRef, useState } from 'react';
import { Download, Edit3, Loader2 } from 'lucide-react';
import { CVData } from '../types';
import html2pdf from 'html2pdf.js';

interface CVPreviewProps {
  data: CVData;
  onEdit: () => void;
}

export function CVPreview({ data, onEdit }: CVPreviewProps) {
  const cvRef = useRef<HTMLDivElement>(null);
  const [isDownloading, setIsDownloading] = useState(false);

  const handleDownload = async () => {
    if (!cvRef.current) return;
    setIsDownloading(true);
    try {
      const element = cvRef.current;
      const opt = {
        margin:       10,
        filename:     `${data.fullName.replace(/\s+/g, '_')}_CV.pdf`,
        image:        { type: 'jpeg' as const, quality: 0.98 },
        html2canvas:  { scale: 2, useCORS: true },
        jsPDF:        { unit: 'mm', format: 'a4', orientation: 'portrait' as const }
      };
      await html2pdf().set(opt).from(element).save();
    } catch (error) {
      console.error('PDF oluşturulurken hata:', error);
      alert('PDF oluşturulurken bir hata oluştu.');
    } finally {
      setIsDownloading(false);
    }
  };

  const Section = ({ title, content }: { title: string, content: string }) => {
    if (!content) return null;
    return (
      <div className="mb-6">
        <h3 className="text-lg font-bold text-gray-800 border-b-2 border-indigo-500 pb-1 mb-3 uppercase tracking-wider">{title}</h3>
        <p className="text-gray-700 whitespace-pre-wrap leading-relaxed">{content}</p>
      </div>
    );
  };

  return (
    <div className="flex flex-col items-center w-full max-w-4xl mx-auto gap-6 pb-20">
      <div className="flex justify-between w-full items-center px-4 md:px-0">
        <h2 className="text-2xl font-bold text-gray-900">CV Önizleme</h2>
        <div className="flex gap-3">
          <button
            onClick={onEdit}
            className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-xl shadow-sm hover:bg-gray-50 text-gray-700 font-medium transition-all"
          >
            <Edit3 size={18} />
            <span className="hidden sm:inline">Düzenle</span>
          </button>
          <button
            onClick={handleDownload}
            disabled={isDownloading}
            className="flex items-center gap-2 px-4 py-2 bg-indigo-600 rounded-xl shadow-md hover:bg-indigo-700 text-white font-medium transition-all disabled:opacity-70"
          >
            {isDownloading ? <Loader2 size={18} className="animate-spin" /> : <Download size={18} />}
            <span className="hidden sm:inline">{isDownloading ? 'İndiriliyor...' : 'PDF İndir'}</span>
          </button>
        </div>
      </div>

      <div className="w-full bg-white shadow-2xl rounded-sm overflow-hidden border border-gray-200">
        <div ref={cvRef} className="p-8 md:p-12 bg-white min-h-[1056px] w-full text-left">
          {/* Header */}
          <div className="flex flex-col md:flex-row items-center md:items-start gap-8 mb-10 pb-8 border-b border-gray-200">
            {data.photoUrl && (
              <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-gray-100 shadow-md shrink-0">
                <img src={data.photoUrl} alt={data.fullName} className="w-full h-full object-cover" />
              </div>
            )}
            <div className="flex-1 text-center md:text-left">
              <h1 className="text-4xl font-extrabold text-gray-900 mb-2 tracking-tight">{data.fullName || 'İsimsiz'}</h1>
              <div className="flex flex-wrap justify-center md:justify-start gap-x-6 gap-y-2 text-gray-600 font-medium mt-4">
                {data.phone && <span className="flex items-center gap-1">📞 {data.phone}</span>}
                {data.email && <span className="flex items-center gap-1">✉️ {data.email}</span>}
                {data.address && <span className="flex items-center gap-1">📍 {data.address}</span>}
              </div>
            </div>
          </div>

          {/* Content Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {/* Left Column */}
            <div className="md:col-span-2 flex flex-col gap-2">
              <Section title="Hakkımda" content={data.about} />
              <Section title="İş Deneyimi" content={data.experience} />
              <Section title="Eğitim Bilgileri" content={data.education} />
            </div>

            {/* Right Column */}
            <div className="flex flex-col gap-2">
              <Section title="Yetenekler" content={data.skills} />
              <Section title="Sertifikalar" content={data.certifications} />
              <Section title="Diller" content={data.languages} />
            </div>
          </div>
        </div>
      </div>
      
      {/* Mobile Download Button (Fixed at bottom) */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-200 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)] md:hidden z-50">
        <button
          onClick={handleDownload}
          disabled={isDownloading}
          className="w-full flex items-center justify-center gap-2 py-4 bg-indigo-600 rounded-xl shadow-md hover:bg-indigo-700 text-white font-bold text-lg transition-all disabled:opacity-70"
        >
          {isDownloading ? <Loader2 size={24} className="animate-spin" /> : <Download size={24} />}
          {isDownloading ? 'PDF Oluşturuluyor...' : 'PDF Olarak İndir'}
        </button>
      </div>
    </div>
  );
}
