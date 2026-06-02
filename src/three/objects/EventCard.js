import * as THREE from 'three';

export function createEventCard(eventData, position) {
    // 1. 动态创建一个 2D 画布用来绘制文字与UI
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 256;
    const ctx = canvas.getContext('2d');

    // 绘制卡片背景 (半透明深蓝)
    ctx.fillStyle = 'rgba(10, 20, 40, 0.8)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // 绘制卡片边框 (青色发光边缘)
    ctx.strokeStyle = '#00ffcc';
    ctx.lineWidth = 8;
    ctx.strokeRect(0, 0, canvas.width, canvas.height);

    // 绘制大事件标题
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 32px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(eventData.title, canvas.width / 2, 80);

    // 绘制大事件日期
    ctx.fillStyle = '#888888';
    ctx.font = '24px sans-serif';
    ctx.fillText(eventData.date, canvas.width / 2, 140);

    // 2. 将 2D 画布转化为 3D 材质贴图 (Texture)
    const texture = new THREE.CanvasTexture(canvas);
    const geometry = new THREE.PlaneGeometry(5, 2.5); // 卡片长宽比
    const material = new THREE.MeshBasicMaterial({
        map: texture,
        transparent: true,
        side: THREE.DoubleSide
    });

    // 3. 生成 3D 网格物体
    const cardMesh = new THREE.Mesh(geometry, material);
    cardMesh.position.copy(position);
    
    // 💡 核心：把事件数据绑在 mesh 上，等会儿鼠标交互要读取它
    cardMesh.userData = { 
        isEventCard: true, 
        id: eventData.id, 
        title: eventData.title 
    };

    return cardMesh;
}