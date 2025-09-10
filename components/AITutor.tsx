
import React, { useState, useRef, useEffect } from 'react';
import { BotMessageSquare, Send, CornerDownLeft, Loader2, X } from 'lucide-react';
import { getTutorResponse } from '../services/geminiService';
import { ChatMessage } from '../types';

const AITutor: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { sender: 'ai', text: "Hello! I'm your GEO AI Tutor. Ask me anything about Generative or Geographic Engine Optimization." }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(scrollToBottom, [messages]);

  const handleSend = async () => {
    if (input.trim() === '' || isLoading) return;

    const userMessage: ChatMessage = { sender: 'user', text: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const aiResponseText = await getTutorResponse(input, messages);
      const aiMessage: ChatMessage = { sender: 'ai', text: aiResponseText };
      setMessages(prev => [...prev, aiMessage]);
    } catch (error) {
      console.error("Error fetching AI response:", error);
      const errorMessage: ChatMessage = { sender: 'ai', text: "Sorry, I'm having trouble connecting right now. Please try again later." };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  };

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-5 right-5 bg-cyan-600 hover:bg-cyan-700 text-white rounded-full p-4 shadow-lg transition-transform hover:scale-110"
        aria-label="Open AI Tutor"
      >
        <BotMessageSquare size={28} />
      </button>
    );
  }

  return (
    <div className="fixed bottom-5 right-5 w-[calc(100%-2.5rem)] sm:w-96 h-[70vh] sm:h-[60vh] bg-[#161B22] border border-gray-700 rounded-xl shadow-2xl flex flex-col z-50">
      <div className="flex justify-between items-center p-4 border-b border-gray-700">
        <div className="flex items-center gap-3">
          <BotMessageSquare className="text-cyan-400" />
          <h3 className="font-bold text-white">Your AI Tutor</h3>
        </div>
        <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-white">
          <X size={20} />
        </button>
      </div>
      <div className="flex-1 p-4 overflow-y-auto">
        <div className="flex flex-col gap-4">
          {messages.map((msg, index) => (
            <div key={index} className={`flex gap-3 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
              {msg.sender === 'ai' && <BotMessageSquare className="text-cyan-400 flex-shrink-0 mt-1" size={20} />}
              <div className={`max-w-[80%] rounded-lg px-4 py-2 ${msg.sender === 'user' ? 'bg-cyan-800 text-white' : 'bg-gray-700 text-gray-200'}`}>
                <p className="text-sm">{msg.text}</p>
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex gap-3 justify-start">
               <BotMessageSquare className="text-cyan-400 flex-shrink-0 mt-1" size={20} />
               <div className="max-w-[80%] rounded-lg px-4 py-2 bg-gray-700 text-gray-200">
                  <Loader2 className="animate-spin" size={20} />
               </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
      </div>
      <div className="p-4 border-t border-gray-700">
        <div className="relative">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Ask about GEO..."
            className="w-full bg-gray-800 border border-gray-600 rounded-lg py-2 pl-4 pr-10 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500"
            disabled={isLoading}
          />
          <button onClick={handleSend} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-cyan-400" disabled={isLoading}>
            <Send size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default AITutor;
