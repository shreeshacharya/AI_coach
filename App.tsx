
import React, { useState, useRef, useEffect } from 'react';
import { Message, InterviewSession } from './types';
import { InterviewCoachService } from './services/geminiService';
import ChatBubble from './components/ChatBubble';

const App: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      role: 'coach',
      text: "Hello! I'm your personal AI Interview Coach. I'm here to help you practice and sharpen your interviewing skills.\n\nWhat role are you preparing to interview for?",
      timestamp: Date.now(),
      isInitial: true
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [session, setSession] = useState<InterviewSession>({
    roleName: '',
    status: 'initial'
  });

  const coachRef = useRef<InterviewCoachService | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    coachRef.current = new InterviewCoachService();
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleSendMessage = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!inputValue.trim() || isLoading) return;

    const userText = inputValue.trim();
    setInputValue('');
    
    // Add user message to UI
    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'candidate',
      text: userText,
      timestamp: Date.now()
    };
    setMessages(prev => [...prev, userMsg]);
    setIsLoading(true);

    try {
      const response = await coachRef.current?.sendMessage(userText);
      
      if (response) {
        if (session.status === 'initial') {
          setSession({ roleName: userText, status: 'interviewing' });
        }

        const coachMsg: Message = {
          id: (Date.now() + 1).toString(),
          role: 'coach',
          text: response.coachResponse,
          timestamp: Date.now(),
          feedback: response.feedback
        };
        setMessages(prev => [...prev, coachMsg]);
      }
    } catch (error) {
      console.error(error);
      const errorMsg: Message = {
        id: 'error',
        role: 'coach',
        text: "I'm sorry, I encountered an issue processing your response. Could you please try again?",
        timestamp: Date.now()
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const resetInterview = () => {
    if (confirm("Are you sure you want to start over? This will clear your current progress.")) {
      setMessages([
        {
          id: 'welcome-' + Date.now(),
          role: 'coach',
          text: "Hello! What role are you preparing to interview for?",
          timestamp: Date.now(),
          isInitial: true
        }
      ]);
      setSession({ roleName: '', status: 'initial' });
      coachRef.current = new InterviewCoachService();
    }
  };

  return (
    <div className="flex flex-col h-screen bg-slate-50">
      {/* Header */}
      <header className="flex-none bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between sticky top-0 z-10 shadow-sm">
        <div className="flex items-center space-x-3">
          <div className="bg-indigo-600 p-2 rounded-lg">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
            </svg>
          </div>
          <div>
            <h1 className="text-lg font-bold text-slate-800 tracking-tight">AceYourInterview</h1>
            {session.roleName && (
              <p className="text-xs text-indigo-600 font-medium">Practicing for: <span className="uppercase">{session.roleName}</span></p>
            )}
          </div>
        </div>
        <button 
          onClick={resetInterview}
          className="text-slate-500 hover:text-indigo-600 transition-colors p-2 rounded-full hover:bg-indigo-50"
          title="Reset Interview"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
        </button>
      </header>

      {/* Main Chat Area */}
      <main 
        ref={scrollRef}
        className="flex-grow overflow-y-auto px-4 md:px-6 py-8 space-y-4 max-w-4xl mx-auto w-full scroll-smooth"
      >
        {messages.map((msg) => (
          <ChatBubble key={msg.id} message={msg} />
        ))}
        {isLoading && (
          <div className="flex justify-start mb-6 animate-pulse">
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-indigo-100 mr-3" />
            <div className="bg-white border border-slate-100 p-4 rounded-2xl rounded-tl-none shadow-sm">
              <div className="flex space-x-2">
                <div className="w-2 h-2 bg-slate-300 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                <div className="w-2 h-2 bg-slate-300 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                <div className="w-2 h-2 bg-slate-300 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Input Footer */}
      <footer className="flex-none bg-white border-t border-slate-200 p-4 md:p-6 sticky bottom-0">
        <div className="max-w-4xl mx-auto">
          <form 
            onSubmit={handleSendMessage}
            className="relative flex items-center bg-slate-100 rounded-2xl border border-slate-200 focus-within:border-indigo-400 focus-within:ring-2 focus-within:ring-indigo-100 transition-all p-1"
          >
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              disabled={isLoading}
              placeholder={session.status === 'initial' ? "Type a job role (e.g. Senior Frontend Engineer)..." : "Type your answer here..."}
              className="flex-grow bg-transparent px-4 py-3 text-slate-700 outline-none placeholder:text-slate-400"
            />
            <button
              type="submit"
              disabled={!inputValue.trim() || isLoading}
              className={`p-3 rounded-xl transition-all ${
                !inputValue.trim() || isLoading 
                  ? 'text-slate-400 bg-slate-200' 
                  : 'text-white bg-indigo-600 hover:bg-indigo-700 shadow-md active:scale-95'
              }`}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
            </button>
          </form>
          <p className="text-[10px] text-center text-slate-400 mt-2 uppercase tracking-widest font-medium">
            AI can make mistakes. Focus on structure and confidence.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;
