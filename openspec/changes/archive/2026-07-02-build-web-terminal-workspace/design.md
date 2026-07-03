## Context

本变更基于 `fe.txt` 的产品描述，需要从零构建一个 Web 终端工作区页面。当前仓库为空项目，仅包含需求描述，没有既有前端工程结构或历史包袱，因此可以自由选择最契合需求的技术栈。

需求要点：
- 三栏布局（左导航、中终端、右资源管理），支持拖拽调整宽度与收起/展开。
- 左侧导航含产品标识、功能列表、会话管理、主题设置与帮助中心。
- 中间终端支持多 session Tab 切换。
- 右侧资源管理器可新建/打开文件；打开文件时在资源管理器左侧新增文件预览模块（默认只读）。
- 内容随宽度自适应。

## Goals / Non-Goals

**Goals：**
- 建立可运行、可维护的 React + TypeScript 前端工程。
- 实现 `fe.txt` 中描述的全部模块与交互。
- 选择业界成熟、社区活跃的技术栈，降低长期维护成本。
- 保持布局与组件的可扩展性，便于后续接入真实后端终端与文件系统。

**Non-Goals：**
- 不实现后端服务、真实 Shell PTY 或文件持久化。
- 不实现用户认证、权限管理。
- 不实现文件编辑的保存/写入（文件模块默认只读；编辑能力仅作为可选占位）。
- 不实现移动端完整优化（以桌面端工作区为主，宽度自适应覆盖平板/小屏基本可用）。

## Decisions

### 1. 前端框架：React 19 + TypeScript
- **选择理由**：React 拥有最大的生态与终端/IDE 类项目案例（VS Code Web、CodeSandbox、Theia 等均基于 React），组件化与 hooks 适合构建复杂工作区；TypeScript 提供类型安全。
- **替代方案**：Vue 3 学习曲线更低，但 React 在 xterm.js、Monaco Editor 等开发者工具集成上资源更丰富；Svelte 体积小但生态成熟度不足。

### 2. 构建工具：Vite 6
- **选择理由**：冷启动与 HMR 速度快，原生 ESM 开发体验好，配置简单，与 React 19 兼容良好。
- **替代方案**：Webpack 成熟但配置繁琐、构建慢；Turbopack 仍在成熟中。

### 3. 样式方案：Tailwind CSS 4 + CSS 变量（主题）
- **选择理由**：Utility-first 适合快速构建响应式布局与暗色主题；结合 CSS 变量实现主题切换，运行时无额外 JS 开销。
- **替代方案**：CSS Modules 更模块化但主题切换需多套样式；Styled-components 运行时开销较大。

### 4. UI 组件库：shadcn/ui（基于 Radix UI）
- **选择理由**：无运行时依赖、可拷贝源码到项目、Tailwind 风格一致；提供 Button、Dialog、DropdownMenu、Tooltip、Collapsible 等所需组件。
- **替代方案**：Ant Design / Material UI  heavier 且风格固定；完全自研成本高。

### 5. 布局：react-resizable-panels
- **选择理由**：React 原生、支持嵌套 PanelGroup、内置 `autoSaveId` 可持久化布局、分隔栏支持键盘无障碍操作；周下载量 3000 万+，社区活跃。
- **替代方案**：Allotment 更像 IDE 但更重；Split.js 框架无关但需自行实现持久化与无障碍。

### 6. 终端模拟器：xterm.js（`@xterm/xterm`）+ `@xterm/addon-fit`
- **选择理由**：VS Code、CodeSandbox 等产品的选择，VT100/xterm 兼容、WebGL 渲染流畅、插件生态完善。
- **替代方案**：自研终端成本极高；`@lrilai/webterm` 是封装好的多面板方案但与本项目的自定义三栏布局耦合过深。

