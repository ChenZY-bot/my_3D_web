# **企业官方3D沉浸式网页 (3D Immersive Corporate Website)**

## **项目概述 (Project Overview)**

本项目是基于 **Vite \+ Three.js \+ 原生 HTML/CSS** 打造的现代化企业官方网站。

项目摒弃了传统的静态网页形式，采用了 **Scrollytelling (滚动叙事)** 的交互理念，通过 3D 视差滚动与数据驱动，在保证极高运行性能的同时，为用户提供沉浸式的视觉体验。

## **架构设计亮点 (Architecture Highlights)**

为了满足“高内聚、低耦合”的工程规范，本项目采用了以下核心架构：

1. **双层渲染架构 (Dual-Layer Architecture)**  
   * **WebGL 沉浸层 (底)**：由 Three.js 完全接管的 \<canvas\> 画布，负责渲染三维场景、粒子球体、3D事件卡片及镜头跟随逻辑。  
   * **DOM 交互层 (顶)**：由 HTML/CSS 构建的透明浮层，负责渲染顶部导航栏 (Navbar) 与底部多列页脚 (Footer)。  
   * **优势**：两层通过 CSS z-index 和 pointer-events 完美解耦，3D 渲染与 UI 交互互不干扰。  
2. **数据驱动视图 (Data-Driven View)**  
   * 摒弃了 Hardcode (硬编码)，在 src/data/ 下建立了 navConfig.json (导航配置)、eventsData.json (事件配置) 和 footerData.json (页脚配置)。  
   * 配合 JavaScript 动态生成 DOM 节点与 3D 立体卡片，实现了**修改 JSON 即可热更新页面内容**的轻量级 CMS 体验。  
3. **模块化与防御性编程**  
   * 彻底告别面条代码。将逻辑严格拆分为 src/ui/ (普通交互) 和 src/three/ (3D大脑)。  
   * 在入口文件 main.js 中加入了 try...catch 防护，确保单点 UI 故障不会导致 3D 引擎瘫痪。

## **技术栈 (Tech Stack)**

* **核心框架**: Vite, Node.js  
* **3D 引擎**: Three.js  
* **开发语言**: HTML5, CSS3 (Grid/Flexbox), ES6+ JavaScript

## **快速启动 (Quick Start)**

请在 Node.js 环境下运行以下命令启动项目：

\# 1\. 安装项目依赖  
npm install

\# 2\. 启动本地开发服务器  
npm run dev

*启动后，按住 Ctrl 点击控制台输出的本地链接 (通常为 http://localhost:5173/) 即可预览。向下滚动鼠标滚轮以体验核心的 3D 视差交互。*