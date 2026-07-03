## Why

前一轮变更 `smooth-left-right-panel-collapse` 中收起/展开控制按钮被放置在独立的侧边控制条中、分隔线添加了装饰性拖拽指示器、资源管理器未按文件类型区分图标，均不符合产品交互预期。此外分隔线不应有加粗和阴影效果，模块收起后左右边缘也不应保留拖拽能力。需要对布局交互与视觉细节进行精炼。

## What Changes

- 将收起/展开控制按钮从独立侧边控制条移至中间终端模块 tab 栏的左上角和右上角，按钮不再单独占据布局空间。
- 移除分隔线（Separator）上的装饰性拖拽指示器、加粗和阴影效果，仅保留简洁的细线分隔。
- 模块收起后，左右两边的分隔线不再提供拖拽能力（禁用相邻 Separator 的 resize 功能）。
- 资源管理模块的文件树按文件扩展名展示对应的文件类型图标和颜色。
- 移除 `PanelControlStrip` 组件。

## Capabilities

### New Capabilities
- `file-type-icons`: 资源管理器根据文件扩展名展示对应图标和颜色

### Modified Capabilities
- `workspace-layout`: 收起/展开按钮位置调整为中间模块左右上角；分隔线样式精简（无加粗/阴影）；收起状态下禁用相邻分隔线拖拽；移除独立控制条

## Impact

- **受影响组件**：`workspace-layout.tsx`、`terminal-session-module.tsx`、`file-tree.tsx`
- **删除组件**：`panel-control-strip.tsx`
- **新增文件**：`src/lib/file-icons.tsx`（文件图标映射）
- **样式变更**：Separator 的 className 移除 hover/active 阴影效果；收起时相邻 Separator 设置 `disabled`
