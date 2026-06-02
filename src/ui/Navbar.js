// src/ui/Navbar.js

// 导入咱们刚刚写好的导航栏数据
import navData from '../data/navConfig.json';

export function renderNavbar() {
    // 1. 在网页里找到负责装载导航链接的“容器”
    const navLinksContainer = document.querySelector('.nav-links');
    
    // 如果网页里没有这个容器，就直接退出，防止代码报错卡死
    if (!navLinksContainer) return;

    // 2. 清空容器里原本老旧的内容
    navLinksContainer.innerHTML = '';

    // 3. 遍历数据仓库里的每一条数据，动态制造出 <a> 标签并塞进容器里
    navData.forEach(item => {
        const a = document.createElement('a');
        a.href = item.link;
        a.textContent = item.label;
        navLinksContainer.appendChild(a);
    });

    console.log('导航栏已通过 JSON 数据动态渲染完成！');
}