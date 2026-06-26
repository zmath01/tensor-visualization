# Stress Tensor Visualization zh

## 1. 为什么法向应力是对角线元素，切向应力是非对角线元素？

在连续介质力学中，应力张量 $P$（或常写作 $\sigma$）的物理意义是一个**线性映射**：它将某个平面的**单位法向量** $\vec{n}$，映射为该平面上的**应力向量**（即面力密度）$\vec{P}_n$。

数学表达式为：
$$
\vec{P}_n = P \cdot \vec{n}
$$

写成指标形式（求和约定）：
$$
(\vec{P}_n)_i = P_{ij} n_j
$$
其中，$P_{ij}$ 的第一个下标 $i$ 表示**应力分量的方向**，第二个下标 $j$ 表示**作用面的法线方向**。

为了直观理解，我们分别取三个坐标平面来分析：

1. **取法线为 $x_1$ 轴的面**，即 $\vec{n} = (1, 0, 0)$。
   代入公式得：
   $$
   \vec{P}_n = P \cdot (1, 0, 0)^T = (P_{11}, P_{21}, P_{31}) = \vec{P}_1
   $$
   这个向量 $\vec{P}_1$ 就是作用在 $x_1$ 面上的总应力。

   - 其中，**沿法线方向**（即 $x_1$ 方向）的分量是 $P_{11}$。因为方向与法线一致，所以 $P_{11}$ 是**法向应力**（正应力）。
   - 其中，**垂直于法线方向**（即 $x_2, x_3$ 方向）的分量是 $P_{21}$ 和 $P_{31}$。因为它们与法线垂直，是在面上“搓动”的力，所以 $P_{21}$ 和 $P_{31}$ 是**切向应力**（剪应力）。

2. **取法线为 $x_2$ 轴的面**，即 $\vec{n} = (0, 1, 0)$。
   同理，$\vec{P}_2 = (P_{12}, P_{22}, P_{32})$。
   - 法向分量是 $P_{22}$（对角线）。
   - 切向分量是 $P_{12}$ 和 $P_{32}$（非对角线）。

3. **取法线为 $x_3$ 轴的面**，即 $\vec{n} = (0, 0, 1)$。
   - 法向分量是 $P_{33}$（对角线）。
   - 切向分量是 $P_{13}$ 和 $P_{23}$（非对角线）。

**结论**：在张量矩阵中，**下标相同**（$i = j$）的元素代表力的方向与面的法线方向重合，因此描述**法向应力**；**下标不同**（$i \neq j$）的元素代表力的方向与面的法线方向垂直，因此描述**切向应力**。

---

## 2. 二阶应力张量的交互式 3D 可视化

**可视化功能包括：**
1.  **3D 微元立方体**：显示受力点的空间位置。
2.  **三个彩色应力向量**：红色 $\vec{P}_1$（作用于 $x_1$ 面）、绿色 $\vec{P}_2$（作用于 $x_2$ 面）、蓝色 $\vec{P}_3$（作用于 $x_3$ 面）。每个向量都分解显示在坐标轴上。
3.  **矩阵面板**：动态高亮显示对角线（绿色/法向）和非对角线（橙色/切向）。
4.  **交互式滑块**：调整任意法向量 $\vec{n} = (n_1, n_2, n_3)$，实时计算并显示该面上的总应力向量 $\vec{P}_n$（黄色箭头），并同步显示其法向分量和切向分量的数值。

