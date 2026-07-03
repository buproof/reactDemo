## 1. 测试环境搭建

- [x] 1.1 安装 Vitest、@testing-library/react、@testing-library/jest-dom、@testing-library/user-event、jsdom 到 devDependencies
- [x] 1.2 在 `vite.config.ts` 中配置 `test` 块（environment: jsdom、globals: true、css: true 等）
- [x] 1.3 在 `package.json` 中添加 `test` / `test:ci` 脚本
- [x] 1.4 创建 `src/test/setup.ts` 并导入 `@testing-library/jest-dom` matchers

## 2. 重构收起/展开控制按钮

- [x] 2.1 新建 `src/components/panel-control-strip.tsx`，实现可复用的左右控制条组件（包含展开/收起按钮、支持 aria-label）
- [x] 2.2 从 `NavigationModule` 中移除 `PanelLeft` 收起按钮及其相关状态引用
- [x] 2.3 从 `ResourceManagerModule` 中移除 `PanelRight` 收起按钮及其相关状态引用
- [x] 2.4 更新 `WorkspaceLayout`：在 `Panel(left)` 左侧渲染左控制条，在 `Panel(right)` 右侧渲染右控制条，控制条不位于 Panel 内部

## 3. 实现平滑收起/展开动画

- [x] 3.1 给可收起 Panel 添加 CSS transition class（过渡 `flex-basis`、`width`），默认时长 200-300ms
- [x] 3.2 将左、右 Panel 的 `collapsedSize` 从 `4%` 改为 `0`，并保留展开时的 `minSize`
- [x] 3.3 给 Panel 内容容器添加 `overflow-hidden`，确保收起过程中及收起后内容不外泄
- [x] 3.4 实现拖拽分隔条时动态移除 transition class，拖拽结束后再恢复，避免拖拽卡顿

## 4. 添加单元测试

- [x] 4.1 编写 `src/stores/workspace.store.test.ts`：验证 `toggleLeft` / `toggleRight` 状态切换
- [x] 4.2 编写 `src/components/workspace-layout.test.tsx`：
  - 点击左/右收起按钮后模块内容不可见
  - 按钮在模块收起后仍然可见且可点击
  - 点击展开按钮后模块内容重新可见
- [x] 4.3 在测试中使用 `vi.useFakeTimers()` 或禁用 CSS transition 以稳定异步断言

## 5. 验证与收尾

- [x] 5.1 运行 `npm test` / `pnpm test` / `yarn test` 并修复失败的测试
- [x] 5.2 运行 `npm run build` 确保 TypeScript 无错误
- [x] 5.3 启动开发服务器进行手动 smoke test：左右收起/展开丝滑、无残留、按钮始终可点击
