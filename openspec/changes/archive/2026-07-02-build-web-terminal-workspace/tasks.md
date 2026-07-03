## 1. 工程初始化

- [x] 1.1 使用 Vite 创建 React + TypeScript 项目（`npm create vite@latest web-terminal-workspace -- --template react-ts`）
- [x] 1.2 安装并配置 Tailwind CSS 与 PostCSS
- [x] 1.3 安装核心依赖：React 19、Zustand、lucide-react、react-resizable-panels、@xterm/xterm、@xterm/addon-fit、@monaco-editor/react
- [x] 1.4 初始化 shadcn/ui 并安装所需组件（Button、Dialog、DropdownMenu、Tooltip、Collapsible、Popover、Input）
- [x] 1.5 配置全局样式、CSS 变量主题与 dark/light 模式基础
- [x] 1.6 配置 TypeScript、ESLint、Prettier 与项目目录结构

## 2. 全局状态与基础 Hook

- [x] 2.1 实现 `workspace.store`：管理三栏宽度、折叠状态、持久化到 localStorage
- [x] 2.2 实现 `session.store`：管理 session 列表、当前激活 session、新建/关闭 session
- [x] 2.3 实现 `file.store`：管理文件树、当前选中文件、新建文件/文件夹
- [x] 2.4 实现 `use-theme` hook：监听系统主题偏好、切换主题、持久化主题偏好
- [x] 2.5 创建 `mock-data.ts`：提供初始 session、文件树与示例文件内容

## 3. 布局模块（workspace-layout）

- [x] 3.1 创建 `workspace-layout.tsx`，使用 `react-resizable-panels` 搭建三栏水平布局
- [x] 3.2 配置左/右栏的 `defaultSize`、`minSize`、`collapsible` 与折叠/展开触发按钮
- [x] 3.3 为 PanelGroup 添加 `autoSaveId`，实现布局宽度与折叠状态持久化
- [x] 3.4 验证三栏顺序正确、拖拽调整宽度实时生效、左右栏可独立收起/展开

## 4. 导航模块（navigation-module）

- [x] 4.1 创建 `navigation-module.tsx`，划分 header / content / footer 三段式结构
- [x] 4.2 在 header 中展示产品图标与产品名称
- [x] 4.3 在 content 上部实现功能列表（使用占位功能项）
- [x] 4.4 在 content 下部实现“新建会话”按钮与会话历史列表，点击新建/切换 session
- [x] 4.5 在 footer 中垂直排列“主题设置”与“帮助中心”按钮
- [x] 4.6 实现主题切换 Popover，调用 `use-theme` 切换 light/dark
- [x] 4.7 实现帮助中心 Dialog，展示简要使用说明

## 5. 终端会话模块（terminal-session-module）

- [x] 5.1 创建 `session-tabs.tsx`，根据 `session.store` 渲染顶部 Tab 栏，支持切换与关闭
- [x] 5.2 创建 `terminal-session-module.tsx`，整合 Tab 栏与终端容器
- [x] 5.3 实现 `use-terminal` hook：初始化 xterm.js、加载 FitAddon、绑定 onData、销毁时 dispose
- [x] 5.4 为每个 session 维护独立 xterm 实例，切换 Tab 时显示对应实例
- [x] 5.5 在模块尺寸变化时调用 `fitAddon.fit()`，确保终端自适应
- [x] 5.6 当关闭最后一个 session 时显示空状态提示与“新建会话”入口

## 6. 资源管理器模块（resource-manager-module）

- [x] 6.1 创建 `file-tree.tsx`，递归渲染目录/文件节点，支持展开/折叠
- [x] 6.2 创建 `resource-manager-module.tsx`，包含工具栏（新建文件、新建文件夹）与文件树
- [x] 6.3 实现新建文件/文件夹的输入交互与 `file.store` 更新
- [x] 6.4 实现文件点击打开：设置 `file.store` 当前文件并触发文件视图渲染
- [x] 6.5 验证文件树展示、目录展开折叠、新建与打开文件功能正常

## 7. 文件查看模块（file-viewer-module）

- [x] 7.1 创建 `file-viewer-module.tsx`，集成 Monaco Editor 并默认开启 `readOnly`
- [x] 7.2 在工作区布局中动态插入文件查看器 Panel（位于终端与资源管理器之间），仅在选中文件时显示
- [x] 7.3 实现只读/编辑模式切换按钮，编辑模式下允许修改内容
- [x] 7.4 实现关闭文件查看器按钮，关闭后隐藏对应 Panel 并清除当前选中文件
- [x] 7.5 验证 Monaco 主题随全局主题切换同步变化

## 8. 主题与自适应

- [x] 8.1 配置 Tailwind `darkMode` 基于 `data-theme` 属性，定义 light/dark CSS 变量
- [x] 8.2 将主题切换同步到 xterm.js（使用 `Terminal.options.theme`）
- [x] 8.3 将主题切换同步到 Monaco Editor（使用 `theme` prop）
- [x] 8.4 验证各模块内容在宽度变化时无重叠、无截断，且终端正确 reflow

## 9. 集成与验收

- [x] 9.1 在 `app.tsx` 中组合所有模块并渲染到 `index.html`
- [x] 9.2 运行开发服务器，手动验证所有需求场景
- [x] 9.3 运行 build 命令，修复 TypeScript 与 ESLint 错误
- [x] 9.4 检查 localStorage 持久化：布局、主题、session 状态在刷新后恢复
- [x] 9.5 对照 `specs/**/*.md` 逐项确认 scenario 通过，更新任务完成状态
