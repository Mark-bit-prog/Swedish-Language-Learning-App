import { useState } from "react";
import { Volume2, RotateCcw } from "lucide-react";

interface VocabularyCardProps {
  swedish: string;
  english: string;
  pronunciation: string;
  example: string;
}

export function VocabularyCard({
  swedish,
  english,
  pronunciation,
  example,
}: VocabularyCardProps) {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div
      onClick={() => setIsFlipped(!isFlipped)}
      className="relative h-48 cursor-pointer perspective-1000"
    >
      <div
        className={`relative w-full h-full transition-transform duration-500 transform-style-3d ${
          isFlipped ? "rotate-y-180" : ""
        }`}
      >
        {/* Front */}
        <div className="absolute inset-0 bg-linear-to-br from-blue-500 to-blue-600 rounded-xl p-6 backface-hidden flex flex-col items-center justify-center text-white shadow-lg">
          <div className="text-center">
            <p className="text-xs opacity-80 mb-2">Swedish</p>
            <h3 className="text-3xl mb-2">{swedish}</h3>
            <p className="text-sm opacity-90">/{pronunciation}/</p>
          </div>
          <button className="mt-4 p-2 bg-white/20 rounded-full hover:bg-white/30 transition-colors">
            <Volume2 className="w-5 h-5" />
          </button>
        </div>

        {/* Back */}
        <div className="absolute inset-0 bg-linear-to-br from-yellow-400 to-yellow-500 rounded-xl p-6 backface-hidden rotate-y-180 flex flex-col justify-center text-primary shadow-lg">
          <div className="text-center mb-4">
            <p className="text-xs opacity-80 mb-2">English</p>
            <h3 className="text-2xl">{english}</h3>
          </div>
          <div className="text-sm bg-white/30 rounded-lg p-3">
            <p className="italic">{example}</p>
          </div>
          <button className="mt-4 mx-auto p-2 bg-primary/20 rounded-full hover:bg-primary/30 transition-colors">
            <RotateCcw className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
