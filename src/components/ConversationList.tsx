import { useConversationStore } from "../store/useConversationStore";
import React from "react";

export const ConversationList: React.FC = () => {
  const conversations = useConversationStore((s) => s.conversations);
  const currentId = useConversationStore((s) => s.currentId);
  const setCurrentId = useConversationStore((s) => s.setCurrentId);
  const addConversation = useConversationStore((s) => s.addConversation);
  const removeConversation = useConversationStore((s) => s.removeConversation);

  return (
    <aside className="w-64 h-full flex flex-col bg-blue-50 border-r border-blue-100 shadow-xl">
      <div className="flex items-center justify-between p-4 border-b border-blue-100">
        <span className="font-bold text-lg text-blue-800 tracking-wider drop-shadow">会话列表</span>
        <button
          className="px-3 py-1 bg-gradient-to-r from-blue-500 to-cyan-400 text-white rounded-full text-sm font-semibold shadow-lg hover:from-blue-400 hover:to-cyan-300 focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all duration-200"
          onClick={() => addConversation()}
        >
          <span className="drop-shadow">＋</span>
        </button>
      </div>
      <ul className="flex-1 overflow-y-auto py-2">
        {conversations.map((c) => (
          <li
            key={c.id}
            className={`group flex items-center justify-between mx-2 mb-2 px-4 py-2 rounded-xl cursor-pointer transition-all duration-150 ${currentId === c.id ? "bg-gradient-to-r from-blue-500 to-cyan-400 shadow-lg" : "hover:bg-blue-100"}`}
            onClick={() => setCurrentId(c.id)}
          >
            <span className={`truncate max-w-[120px] text-sm font-medium ${currentId === c.id ? "text-white" : "text-blue-900 group-hover:text-blue-700"}`}>{c.name}</span>
            {conversations.length > 1 && (
              <button
                className="ml-2 text-xs text-gray-400 hover:text-pink-400 transition-colors duration-150"
                onClick={e => { e.stopPropagation(); removeConversation(c.id); }}
                title="删除会话"
              >
                ×
              </button>
            )}
          </li>
        ))}
      </ul>
      <div className="h-6" />
    </aside>
  );
};
