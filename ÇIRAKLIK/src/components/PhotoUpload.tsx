import React, { useRef, useState } from 'react';
import { Camera, Upload, X } from 'lucide-react';

interface PhotoUploadProps {
  value: string | null;
  onChange: (value: string | null) => void;
}

export function PhotoUpload({ value, onChange }: PhotoUploadProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setError('Lütfen geçerli bir resim dosyası seçin.');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError('Dosya boyutu 5MB\'dan küçük olmalıdır.');
      return;
    }

    setError(null);
    const reader = new FileReader();
    reader.onload = (event) => {
      onChange(event.target?.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleRemove = () => {
    onChange(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="flex flex-col items-center justify-center w-full gap-6">
      <input
        type="file"
        accept="image/*"
        className="hidden"
        ref={fileInputRef}
        onChange={handleFileChange}
      />

      {value ? (
        <div className="relative group">
          <div className="w-40 h-40 rounded-full overflow-hidden border-4 border-white shadow-xl bg-gray-100">
            <img src={value} alt="Profil" className="w-full h-full object-cover" />
          </div>
          <button
            onClick={handleRemove}
            className="absolute top-0 right-0 bg-red-500 text-white p-2 rounded-full shadow-lg hover:bg-red-600 transition-transform transform hover:scale-110"
            title="Fotoğrafı Kaldır"
          >
            <X size={20} />
          </button>
        </div>
      ) : (
        <div 
          onClick={() => fileInputRef.current?.click()}
          className="w-40 h-40 rounded-full border-4 border-dashed border-indigo-200 bg-indigo-50 flex flex-col items-center justify-center cursor-pointer hover:bg-indigo-100 hover:border-indigo-300 transition-all group shadow-inner"
        >
          <Camera size={40} className="text-indigo-400 group-hover:text-indigo-500 mb-2 transition-colors" />
          <span className="text-sm font-medium text-indigo-600">Fotoğraf Ekle</span>
        </div>
      )}

      <div className="flex gap-4 w-full max-w-xs">
        <button
          onClick={() => fileInputRef.current?.click()}
          className="flex-1 flex items-center justify-center gap-2 py-3 px-4 bg-white border border-gray-200 rounded-xl shadow-sm hover:bg-gray-50 text-gray-700 font-medium transition-all"
        >
          <Upload size={18} />
          {value ? 'Değiştir' : 'Yükle'}
        </button>
      </div>

      {error && <p className="text-red-500 text-sm font-medium">{error}</p>}
    </div>
  );
}
