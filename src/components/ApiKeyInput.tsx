import React from 'react';

interface ApiKeyInputProps {
  apiKey: string;
  setApiKey: (key: string) => void;
}

export function ApiKeyInput({ apiKey, setApiKey }: ApiKeyInputProps) {
  return (
    <div className="flex items-center gap-2 p-2 rounded-xl bg-blue-50 border border-blue-100 shadow-inner">
      <label className="text-sm font-semibold text-blue-700 tracking-wide">DeepSeek API Key:</label>
      <input
        className="flex-1 px-3 py-2 border-none rounded-lg bg-white text-blue-900 focus:outline-none focus:ring-2 focus:ring-blue-400 placeholder:text-blue-300/80 shadow"
        value={apiKey}
        onChange={e => setApiKey(e.target.value)}
        placeholder="sk-..."
        autoComplete="off"
      />
    </div>
  );
}
