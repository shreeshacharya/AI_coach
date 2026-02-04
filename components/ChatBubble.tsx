
import React from 'react';
import { Message } from '../types';
import FeedbackCard from './FeedbackCard';

interface ChatBubbleProps {
  message: Message;
}

const ChatBubble: React.FC<ChatBubbleProps> = ({ message }) => {
  const isCoach = message.role === 'coach';

  return (
    <div className={`flex w-full mb-6 ${isCoach ? 'justify-start' : 'justify-end'}`}>
      <div className={`max-w-[85%] md:max-w-[70%] ${isCoach ? 'order-1' : 'order-2 text-right'}`}>
        <div className={`inline-block p-4 rounded-2xl shadow-sm ${
          isCoach 
            ? 'bg-white text-slate-800 border border-slate-100 rounded-tl-none' 
            : 'bg-indigo-600 text-white rounded-tr-none'
        }`}>
          <p className="text-sm md:text-base whitespace-pre-wrap leading-relaxed">
            {message.text}
          </p>
        </div>
        
        {isCoach && message.feedback && (
          <FeedbackCard feedback={message.feedback} />
        )}

        <div className={`mt-1 text-[10px] text-slate-400 uppercase tracking-tighter ${isCoach ? 'text-left' : 'text-right'}`}>
          {new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </div>
      </div>
      
      {/* Avatar Placeholder */}
      <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
        isCoach ? 'order-0 mr-3 bg-indigo-100 text-indigo-600' : 'order-3 ml-3 bg-slate-200 text-slate-600'
      }`}>
        {isCoach ? 'AI' : 'ME'}
      </div>
    </div>
  );
};

export default ChatBubble;
