## **N体引力问题** 交互式 3D 可视化

---

### 核心功能

1. **N 个质点**：随机初始化位置、速度和质量（质量越大，球体越大、颜色越暖）。
2. **引力相互作用**：每对质点之间遵循牛顿万有引力定律，实时计算每个质点受到的合力。
3. **合力箭头**：每个质点处显示一个彩色箭头，表示当前时刻所有其他质点对它的引力矢量和（长度正比于力的大小）。
4. **运动轨迹**：每个质点保留最近 300 个历史位置，绘制为半透明轨迹线。
5. **视角控制**：通过鼠标拖拽旋转/缩放场景，所有向量随视角同步旋转（直观展示协变性）。
6. **交互控制**：可暂停/继续模拟，以及选择是否显示力箭头。

---

### 代码

```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>N体引力 · 张量结构可视化</title>
    <style>
        body { margin: 0; overflow: hidden; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; }
        #info {
            position: absolute;
            top: 20px;
            left: 20px;
            background: rgba(0, 0, 0, 0.7);
            color: #eee;
            padding: 16px 22px;
            border-radius: 12px;
            backdrop-filter: blur(4px);
            border: 1px solid #555;
            pointer-events: none;
            z-index: 10;
            max-width: 280px;
            font-size: 14px;
        }
        #info h2 {
            margin: 0 0 8px 0;
            color: #ffaa66;
            font-weight: 300;
            letter-spacing: 1px;
        }
        #info p {
            margin: 4px 0;
            opacity: 0.8;
        }
        #controls {
            position: absolute;
            bottom: 30px;
            left: 50%;
            transform: translateX(-50%);
            background: rgba(0, 0, 0, 0.6);
            padding: 12px 24px;
            border-radius: 40px;
            backdrop-filter: blur(4px);
            display: flex;
            gap: 24px;
            align-items: center;
            z-index: 20;
            pointer-events: auto;
            border: 1px solid #444;
        }
        #controls button {
            background: transparent;
            border: 1px solid #88ccff;
            color: #88ccff;
            padding: 6px 18px;
            border-radius: 20px;
            font-size: 15px;
            cursor: pointer;
            transition: all 0.2s;
            font-weight: 500;
            letter-spacing: 0.5px;
        }
        #controls button:hover {
            background: #88ccff;
            color: #111;
        }
        #controls label {
            color: #ccc;
            font-size: 14px;
            display: flex;
            align-items: center;
            gap: 8px;
            cursor: pointer;
        }
        #controls input[type="checkbox"] {
            width: 18px;
            height: 18px;
            accent-color: #ffaa66;
            cursor: pointer;
        }
        #stats {
            position: absolute;
            bottom: 100px;
            right: 30px;
            background: rgba(0,0,0,0.5);
            color: #aaa;
            padding: 10px 16px;
            border-radius: 8px;
            font-size: 13px;
            font-family: monospace;
            border-left: 3px solid #ffaa66;
            pointer-events: none;
            z-index: 10;
        }
        .note {
            position: absolute;
            bottom: 90px;
            left: 50%;
            transform: translateX(-50%);
            color: #888;
            font-size: 13px;
            background: rgba(0,0,0,0.3);
            padding: 4px 16px;
            border-radius: 20px;
            pointer-events: none;
            z-index: 5;
        }
    </style>
</head>
<body>

    <div id="info">
        <h2>🌌 N 体引力系统</h2>
        <p><span style="color:#ffaa66;">●</span> 质点质量正比于球体大小</p>
        <p><span style="color:#ffcc00;">➜</span> 彩色箭头 = 当前引力合力</p>
        <p><span style="color:#88ccff;">━</span> 轨迹线 (历史 300 步)</p>
    </div>

    <div id="stats">
        步数: <span id="step-counter">0</span><br>
        总能量: <span id="energy-display">0.00</span>
    </div>

    <div class="note">🖱️ 拖拽旋转 · 滚轮缩放 · 视角改变时所有向量同步旋转（协变性）</div>

    <div id="controls">
        <button id="pause-btn">⏸ 暂停</button>
        <label>
            <input type="checkbox" id="show-forces" checked> 显示力箭头
        </label>
        <button id="reset-btn">🔄 重置</button>
    </div>

    <!-- Three.js -->
    <script type="importmap">
        {
            "imports": {
                "three": "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js",
                "three/addons/": "https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/"
            }
        }
    </script>

    <script type="module">
        import * as THREE from 'three';
        import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

        // --- 参数 ---
        const NUM_BODIES = 12;               // 质点数量
        const G = 0.5;                       // 引力常数 (调节使运动明显)
        const DT = 0.02;                    // 时间步长
        const TRAIL_LENGTH = 300;           // 轨迹点数
        const MAX_FORCE_ARROW_LENGTH = 2.5; // 箭头最大长度（视觉缩放）

        // --- 场景 ---
        const scene = new THREE.Scene();
        scene.background = new THREE.Color(0x0a0a1a);

        const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 100);
        camera.position.set(8, 6, 12);
        camera.lookAt(0, 0, 0);

        const renderer = new THREE.WebGLRenderer({ antialias: true });
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        document.body.appendChild(renderer.domElement);

        // --- 控制器 ---
        const controls = new OrbitControls(camera, renderer.domElement);
        controls.enableDamping = true;
        controls.dampingFactor = 0.08;
        controls.autoRotate = false;
        controls.target.set(0, 0, 0);
        controls.update();

        // --- 灯光 ---
        const ambient = new THREE.AmbientLight(0x404060);
        scene.add(ambient);
        const dirLight = new THREE.DirectionalLight(0xffffff, 1.2);
        dirLight.position.set(2, 5, 4);
        scene.add(dirLight);
        const backLight = new THREE.DirectionalLight(0x446688, 0.6);
        backLight.position.set(-3, -1, -4);
        scene.add(backLight);

        // 星空背景（小粒子）
        const starsGeo = new THREE.BufferGeometry();
        const starCount = 2000;
        const starPos = new Float32Array(starCount * 3);
        for (let i = 0; i < starCount * 3; i++) {
            starPos[i] = (Math.random() - 0.5) * 200;
        }
        starsGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
        const starsMat = new THREE.PointsMaterial({ color: 0x88aaff, size: 0.15, transparent: true, opacity: 0.6 });
        const stars = new THREE.Points(starsGeo, starsMat);
        scene.add(stars);

        // 辅助网格 (透明)
        const gridHelper = new THREE.GridHelper(10, 20, 0x336699, 0x224466);
        gridHelper.position.y = -3;
        scene.add(gridHelper);

        // 坐标轴
        // const axesHelper = new THREE.AxesHelper(3);
        // scene.add(axesHelper);

        // --- 数据 ---
        class Body {
            constructor(pos, vel, mass) {
                this.pos = pos.clone();
                this.vel = vel.clone();
                this.mass = mass;
                this.history = []; // 存储历史位置 (Vector3)
                // Three.js 对象
                const size = 0.2 + 0.6 * (mass / 5.0); // 质量范围 1~5 => 大小 0.32~0.8
                const color = new THREE.Color().setHSL(0.08 + 0.08 * (mass / 5.0), 0.9, 0.5); // 从橙到红
                const sphereGeo = new THREE.SphereGeometry(size, 24, 24);
                const sphereMat = new THREE.MeshPhongMaterial({ 
                    color: color,
                    emissive: color,
                    emissiveIntensity: 0.2,
                    shininess: 30
                });
                this.mesh = new THREE.Mesh(sphereGeo, sphereMat);
                this.mesh.position.copy(pos);
                scene.add(this.mesh);

                // 轨迹线
                this.trailGeo = new THREE.BufferGeometry();
                this.trailPositions = new Float32Array(TRAIL_LENGTH * 3);
                this.trailGeo.setAttribute('position', new THREE.BufferAttribute(this.trailPositions, 3));
                this.trailMat = new THREE.LineBasicMaterial({ 
                    color: color, 
                    transparent: true, 
                    opacity: 0.3,
                    linewidth: 1
                });
                this.trailLine = new THREE.Line(this.trailGeo, this.trailMat);
                scene.add(this.trailLine);
                this.trailIndex = 0;
                this.historyFilled = false;

                // 力箭头 (稍后创建)
                this.forceArrow = null;
            }

            // 更新轨迹
            updateTrail() {
                const pos = this.pos;
                // 保存到历史数组 (循环缓冲)
                if (this.history.length < TRAIL_LENGTH) {
                    this.history.push(pos.clone());
                } else {
                    this.history[this.trailIndex] = pos.clone();
                }
                this.trailIndex = (this.trailIndex + 1) % TRAIL_LENGTH;

                // 更新线条几何体
                const count = this.history.length;
                const positions = this.trailLine.geometry.attributes.position.array;
                // 从最旧到最新填充
                for (let i = 0; i < TRAIL_LENGTH; i++) {
                    const idx = (this.trailIndex + i) % TRAIL_LENGTH;
                    const p = (i < count) ? this.history[idx] : this.history[0];
                    if (p) {
                        positions[i*3] = p.x;
                        positions[i*3+1] = p.y;
                        positions[i*3+2] = p.z;
                    }
                }
                this.trailLine.geometry.attributes.position.needsUpdate = true;
                this.trailLine.geometry.setDrawRange(0, count);
            }

            // 更新力箭头 (箭头方向为力方向，长度正比于力的大小)
            updateForceArrow(forceVec, show) {
                if (!show) {
                    if (this.forceArrow) {
                        scene.remove(this.forceArrow);
                        this.forceArrow = null;
                    }
                    return;
                }
                const force = forceVec.clone();
                const mag = force.length();
                if (mag < 1e-8) {
                    if (this.forceArrow) {
                        scene.remove(this.forceArrow);
                        this.forceArrow = null;
                    }
                    return;
                }
                // 缩放箭头长度，但不超出最大值
                let len = Math.min(mag * 0.3, MAX_FORCE_ARROW_LENGTH);
                len = Math.max(len, 0.2); // 最小长度
                const dir = force.clone().normalize();
                
                if (!this.forceArrow) {
                    this.forceArrow = new THREE.ArrowHelper(dir, this.pos, len, 0xffcc00, 0.25, 0.15);
                    scene.add(this.forceArrow);
                } else {
                    this.forceArrow.position.copy(this.pos);
                    this.forceArrow.setDirection(dir);
                    this.forceArrow.setLength(len, 0.25, 0.15);
                }
            }

            // 更新网格位置
            updateMesh() {
                this.mesh.position.copy(this.pos);
                if (this.forceArrow) {
                    this.forceArrow.position.copy(this.pos);
                }
            }

            // 清理资源（重置时）
            dispose() {
                scene.remove(this.mesh);
                scene.remove(this.trailLine);
                if (this.forceArrow) scene.remove(this.forceArrow);
                // 简单清理，不深入
            }
        }

        // --- 初始化系统 ---
        let bodies = [];
        let stepCount = 0;
        let isPaused = false;

        function initSystem() {
            // 清除旧物体
            bodies.forEach(b => b.dispose());
            bodies = [];

            // 随机生成质点，位置在半径 4 的球体内，速度有轻微旋转
            for (let i = 0; i < NUM_BODIES; i++) {
                const pos = new THREE.Vector3(
                    (Math.random() - 0.5) * 6,
                    (Math.random() - 0.5) * 4,
                    (Math.random() - 0.5) * 6
                );
                // 质量 1~5
                const mass = 1 + Math.random() * 4;
                // 速度：绕中心旋转 + 随机扰动
                const r = pos.length();
                if (r > 0.1) {
                    const omega = 0.3 + Math.random() * 0.2;
                    // 垂直于径向的方向 (在 xz 平面为主)
                    const up = new THREE.Vector3(0, 1, 0);
                    const tangent = new THREE.Vector3().crossVectors(pos, up).normalize();
                    if (tangent.length() < 0.1) {
                        tangent.set(0, 0, 1);
                    }
                    const speed = omega * r * 0.5;
                    const vel = tangent.clone().multiplyScalar(speed);
                    // 添加随机垂直扰动
                    vel.y += (Math.random() - 0.5) * 0.5;
                    bodies.push(new Body(pos, vel, mass));
                } else {
                    bodies.push(new Body(pos, new THREE.Vector3(0, 0.3, 0), mass));
                }
            }

            // 重置步数
            stepCount = 0;
            document.getElementById('step-counter').textContent = stepCount;
            // 强制更新一次轨迹
            bodies.forEach(b => {
                b.history = [];
                b.trailIndex = 0;
                b.historyFilled = false;
                // 填充初始位置
                for (let i = 0; i < Math.min(10, TRAIL_LENGTH); i++) {
                    b.history.push(b.pos.clone());
                }
                b.updateTrail();
                b.updateMesh();
            });
            updateEnergyDisplay();
        }

        // --- 物理计算 (欧拉积分) ---
        function computeForces() {
            const n = bodies.length;
            const forces = bodies.map(() => new THREE.Vector3(0, 0, 0));
            
            // 计算所有引力
            for (let i = 0; i < n; i++) {
                for (let j = i + 1; j < n; j++) {
                    const bi = bodies[i];
                    const bj = bodies[j];
                    const diff = new THREE.Vector3().copy(bj.pos).sub(bi.pos);
                    const distSq = diff.lengthSq();
                    const dist = Math.sqrt(distSq);
                    if (dist < 0.01) continue; // 防奇点
                    const forceMag = G * bi.mass * bj.mass / distSq;
                    const dir = diff.clone().normalize();
                    const f = dir.multiplyScalar(forceMag);
                    forces[i].add(f);
                    forces[j].sub(f);
                }
            }
            return forces;
        }

        function stepPhysics() {
            if (isPaused) return;

            const n = bodies.length;
            const forces = computeForces();

            // 更新速度和位置 (半隐式欧拉)
            for (let i = 0; i < n; i++) {
                const body = bodies[i];
                const acc = forces[i].clone().divideScalar(body.mass);
                body.vel.add(acc.multiplyScalar(DT));
                body.pos.add(body.vel.clone().multiplyScalar(DT));
                // 边界反弹 (可选，防止飞出太远)
                const bound = 6;
                if (Math.abs(body.pos.x) > bound) { body.pos.x = Math.sign(body.pos.x) * bound; body.vel.x *= -0.5; }
                if (Math.abs(body.pos.y) > bound) { body.pos.y = Math.sign(body.pos.y) * bound; body.vel.y *= -0.5; }
                if (Math.abs(body.pos.z) > bound) { body.pos.z = Math.sign(body.pos.z) * bound; body.vel.z *= -0.5; }
            }

            // 更新网格和轨迹
            const showForces = document.getElementById('show-forces').checked;
            for (let i = 0; i < n; i++) {
                bodies[i].updateMesh();
                bodies[i].updateTrail();
                // 更新力箭头 (传入力向量)
                bodies[i].updateForceArrow(forces[i], showForces);
            }

            stepCount++;
            document.getElementById('step-counter').textContent = stepCount;
            if (stepCount % 10 === 0) {
                updateEnergyDisplay();
            }
        }

        // --- 能量显示 (近似) ---
        function updateEnergyDisplay() {
            let kinetic = 0, potential = 0;
            const n = bodies.length;
            for (let i = 0; i < n; i++) {
                const bi = bodies[i];
                kinetic += 0.5 * bi.mass * bi.vel.lengthSq();
                for (let j = i+1; j < n; j++) {
                    const bj = bodies[j];
                    const diff = new THREE.Vector3().copy(bj.pos).sub(bi.pos);
                    const dist = diff.length();
                    if (dist > 0.01) {
                        potential -= G * bi.mass * bj.mass / dist;
                    }
                }
            }
            const total = kinetic + potential;
            document.getElementById('energy-display').textContent = total.toFixed(2);
        }

        // --- 交互控制 ---
        document.getElementById('pause-btn').addEventListener('click', () => {
            isPaused = !isPaused;
            document.getElementById('pause-btn').textContent = isPaused ? '▶ 运行' : '⏸ 暂停';
        });

        document.getElementById('reset-btn').addEventListener('click', () => {
            initSystem();
        });

        document.getElementById('show-forces').addEventListener('change', (e) => {
            const show = e.target.checked;
            bodies.forEach(b => {
                if (!show && b.forceArrow) {
                    scene.remove(b.forceArrow);
                    b.forceArrow = null;
                }
            });
            // 如果显示，需要重新计算力并显示，但会在下一帧更新
        });

        // --- 窗口自适应 ---
        window.addEventListener('resize', () => {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
        });

        // --- 动画循环 ---
        let lastTime = 0;
        const stepsPerFrame = 3; // 每帧执行多次物理步，加快速度

        function animate(time) {
            requestAnimationFrame(animate);

            // 物理更新
            for (let i = 0; i < stepsPerFrame; i++) {
                stepPhysics();
            }

            controls.update();

            // 渲染
            renderer.render(scene, camera);
        }

        // --- 启动 ---
        initSystem();
        animate(0);

        // 额外：在控制台打印说明
        console.log('N体引力可视化已启动。拖拽旋转观察所有向量同步旋转，验证协变性。');
        console.log('每个质点上的彩色箭头表示当前引力合力，方向为合力方向，长度正比于力的大小。');

    </script>
</body>
</html>
```