```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>二阶应力张量 · 交互式 3D 可视化</title>
    <style>
        body { margin: 0; overflow: hidden; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; }
        #info-panel {
            position: absolute;
            top: 20px;
            left: 20px;
            background: rgba(0, 0, 0, 0.8);
            color: white;
            padding: 20px;
            border-radius: 12px;
            backdrop-filter: blur(4px);
            border: 1px solid #444;
            min-width: 280px;
            pointer-events: none;
            z-index: 10;
            box-shadow: 0 4px 20px rgba(0,0,0,0.5);
        }
        #info-panel h2 {
            margin: 0 0 12px 0;
            font-size: 18px;
            color: #ffaa66;
            text-align: center;
            border-bottom: 1px solid #444;
            padding-bottom: 8px;
        }
        #matrix-grid {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 8px;
            margin: 12px 0;
            font-family: 'Courier New', monospace;
            font-weight: bold;
        }
        .matrix-cell {
            background: #2a2a2a;
            padding: 8px;
            text-align: center;
            border-radius: 6px;
            font-size: 18px;
        }
        .diagonal { background: #1e5a3a; color: #7dffb3; border: 1px solid #3a9b6e; }
        .off-diagonal { background: #5a3a1e; color: #ffb37d; border: 1px solid #9b6e3a; }
        .legend {
            display: flex;
            justify-content: space-around;
            margin: 10px 0 15px 0;
            font-size: 14px;
        }
        .legend-item { display: flex; align-items: center; gap: 6px; }
        .color-box { width: 16px; height: 16px; border-radius: 4px; }
        .slider-group {
            pointer-events: auto;
            margin-top: 10px;
            border-top: 1px solid #444;
            padding-top: 15px;
        }
        .slider-item {
            display: flex;
            align-items: center;
            gap: 12px;
            margin-bottom: 8px;
        }
        .slider-item label {
            width: 20px;
            font-weight: bold;
            color: #aaa;
        }
        .slider-item input {
            flex: 1;
            cursor: pointer;
            accent-color: #ffaa66;
        }
        .slider-item span {
            width: 50px;
            text-align: right;
            font-family: monospace;
            color: #ffaa66;
        }
        #result-box {
            background: #111;
            border-radius: 8px;
            padding: 12px;
            margin-top: 12px;
            font-family: monospace;
            font-size: 14px;
            border-left: 4px solid #ffaa00;
        }
        #result-box .label { color: #aaa; }
        .highlight-yellow { color: #ffcc00; font-weight: bold; }
        .highlight-cyan { color: #66eeff; font-weight: bold; }
        #note {
            position: absolute;
            bottom: 20px;
            left: 50%;
            transform: translateX(-50%);
            background: rgba(0,0,0,0.6);
            color: #ccc;
            padding: 6px 16px;
            border-radius: 20px;
            font-size: 14px;
            backdrop-filter: blur(2px);
            pointer-events: none;
            z-index: 10;
        }
        .hint {
            font-size: 13px;
            color: #88ccff;
            margin-top: 8px;
            border-top: 1px solid #333;
            padding-top: 8px;
            text-align: center;
        }
    </style>
</head>
<body>

    <div id="info-panel">
        <h2>📐 应力张量 <span style="font-weight:normal;font-size:14px;color:#aaa;">P</span></h2>
        
        <div id="matrix-grid">
            <div class="matrix-cell diagonal">P₁₁ <span style="font-weight:normal;font-size:12px;display:block;color:#aaa;">法向</span></div>
            <div class="matrix-cell off-diagonal">P₁₂ <span style="font-weight:normal;font-size:12px;display:block;color:#aaa;">切向</span></div>
            <div class="matrix-cell off-diagonal">P₁₃ <span style="font-weight:normal;font-size:12px;display:block;color:#aaa;">切向</span></div>
            <div class="matrix-cell off-diagonal">P₂₁ <span style="font-weight:normal;font-size:12px;display:block;color:#aaa;">切向</span></div>
            <div class="matrix-cell diagonal">P₂₂ <span style="font-weight:normal;font-size:12px;display:block;color:#aaa;">法向</span></div>
            <div class="matrix-cell off-diagonal">P₂₃ <span style="font-weight:normal;font-size:12px;display:block;color:#aaa;">切向</span></div>
            <div class="matrix-cell off-diagonal">P₃₁ <span style="font-weight:normal;font-size:12px;display:block;color:#aaa;">切向</span></div>
            <div class="matrix-cell off-diagonal">P₃₂ <span style="font-weight:normal;font-size:12px;display:block;color:#aaa;">切向</span></div>
            <div class="matrix-cell diagonal">P₃₃ <span style="font-weight:normal;font-size:12px;display:block;color:#aaa;">法向</span></div>
        </div>

        <div class="legend">
            <div class="legend-item"><div class="color-box" style="background:#7dffb3;"></div> 法向应力 (对角)</div>
            <div class="legend-item"><div class="color-box" style="background:#ffb37d;"></div> 切向应力 (非对角)</div>
        </div>

        <div class="slider-group">
            <div class="slider-item">
                <label>n₁</label>
                <input type="range" id="n1" min="-1" max="1" step="0.01" value="1.0">
                <span id="n1-val">1.00</span>
            </div>
            <div class="slider-item">
                <label>n₂</label>
                <input type="range" id="n2" min="-1" max="1" step="0.01" value="0.0">
                <span id="n2-val">0.00</span>
            </div>
            <div class="slider-item">
                <label>n₃</label>
                <input type="range" id="n3" min="-1" max="1" step="0.01" value="0.0">
                <span id="n3-val">0.00</span>
            </div>
        </div>

        <div id="result-box">
            <div><span class="label">法向量 n = </span>(<span id="disp-n1">1.00</span>, <span id="disp-n2">0.00</span>, <span id="disp-n3">0.00</span>)</div>
            <div><span class="label">总应力 Pₙ = </span>(<span id="disp-pn1" class="highlight-yellow">0.00</span>, <span id="disp-pn2" class="highlight-yellow">0.00</span>, <span id="disp-pn3" class="highlight-yellow">0.00</span>)</div>
            <div style="display:flex; justify-content:space-between; margin-top:6px; border-top:1px solid #333; padding-top:6px;">
                <span><span class="label">法向分量</span> <span id="disp-normal" class="highlight-cyan">0.00</span></span>
                <span><span class="label">切向分量</span> <span id="disp-shear" class="highlight-cyan">0.00</span></span>
            </div>
        </div>
        <div class="hint">💡 初始 n=(1,0,0)，Pₙ 与 P₁ 重合，验证法向=P₁₁，切向=√(P₁₂²+P₁₃²)</div>
    </div>

    <div id="note">🖱️ 拖拽旋转 · 滚动缩放 · 调整滑块观察应力变化</div>

    <!-- Three.js 引入 -->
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
        import { CSS2DRenderer, CSS2DObject } from 'three/addons/renderers/CSS2DRenderer.js';

        // --- 初始化场景 ---
        const scene = new THREE.Scene();
        scene.background = new THREE.Color(0x111122);

        const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 100);
        camera.position.set(4, 3, 6);
        camera.lookAt(0, 0, 0);

        // --- 渲染器 ---
        const renderer = new THREE.WebGLRenderer({ antialias: true });
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.shadowMap.enabled = false;
        renderer.setPixelRatio(window.devicePixelRatio);
        document.body.appendChild(renderer.domElement);

        // --- CSS2 渲染器 (文字标签) ---
        const labelRenderer = new CSS2DRenderer();
        labelRenderer.setSize(window.innerWidth, window.innerHeight);
        labelRenderer.domElement.style.position = 'absolute';
        labelRenderer.domElement.style.top = '0px';
        labelRenderer.domElement.style.left = '0px';
        labelRenderer.domElement.style.pointerEvents = 'none';
        document.body.appendChild(labelRenderer.domElement);

        // --- 控制器 ---
        const controls = new OrbitControls(camera, renderer.domElement);
        controls.enableDamping = true;
        controls.dampingFactor = 0.05;
        controls.autoRotate = false;
        controls.target.set(0, 0, 0);
        controls.update();

        // --- 灯光 ---
        const ambientLight = new THREE.AmbientLight(0x404060);
        scene.add(ambientLight);
        const dirLight = new THREE.DirectionalLight(0xffffff, 1.2);
        dirLight.position.set(2, 5, 3);
        scene.add(dirLight);
        const backLight = new THREE.DirectionalLight(0x446688, 0.5);
        backLight.position.set(-2, -1, -3);
        scene.add(backLight);

        // --- 辅助地面/网格 ---
        const gridHelper = new THREE.GridHelper(3, 12, 0x88aaff, 0x334466);
        gridHelper.position.y = -1.2;
        scene.add(gridHelper);
        
        const axesHelper = new THREE.AxesHelper(2.2);
        scene.add(axesHelper);

        // --- 定义应力张量 (矩阵) ---
        // 列向量分别代表 P1, P2, P3
        const P = {
            cols: [
                new THREE.Vector3( 3.0,  0.8,  0.4 ), // P1 (作用在 x1 面)
                new THREE.Vector3( 0.6,  2.5,  0.9 ), // P2 (作用在 x2 面)
                new THREE.Vector3( 0.3,  0.7,  2.0 )  // P3 (作用在 x3 面)
            ]
        };
        const P_vecs = P.cols; 
        const SCALE = 0.7; 

        // --- 创建微元立方体 (线框) ---
        const cubeSize = 1.8;
        const cubeGeo = new THREE.BoxGeometry(cubeSize, cubeSize, cubeSize);
        const cubeMat = new THREE.MeshPhongMaterial({
            color: 0x3a6ea5,
            transparent: true,
            opacity: 0.15,
            wireframe: false,
            side: THREE.DoubleSide
        });
        const cube = new THREE.Mesh(cubeGeo, cubeMat);
        scene.add(cube);

        const edges = new THREE.EdgesGeometry(cubeGeo);
        const lineMat = new THREE.LineBasicMaterial({ color: 0x88ccff, transparent: true, opacity: 0.6 });
        const wireframe = new THREE.LineSegments(edges, lineMat);
        scene.add(wireframe);

        // --- 存储箭头和标签 ---
        const labelObjects = [];

        // --- 工具：创建带标签的箭头 ---
        function createLabeledArrow(direction, origin, color, labelText, lengthScale = 1.0) {
            if (direction.length() < 0.001) return null;
            const dirNorm = direction.clone().normalize();
            const len = Math.min(direction.length() * SCALE * lengthScale, 2.5);
            const finalLen = Math.max(len, 0.3);
            
            const arrow = new THREE.ArrowHelper(dirNorm, origin, finalLen, color, 0.2, 0.15);
            scene.add(arrow);

            const div = document.createElement('div');
            div.textContent = labelText;
            div.style.color = '#fff';
            div.style.fontSize = '16px';
            div.style.fontWeight = 'bold';
            div.style.textShadow = '1px 1px 3px black';
            div.style.background = 'rgba(0,0,0,0.5)';
            div.style.padding = '2px 8px';
            div.style.borderRadius = '12px';
            div.style.border = '1px solid ' + new THREE.Color(color).getStyle();
            div.style.pointerEvents = 'none';
            
            const label = new CSS2DObject(div);
            const tipPos = origin.clone().add(dirNorm.clone().multiplyScalar(finalLen * 1.1));
            label.position.copy(tipPos);
            scene.add(label);
            labelObjects.push(label);

            return arrow;
        }

        // --- 创建三个主应力向量 P1, P2, P3 ---
        const origin = new THREE.Vector3(0, 0, 0);
        const colors = [0xff4444, 0x44ff44, 0x4488ff];
        const labels = ['P₁', 'P₂', 'P₃'];
        const arrowRefs = {};

        P_vecs.forEach((vec, idx) => {
            const scaledVec = vec.clone().multiplyScalar(SCALE);
            const arrow = createLabeledArrow(scaledVec, origin, colors[idx], labels[idx], 1.0);
            if (arrow) arrowRefs[`P${idx+1}`] = arrow;
        });

        // 虚线辅助线 (投影)
        function createDashedLine(from, to, color) {
            const points = [from, to];
            const geometry = new THREE.BufferGeometry().setFromPoints(points);
            const material = new THREE.LineDashedMaterial({ color: color, dashSize: 0.05, gapSize: 0.03, transparent: true, opacity: 0.3 });
            const line = new THREE.Line(geometry, material);
            line.computeLineDistances();
            scene.add(line);
            return line;
        }

        P_vecs.forEach((vec, idx) => {
            const end = vec.clone().multiplyScalar(SCALE);
            const axis = new THREE.Vector3(0,0,0);
            if (idx === 0) axis.set(end.x, 0, 0);
            else if (idx === 1) axis.set(0, end.y, 0);
            else if (idx === 2) axis.set(0, 0, end.z);
            if (axis.length() > 0.1) {
                createDashedLine(origin, axis, 0x88aaff);
                createDashedLine(axis, end, 0x88aaff);
            }
        });

        // --- 法向量 n 的表示 (小球) ---
        const sphereGeo = new THREE.SphereGeometry(0.08, 16, 16);
        const sphereMat = new THREE.MeshPhongMaterial({ color: 0xffffff, emissive: 0x4488ff });
        const nSphere = new THREE.Mesh(sphereGeo, sphereMat);
        scene.add(nSphere);

        // --- 法向量所在平面 (圆盘) ---
        const diskGeo = new THREE.CircleGeometry(0.9, 24);
        const diskMat = new THREE.MeshPhongMaterial({
            color: 0x4488ff,
            transparent: true,
            opacity: 0.15,
            side: THREE.DoubleSide,
            depthWrite: false
        });
        const disk = new THREE.Mesh(diskGeo, diskMat);
        scene.add(disk);

        // --- 总应力 P_n 的箭头 (黄色) ---
        const pnColor = 0xffcc00;
        let pnArrow = null;
        let pnLabel = null;

        function updatePn(n) {
            // 移除旧箭头
            if (pnArrow) {
                scene.remove(pnArrow);
                pnArrow = null;
            }
            if (pnLabel) {
                scene.remove(pnLabel);
                pnLabel = null;
            }

            const nNorm = n.clone().normalize();
            if (nNorm.length() < 0.001) return;

            // 计算 P_n = n1*P1 + n2*P2 + n3*P3
            const Pn = new THREE.Vector3(0,0,0);
            P_vecs.forEach((vec, idx) => {
                Pn.add(vec.clone().multiplyScalar(nNorm.getComponent(idx)));
            });

            const scaledPn = Pn.clone().multiplyScalar(SCALE);
            
            if (scaledPn.length() > 0.01) {
                pnArrow = new THREE.ArrowHelper(scaledPn.clone().normalize(), origin, Math.min(scaledPn.length(), 2.8), pnColor, 0.25, 0.2);
                scene.add(pnArrow);

                const div = document.createElement('div');
                div.textContent = 'Pₙ';
                div.style.color = '#ffcc00';
                div.style.fontSize = '18px';
                div.style.fontWeight = 'bold';
                div.style.textShadow = '1px 1px 4px black';
                div.style.background = 'rgba(0,0,0,0.6)';
                div.style.padding = '2px 10px';
                div.style.borderRadius = '12px';
                div.style.border = '2px solid #ffcc00';
                div.style.pointerEvents = 'none';
                pnLabel = new CSS2DObject(div);
                const tipPos = scaledPn.clone().normalize().multiplyScalar(scaledPn.length() * 1.1);
                pnLabel.position.copy(tipPos);
                scene.add(pnLabel);
            }

            // 更新小球 (法向量方向)
            nSphere.position.copy(nNorm.clone().multiplyScalar(1.1));

            // 更新圆盘
            disk.lookAt(nNorm);
            disk.position.set(0,0,0);

            // 更新 UI 信息
            const n1 = nNorm.x, n2 = nNorm.y, n3 = nNorm.z;
            document.getElementById('disp-n1').textContent = n1.toFixed(3);
            document.getElementById('disp-n2').textContent = n2.toFixed(3);
            document.getElementById('disp-n3').textContent = n3.toFixed(3);
            
            document.getElementById('disp-pn1').textContent = Pn.x.toFixed(3);
            document.getElementById('disp-pn2').textContent = Pn.y.toFixed(3);
            document.getElementById('disp-pn3').textContent = Pn.z.toFixed(3);

            const normalComp = Pn.dot(nNorm);
            const normalVec = nNorm.clone().multiplyScalar(normalComp);
            const shearVec = Pn.clone().sub(normalVec);
            document.getElementById('disp-normal').textContent = normalComp.toFixed(3);
            document.getElementById('disp-shear').textContent = shearVec.length().toFixed(3);

            document.getElementById('n1-val').textContent = n1.toFixed(2);
            document.getElementById('n2-val').textContent = n2.toFixed(2);
            document.getElementById('n3-val').textContent = n3.toFixed(2);
        }

        // --- 绑定滑块 ---
        const slider1 = document.getElementById('n1');
        const slider2 = document.getElementById('n2');
        const slider3 = document.getElementById('n3');

        function onSliderChange() {
            const n = new THREE.Vector3(
                parseFloat(slider1.value),
                parseFloat(slider2.value),
                parseFloat(slider3.value)
            );
            updatePn(n);
        }

        slider1.addEventListener('input', onSliderChange);
        slider2.addEventListener('input', onSliderChange);
        slider3.addEventListener('input', onSliderChange);

        // 初始更新
        setTimeout(() => {
            onSliderChange();
        }, 100);

        // --- 窗口自适应 ---
        window.addEventListener('resize', () => {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
            labelRenderer.setSize(window.innerWidth, window.innerHeight);
        });

        // --- 动画循环 ---
        function animate() {
            requestAnimationFrame(animate);
            controls.update();
            renderer.render(scene, camera);
            labelRenderer.render(scene, camera);
        }

        animate();

        console.log('应力张量可视化已启动！初始 n=(1,0,0)，验证 Pn = P1。');
    </script>
</body>
</html>
```

