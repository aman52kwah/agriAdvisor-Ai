import React, { useState } from 'react';
import { ThumbsUp, ThumbsDown, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion, AnimatePresence } from 'motion/react';

interface FeedbackSectionProps {
  onFeedback: (isPositive: boolean) => void;
  language: string;
}

const feedbackTranslations: Record<string, { prompt: string; thanks: string }> = {
  en: { prompt: "Was this helpful?", thanks: "Thank you for your feedback!" },
  fr: { prompt: "Était-ce utile ?", thanks: "Merci pour votre avis !" },
  ak: { prompt: "Wei boaa wo anaa?", thanks: "Yɛda wo ase!" },
  yo: { prompt: "Ṣé èyí ràn ọ́ lọ́wọ́?", thanks: "Oṣé fún èsì rẹ!" },
  ha: { prompt: "Wannan ya taimaka?", thanks: "Mun gode da ra'ayinku!" }
};

export const FeedbackSection: React.FC<FeedbackSectionProps> = ({ onFeedback, language }) => {
  const [submitted, setSubmitted] = useState(false);
  const t = feedbackTranslations[language] || feedbackTranslations.en;

  const handleFeedback = (isPositive: boolean) => {
    setSubmitted(true);
    onFeedback(isPositive);
  };

  return (
    <div className="mt-6 pt-4 border-t border-stone-100">
      <AnimatePresence mode="wait">
        {!submitted ? (
          <motion.div
            key="prompt"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center gap-3"
          >
            <p className="text-xs font-bold text-stone-500 uppercase tracking-wider">{t.prompt}</p>
            <div className="flex gap-4">
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleFeedback(true)}
                className="rounded-full border-emerald-200 hover:bg-emerald-50 text-emerald-700 h-10 w-10 p-0"
              >
                <ThumbsUp className="w-4 h-4" />
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleFeedback(false)}
                className="rounded-full border-rose-200 hover:bg-rose-50 text-rose-700 h-10 w-10 p-0"
              >
                <ThumbsDown className="w-4 h-4" />
              </Button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="thanks"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex items-center justify-center gap-2 text-emerald-700 py-2"
          >
            <Check className="w-4 h-4" />
            <p className="text-sm font-medium">{t.thanks}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
