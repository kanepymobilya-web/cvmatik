import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, ChevronLeft, CheckCircle2 } from 'lucide-react';
import { CVData, initialCVData, steps } from '../types';
import { VoiceInput } from './VoiceInput';
import { PhotoUpload } from './PhotoUpload';
import { CVPreview } from './CVPreview';
import { cn } from '../lib/utils';

export function Wizard() {
  const [currentStep, setCurrentStep] = useState(0);
  const [data, setData] = useState<CVData>(initialCVData);
  const [isFinished, setIsFinished] = useState(false);

  const step = steps[currentStep];

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep((prev) => prev + 1);
    } else {
      setIsFinished(true);
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const handleChange = (value: string | null) => {
    setData((prev) => ({ ...prev, [step.id]: value }));
  };

  if (isFinished) {
    return <CVPreview data={data} onEdit={() => setIsFinished(false)} />;
  }

  return (
    <div className="flex flex-col items-center w-full max-w-2xl mx-auto min-h-[80vh] justify-center px-4 py-8">
      {/* Progress Bar */}
      <div className="w-full mb-8">
        <div className="flex justify-between text-xs font-medium text-gray-500 mb-2 px-1">
          <span>Adım {currentStep + 1} / {steps.length}</span>
          <span>{Math.round(((currentStep + 1) / steps.length) * 100)}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2.5 overflow-hidden">
          <motion.div
            className="bg-indigo-600 h-2.5 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </div>

      {/* Step Content */}
      <div className="w-full bg-white rounded-3xl shadow-xl border border-gray-100 p-6 sm:p-10 relative overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.2 }}
            className="flex flex-col gap-6"
          >
            <div className="text-center mb-4">
              <h2 className="text-3xl font-bold text-gray-900 mb-3">{step.title}</h2>
              <p className="text-gray-500 text-lg">{step.description}</p>
            </div>

            <div className="w-full flex justify-center min-h-[200px] items-center">
              {step.type === 'photo' ? (
                <PhotoUpload value={data[step.id] as string | null} onChange={handleChange} />
              ) : (
                <VoiceInput
                  value={(data[step.id] as string) || ''}
                  onChange={handleChange}
                  placeholder={step.placeholder}
                  type={step.type}
                />
              )}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Navigation Buttons */}
        <div className="flex justify-between mt-10 pt-6 border-t border-gray-100">
          <button
            onClick={handlePrev}
            disabled={currentStep === 0}
            className={cn(
              "flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all",
              currentStep === 0
                ? "text-gray-300 cursor-not-allowed"
                : "text-gray-600 bg-gray-50 hover:bg-gray-100 active:scale-95"
            )}
          >
            <ChevronLeft size={20} />
            Geri
          </button>

          <button
            onClick={handleNext}
            className="flex items-center gap-2 px-8 py-3 bg-indigo-600 text-white rounded-xl font-medium shadow-md hover:bg-indigo-700 hover:shadow-lg active:scale-95 transition-all"
          >
            {currentStep === steps.length - 1 ? (
              <>
                Tamamla
                <CheckCircle2 size={20} />
              </>
            ) : (
              <>
                İleri
                <ChevronRight size={20} />
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
