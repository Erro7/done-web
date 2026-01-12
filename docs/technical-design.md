# Done XX 技术设计文档 (Technical Design)

## 1. 项目结构 (Project Structure)

本项目采用标准的现代前端工程化结构，基于 Vite 构建。

```text
done-web/
├── src/
│   ├── index.html       # 应用入口模版
│   ├── css/
│   │   └── style.css    # 全局样式
│   ├── ts/
│   │   └── app.ts       # 主要逻辑入口 (TypeScript)
│   └── assets/          # 静态资源
│       ├── images/
│       │   └── logo.svg
│       └── fonts/
├── public/              # 公共静态文件 (直接复制到构建目录)
│   └── favicon.ico
├── package.json         # 项目依赖与脚本配置
├── tsconfig.json        # TypeScript 配置文件
├── vite.config.js       # Vite 配置文件
├── .gitignore           # Git 忽略规则
├── .github/             # GitHub 配置
│   └── workflows/
│       └── deploy.yml   # 自动部署工作流
├── README.md            # 项目说明
└── index.html           # 开发环境入口 (Vite 要求)
```

## 2. 技术栈 (Tech Stack)

- **构建工具**: Vite
- **核心语言**: HTML5, CSS3, TypeScript
- **CI/CD**: GitHub Actions

## 3. 开发规范 (Development Guidelines)

- **样式**: 使用原生 CSS，遵循 BEM 命名规范或简单的模块化命名。
- **脚本**: 使用 TypeScript 进行开发，强类型约束。
- **构建**:
    - 开发: `pnpm run dev`
    - 构建: `pnpm run build`