### 7. 文件查看器：Monaco Editor（`@monaco-editor/react`）
- **选择理由**：VS Code 同款编辑器，支持只读模式、语法高亮、主题切换；与 React 封装 `@monaco-editor/react` 集成简单。
- **替代方案**：CodeMirror 更轻量，但 Monaco 在“IDE 感”与语言支持上更契合工作区定位。

### 8. 状态管理：Zustand
- **选择理由**：轻量、TypeScript 友好、无样板代码；适合管理 workspace 布局状态、session 列表、文件树与当前选中文件。
- **替代方案**：Redux Toolkit 更适合超大规模，当前需求过度；Context + useReducer 在跨多层传递时繁琐。

### 9. 图标：lucide-react
- **选择理由**：与 shadcn/ui 默认配套，图标风格统一、Tree-shaking 友好。

## 架构/组件结构

```
web-terminal-workspace/
├── src/
│   ├── app.tsx                 # 根组件，注入主题与全局状态
│   ├── main.tsx                # 入口
│   ├── components/
│   │   ├── workspace-layout.tsx      # 三栏布局容器（PanelGroup + Panel）
│   │   ├── navigation-module.tsx     # 左侧导航模块
│   │   ├── terminal-session-module.tsx # 中间终端模块（Tabs + xterm）
│   │   ├── resource-manager-module.tsx # 右侧资源管理器
│   │   ├── file-viewer-module.tsx      # 文件预览模块
│   │   ├── session-tabs.tsx            # 顶部 session Tab 栏
│   │   ├── file-tree.tsx               # 文件树
│   │   └── theme-toggle.tsx            # 主题切换按钮
│   ├── stores/
│   │   ├── workspace.store.ts    # 布局宽度、折叠状态
│   │   ├── session.store.ts      # session 列表、当前 session
│   │   └── file.store.ts         # 文件树、当前打开文件
│   ├── hooks/
│   │   ├── use-terminal.ts       # 封装 xterm.js 初始化与销毁
│   │   └── use-theme.ts          # 主题切换与系统偏好监听
│   ├── lib/
│   │   ├── mock-data.ts          # 会话、文件树 mock 数据
│   │   └── utils.ts
│   └── styles/
│       └── globals.css
├── index.html
├── vite.config.ts
├── tsconfig.json
├── tailwind.config.ts
└── package.json
```

## 数据流

1. 用户打开页面时，`workspace.store` 初始化三栏默认宽度与折叠状态；`autoSaveId` 负责持久化到 `localStorage`。
2. 左侧导航中的“新建会话”向 `session.store` 添加 session，中间模块的 Tab 栏同步更新并切换当前激活 session。
3. 右侧资源管理器点击文件时，`file.store` 设置当前打开文件，工作区在资源管理器左侧渲染 `file-viewer-module`（默认只读）。
4. 主题切换通过 `use-theme` 切换 HTML 根元素上的 `data-theme` 属性，Tailwind/CSS 变量响应变化。

## Risks / Trade-offs

- **[Risk] xterm.js 与 React 生命周期配合不当导致内存泄漏** → 在自定义 hook 的 `useEffect` 返回清理函数中调用 `terminal.dispose()`，并将实例存于 ref。
- **[Risk] Monaco Editor 按需加载带来首次打开文件延迟** → 开启 Monaco loader worker 缓存；mock 阶段文件内容小，影响有限。
- **[Risk] 三栏收起后中间终端模块宽度不足导致 xterm 渲染异常** → 为中间 Panel 设置 `minSize`（约 30%），并使用 `@xterm/addon-fit` 在布局变化时重新 fit。
- **[Trade-off] react-resizable-panels 使用百分比模型** → 收起/展开时宽度是百分比而非固定像素，可通过 `defaultSize` 与 `minSize` 组合满足需求；如后续需要像素级精确恢复，可切换到受控模式自行持久化。
- **[Trade-off] shadcn/ui 组件需要拷贝源码** → 增加少量项目文件，但避免版本锁定与样式冲突。
