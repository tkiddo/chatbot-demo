import React, { useState } from 'react';

interface ChatInputProps {
  onSend: (message: string) => void;
  disabled?: boolean;
  loading?: boolean;
  onStop?: () => void;
}

export function ChatInput({ onSend, disabled, loading, onStop }: ChatInputProps) {
  const [input, setInput] = useState('');

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    onSend(input);
    setInput('');
  };

  return (
    <form onSubmit={handleSend} className="flex gap-2 w-full bg-transparent">
      <input
        className="flex-1 px-4 py-2 rounded-xl bg-blue-50 text-blue-900 border-none focus:outline-none focus:ring-2 focus:ring-blue-400 placeholder:text-blue-300/80 shadow"
        type="text"
        value={input}
        onChange={e => setInput(e.target.value)}
        placeholder="输入你的问题..."
        disabled={disabled}
      />
      <button
        type="submit"
        className="px-5 py-2 bg-gradient-to-r from-blue-500 to-cyan-400 text-white rounded-full font-semibold shadow-lg disabled:opacity-50 hover:from-blue-400 hover:to-cyan-300 transition-all"
        disabled={disabled || !input.trim()}
      >
        {loading ? '发送中...' : '发送'}
      </button>
    </form>
  );
}
