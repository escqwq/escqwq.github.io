# escqwq.github.io · Astro OI 博客 (v3 含可视化后台)

新增功能：
1. **文章可选密码保护**：Frontmatter 加 `password: "你的密码"`，构建时用 **PBKDF2 + AES-256-GCM** 真加密，输入正确密码才会在浏览器本地解密显示。
2. **文章置顶权重**：Frontmatter 加 `pinned: 1`（数字越大越靠前，0 表示不置顶）。
3. **隐藏日记入口**：编辑 `src/config/site.json` 的 `showDiary: false`（或在 `/admin` 后台一键切换），自动隐藏顶栏「日记」、首页右上角卡片与日记计数。
4. **可视化管理后台（`/admin`）**：使用 GitHub Fine-grained Token 直接在网页里开关日记入口、调整置顶权重、设置密码并保存提交到仓库。

## 给 `/admin` 创建 GitHub Token

1. 打开 GitHub → 右上角头像 → **Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token**。
2. **Repository access** 选择 **Only select repositories** → 选中 `escqwq.github.io`。
3. **Repository permissions** 里找到 **Contents**，设为 **Read and write**。
4. 生成后复制 Token，打开 `https://escqwq.github.io/admin` 填入即可（只存在你自己的浏览器里）。

## 注意

每次在 `/admin` 保存完后，点击提示里的链接去 **Actions → Deploy OI Blog to GitHub Pages → Run workflow** 手动触发构建即可生效。
