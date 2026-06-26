# Stress Tensor Visualization en

## 1. Why Are Normal Stresses Diagonal Elements and Shear Stresses Off-Diagonal Elements?

In continuum mechanics, the stress tensor $P$ (often denoted as $\sigma$) has the physical meaning of a **linear map**: it maps the **unit normal vector** $\vec{n}$ of a plane to the **stress vector** (i.e., traction vector) $\vec{P}_n$ acting on that plane.

Mathematically:
$$
\vec{P}_n = P \cdot \vec{n}
$$

In index notation (using the summation convention):
$$
(\vec{P}_n)_i = P_{ij} n_j
$$
where the first index $i$ of $P_{ij}$ indicates the **direction of the stress component**, and the second index $j$ indicates the **normal direction of the surface** on which it acts.

To understand this intuitively, let us analyze the three coordinate planes separately:

1. **Taking the plane with normal along the $x_1$-axis**, i.e., $\vec{n} = (1, 0, 0)$.
   Substituting into the formula gives:
   $$
   \vec{P}_n = P \cdot (1, 0, 0)^T = (P_{11}, P_{21}, P_{31}) = \vec{P}_1
   $$
   This vector $\vec{P}_1$ is the total stress acting on the $x_1$-face.

   - The component **along the normal direction** (i.e., the $x_1$ direction) is $P_{11}$. Since its direction coincides with the normal, $P_{11}$ is the **normal stress**.
   - The components **perpendicular to the normal direction** (i.e., the $x_2$ and $x_3$ directions) are $P_{21}$ and $P_{31}$. Because they act perpendicular to the normal, representing a "shearing" force on the face, $P_{21}$ and $P_{31}$ are **shear stresses**.

2. **Taking the plane with normal along the $x_2$-axis**, i.e., $\vec{n} = (0, 1, 0)$.
   Similarly, $\vec{P}_2 = (P_{12}, P_{22}, P_{32})$.
   - The normal component is $P_{22}$ (diagonal).
   - The shear components are $P_{12}$ and $P_{32}$ (off-diagonal).

3. **Taking the plane with normal along the $x_3$-axis**, i.e., $\vec{n} = (0, 0, 1)$.
   - The normal component is $P_{33}$ (diagonal).
   - The shear components are $P_{13}$ and $P_{23}$ (off-diagonal).

**Conclusion**: In the tensor matrix, elements with **identical subscripts** ($i = j$) represent forces whose direction aligns with the surface normal, thus describing **normal stresses**. Elements with **different subscripts** ($i \neq j$) represent forces whose direction is perpendicular to the surface normal, thus describing **shear stresses**.

---

## 2. Interactive 3D Visualization of the Second-Order Stress Tensor

