'use client';

import { useState, useRef, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import { Send, Loader2, Plane, Radio, AlertCircle } from 'lucide-react';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setError(null);
    setMessages((prev) => [...prev, { role: 'user', content: userMessage }]);
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [...messages, { role: 'user', content: userMessage }],
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to get response');
      }

      const data = await response.json();
      setMessages((prev) => [...prev, { role: 'assistant', content: data.message }]);
    } catch (err) {
      setError('Failed to get response. Please try again.');
      console.error('Chat error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  const suggestedQuestions = [
    'How do I create an FDTS Worksheet?',
    'What goes in the TFDM Role IDs tab?',
    'When should I include the Fixes tab?',
    'What are the AOI field definitions?',
  ];

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-faa-blue/90 backdrop-blur-sm border-b border-faa-gold/30 sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative">
              <Radio className="w-8 h-8 text-radar-green" />
              <div className="absolute inset-0 w-8 h-8 border-2 border-radar-green/30 rounded-full radar-sweep" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white tracking-tight">
                FDTS Assistant
              </h1>
              <p className="text-xs text-faa-gold/80">
                Flight Data Transfer System Support
              </p>
            </div>
          </div>
          <a
            href="https://www.atc-etc.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm text-gray-300 hover:text-faa-gold transition-colors"
          >
            <Plane className="w-4 h-4" />
            <span>ATC-ETC.com</span>
          </a>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-5xl w-full mx-auto flex flex-col">
        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="relative mb-6">
                <div className="w-24 h-24 rounded-full bg-faa-blue/30 flex items-center justify-center glow-green">
                  <Radio className="w-12 h-12 text-radar-green" />
                </div>
              </div>
              <h2 className="text-2xl font-bold text-white mb-2">
                Welcome to FDTS Assistant
              </h2>
              <p className="text-gray-400 max-w-md mb-8">
                I can help with FDTS adaptation, worksheets, site surveys, and troubleshooting.
                Ask me anything about the Flight Data Transfer System.
              </p>
              
              {/* Suggested Questions */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-2xl">
                {suggestedQuestions.map((question, idx) => (
                  <button
                    key={idx}
                    onClick={() => setInput(question)}
                    className="text-left px-4 py-3 bg-scope-lighter/50 border border-faa-blue/30 rounded-lg text-gray-300 hover:border-faa-gold/50 hover:text-white transition-all text-sm"
                  >
                    {question}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <>
              {messages.map((message, idx) => (
                <div
                  key={idx}
                  className={`message-fade-in flex ${
                    message.role === 'user' ? 'justify-end' : 'justify-start'
                  }`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-3 ${
                      message.role === 'user'
                        ? 'bg-faa-blue text-white rounded-br-sm'
                        : 'bg-scope-lighter border border-faa-blue/20 rounded-bl-sm'
                    }`}
                  >
                    {message.role === 'assistant' ? (
                      <div className="prose-fdts">
                        <ReactMarkdown>{message.content}</ReactMarkdown>
                      </div>
                    ) : (
                      <p className="whitespace-pre-wrap">{message.content}</p>
                    )}
                  </div>
                </div>
              ))}
              
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-scope-lighter border border-faa-blue/20 rounded-2xl rounded-bl-sm px-4 py-3">
                    <div className="flex items-center gap-2 text-gray-400">
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span className="text-sm">Analyzing...</span>
                    </div>
                  </div>
                </div>
              )}
              
              {error && (
                <div className="flex justify-center">
                  <div className="bg-red-900/30 border border-red-500/30 rounded-lg px-4 py-2 flex items-center gap-2 text-red-400">
                    <AlertCircle className="w-4 h-4" />
                    <span className="text-sm">{error}</span>
                  </div>
                </div>
              )}
              
              <div ref={messagesEndRef} />
            </>
          )}
        </div>

        {/* Input Area */}
        <div className="border-t border-faa-blue/30 bg-scope-dark/80 backdrop-blur-sm p-4">
          <form onSubmit={handleSubmit} className="max-w-4xl mx-auto">
            <div className="relative flex items-end gap-2">
              <textarea
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask about FDTS adaptation, worksheets, troubleshooting..."
                rows={1}
                className="flex-1 resize-none bg-scope-lighter border border-faa-blue/30 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-faa-gold/50 focus:ring-1 focus:ring-faa-gold/30 transition-all"
                style={{ minHeight: '48px', maxHeight: '200px' }}
                disabled={isLoading}
              />
              <button
                type="submit"
                disabled={!input.trim() || isLoading}
                className="flex-shrink-0 w-12 h-12 bg-faa-blue hover:bg-faa-blue/80 disabled:bg-faa-blue/50 disabled:cursor-not-allowed rounded-xl flex items-center justify-center transition-all glow-gold hover:glow-green"
              >
                {isLoading ? (
                  <Loader2 className="w-5 h-5 text-white animate-spin" />
                ) : (
                  <Send className="w-5 h-5 text-white" />
                )}
              </button>
            </div>
            <p className="text-xs text-gray-500 mt-2 text-center">
              Press Enter to send • Shift+Enter for new line
            </p>
          </form>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-faa-blue/20 py-3 text-center">
        <p className="text-xs text-gray-500">
          FDTS Assistant • Built for FAA ATC Operations •{' '}
          <a href="https://www.atc-etc.com" className="text-faa-gold/70 hover:text-faa-gold">
            ATC-ETC.com
          </a>
        </p>
      </footer>
    </div>
  );
}
