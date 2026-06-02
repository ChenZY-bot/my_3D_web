
import './style.css';
import { renderNavbar } from './ui/Navbar.js';
import { renderFooter } from './ui/Footer.js';
import { SceneManager } from './three/SceneManager.js'; // 引入 3D 总管

// 1. 渲染顶层的 HTML UI
try {
    renderNavbar();
    renderFooter();
} catch (error) {
    console.error(" UI 渲染出现中断，但 3D 场景将继续加载。错误详情:", error);
}

// 2. 点亮 3D 舞台 (引擎正常点火)
const canvas = document.querySelector('#webgl-canvas');
if (canvas) {
    const sceneManager = new SceneManager(canvas);
} else {
    console.error(" 找不到 WebGL 画布！");
}