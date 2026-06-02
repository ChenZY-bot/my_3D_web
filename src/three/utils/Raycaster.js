import * as THREE from 'three';

export class InteractionManager {
    constructor(camera, scene) {
        this.camera = camera;
        this.scene = scene;
        this.raycaster = new THREE.Raycaster();
        this.mouse = new THREE.Vector2();
        this.hoveredCard = null;

        // 监听鼠标移动 (Hover 悬停效果)
        window.addEventListener('mousemove', (event) => this.onMouseMove(event));
        // 监听鼠标点击 (Click 跳转效果)
        window.addEventListener('click', () => this.onClick());
    }

    onMouseMove(event) {
        // 将鼠标屏幕像素坐标转换为 Three.js 需要的归一化坐标 (-1 到 +1)
        this.mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
        this.mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
    }

    onClick() {
        if (this.hoveredCard) {
            // 触发真实的交互逻辑，你可以替换为真实的跳转代码
            alert(`正在前往事件详情页：【${this.hoveredCard.userData.title}】`);
        }
    }

    // 这个方法需要在每一帧画面刷新时调用
    update() {
        this.raycaster.setFromCamera(this.mouse, this.camera);

        // 检测射线与场景中所有的物体是否相交
        const intersects = this.raycaster.intersectObjects(this.scene.children);

        // 如果鼠标移开了，把之前放大的卡片缩小回原状
        if (this.hoveredCard) {
            this.hoveredCard.scale.set(1, 1, 1);
            document.body.style.cursor = 'default';
            this.hoveredCard = null;
        }

        // 过滤出所有被射线击中、且是我们标记过的“大事件卡片”
        const cardIntersects = intersects.filter(hit => hit.object.userData.isEventCard);

        if (cardIntersects.length > 0) {
            // 拿到离相机最近的那张卡片
            this.hoveredCard = cardIntersects[0].object;
            
            // 交互动画：鼠标指上去时，卡片略微放大
            this.hoveredCard.scale.set(1.1, 1.1, 1.1);
            // 改变浏览器鼠标指针为“可点击的小手”
            document.body.style.cursor = 'pointer';
        }
    }
}