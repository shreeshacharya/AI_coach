
import React from 'react';
import { FeedbackData } from '../types';

interface FeedbackCardProps {
  feedback: FeedbackData;
}

const FeedbackCard: React.FC<FeedbackCardProps> = ({ feedback }) => {
  return (
    <div className="mt-4 space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-500">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Strengths */}
        <div className="bg-green-50 border border-green-100 p-4 rounded-xl">
          <h4 className="text-green-800 font-semibold text-sm uppercase tracking-wider mb-2 flex items-center">
            <span className="mr-2">✨</span> Strengths
          </h4>
          <ul className="list-disc list-inside text-sm text-green-700 space-y-1">
            {feedback.strengths.map((s, i) => <li key={i}>{s}</li>)}
          </ul>
        </div>

        {/* Improvements */}
        <div className="bg-blue-50 border border-blue-100 p-4 rounded-xl">
          <h4 className="text-blue-800 font-semibold text-sm uppercase tracking-wider mb-2 flex items-center">
            <span className="mr-2">🚀</span> Improvements
          </h4>
          <ul className="list-disc list-inside text-sm text-blue-700 space-y-1">
            {feedback.improvements.map((im, i) => <li key={i}>{im}</li>)}
          </ul>
        </div>
      </div>

      {/* Technical Accuracy */}
      <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl">
        <h4 className="text-slate-800 font-semibold text-sm uppercase tracking-wider mb-2 flex items-center">
          <span className="mr-2">🎯</span> Accuracy & Logic
        </h4>
        <p className="text-sm text-slate-600 leading-relaxed">
          {feedback.technicalAccuracy}
        </p>
      </div>

      {/* Sample Answer */}
      <div className="bg-indigo-50 border border-indigo-100 p-5 rounded-xl">
        <h4 className="text-indigo-800 font-semibold text-sm uppercase tracking-wider mb-3 flex items-center">
          <span className="mr-2">🏆</span> Pro Sample Answer
        </h4>
        <div className="text-sm text-indigo-900 italic leading-relaxed bg-white/50 p-3 rounded-lg border border-indigo-200">
          "{feedback.sampleAnswer}"
        </div>
      </div>
    </div>
  );
};

export default FeedbackCard;
