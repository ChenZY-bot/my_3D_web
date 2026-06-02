// src/three/SceneManager.js
import * as THREE from 'three';
import eventsData from '../data/eventsData.json';
import { createEventCard } from './objects/EventCard.js';
import { InteractionManager } from './utils/Raycaster.js';


export class SceneManager {
    constructor(canvas) {
        this.canvas = canvas;
        
        // 初始化核心剧组
        this.initScene();
        this.initCamera();
        this.initRenderer();
        
        // 添加测试演员
        this.addTestObject();
        
        // 新增：生成大事件立体卡片
        this.addEventCards();
        
        // 新增：初始化射线交互管理器
        this.interactionManager = new InteractionManager(this.camera, this.scene);
        
        // 启动视音频适配和动画循环
        this.setupEvents();
        this.startLoop();
    }

    // 1. 初始化舞台
    initScene() {
        this.scene = new THREE.Scene();
        this.scene.background = new THREE.Color(0x050510); // 深邃科技蓝
    }

    // 2. 初始化相机
    initCamera() {
        this.camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
        this.camera.position.z = 10;
    }

    // 3. 初始化渲染器
    initRenderer() {
        this.renderer = new THREE.WebGLRenderer({ canvas: this.canvas, antialias: true });
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    }

    // 4. 放置测试物体
    addTestObject() {
        const geometry = new THREE.SphereGeometry(6, 32, 32);
        const material = new THREE.MeshBasicMaterial({ 
            color: 0x00ffcc, 
            wireframe: true, 
            transparent: true,
            opacity: 0.2
        });
        this.mesh = new THREE.Mesh(geometry, material);
        this.scene.add(this.mesh);
    }

    // 4.5 读取 JSON 数据，放置立体事件卡片
    addEventCards() {
        this.cards = [];
        // 根据数据长度动态计算偏移，让卡片居中对称排列
        const offsetBase = (eventsData.length - 1) / 2;

        eventsData.forEach((event, index) => {
            // 将卡片在 X 轴上排开
            const xOffset = (index - offsetBase) * 5.5; // 分散左右
            // 暂时放在 Y=-3 的位置（屏幕下方偏前），确保能直接看到
            const position = new THREE.Vector3(xOffset, -12, 0); 
            
            const card = createEventCard(event, position);
            this.scene.add(card);
            this.cards.push(card);
        });
    }

    // 5. 动画驱动循环
    startLoop() {
        // 关键修复：废弃 THREE.Clock()，改用底层的 requestAnimationFrame 时间戳(time)
        const tick = (time) => {
            // time 是毫秒，乘以 0.001 转为秒
            const elapsedTime = time * 0.001; 
            
            if (this.mesh) {
                this.mesh.rotation.y = elapsedTime * 0.1;
                this.mesh.rotation.x = elapsedTime * 0.05;
            }

            // 镜头跟随滚动的丝滑(Lerp)插值算法
            const targetY = -(window.scrollY / window.innerHeight) * 12;
            this.camera.position.y += (targetY - this.camera.position.y) * 0.08;

            this.interactionManager.update();
            this.renderer.render(this.scene, this.camera);
            
            // 将自己传给下一帧
            requestAnimationFrame(tick);
        };

        // 每帧重复调用自身
        requestAnimationFrame(tick);
    }

    // 6. 监听窗口缩放适配
    setupEvents() {
        window.addEventListener('resize', () => {
            this.camera.aspect = window.innerWidth / window.innerHeight;
            this.camera.updateProjectionMatrix();
            this.renderer.setSize(window.innerWidth, window.innerHeight);
        });
    }
}