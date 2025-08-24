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
    <form onSubmit={handleSend} className="flex gap-2 p-2 border-t bg-white w-full">
      <input
        className="flex-1 px-3 py-2 border rounded focus:outline-none focus:ring"
        type="text"
        value={input}
        onChange={e => setInput(e.target.value)}
        placeholder="Type your message..."
        disabled={disabled}
      />
      <button
        type="submit"
        className="px-4 py-2 bg-blue-600 text-white rounded disabled:opacity-50"
        disabled={disabled || !input.trim()}
      >
        {loading ? 'Sending...' : 'Send'}
      </button>
    </form>
  );
}
