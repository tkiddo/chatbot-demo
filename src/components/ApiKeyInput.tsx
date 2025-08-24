import React from 'react';

interface ApiKeyInputProps {
  apiKey: string;
  setApiKey: (key: string) => void;
}

export function ApiKeyInput({ apiKey, setApiKey }: ApiKeyInputProps) {
  return (
    <div className="flex items-center gap-2 p-2 bg-yellow-50 border-b">
      <label className="text-sm font-medium">DeepSeek API Key:</label>
      <input
        className="flex-1 px-2 py-1 border rounded focus:outline-none"
        value={apiKey}
        onChange={e => setApiKey(e.target.value)}
        placeholder="sk-..."
        autoComplete="off"
      />
    </div>
  );
}
