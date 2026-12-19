# yourname.io · Astro OI 博客起步包 (v2)

- **v2 视觉设计**：极淡坐标点阵背景 + 低饱和冰蓝/雾青磨砂玻璃 + 非对称 Bento 首页
- **知识库 Wiki（`/wiki`）**：左侧模块目录树 + 右侧本页大纲（TOC）
- **整场比赛补题（`/solutions`）**：每篇记录一整场，内置 `A / B / C / D / E` 难度着色进度条（虚线框表示待补）
- **日记（`/diary`）**：独立角落，最新一篇摘要会自动出现在首页右上角
- **标签互通（`/tags`）**：打通知识库词条与比赛复盘
- **OI 必备**：KaTeX 数学公式（构建时渲染）、Shiki 深浅双主题代码高亮、一键复制按钮、可折叠 `<details>` C++ 模板

## 本地运行

```bash
npm install
npm run dev
```

打开 `http://localhost:4321` 即可预览。

## 部署到 GitHub Pages

1. 修改 `astro.config.mjs` 里的 `site`（普通仓库还需取消注释并填写 `base`）。
2. 推送到 GitHub 仓库的 `main` 分支。
3. 在仓库 **Settings → Pages → Build and deployment** 中选择 **GitHub Actions**。

## 新建文章

复制 `templates/` 下的模板到对应目录即可：
- `src/content/wiki/<模块>/xxx.md`
- `src/content/solutions/xxx.md`
- `src/content/diary/YYYY-MM-DD.md`
