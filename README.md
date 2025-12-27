# Monaco Vue

一个基于 Monaco Editor 和 Vue 3 的在线代码编辑器项目，支持协同编辑、终端集成和 WebContainer 文件系统。

## 项目结构

```
monaco-vue/
├── apps/
│   ├── frontend/  # Vue 3 + TypeScript 前端
│   └── backend/   # Node.js + TypeScript 后端
├── packages/     # 共享包
└── pnpm-workspace.yaml
```

## 技术栈

### 前端

- **框架**: Vue 3 + TypeScript
- **构建工具**: Vite
- **编辑器**: Monaco Editor
- **协同编辑**: Yjs + y-monaco
- **终端**: vue-web-terminal
- **文件系统**: @webcontainer/api
- **代码服务**: monaco-languageclient + vscode-ws-jsonrpc

### 后端

- **运行时**: Node.js + TypeScript
- **框架**: Express
- **包管理器**: pnpm

## 快速开始

### 安装依赖

```bash
pnpm install
```

### 启动前端

```bash
cd apps/frontend
pnpm dev
```

### 启动后端

```bash
cd apps/backend
pnpm dev
```

## 功能特性

- 在线代码编辑（基于 Monaco Editor）
- 多人实时协同编辑 TODO
- 集成终端
- WebContainer 文件系统
- LSP 代码服务支持

## 开发

### 构建前端

```bash
cd apps/frontend
pnpm build
```

### 构建后端

```bash
cd apps/backend
pnpm build
```

## 许可证

ISC
