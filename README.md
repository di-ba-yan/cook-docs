# 做饭指南 · Docusaurus 站点

基于 Docusaurus + pnpm 的烹饪知识库，支持将 `/lhqs-docs/做饭指南` 里的 Markdown 一键导入、上线。

## 快速开始

```bash
pnpm install                    # 安装依赖
pnpm import-docs                # 从 ../../lhqs-docs/做饭指南 同步 Markdown
pnpm start                      # 本地预览 (默认 http://localhost:3000)
pnpm build                      # 生成静态站点
```

## 批量导入 Markdown

导入脚本：`scripts/import-docs.ts`

- 默认源目录：`../../lhqs-docs/做饭指南`（相对项目根目录）。
- 默认目标目录：`docs`（执行时会先清空）。
- 自动为每个 Markdown 增加 frontmatter（`id/title/sidebar_label/slug`），保留原始标题。
- Sidebar 使用文件夹结构自动生成，无需手写。

自定义示例：

```bash
pnpm import-docs -- --source /path/to/other-docs --target docs
```

## 设计与导航

- 首页提供模块化入口（基础知识、烹饪技法、食材处理、菜系菜谱、营养与安全、专题制作）。
- 顶部导航包含「文档」「30天养成」「批量上线 SOP」。
- 主题颜色：暖橙 + 绿色点缀，字体使用 Space Grotesk + Noto Sans SC。

## 部署

```bash
pnpm build
pnpm serve   # 或将 build 目录上传到任意静态站点托管
```
