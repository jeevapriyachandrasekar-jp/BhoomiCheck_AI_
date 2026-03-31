import React, { useState } from 'react';
import { Search, MapPin, Loader2, Mic, MicOff } from 'lucide-react';
import { cn } from '../lib/utils';

interface SearchFormProps {
  onSearch: (village: string, surveyNumber: string) => void;
  isLoading: boolean;
}

export function SearchForm({ onSearch, isLoading }: SearchFormProps) {
  const [village, setVillage] = useState('');
  const [surveyNumber, setSurveyNumber] = useState('');
  const [isListening, setIsListening] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (village && surveyNumber) {
      onSearch(village, surveyNumber);
    }
  };

  const toggleVoice = () => {
    if (!('webkitSpeechRecognition' in window)) {
      alert('Speech recognition is not supported in this browser.');
      return;
    }

    const recognition = new (window as any).webkitSpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = 'en-IN';

    recognition.onstart = () => setIsListening(true);
    recognition.onend = () => setIsListening(false);
    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      // Simple parsing: "Village [Name] Survey [Number]"
      const villageMatch = transcript.match(/village\s+([a-zA-Z\s]+)/i);
      const surveyMatch = transcript.match(/survey\s+(?:number\s+)?(\d+)/i);
      
      if (villageMatch) setVillage(villageMatch[1].trim());
      if (surveyMatch) setSurveyNumber(surveyMatch[1]);
    };

    if (isListening) {
      recognition.stop();
    } else {
      recognition.start();
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-4xl mx-auto space-y-4">
      <div className="flex flex-col md:flex-row gap-4 p-6 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 shadow-2xl">
        <div className="flex-1 relative">
          <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-white/50 w-5 h-5" />
          <input
            type="text"
            placeholder="Village Name (e.g., Kanchipuram)"
            className="w-full pl-12 pr-4 py-4 bg-white/5 border border-white/10 rounded-xl text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all"
            value={village}
            onChange={(e) => setVillage(e.target.value)}
            required
          />
        </div>
        <div className="flex-1 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/50 w-5 h-5" />
          <input
            type="text"
            placeholder="Survey Number (e.g., 108/2A)"
            className="w-full pl-12 pr-4 py-4 bg-white/5 border border-white/10 rounded-xl text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all"
            value={surveyNumber}
            onChange={(e) => setSurveyNumber(e.target.value)}
            required
          />
        </div>
        <button
          type="button"
          onClick={toggleVoice}
          className={cn(
            "p-4 rounded-xl border border-white/10 transition-all",
            isListening ? "bg-red-500/20 text-red-500 border-red-500/50" : "bg-white/5 text-white hover:bg-white/10"
          )}
          title="Voice Search"
        >
          {isListening ? <MicOff className="w-6 h-6" /> : <Mic className="w-6 h-6" />}
        </button>
        <button
          type="submit"
          disabled={isLoading}
          className="px-8 py-4 bg-orange-600 hover:bg-orange-500 disabled:bg-orange-800 disabled:cursor-not-allowed text-white font-bold rounded-xl transition-all shadow-lg shadow-orange-900/20 flex items-center justify-center gap-2 min-w-[160px]"
        >
          {isLoading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Analyzing...
            </>
          ) : (
            'Verify Land'
          )}
        </button>
      </div>
      <p className="text-center text-white/40 text-sm italic">
        Try saying: "Village Kanchipuram Survey 108"
      </p>
    </form>
  );
}