**Visualization Features:**
1. **3D Infinitesimal Cube**: Displays the spatial position of the point under consideration.
2. **Three Colored Stress Vectors**: Red $\vec{P}_1$ (acting on the $x_1$-face), Green $\vec{P}_2$ (acting on the $x_2$-face), and Blue $\vec{P}_3$ (acting on the $x_3$-face). Each vector is shown with its components along the coordinate axes.
3. **Matrix Panel**: Dynamically highlights the diagonal entries (green/normal) and off-diagonal entries (orange/shear).
4. **Interactive Sliders**: Adjust any normal vector $\vec{n} = (n_1, n_2, n_3)$ to compute and display the resulting total stress vector $\vec{P}_n$ (yellow arrow) on that plane in real-time, along with its normal and shear component magnitudes.

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Second-Order Stress Tensor · Interactive 3D Visualization</title>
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
        <h2>📐 Stress Tensor <span style="font-weight:normal;font-size:14px;color:#aaa;">P</span></h2>
        
        <div id="matrix-grid">
            <div class="matrix-cell diagonal">P₁₁ <span style="font-weight:normal;font-size:12px;display:block;color:#aaa;">Normal</span></div>
            <div class="matrix-cell off-diagonal">P₁₂ <span style="font-weight:normal;font-size:12px;display:block;color:#aaa;">Shear</span></div>
            <div class="matrix-cell off-diagonal">P₁₃ <span style="font-weight:normal;font-size:12px;display:block;color:#aaa;">Shear</span></div>
            <div class="matrix-cell off-diagonal">P₂₁ <span style="font-weight:normal;font-size:12px;display:block;color:#aaa;">Shear</span></div>
            <div class="matrix-cell diagonal">P₂₂ <span style="font-weight:normal;font-size:12px;display:block;color:#aaa;">Normal</span></div>
            <div class="matrix-cell off-diagonal">P₂₃ <span style="font-weight:normal;font-size:12px;display:block;color:#aaa;">Shear</span></div>
            <div class="matrix-cell off-diagonal">P₃₁ <span style="font-weight:normal;font-size:12px;display:block;color:#aaa;">Shear</span></div>
            <div class="matrix-cell off-diagonal">P₃₂ <span style="font-weight:normal;font-size:12px;display:block;color:#aaa;">Shear</span></div>
            <div class="matrix-cell diagonal">P₃₃ <span style="font-weight:normal;font-size:12px;display:block;color:#aaa;">Normal</span></div>
        </div>

        <div class="legend">
            <div class="legend-item"><div class="color-box" style="background:#7dffb3;"></div> Normal Stress (Diagonal)</div>
            <div class="legend-item"><div class="color-box" style="background:#ffb37d;"></div> Shear Stress (Off-Diagonal)</div>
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
            <div><span class="label">Normal vector n = </span>(<span id="disp-n1">1.00</span>, <span id="disp-n2">0.00</span>, <span id="disp-n3">0.00</span>)</div>
            <div><span class="label">Total stress Pₙ = </span>(<span id="disp-pn1" class="highlight-yellow">0.00</span>, <span id="disp-pn2" class="highlight-yellow">0.00</span>, <span id="disp-pn3" class="highlight-yellow">0.00</span>)</div>
            <div style="display:flex; justify-content:space-between; margin-top:6px; border-top:1px solid #333; padding-top:6px;">
                <span><span class="label">Normal component</span> <span id="disp-normal" class="highlight-cyan">0.00</span></span>
                <span><span class="label">Shear component</span> <span id="disp-shear" class="highlight-cyan">0.00</span></span>
            </div>
        </div>
        <div class="hint">💡 Initially n=(1,0,0), Pₙ coincides with P₁. Verify that normal component = P₁₁ and shear component = √(P₁₂²+P₁₃²).</div>
    </div>

    <div id="note">🖱️ Drag to rotate · Scroll to zoom · Adjust sliders to observe stress changes</div>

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
        import { CSS2DRenderer, CSS2DObject } from 'three/addons/renderers/CSS2DRenderer.js';

        // --- Initialize Scene ---
        const scene = new THREE.Scene();
        scene.background = new THREE.Color(0x111122);

        const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 100);
        camera.position.set(4, 3, 6);
        camera.lookAt(0, 0, 0);

        // --- Renderers ---
        const renderer = new THREE.WebGLRenderer({ antialias: true });
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.shadowMap.enabled = false;
        renderer.setPixelRatio(window.devicePixelRatio);
        document.body.appendChild(renderer.domElement);

        const labelRenderer = new CSS2DRenderer();
        labelRenderer.setSize(window.innerWidth, window.innerHeight);
        labelRenderer.domElement.style.position = 'absolute';
        labelRenderer.domElement.style.top = '0px';
        labelRenderer.domElement.style.left = '0px';
        labelRenderer.domElement.style.pointerEvents = 'none';
        document.body.appendChild(labelRenderer.domElement);

        // --- Controls ---
        const controls = new OrbitControls(camera, renderer.domElement);
        controls.enableDamping = true;
        controls.dampingFactor = 0.05;
        controls.autoRotate = false;
        controls.target.set(0, 0, 0);
        controls.update();

        // --- Lighting ---
        const ambientLight = new THREE.AmbientLight(0x404060);
        scene.add(ambientLight);
        const dirLight = new THREE.DirectionalLight(0xffffff, 1.2);
        dirLight.position.set(2, 5, 3);
        scene.add(dirLight);
        const backLight = new THREE.DirectionalLight(0x446688, 0.5);
        backLight.position.set(-2, -1, -3);
        scene.add(backLight);

        // --- Helpers ---
        const gridHelper = new THREE.GridHelper(3, 12, 0x88aaff, 0x334466);
        gridHelper.position.y = -1.2;
        scene.add(gridHelper);
        
        const axesHelper = new THREE.AxesHelper(2.2);
        scene.add(axesHelper);

        // --- Define Stress Tensor (Matrix) ---
        // Columns represent P1, P2, P3 respectively
        const P = {
            cols: [
                new THREE.Vector3( 3.0,  0.8,  0.4 ), // P1 (acting on x1 face)
                new THREE.Vector3( 0.6,  2.5,  0.9 ), // P2 (acting on x2 face)
                new THREE.Vector3( 0.3,  0.7,  2.0 )  // P3 (acting on x3 face)
            ]
        };
        const P_vecs = P.cols; 
        const SCALE = 0.7; 

        // --- Create Infinitesimal Cube (Wireframe) ---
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

        // --- Store arrows and labels ---
        const labelObjects = [];

        // --- Helper: Create labeled arrow ---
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

        // --- Create three principal stress vectors P1, P2, P3 ---
        const origin = new THREE.Vector3(0, 0, 0);
        const colors = [0xff4444, 0x44ff44, 0x4488ff];
        const labels = ['P₁', 'P₂', 'P₃'];
        const arrowRefs = {};

        P_vecs.forEach((vec, idx) => {
            const scaledVec = vec.clone().multiplyScalar(SCALE);
            const arrow = createLabeledArrow(scaledVec, origin, colors[idx], labels[idx], 1.0);
            if (arrow) arrowRefs[`P${idx+1}`] = arrow;
        });

        // --- Dashed projection lines ---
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

        // --- Normal vector n representation (sphere) ---
        const sphereGeo = new THREE.SphereGeometry(0.08, 16, 16);
        const sphereMat = new THREE.MeshPhongMaterial({ color: 0xffffff, emissive: 0x4488ff });
        const nSphere = new THREE.Mesh(sphereGeo, sphereMat);
        scene.add(nSphere);

        // --- Plane for normal vector n (disk) ---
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

        // --- Total stress P_n arrow (yellow) ---
        const pnColor = 0xffcc00;
        let pnArrow = null;
        let pnLabel = null;

        function updatePn(n) {
            // Remove old arrow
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

            // Compute P_n = n1*P1 + n2*P2 + n3*P3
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

            // Update sphere (normal direction)
            nSphere.position.copy(nNorm.clone().multiplyScalar(1.1));

            // Update disk
            disk.lookAt(nNorm);
            disk.position.set(0,0,0);

            // Update UI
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

        // --- Bind sliders ---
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

        // Initial update
        setTimeout(() => {
            onSliderChange();
        }, 100);

        // --- Resize handler ---
        window.addEventListener('resize', () => {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
            labelRenderer.setSize(window.innerWidth, window.innerHeight);
        });

        // --- Animation loop ---
        function animate() {
            requestAnimationFrame(animate);
            controls.update();
            renderer.render(scene, camera);
            labelRenderer.render(scene, camera);
        }

        animate();

        console.log('Stress tensor visualization started! Initial n=(1,0,0), verifying Pn = P1.');
    </script>
</body>
</html>
```

---

### How to Use and Understand This Visualization:

1. **Matrix Panel**: At the top left, $P_{11}, P_{22}, P_{33}$ are clearly marked in green (Normal stress), while the rest are in orange (Shear stress).
2. **3D View**:
   - The **red/green/blue arrows** represent the total stress vectors $\vec{P}_1, \vec{P}_2, \vec{P}_3$ acting on the three coordinate faces. You can see that they not only have components along the coordinate axes (normal) but also point in other directions (shear).
   - The **yellow arrow** represents the total stress $\vec{P}_n$ corresponding to the custom normal vector $\vec{n}$ that you define using the sliders below.
3. **Interactive Verification**:
   - Try setting the sliders to $n=(1, 0, 0)$. The yellow arrow $\vec{P}_n$ will perfectly overlap with the red arrow $\vec{P}_1$. The panel on the right will display the normal component equal to $P_{11}$, and the shear component equal to $\sqrt{P_{12}^2 + P_{13}^2}$.
   - Try setting the sliders to $n=(0, 1, 0)$ or $n=(0, 0, 1)$ to verify the corresponding relationships for the other faces.

This visualization embodies the tensor transformation law $\vec{P}_n = P \cdot \vec{n}$ and intuitively reveals the physical essence of the diagonal versus off-diagonal elements.

---

### Notes:

1. **Slider Initial Values**: `n₁=1.0`, `n₂=0.0`, `n₃=0.0`, so the page loads with `n=(1,0,0)`.
2. **Slider Range**: Explicitly set to `min="-1" max="1" step="0.01"` to allow reaching `±1` precisely.
3. **Hint Added**: The bottom of the information panel displays "💡 Initially n=(1,0,0), Pₙ coincides with P₁...", guiding you to verify the theoretical relationship immediately.

You can now drag the slider to `(1,0,0)` (the default), observe the yellow arrow perfectly overlapping the red arrow, and confirm that the normal component equals `P₁₁` (in this case `3.000`) and the shear component equals `√(0.8²+0.4²) = √0.8 ≈ 0.894`. Similarly, slide to `(0,1,0)` or `(0,0,1)` to verify the other faces.

------

已将信息面板移至右侧，并做了适当宽度调整，避免遮挡 3D 视图。英文文本较长，现在面板位于右上角，不会覆盖左侧图形区域。

（核心改动为 `#info-panel` 的定位从 `left:20px` 改为 `right:20px; left:auto;`，并增加了 `max-width` 限制）

### 主要改动说明：
- **位置调整**：`#info-panel` 的 `left: 20px` 改为 `right: 20px; left: auto;`，将面板固定在右上角。
- **宽度限制**：增加 `max-width: 340px`，防止英文文本过长导致面板过宽而遮挡过多视图。
- **其余功能不变**：所有交互、矩阵高亮、滑块、3D 箭头均保持原样。

现在英文版面板位于右侧，不会遮挡左侧的 3D 立方体和应力箭头，可以顺畅地操作滑块并观察应力变化。
