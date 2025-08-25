import { useConversationStore } from "../store/useConversationStore";
import React from "react";

export const ConversationList: React.FC = () => {
  const conversations = useConversationStore((s) => s.conversations);
  const currentId = useConversationStore((s) => s.currentId);
  const setCurrentId = useConversationStore((s) => s.setCurrentId);
  const addConversation = useConversationStore((s) => s.addConversation);
  const removeConversation = useConversationStore((s) => s.removeConversation);

  return (
    <aside className="w-64 bg-white border-r h-full flex flex-col">
      <div className="flex items-center justify-between p-4 border-b">
        <span className="font-bold text-lg">会话列表</span>
        <button
          className="px-2 py-1 bg-blue-500 text-white rounded text-sm hover:bg-blue-600"
          onClick={() => addConversation()}
        >
          新增
        </button>
      </div>
      <ul className="flex-1 overflow-y-auto">
        {conversations.map((c) => (
          <li
            key={c.id}
            className={`flex items-center justify-between px-4 py-2 cursor-pointer hover:bg-gray-100 ${currentId === c.id ? "bg-blue-50" : ""}`}
            onClick={() => setCurrentId(c.id)}
          >
            <span className="truncate max-w-[120px]">{c.name}</span>
            {conversations.length > 1 && (
              <button
                className="ml-2 text-xs text-gray-400 hover:text-red-500"
                onClick={e => { e.stopPropagation(); removeConversation(c.id); }}
                title="删除会话"
              >
                ×
              </button>
            )}
          </li>
        ))}
      </ul>
    </aside>
  );
};
