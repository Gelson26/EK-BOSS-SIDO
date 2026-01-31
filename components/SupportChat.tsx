
import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI } from "@google/genai";
import { ChatMessage } from '../types';

const SupportChat: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  // Prevent background scroll when chat is open on mobile
  useEffect(() => {
    if (isOpen && window.innerWidth < 640) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isOpen]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage: ChatMessage = { role: 'user', text: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: input,
        config: {
          systemInstruction: 'Você é o assistente virtual do app Ek Boss Sido. Ajude os usuários com informações sobre viagens para Dundo, Lucapa e Saurimo. Seja educado, breve e fale em português de Angola se possível. Lembre-se que o pagamento é via Multicaixa Express.',
        }
      });

      const botMessage: ChatMessage = { role: 'model', text: response.text || 'Desculpe, não consegui processar seu pedido.' };
      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'model', text: 'Erro ao conectar ao suporte. Tente novamente mais tarde.' }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className={`fixed z-[150] transition-all duration-300 ${isOpen ? 'inset-0 sm:inset-auto sm:bottom-6 sm:right-6' : 'bottom-20 sm:bottom-6 right-6'}`}>
      {isOpen ? (
        <div className="bg-white flex flex-col h-full sm:h-[550px] sm:w-[400px] sm:rounded-[32px] shadow-2xl border border-gray-100 overflow-hidden animate-slideUp sm:animate-scaleIn">
          <div className="bg-blue-600 p-5 sm:rounded-t-[32px] flex justify-between items-center safe-top shadow-lg z-10">
            <div className="flex items-center space-x-3">
              <div className="relative">
                <div className="bg-white/20 p-2 rounded-2xl">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                  </svg>
                </div>
                <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-400 rounded-full border-2 border-blue-600 animate-pulse"></div>
              </div>
              <div>
                <h3 className="text-white font-black text-sm sm:text-base tracking-tight leading-none">Apoio Ek Boss</h3>
                <p className="text-blue-100 text-[10px] sm:text-xs mt-1 font-medium">Online agora</p>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-white bg-white/10 p-2 rounded-xl hover:bg-white/20 transition-all active:scale-90">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 bg-gray-50/50">
            {messages.length === 0 && (
              <div className="text-center py-12 px-8 flex flex-col items-center animate-fadeIn">
                <div className="bg-blue-100 text-blue-600 w-16 h-16 rounded-[24px] rotate-3 flex items-center justify-center mb-6 shadow-inner">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h4 className="font-black text-gray-900 text-lg mb-2">Como podemos ajudar?</h4>
                <p className="text-gray-500 text-sm leading-relaxed">Pode perguntar sobre tarifas, tempos de espera ou como usar o Multicaixa Express.</p>
              </div>
            )}
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'} animate-fadeIn`}>
                <div className={`max-w-[85%] p-4 rounded-2xl text-[14px] sm:text-[15px] font-medium shadow-sm leading-relaxed ${
                  m.role === 'user' 
                    ? 'bg-blue-600 text-white rounded-tr-none' 
                    : 'bg-white text-gray-800 rounded-tl-none border border-gray-100'
                }`}>
                  {m.text}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start animate-pulse">
                <div className="bg-white border border-gray-100 p-4 rounded-2xl rounded-tl-none flex space-x-1">
                  <div className="w-1.5 h-1.5 bg-blue-300 rounded-full animate-bounce"></div>
                  <div className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                  <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce [animation-delay:0.4s]"></div>
                </div>
              </div>
            )}
          </div>

          <form onSubmit={handleSendMessage} className="p-4 sm:p-5 bg-white border-t border-gray-50 flex items-center space-x-3 safe-bottom">
            <input 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Sua mensagem..." 
              className="flex-1 bg-gray-50 border-2 border-transparent rounded-2xl px-5 py-3.5 text-[16px] text-gray-900 focus:outline-none focus:border-blue-500 focus:bg-white transition-all shadow-inner"
            />
            <button type="submit" disabled={!input.trim() || isTyping} className="bg-blue-600 text-white p-4 rounded-2xl hover:bg-blue-700 active:scale-90 transition-all shadow-lg shadow-blue-100 disabled:opacity-50">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 rotate-90" viewBox="0 0 20 20" fill="currentColor">
                <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
              </svg>
            </button>
          </form>
        </div>
      ) : (
        <button 
          onClick={() => setIsOpen(true)}
          className="bg-blue-600 text-white p-4 sm:p-5 rounded-[24px] shadow-2xl shadow-blue-200 hover:scale-110 active:scale-90 transition-all duration-300 ring-4 ring-white group relative"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 sm:h-7 sm:w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
          </svg>
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full border-2 border-white animate-bounce"></span>
        </button>
      )}
    </div>
  );
};

export default SupportChat;
