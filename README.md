# guonl 开源社区

guonl 开源社区的官网，托管于 GitHub Pages，访问地址：<https://open.guonl.cn>

## 站点结构

```
├── index.html                  # 首页
├── projects/
│   ├── index.html              # 全部项目（按语言筛选）
│   ├── api-manage-flow.html    # APIFlow 项目详情
│   ├── mysql-web-studio.html   # MySQL Web Studio 项目详情
│   ├── spring-ai-flow.html     # Spring AI Flow 项目详情
│   └── vid-crawler.html        # vidc 项目详情
├── 404.html                    # 自定义 404
├── CNAME                       # 自定义域名 open.guonl.cn
├── assets/
│   ├── css/style.css           # 设计系统与全部页面样式
│   ├── js/site.js              # 主题、导航、动效、筛选、灯箱、复制
│   └── images/                 # 项目截图、封面与站点图标
└── .github/workflows/pages.yml # GitHub Pages 自动部署
```

纯静态站点，无构建步骤、无前端框架、无外部 CDN 依赖。

## 本地预览

直接双击 `index.html`，或在项目根目录启动一个静态服务器：

```bash
python3 -m http.server 8000
# 打开 http://localhost:8000
```

## 部署到 GitHub Pages

### 方式一：GitHub Actions（推荐）

1. 仓库 **Settings → Pages → Build and deployment → Source** 选择 **GitHub Actions**。
2. 推送到 `main` 分支后，`.github/workflows/pages.yml` 会自动发布站点。
3. 在 **Custom domain** 中填写 `open.guonl.cn` 并开启 **Enforce HTTPS**。

### 方式二：从分支发布

1. **Settings → Pages → Source** 选择 **Deploy from a branch**。
2. 分支选择 `main`，目录选择 `/ (root)`。
3. 自定义域名填写 `open.guonl.cn`。`CNAME` 与 `.nojekyll` 已包含在仓库中。

## 域名解析

在域名服务商处为 `open.guonl.cn` 添加记录：

| 主机记录 | 类型 | 记录值 |
| --- | --- | --- |
| `open` | CNAME | `guonl.github.io` |

如使用 Cloudflare 等代理服务，请将记录设置为 **DNS only**，避免与 GitHub Pages 的证书签发冲突。

## 内容维护

- **新增项目卡片**：在 `index.html` 与 `projects/index.html` 中复制一个 `.project-card` 结构，更新标题、截图与链接。
- **新增项目详情页**：在 `projects/` 下复制任一项目详情页，替换文案、截图、快速开始代码与上下页导航；注意该目录内资源路径使用 `../assets/`。
- **截图**：放入 `assets/images/`；建议宽度 1600–1800px，JPEG 质量 80 左右。
- **主题色与排版**：统一定义在 `assets/css/style.css` 顶部的 CSS 变量中。
- **深色模式**：右上角切换，选择保存在浏览器 `localStorage`。

## 协议

站点内容与所展示项目均采用 [Apache-2.0](LICENSE) 协议。
