## Context

当前工作区布局基于 `react-resizable-panels` 实现，前一轮变更 `smooth-left-right-panel-collapse` 引入了独立侧边控制条（PanelControlStrip）和装饰性拖拽指示器，不符合产品交互预期。资源管理器文件树仅使用通用 File 图标，未按文件类型区分。

现有组件依赖关系：
- `WorkspaceLayout` 编排四个 Panel（left / terminal / fileViewer / right）
- `TerminalSessionModule` 为中间主面板
- `NavigationModule` / `ResourceManagerModule` 为左右可折叠面板
- `FileTree` 渲染文件树节点

## Goals / Non-Goals

**Goals:**
- 收起/展开按钮内嵌于中间终端模块 tab 栏的左右两端，不单独占据布局空间
- 分隔线为简洁细线样式，无加粗、无阴影、无装饰性拖拽指示器
- 模块收起后，相邻分隔线禁用拖拽，防止用户误操作展开
- 资源管理器按文件扩展名展示对应图标和颜色
- 平滑收起/展开过渡动画保留

**Non-Goals:**
- 不改变 `react-resizable-panels` 库版本
- 不新增独立的侧边栏/控制条组件
- 不修改终端模块的终端渲染逻辑

## Decisions

### D1: 按钮位置 — 终端模块 tab 栏内嵌
- **选择**：将 PanelLeft / PanelRight 按钮放在 `TerminalSessionModule` 的 tab 栏左右两端
- **替代方案**：独立侧边控制条（已否决，占据额外空间）、悬浮按钮（定位复杂）
- **理由**：中间模块始终可见，按钮不额外占位，视觉上与 tab 栏一体

### D2: 分隔线样式 — 纯细线
- **选择**：Separator 仅使用 `w-px bg-border` 样式
- **替代方案**：保留 hover 高亮和装饰性指示器（已否决）
- **理由**：产品要求分隔线不加粗、无阴影，模块间自然分隔即可

### D3: 收起后禁用拖拽
- **选择**：当左/右 Panel 处于 collapsed 状态时，相邻 Separator 添加 `disabled` 属性
- **替代方案**：完全移除 Separator（会导致布局跳变）
- **理由**：保留分隔线维持布局结构稳定，但禁用交互防止误触

### D4: 文件图标映射
- **选择**：新建 `src/lib/file-icons.tsx`，使用 lucide-react 图标按扩展名映射
- **替代方案**：使用第三方文件图标库（增加依赖）
- **理由**：lucide-react 已是项目依赖，内置 FileCode / FileJson / FileText / Image 等图标足够覆盖常见文件类型

## Risks / Trade-offs

- [Separator disabled 后用户无法通过拖拽重新展开面板] → 只能通过终端模块按钮展开，这是预期行为
- [扩展名映射不可能覆盖所有文件类型] → 未匹配扩展名回退到通用 File 图标和 muted-foreground 颜色
