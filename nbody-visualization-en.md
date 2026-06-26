## **N-Body Gravitational Problem** Interactive 3D Visualization

---

### Core Features

1. **N Massive Particles**: Random initial positions, velocities, and masses (larger mass = larger sphere, warmer color).
2. **Gravitational Interactions**: Follows Newton's law of universal gravitation. The resultant force on each particle is calculated in real-time.
3. **Resultant Force Arrows**: A colored arrow at each particle indicates the current vector sum of gravitational forces from all other particles (arrow length proportional to force magnitude).
4. **Motion Trajectories**: Each particle retains the last 300 historical positions, rendered as semi-transparent trail lines.
5. **View Control**: Drag the mouse to rotate/zoom the scene. All vectors rotate synchronously with the view (demonstrating covariance).
6. **Interactive Controls**: Pause/resume the simulation, and toggle the display of force arrows.

---

### Code

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>N-Body Gravity · Tensor Structure Visualization</title>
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
        <h2>🌌 N-Body Gravitational System</h2>
        <p><span style="color:#ffaa66;">●</span> Particle mass is proportional to sphere size</p>
        <p><span style="color:#ffcc00;">➜</span> Colored arrows = current resultant gravitational force</p>
        <p><span style="color:#88ccff;">━</span> Trail lines (last 300 steps)</p>
    </div>

    <div id="stats">
        Steps: <span id="step-counter">0</span><br>
        Total Energy: <span id="energy-display">0.00</span>
    </div>

    <div class="note">🖱️ Drag to rotate · Scroll to zoom · All vectors rotate synchronously with view (covariance)</div>

    <div id="controls">
        <button id="pause-btn">⏸ Pause</button>
        <label>
            <input type="checkbox" id="show-forces" checked> Show Force Arrows
        </label>
        <button id="reset-btn">🔄 Reset</button>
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

        // --- Parameters ---
        const NUM_BODIES = 12;               // Number of particles
        const G = 0.5;                       // Gravitational constant (tuned for visible motion)
        const DT = 0.02;                    // Time step
        const TRAIL_LENGTH = 300;           // Number of trajectory points
        const MAX_FORCE_ARROW_LENGTH = 2.5; // Maximum arrow length (visual scaling)

        // --- Scene ---
        const scene = new THREE.Scene();
        scene.background = new THREE.Color(0x0a0a1a);

        const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 100);
        camera.position.set(8, 6, 12);
        camera.lookAt(0, 0, 0);

        const renderer = new THREE.WebGLRenderer({ antialias: true });
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        document.body.appendChild(renderer.domElement);

        // --- Controls ---
        const controls = new OrbitControls(camera, renderer.domElement);
        controls.enableDamping = true;
        controls.dampingFactor = 0.08;
        controls.autoRotate = false;
        controls.target.set(0, 0, 0);
        controls.update();

        // --- Lighting ---
        const ambient = new THREE.AmbientLight(0x404060);
        scene.add(ambient);
        const dirLight = new THREE.DirectionalLight(0xffffff, 1.2);
        dirLight.position.set(2, 5, 4);
        scene.add(dirLight);
        const backLight = new THREE.DirectionalLight(0x446688, 0.6);
        backLight.position.set(-3, -1, -4);
        scene.add(backLight);

        // Starfield background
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

        // Transparent grid
        const gridHelper = new THREE.GridHelper(10, 20, 0x336699, 0x224466);
        gridHelper.position.y = -3;
        scene.add(gridHelper);

        // --- Data ---
        class Body {
            constructor(pos, vel, mass) {
                this.pos = pos.clone();
                this.vel = vel.clone();
                this.mass = mass;
                this.history = []; // Stores historical positions (Vector3)
                // Three.js objects
                const size = 0.2 + 0.6 * (mass / 5.0); // Mass range 1~5 => size range 0.32~0.8
                const color = new THREE.Color().setHSL(0.08 + 0.08 * (mass / 5.0), 0.9, 0.5); // Orange to red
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

                // Trail line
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

                // Force arrow (created later)
                this.forceArrow = null;
            }

            // Update trajectory
            updateTrail() {
                const pos = this.pos;
                // Save to history (circular buffer)
                if (this.history.length < TRAIL_LENGTH) {
                    this.history.push(pos.clone());
                } else {
                    this.history[this.trailIndex] = pos.clone();
                }
                this.trailIndex = (this.trailIndex + 1) % TRAIL_LENGTH;

                // Update line geometry
                const count = this.history.length;
                const positions = this.trailLine.geometry.attributes.position.array;
                // Fill from oldest to newest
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

            // Update force arrow (direction = force direction, length proportional to force magnitude)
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
                // Scale arrow length, but cap at maximum
                let len = Math.min(mag * 0.3, MAX_FORCE_ARROW_LENGTH);
                len = Math.max(len, 0.2); // Minimum length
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

            // Update mesh position
            updateMesh() {
                this.mesh.position.copy(this.pos);
                if (this.forceArrow) {
                    this.forceArrow.position.copy(this.pos);
                }
            }

            // Cleanup (on reset)
            dispose() {
                scene.remove(this.mesh);
                scene.remove(this.trailLine);
                if (this.forceArrow) scene.remove(this.forceArrow);
                // Light cleanup, no deep traversal needed
            }
        }

        // --- Initialize System ---
        let bodies = [];
        let stepCount = 0;
        let isPaused = false;

        function initSystem() {
            // Remove old bodies
            bodies.forEach(b => b.dispose());
            bodies = [];

            // Randomly generate particles, positions within a sphere of radius 4, with slight rotational velocity
            for (let i = 0; i < NUM_BODIES; i++) {
                const pos = new THREE.Vector3(
                    (Math.random() - 0.5) * 6,
                    (Math.random() - 0.5) * 4,
                    (Math.random() - 0.5) * 6
                );
                // Mass 1~5
                const mass = 1 + Math.random() * 4;
                // Velocity: rotation around center + random perturbation
                const r = pos.length();
                if (r > 0.1) {
                    const omega = 0.3 + Math.random() * 0.2;
                    // Direction perpendicular to radial (mainly in xz plane)
                    const up = new THREE.Vector3(0, 1, 0);
                    const tangent = new THREE.Vector3().crossVectors(pos, up).normalize();
                    if (tangent.length() < 0.1) {
                        tangent.set(0, 0, 1);
                    }
                    const speed = omega * r * 0.5;
                    const vel = tangent.clone().multiplyScalar(speed);
                    // Add random vertical perturbation
                    vel.y += (Math.random() - 0.5) * 0.5;
                    bodies.push(new Body(pos, vel, mass));
                } else {
                    bodies.push(new Body(pos, new THREE.Vector3(0, 0.3, 0), mass));
                }
            }

            // Reset step counter
            stepCount = 0;
            document.getElementById('step-counter').textContent = stepCount;
            // Force initial trajectory update
            bodies.forEach(b => {
                b.history = [];
                b.trailIndex = 0;
                b.historyFilled = false;
                // Fill with initial position
                for (let i = 0; i < Math.min(10, TRAIL_LENGTH); i++) {
                    b.history.push(b.pos.clone());
                }
                b.updateTrail();
                b.updateMesh();
            });
            updateEnergyDisplay();
        }

        // --- Physics Calculation (Euler Integration) ---
        function computeForces() {
            const n = bodies.length;
            const forces = bodies.map(() => new THREE.Vector3(0, 0, 0));
            
            // Compute all gravitational forces
            for (let i = 0; i < n; i++) {
                for (let j = i + 1; j < n; j++) {
                    const bi = bodies[i];
                    const bj = bodies[j];
                    const diff = new THREE.Vector3().copy(bj.pos).sub(bi.pos);
                    const distSq = diff.lengthSq();
                    const dist = Math.sqrt(distSq);
                    if (dist < 0.01) continue; // Avoid singularity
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

            // Update velocities and positions (semi-implicit Euler)
            for (let i = 0; i < n; i++) {
                const body = bodies[i];
                const acc = forces[i].clone().divideScalar(body.mass);
                body.vel.add(acc.multiplyScalar(DT));
                body.pos.add(body.vel.clone().multiplyScalar(DT));
                // Boundary bounce (optional, prevents flying too far)
                const bound = 6;
                if (Math.abs(body.pos.x) > bound) { body.pos.x = Math.sign(body.pos.x) * bound; body.vel.x *= -0.5; }
                if (Math.abs(body.pos.y) > bound) { body.pos.y = Math.sign(body.pos.y) * bound; body.vel.y *= -0.5; }
                if (Math.abs(body.pos.z) > bound) { body.pos.z = Math.sign(body.pos.z) * bound; body.vel.z *= -0.5; }
            }

            // Update meshes and trajectories
            const showForces = document.getElementById('show-forces').checked;
            for (let i = 0; i < n; i++) {
                bodies[i].updateMesh();
                bodies[i].updateTrail();
                // Update force arrows
                bodies[i].updateForceArrow(forces[i], showForces);
            }

            stepCount++;
            document.getElementById('step-counter').textContent = stepCount;
            if (stepCount % 10 === 0) {
                updateEnergyDisplay();
            }
        }

        // --- Energy Display (approximate) ---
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

        // --- Interactive Controls ---
        document.getElementById('pause-btn').addEventListener('click', () => {
            isPaused = !isPaused;
            document.getElementById('pause-btn').textContent = isPaused ? '▶ Run' : '⏸ Pause';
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
            // If toggled on, forces will be re-evaluated on the next physics step
        });

        // --- Window Resize ---
        window.addEventListener('resize', () => {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
        });

        // --- Animation Loop ---
        let lastTime = 0;
        const stepsPerFrame = 3; // Multiple physics steps per frame for speed

        function animate(time) {
            requestAnimationFrame(animate);

            // Physics update
            for (let i = 0; i < stepsPerFrame; i++) {
                stepPhysics();
            }

            controls.update();

            // Render
            renderer.render(scene, camera);
        }

        // --- Start ---
        initSystem();
        animate(0);

        console.log('N-body gravity visualization started. Drag to rotate and observe all vectors rotating synchronously, verifying covariance.');
        console.log('Colored arrows on each particle represent the current resultant gravitational force: direction = force direction, length = force magnitude.');

    </script>
</body>
</html>
```

---

### How This Demonstrates "Tensor Structure" and "Covariance"

1. **Tensor Structure**:  
   The resultant gravitational force on each particle,  
   \(\mathbf{F}^k = \sum_{j\neq k} \frac{G m_j m_k}{|\mathbf{x}^j - \mathbf{x}^k|^3}(\mathbf{x}^j - \mathbf{x}^k)\),  
   is a **first-order tensor (a vector)**. In the code, `forces[i]` for each particle is exactly this vector. When you check "Show Force Arrows", the colored arrow at each particle intuitively displays the magnitude and direction of this tensor (vector).

2. **Covariance**:  
   Under orthogonal coordinate transformations (rotations), all position vectors \(\mathbf{x}^k\) and force vectors \(\mathbf{F}^k\) must transform according to the same rule (i.e., multiplied by the rotation matrix).  
   In this visualization, you simply **drag the mouse to rotate the view** — the entire scene (particles, trajectories, and force arrows) rotates as a whole, but the underlying physical data remains unchanged. This corresponds to the *passive* viewpoint (coordinate rotation). All vector components automatically satisfy the transformation rules in the new coordinate system, thereby verifying the form-invariance (covariance) of the equations of motion.  
   To experience an *active* rotation (i.e., physically changing the particles' positions), click the "Reset" button to generate a new random system.

---

### Interaction Instructions

- **Pause/Run**: Control the simulation progress.
- **Show Force Arrows**: Toggle the display of the resultant gravitational force arrow on each particle.
- **Reset**: Randomly regenerate the initial states of all particles.
- **View**: Left-click and drag to rotate, scroll to zoom, right-click to pan.

---

### Notes

- The gravitational constant \(G=0.5\) and the initial velocity configuration produce stable yet interesting chaotic motion.
- A soft boundary bounce (elasticity coefficient 0.5) is added to prevent particles from flying too far out of view.
- Trail lines retain the last 300 steps, allowing observation of motion patterns.

---

This visualization intuitively showcases the vector field structure of \(N\)-body gravitational interactions, as well as the synchronous transformation of all physical quantities under coordinate rotation, perfectly complementing the textbook discussion on tensor covariance.
