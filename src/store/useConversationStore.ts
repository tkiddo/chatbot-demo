import { create } from "zustand";

export interface Message {
  role: "user" | "assistant";
  content: string;
}

export interface Conversation {
  id: string;
  name: string;
  messages: Message[];
  loading?: boolean;
  error?: string | null;
}

interface ConversationState {
  conversations: Conversation[];
  currentId: string | null;
  setCurrentId: (id: string) => void;
  addConversation: (name?: string) => void;
  removeConversation: (id: string) => void;
  setMessages: (id: string, messages: Message[]) => void;
  setLoading: (id: string, loading: boolean) => void;
  setError: (id: string, error: string | null) => void;
}

export const useConversationStore = create<ConversationState>((set, get) => ({
  conversations: [
    { id: "default", name: "新会话", messages: [] }
  ],
  currentId: "default",
  setCurrentId: (id) => set({ currentId: id }),
  addConversation: (name = "新会话") => {
    const id = Date.now().toString();
    set((state) => ({
      conversations: [...state.conversations, { id, name, messages: [] }],
      currentId: id,
    }));
  },
  removeConversation: (id) => set((state) => ({
    conversations: state.conversations.filter((c) => c.id !== id),
    currentId: state.currentId === id ? (state.conversations[0]?.id || null) : state.currentId,
  })),
  setMessages: (id, messages) => set((state) => ({
    conversations: state.conversations.map((c) => c.id === id ? { ...c, messages } : c),
  })),
  setLoading: (id, loading) => set((state) => ({
    conversations: state.conversations.map((c) => c.id === id ? { ...c, loading } : c),
  })),
  setError: (id, error) => set((state) => ({
    conversations: state.conversations.map((c) => c.id === id ? { ...c, error } : c),
  })),
}));