---

### 如何使用与理解这个可视化：

1. **矩阵面板**：左上角清晰地标出了 $P_{11}, P_{22}, P_{33}$ 为绿色（法向应力），其余为橙色（切向应力）。
2. **3D 视图**：
   - **红/绿/蓝箭头**分别代表作用在三个坐标面上的总应力向量 $\vec{P}_1, \vec{P}_2, \vec{P}_3$。您可以看到它们不仅有沿着坐标轴的分量（法向），还有指向其他方向的分量（切向）。
   - **黄色箭头**代表您通过下方滑块自定义的法向量 $\vec{n}$ 所对应的总应力 $\vec{P}_n$。
3. **交互验证**：
   - 尝试将滑块调至 $n=(1, 0, 0)$。此时黄色箭头 $\vec{P}_n$ 会与红色箭头 $\vec{P}_1$ 完全重合。右侧面板显示的法向分量等于 $P_{11}$，切向分量等于 $\sqrt{P_{12}^2 + P_{13}^2}$。
   - 尝试将滑块调至 $n=(0, 1, 0)$ 或 $n=(0, 0, 1)$，验证另外两个面的法向与切向应力的对应关系。

这个可视化对应了张量变换法则 $\vec{P}_n = P \cdot \vec{n}$，并直观揭示了对角线元素与非对角线元素的物理本质。

---

### 注：

1. **滑块初始值**：`n₁=1.0`, `n₂=0.0`, `n₃=0.0`，打开页面即得到 `n=(1,0,0)`。
2. **滑块范围**：明确 `min="-1" max="1" step="0.01"`，确保可以调到 `±1`。
3. **添加提示**：在信息面板底部显示 “💡 初始 n=(1,0,0)，Pₙ 与 P₁ 重合，验证法向=P₁₁，切向=√(P₁₂²+P₁₃²)”，引导您验证理论关系。

现在可以直接拖动滑块到 `(1,0,0)`（默认就是），观察黄色箭头与红色箭头完全重合，右侧面板会显示法向分量等于 `P₁₁`（本例为 `3.000`），切向分量等于 `√(0.8²+0.4²) = √0.8 ≈ 0.894`。同样，将滑块调到 `(0,1,0)` 或 `(0,0,1)` 可验证其他面。
