## Context

当前工作区使用 `react-resizable-panels` 实现三栏布局，左右模块已支持通过 `usePanelRef` 调用 `collapse()` / `expand()` 进行收起/展开。收起按钮分别内嵌在 `NavigationModule` 与 `ResourceManagerModule` 的头部，当面板收至 `collapsedSize="4%"` 时，按钮容易被截断或难以点击；同时面板尺寸变化是瞬时的，缺少过渡动画，且模块边框/背景可能在收起后仍然可见。

## Goals / Non-Goals

**Goals：**
- 左右模块收起/展开过程平滑、无抖动。
- 收起后的模块不残留任何可见内容、边框或背景色。
- 收起/展开控制按钮始终可交互，不受模块显隐状态影响。
- 关键交互逻辑具备单元测试覆盖，且全部通过。

**Non-Goals：**
- 不改变拖拽调整宽度的核心行为。
- 不改变布局状态持久化策略。
- 不针对移动端做额外适配。
- 不引入重型的动画库（如 Framer Motion）。

## Decisions

### 1. 动画实现：CSS `transition` 控制面板尺寸
- **选择理由**：`react-resizable-panels` 通过 flex-basis 控制面板宽度，设置 `transition: flex-basis <duration> ease, width <duration> ease` 即可实现平滑收起/展开，无需额外依赖。
- **注意点**：拖拽分隔条时需要临时禁用过渡，避免拖动卡顿；监听 `onResize` / 鼠标事件，在拖拽开始时移除 transition class，结束后再加回。

### 2. 按钮位置：将收起/展开按钮移出面板块
- **选择理由**：若按钮继续放在 `NavigationModule` / `ResourceManagerModule` 内部，面板收至 0% 或很窄宽度时按钮必然被截断。将按钮渲染在 Panel 之外的固定窄条（handle strip）中，可保证其始终可见、可点击。
- **具体结构**：
  ```
  WorkspaceLayout
  ├── LeftControlStrip (固定宽度，包含展开/收起按钮)
  ├── Panel(left) + NavigationModule 内容
  ├── Terminal Panel
  ├── [可选 FileViewer Panel]
  └── RightControlStrip (固定宽度，包含展开/收起按钮)
  ```
- **替代方案**：使用 `position: absolute` 将按钮浮在面板边缘。该方案层级复杂且易受父级 `overflow: hidden` 影响，因此不采用。

### 3. 面板收起宽度：`collapsedSize` 设为 0%
- **选择理由**：按钮已外移，面板本身不再需要保留最小占位；收至 0% 可彻底消除残留。
- **兼容性**：`react-resizable-panels` 支持 `collapsedSize={0}`，但需确保 `minSize` 在展开时仍大于 0；本设计保持展开时的 `minSize` 不变。

### 4. 内容隐藏：收起时设置 `overflow: hidden` 并可选地隐藏内部滚动条
- **选择理由**：即使面板宽度动画到 0，内部子元素若有固定宽度或 `min-width` 仍可能溢出。通过给 Panel 内容容器添加 `overflow-hidden` 并在收起时禁用内部滚动，可彻底避免残留。

### 5. 测试方案：Vitest + React Testing Library + jsdom
- **选择理由**：项目已使用 Vite，Vitest 与其生态无缝集成；`@testing-library/react` 提供与用户使用方式一致的查询 API；jsdom 足以验证 DOM 可见性与交互事件。
- **测试重点**：
  - 点击按钮后 store 状态正确切换。
  - 面板收起后模块内容不可见，按钮仍可见。
  - 展开后模块内容恢复可见。
  - 使用 `vi.useFakeTimers()` 或禁用 CSS transition 以稳定异步断言。

## Risks / Trade-offs

- **[Risk] 拖拽时过渡动画导致手感迟滞** → 在拖拽开始时通过 ref/className 禁用 Panel 的 transition，拖拽结束后再启用。
- **[Risk] 按钮外移后视觉层次需要调整** → 控制条使用与分隔条一致的视觉样式（背景、hover 状态），使其自然融入布局边缘。
- **[Risk] jsdom 对 flex 布局尺寸计算不准确，导致基于宽度的断言不可靠** → 测试不依赖真实像素宽度，而是断言内容可见性（`toBeVisible()` / `toBeInTheDocument()`）和按钮可点击性。
- **[Trade-off] 0% collapsedSize 会完全隐藏面板边框** → 若需要保留一条视觉边界线，可由外部控制条或分隔条承担，面板本身不再绘制边框。
