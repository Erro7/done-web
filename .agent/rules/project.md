---
trigger: manual
---

# 项目规则与开发规范 (Project Rules)

## 1. 项目介绍 (Project Introduction)
**Done XX** 是一个极简主义的任务管理平台，旨在帮助用户高效规划和跟踪任务。项目采用现代化的前端技术栈 (Vite + TypeScript) 构建，注重用户体验和性能。

## 2. 核心开发规范 (Development Guidelines)

### 2.1 技术约束
- **核心框架**: 无框架 (Vanilla JS/TS with Vite)。
- **语言**: TypeScript (严格模式)。
- **样式**: CSS Variables + Flex/Grid，禁止引入庞大的 CSS 框架除非必要。
- **图标**: 使用 SVG 图标。

### 2.2 代码风格
- **命名**: 变量使用 `camelCase`，类名使用 `PascalCase`，CSS 类名使用 `kebab-case` (BEM 推荐)。
- **注释**: 关键逻辑需编写清晰的中文注释。
- **格式化**: 遵循 Prettier 默认配置。

### 2.3 提交规范
- 使用语义化提交 (Conventional Commits): `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `chore`。

## 3. 项目记录文档 (Project Logs)

为了保持开发的透明度和可追溯性，请维护以下文档：

-   **[项目执行步骤记录](./execution-steps.md)**: 记录每日开发的关键步骤、遇到的问题及解决方案。
-   **[项目执行启发记录](./heuristic-log.md)**: 记录开发过程中的设计灵感、优化思路及反思。

## 4. 项目文档说明 (Documentation Guidelines)

所有项目相关文档均存放于 `docs/` 目录下。Agent 在协助开发时，应优先阅读并遵循以下文档：

-   **[产品需求文档 (PRD)](./v1-prd.md)**: 定义产品功能、目标用户及核心需求。
-   **[技术设计文档 (Technical Design)](./technical-design.md)**: 描述系统架构、技术栈选择及目录结构。
-   **[实施执行计划 (Implementation Plan)](./implementation-plan.md)**: 指导分阶段开发和部署的详细步骤。
-   **[项目规则 (Rules)](./rules.md)**: 本文档，包含项目介绍、核心规范及文档索引。
-   **[执行步骤记录 (Execution Steps)](./execution-steps.md)**: 自动记录开发流水的日志。
-   **[执行启发记录 (Heuristic Log)](./heuristic-log.md)**: 记录思考与灵感的日志。

**Agent 须知**: 在开始任何任务前，请确保已理解相关文档的上下文。如有冲突，以 `technical-design.md` 和 `rules.md` 为准，并及时提示用户更新文档。