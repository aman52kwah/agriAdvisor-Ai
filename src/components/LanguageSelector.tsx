import React from 'react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Language } from "@/src/types";
import { Globe } from "lucide-react";

interface LanguageSelectorProps {
  currentLanguage: Language;
  onLanguageChange: (lang: Language) => void;
}

export const LanguageSelector: React.FC<LanguageSelectorProps> = ({
  currentLanguage,
  onLanguageChange,
}) => {
  return (
    <div className="flex items-center gap-2">
      <Globe className="w-4 h-4 text-emerald-600" />
      <Select
        value={currentLanguage}
        onValueChange={(value) => onLanguageChange(value as Language)}
      >
        <SelectTrigger className="w-[140px] h-8 text-xs border-emerald-100 bg-emerald-50/50">
          <SelectValue placeholder="Language" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="en">English</SelectItem>
          <SelectItem value="fr">Français</SelectItem>
          <SelectItem value="ak">Twi (Ghana)</SelectItem>
          <SelectItem value="yo">Yoruba (Nigeria)</SelectItem>
          <SelectItem value="ha">Hausa (Nigeria)</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
};
