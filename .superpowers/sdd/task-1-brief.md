### Task 1: 项目脚手架与基础设施

**Files:**
- Create: `package.json`, `tsconfig.json`, `tsconfig.node.json`, `vite.config.ts`, `index.html`, `src/main.tsx`, `src/App.tsx`, `src/types/index.ts`, `src/styles/globals.css`
- Modify: (无，新项目)

---

- [ ] **Step 1: 初始化 Vite + React + TypeScript 项目**

```bash
npm create vite@latest md-editor -- --template react-ts
# 交互式选择时会自动创建，但我们直接使用已有目录 d:\md
cd d:\md
npm create vite@latest . -- --template react-ts
```

Expected: 创建 `package.json`、`tsconfig.json`、`vite.config.ts`、`index.html`、`src/main.tsx` 等文件

---

- [ ] **Step 2: 安装核心依赖**

Run:
```bash
npm install @uiw/react-codemirror @codemirror/lang-markdown @codemirror/theme-one-dark @codemirror/view @codemirror/state @codemirror/language react-markdown remark-gfm rehype-katex rehype-highlight katex mermaid zustand idb diff highlight.js
```

Expected: 所有核心依赖安装成功

---

- [ ] **Step 3: 安装开发依赖**

Run:
```bash
npm install -D @types/diff vitest @testing-library/react @testing-library/jest-dom @testing-library/user-event jsdom @playwright/test
```

Expected: 开发依赖安装成功

---

- [ ] **Step 4: 配置 vite.config.ts**

```typescript
// vite.config.ts
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './tests/setup.ts',
    css: true,
  },
});
```

---

- [ ] **Step 5: 配置 tsconfig.json 路径别名**

在 `tsconfig.json` 的 `compilerOptions` 中添加：
```json
{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["src/*"]
    }
  }
}
```

---

- [ ] **Step 6: 创建 TypeScript 类型定义**

Write `src/types/index.ts`:
```typescript
export interface Document {
  id: string;
  title: string;
  content: string;
  folderId: string | null;
  createdAt: number;
  updatedAt: number;
  isDraft: boolean;
  sortOrder: number;
}

export interface Folder {
  id: string;
  name: string;
  parentId: string | null;
  sortOrder: number;
}

export interface DocumentVersion {
  id: string;
  documentId: string;
  content: string;
  createdAt: number;
}

export interface Settings {
  key: string;
  value: unknown;
}

export type EditorMode = 'split' | 'wysiwyg' | 'edit-only' | 'preview-only';

export type DiffMode = 'text' | 'visual';

export type Theme = 'light' | 'dark';

export interface Tab {
  documentId: string;
  isDirty: boolean;
}
```

---

- [ ] **Step 7: 创建 CSS 变量主题系统**

Write `src/styles/globals.css`:
```css
:root,
[data-theme='light'] {
  --bg-primary: #ffffff;
  --bg-secondary: #f5f5f5;
  --bg-sidebar: #f0f0f0;
  --bg-tab: #e8e8e8;
  --bg-tab-active: #ffffff;
  --text-primary: #1a1a1a;
  --text-secondary: #666666;
  --border-color: #d0d0d0;
  --accent-color: #0066cc;
  --danger-color: #cc0000;
  --success-color: #008800;
}

[data-theme='dark'] {
  --bg-primary: #1e1e1e;
  --bg-secondary: #252526;
  --bg-sidebar: #252526;
  --bg-tab: #2d2d2d;
  --bg-tab-active: #1e1e1e;
  --text-primary: #cccccc;
  --text-secondary: #999999;
  --border-color: #3e3e3e;
  --accent-color: #007acc;
  --danger-color: #f44747;
  --success-color: #4ec9b0;
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html, body, #root {
  height: 100%;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  background: var(--bg-primary);
  color: var(--text-primary);
}
```

---

- [ ] **Step 8: 写入入口文件**

Write `src/main.tsx`:
```tsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './styles/globals.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
```

Write `src/App.tsx` (最小占位):
```tsx
import { ErrorBoundary } from './components/common/ErrorBoundary';

function App() {
  return (
    <ErrorBoundary>
      <div>Markdown Editor</div>
    </ErrorBoundary>
  );
}

export default App;
```

Write `src/components/common/ErrorBoundary.tsx`:
```tsx
import { Component, ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false, error: null };

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: '2rem', textAlign: 'center' }}>
          <h2>出错了</h2>
          <p>{this.state.error?.message}</p>
          <button onClick={() => this.setState({ hasError: false, error: null })}>
            重试
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
```

---

- [ ] **Step 9: 验证项目可运行**

Run:
```bash
npm run dev
```

Expected: Vite 开发服务器启动, 浏览器打开看到 "Markdown Editor" 文字

---

- [ ] **Step 10: Commit**

```bash
git add -A
git commit -m "feat: scaffold project with Vite + React + TypeScript, add types and CSS theme system"
```

---