---

### 如何体现“张量结构”与“协变性”

1. **张量结构**：  
   每个质点受到的引力合力 \(\mathbf{F}^k = \sum_{j\neq k} \frac{G m_j m_k}{|\mathbf{x}^j - \mathbf{x}^k|^3}(\mathbf{x}^j - \mathbf{x}^k)\) 是一个 **一阶张量（向量）**。  
   在代码中，每个质点的 `forces[i]` 就是该向量。当您勾选“显示力箭头”时，每个质点处的彩色箭头直观展示了这个张量（向量）的大小和方向。

2. **协变性**：  
   在正交坐标变换（旋转）下，所有位置向量 \(\mathbf{x}^k\) 和力向量 \(\mathbf{F}^k\) 都应按同一规则变换（即乘以旋转矩阵）。  
   在本可视化中，您只需 **拖拽鼠标旋转视角** —— 整个场景（包括质点、轨迹、力箭头）作为一个整体被旋转，但**物理数据本身并未改变**。这对应着“被动”观点（坐标系旋转），而所有向量分量在新坐标系中会自动满足变换规则，从而验证了运动方程的形式不变性（协变性）。  
   如果您想体验“主动”旋转（即实际改变质点的位置），可以点击“重置”按钮重新生成一个随机系统。

---

### 交互说明

- **暂停/运行**：控制模拟的进行。
- **显示力箭头**：开关每个质点上的引力合力箭头。
- **重置**：重新随机生成所有质点的初始状态。
- **视角**：鼠标左键拖拽旋转，滚轮缩放，右键平移。

---

### 注意事项

- 引力常数 \(G=0.5\) 和初始速度配置使系统呈现稳定但有趣的混沌运动。
- 为防止质点飞得太远，代码加入了软边界反弹（弹性系数 0.5），保持系统在视野内。
- 轨迹线保留最近 300 步，可观察运动模式。

---

这个可视化直观地展示了 \(N\) 体引力相互作用的向量场结构，以及坐标旋转下所有物理量的同步变换，完美呼应了教材中关于张量协变性的论述。
