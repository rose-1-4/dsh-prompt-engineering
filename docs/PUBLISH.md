# 发布清单

本仓库已经可以发布：`lib/` + `dist/` + `assets/` 全部就绪，`scripts/smoke.mjs` 通过。下面三步需要**你自己的账号**执行——本机没有配置 GitHub / npm 登录，我不会代你认证，也不会索取 token。

## 1. GitHub

先在 GitHub 建一个空仓库（不要勾 README / License），然后：

```bash
git remote add origin https://github.com/<owner>/dsh-prompt-engineering.git
git push -u origin main
```

首次推送会弹浏览器登录（Git Credential Manager）或要求 PAT（`repo` 权限）。推送成功后把 `<owner>` 补进 `package.json` 的 `repository`、`docs/awesome-entry.yml`；并给仓库加 `dsh-plugin` topic，方便索引扫到。

## 2. npm

```bash
npm login
npm publish --access public
```

发布前看清单：

```bash
npm pack --dry-run
```

预期包含 `lib/`、`dist/`、`assets/`、`cordis.patch.yml`、`README.md`、`LICENSE`、`CHANGELOG.md`、`package.json`。`scripts/` 与 `docs/` 只留在 git 仓库，不进 npm 包。

## 3. 插件市场上架

市场没有独立提交后台：目录来自精选列表 [awesome-dsh-plugin](https://github.com/awesome-dsh-plugin/awesome-dsh-plugin)，站点与市场自动收录。

1. Fork 该仓库。
2. 在 `data/plugins/` 新建 `<owner>__dsh-prompt-engineering.yml`（**一个文件、无注释**），内容用 `docs/awesome-entry.yml`，把 `<owner>` 换成你的用户名。
3. 提 PR，标题如 `add dsh-prompt-engineering`。

必填字段：`url`、`name`（`owner/repo`）、`category`、`description.en`（单行、以句号结尾）；`description.zh` 可选但强烈建议；`icon` 可选，需 GitHub 图床上的位图。

## 4. 已在本机验证

```text
node --check lib/index.js     → 0
node --check dist/client.js   → 0
node scripts/smoke.mjs        → 技能注册 1 个（description 102 字符 / 正文 3574 字符）、路由 1 条（/plugins/dsh-prompt-engineering/optimize）
npm pack --dry-run            → 清单 20 项左右，无多余文件
```

## 5. 装到本机验证（可选，会替换现有两个插件）

当前本机是「按钮插件 + 独立技能插件」两件套。合并版装法：先在 profile 里移除 `dsh-prompt-engineering-button` 与 `dsh-skill-prompt-engineering`，再执行：

```bash
dsh plugin add file:./publish/dsh-prompt-engineering
```

重启宿主后，`/prompt-engineering` 与输入框按钮都由这一个包提供。
