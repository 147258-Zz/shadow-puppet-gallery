# 灯影千年｜皮影戏非遗数字展馆

Web 前端开发技术课程作品，主题为“中国皮影戏”非遗数字化展示。网站使用 Bootstrap + HTML/CSS/JavaScript 分离实现，包含作品展映、工艺科普、传承故事、互动问答、团队协同记录等栏目。

## 项目结构

```text
.
├── index.html
├── css/
│   └── style.css
├── js/
│   └── main.js
├── assets/
│   └── images/generated/
├── docs/
│   └── ai-collaboration.md
└── output/
    └── prompts/
```

## 技术实现

- Bootstrap 组件：导航栏、轮播图、卡片、模态框、折叠面板、标签页、表单、Toast、进度条。
- JavaScript 交互：图片点击放大、皮影知识问答、留言表单验证、舞台灯光切换、滚动显现动画、导航栏滚动状态。
- 响应式布局：使用 Bootstrap 栅格系统和自定义媒体查询，适配 PC 与移动端。
- 文件分离：HTML、CSS、JS 分离，图片和 prompt 单独归档。
- 离线可用：Bootstrap 已保存到 `vendor/bootstrap/`，压缩包解压后可直接打开。

## 团队成员与分工

- 张林：组长 / 项目统筹，负责需求拆解、进度规划、风险检查、AI 协同规范和最终交付清单。
- 蒋雪峰：内容与 UI 设计，负责非遗资料整理、栏目文案、视觉风格规划和 AI 生成素材筛选。
- 陶海龙：前端开发，负责 HTML/CSS/JS 分离实现、Bootstrap 组件复用和响应式适配。
- 廖志伟：测试与部署，负责兼容性测试、GitHub Pages 发布、README 文档和答辩材料整理。

## 内容与资料来源

- UNESCO Intangible Cultural Heritage: Chinese shadow puppetry  
  https://ich.unesco.org/en/RL/00421
- 中国非物质文化遗产网 · 中国非物质文化遗产数字博物馆：皮影戏相关国家级项目页  
  https://www.ihchina.cn/project_details/13418.html

## AI 协同说明

- 视觉设计：使用 web-design-engineer 工作流确定“暗场皮影戏台 + 宣纸暖底”的视觉系统。
- 图像生成：使用 GPT Image 2 生成皮影舞台、人物、工坊、工艺流程和互动问答视觉素材。
- 代码生成与优化：AI 辅助完成页面结构、Bootstrap 组件复用、CSS 动效和 JS 交互逻辑。
- 过程记录：见 `docs/ai-collaboration.md`，图像 prompt 见 `output/prompts/`。

## GitHub Pages 发布步骤

1. 新建公开 GitHub 仓库，例如 `shadow-puppet-gallery`。
2. 上传本项目根目录中的 `index.html`、`css/`、`js/`、`assets/`、`docs/`、`README.md`。
3. 进入仓库 `Settings > Pages`。
4. Source 选择 `Deploy from a branch`，Branch 选择 `main / root`。
5. 保存后等待部署完成，访问 GitHub Pages 给出的公开链接。

## 本地预览

直接双击 `index.html`，或在项目根目录启动静态服务器：

```powershell
python -m http.server 8000
```

然后访问 `http://localhost:8000`。
