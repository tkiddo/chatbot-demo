export const metadata = {
  title: "用户信息 - DeepSeek Chatbot",
  description: "查看和管理您的 DeepSeek Chatbot 用户信息。",
};

export default function UserPage() {
  // 示例静态用户信息
  const user = {
    name: "测试用户",
    email: "user@example.com",
    avatar: "https://api.dicebear.com/7.x/identicon/svg?seed=user",
    joined: "2025-01-01",
  };

  return (
    <div className="max-w-md mx-auto mt-10 bg-white rounded shadow p-6 flex flex-col items-center">
      <img src={user.avatar} alt="avatar" className="w-24 h-24 rounded-full mb-4" />
      <h2 className="text-2xl font-bold mb-2">{user.name}</h2>
      <p className="text-gray-600 mb-1">邮箱：{user.email}</p>
      <p className="text-gray-500 text-sm">注册时间：{user.joined}</p>
    </div>
  );
}
