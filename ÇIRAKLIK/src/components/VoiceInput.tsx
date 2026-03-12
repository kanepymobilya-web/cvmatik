import React, { useState, useEffect, useRef } from 'react';
import { Mic, MicOff, Loader2 } from 'lucide-react';
import { cn } from '../lib/utils';

interface VoiceInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: 'text' | 'textarea';
  className?: string;
}

export function VoiceInput({ value, onChange, placeholder, type = 'text', className }: VoiceInputProps) {
  const [isListening, setIsListening] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    // Initialize SpeechRecognition
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = true;
      recognitionRef.current.interimResults = true;
      recognitionRef.current.lang = 'tr-TR';

      recognitionRef.current.onresult = (event: any) => {
        let finalTranscript = '';
        let interimTranscript = '';

        for (let i = event.resultIndex; i < event.results.length; ++i) {
          if (event.results[i].isFinal) {
            finalTranscript += event.results[i][0].transcript;
          } else {
            interimTranscript += event.results[i][0].transcript;
          }
        }

        if (finalTranscript) {
          onChange(value ? `${value} ${finalTranscript}`.trim() : finalTranscript.trim());
        }
      };

      recognitionRef.current.onerror = (event: any) => {
        console.error('Speech recognition error', event.error);
        if (event.error === 'not-allowed') {
          setError('Mikrofon izni reddedildi. Lütfen tarayıcı ayarlarından izin verin.');
        } else {
          setError(`Ses tanıma hatası: ${event.error}`);
        }
        setIsListening(false);
      };

      recognitionRef.current.onend = () => {
        setIsListening(false);
      };
    } else {
      setError('Tarayıcınız ses tanıma özelliğini desteklemiyor. Lütfen Chrome veya Edge kullanın.');
    }

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
    };
  }, [onChange, value]);

  const toggleListening = () => {
    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
    } else {
      setError(null);
      try {
        recognitionRef.current?.start();
        setIsListening(true);
      } catch (e) {
        console.error(e);
        // If it's already started, it might throw an error.
      }
    }
  };

  return (
    <div className={cn("relative flex flex-col gap-2 w-full", className)}>
      <div className="relative w-full">
        {type === 'textarea' ? (
          <textarea
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder}
            className="w-full min-h-[150px] p-4 pr-14 rounded-2xl border border-gray-200 bg-white shadow-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all resize-y text-gray-800 text-lg"
          />
        ) : (
          <input
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder}
            className="w-full p-4 pr-14 rounded-2xl border border-gray-200 bg-white shadow-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all text-gray-800 text-lg"
          />
        )}
        
        <button
          onClick={toggleListening}
          className={cn(
            "absolute right-3 top-3 p-3 rounded-full transition-all flex items-center justify-center shadow-sm",
            isListening 
              ? "bg-red-500 text-white hover:bg-red-600 animate-pulse" 
              : "bg-indigo-100 text-indigo-600 hover:bg-indigo-200"
          )}
          title={isListening ? "Dinlemeyi durdur" : "Sesle yaz"}
        >
          {isListening ? <MicOff size={20} /> : <Mic size={20} />}
        </button>
      </div>
      
      {isListening && (
        <div className="flex items-center gap-2 text-sm text-indigo-600 font-medium animate-pulse px-2">
          <Loader2 size={16} className="animate-spin" />
          Dinleniyor... Konuşmaya başlayın.
        </div>
      )}
      
      {error && (
        <div className="text-sm text-red-500 font-medium px-2">
          {error}
        </div>
      )}
    </div>
  );
}
