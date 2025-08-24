# DeepSeek Chatbot

基于 Next.js + TypeScript + Tailwind CSS 构建的 AI 聊天机器人，集成 DeepSeek API，支持 Markdown 展示、中断回答、用户信息页和 SEO 优化。

## 功能特性
- 支持与 DeepSeek API 对话，流式输出
- 支持 Markdown 格式消息渲染
- 支持中断 AI 回答
- 支持输入 DeepSeek API Key
- 用户信息展示页（/user）
- SEO 优化（metadata、robots.txt、sitemap.xml）

## 快速开始

1. 安装依赖：

```bash
npm install
```

2. 启动开发服务器：

```bash
npm run dev
```

3. 打开浏览器访问 [http://localhost:3000](http://localhost:3000)

4. 输入你的 DeepSeek API Key，即可开始对话。

## 目录结构

```
├── public/           # 静态资源、robots.txt、sitemap.xml
├── src/
│   ├── app/
│   │   ├── page.tsx         # 首页（聊天界面）
│   │   ├── user/page.tsx    # 用户信息页
│   │   └── api/chat/route.ts# 聊天 API 路由
│   └── components/          # 组件
│       ├── ChatHistory.tsx
│       ├── ChatInput.tsx
│       └── ApiKeyInput.tsx
├── package.json
└── README.md
```

## 配置 DeepSeek API Key

- 聊天前需在页面顶部输入你的 DeepSeek API Key。
- 你的 Key 只在本地浏览器和 API 代理中使用，不会上传到服务器。

## SEO 说明
- 首页 SEO 信息配置在 `src/app/page.metadata.ts`
- robots.txt、sitemap.xml 位于 public 目录

## 参考
- [Next.js 官方文档](https://nextjs.org/docs)
- [DeepSeek API 文档](https://platform.deepseek.com/docs)
- [react-markdown](https://github.com/remarkjs/react-markdown)

---

如需部署到 Vercel，推荐参考 [Next.js 部署文档](https://nextjs.org/docs/app/building-your-application/deploying)。
