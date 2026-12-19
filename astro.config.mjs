import { defineConfig } from 'astro/config';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

// 部署到 GitHub Pages 时，请把 site 改成你的地址：
// - 如果是 username.github.io 仓库：site: 'https://username.github.io'，不需要 base
// - 如果是普通仓库（如 oi-blog）：取消注释 base 并改成 '/oi-blog'
export default defineConfig({
  site: 'https://your-username.github.io',
  // base: '/oi-blog',
  markdown: {
    remarkPlugins: [remarkMath],
    rehypePlugins: [rehypeKatex],
    shikiConfig: {
      themes: {
        light: 'github-light',
        dark: 'github-dark-dimmed',
      },
      wrap: true,
    },
  },
});
