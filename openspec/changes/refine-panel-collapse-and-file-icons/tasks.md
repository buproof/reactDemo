## 1. 收起/展开按钮位置调整

- [x] 1.1 从 `TerminalSessionModule` tab 栏左端添加 PanelLeft 按钮（控制左侧面板收起/展开）
- [x] 1.2 从 `TerminalSessionModule` tab 栏右端添加 PanelRight 按钮（控制右侧面板收起/展开）
- [x] 1.3 删除 `src/components/panel-control-strip.tsx`（如仍存在）

## 2. 分隔线样式精简

- [x] 2.1 将 Separator className 简化为 `w-px bg-border`，移除 hover/active 高亮、阴影和装饰性拖拽指示器
- [x] 2.2 当左侧面板收起时，左侧 Separator 添加 `disabled` 属性；展开时恢复
- [x] 2.3 当右侧面板收起时，右侧 Separator 添加 `disabled` 属性；展开时恢复

## 3. 文件类型图标

- [x] 3.1 新建 `src/lib/file-icons.tsx`，定义扩展名→图标/颜色映射（ts/tsx/js/jsx/json/md/css/html/png 等）
- [x] 3.2 更新 `FileTree` 组件，使用 `getFileIcon()` 替换通用 File 图标

## 4. 单元测试更新与验证

- [x] 4.1 更新 `workspace-layout.test.tsx`：验证按钮位于终端模块内、收起后相邻分隔线不可拖拽
- [x] 4.2 运行 `npm run test:ci` 全部通过
- [x] 4.3 运行 `npm run build` 无错误
