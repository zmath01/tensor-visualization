/* Shared English and Chinese N-body demo. */
(async function () {
    const [THREE, {OrbitControls}] = await Promise.all([
        import('three'),
        import('three/addons/controls/OrbitControls.js'),
    ]);

    // --- Parameters ---
    const NUM_BODIES = 12;               // Number of particles
    const DT = 1 / 180;
    const TRAIL_LENGTH = 300;           // Number of trajectory points
    const MAX_FORCE_ARROW_LENGTH = 2.5; // Maximum arrow length (visual scaling)

    // --- Scene ---
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0a0a1a);

    const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.set(8, 6, 12);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(window.innerWidth, window.innerHeight, false);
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

    // Body radii are mesh scales, so every sphere can share one geometry.
    const sphereGeometry = new THREE.SphereGeometry(1, 24, 24);
    const rotationAxis = new THREE.Vector3(0, 1, 0);

    // --- Data ---
    class Body {
        constructor(pos, vel, mass) {
            this.pos = pos.clone();
            this.vel = vel.clone();
            this.mass = mass;
            this.force = new THREE.Vector3();
            // Three.js objects
            const size = 0.2 + 0.6 * (mass / 5.0); // Mass range 1~5 => size range 0.32~0.8
            const color = new THREE.Color().setHSL(0.08 + 0.08 * (mass / 5.0), 0.9, 0.5); // Orange to red
            const sphereMat = new THREE.MeshPhongMaterial({
                color: color,
                emissive: color,
                emissiveIntensity: 0.2,
                shininess: 30
            });
            this.mesh = new THREE.Mesh(sphereGeometry, sphereMat);
            this.mesh.scale.setScalar(size);
            this.mesh.position.copy(pos);
            scene.add(this.mesh);

            // Trail line
            this.trailGeo = new THREE.BufferGeometry();
            this.trail = new TrailBuffer(TRAIL_LENGTH);
            this.trailAttribute = new THREE.BufferAttribute(this.trail.positions, 3).setUsage(THREE.DynamicDrawUsage);
            this.trailGeo.setAttribute('position', this.trailAttribute);
            this.trailGeo.setDrawRange(0, 0);
            this.trailMat = new THREE.LineBasicMaterial({
                color: color,
                transparent: true,
                opacity: 0.3,
                linewidth: 1
            });
            this.trailLine = new THREE.Line(this.trailGeo, this.trailMat);
            scene.add(this.trailLine);
            this.trailLine.frustumCulled = false;
            // Force arrow (created later)
            this.forceArrow = null;
        }

        // Update trajectory
        recordPosition() {
            this.trail.push(this.pos.x, this.pos.y, this.pos.z);
        }

        updateTrail() {
            this.trail.flush(this.trailGeo, this.trailAttribute);
        }

        updateForceArrow(show) {
            const magnitude = show ? this.force.length() : 0;
            if (magnitude < 1e-8) {
                if (this.forceArrow) this.forceArrow.visible = false;
                return;
            }
            const length = Math.min(magnitude * 0.3, MAX_FORCE_ARROW_LENGTH);
            arrowDirection.copy(this.force).divideScalar(magnitude);
            if (!this.forceArrow) {
                this.forceArrow = new THREE.ArrowHelper(arrowDirection, this.pos, length, 0xffcc00);
                scene.add(this.forceArrow);
            }
            this.forceArrow.visible = true;
            this.forceArrow.position.copy(this.pos);
            this.forceArrow.setDirection(arrowDirection);
            this.forceArrow.setLength(length, Math.min(0.25, length * 0.35), Math.min(0.15, length * 0.2));
        }

        dispose() {
            scene.remove(this.mesh, this.trailLine);
            this.mesh.material.dispose();
            this.trailGeo.dispose();
            this.trailMat.dispose();
            if (this.forceArrow) {
                scene.remove(this.forceArrow);
                // ArrowHelper geometries are shared across arrows.
                this.forceArrow.line.material.dispose();
                this.forceArrow.cone.material.dispose();
            }
        }
    }

    // --- Initialize System ---
    const displacement = new THREE.Vector3();
    const arrowDirection = new THREE.Vector3();
    const forceToggle = document.getElementById('show-forces');
    const stepDisplay = document.getElementById('step-counter');
    const energyDisplay = document.getElementById('energy-display');
    let accumulator = 0;
    let bodies = [];
    let stepCount = 0;
    let potential = 0;
    let isPaused = false;
    const pauseButton = document.getElementById('pause-btn');

    function initSystem() {
        // Remove old bodies
        bodies.forEach(b => b.dispose());
        bodies = [];

        // Sample positions in a 6 × 4 × 6 box and give them a small rotational velocity.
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
                const tangent = new THREE.Vector3().crossVectors(rotationAxis, pos).normalize();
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
        accumulator = 0;
        potential = gravity.computeForces(bodies, displacement);
        bodies.forEach(b => b.recordPosition());
        updateScene();
    }

    function updateScene() {
        for (const body of bodies) {
            body.mesh.position.copy(body.pos);
            body.updateTrail();
            body.updateForceArrow(forceToggle.checked);
        }
        stepDisplay.textContent = stepCount;
        energyDisplay.textContent = gravity.energy(bodies, potential).toFixed(2);
    }

    function advance(elapsed) {
        accumulator += elapsed;
        const previousStep = stepCount;
        while (accumulator >= DT) {
            potential = gravity.step(bodies, DT, displacement);
            for (const body of bodies) body.recordPosition();
            accumulator -= DT;
            stepCount++;
        }
        if (stepCount === previousStep) return false;
        updateScene();
        return true;
    }

    const loop = createDemoRenderLoop(controls, () => renderer.render(scene, camera), advance);

    pauseButton.addEventListener('click', () => {
        isPaused = !isPaused;
        pauseButton.textContent = isPaused ? pauseButton.dataset.resume : pauseButton.dataset.pause;
        pauseButton.setAttribute('aria-pressed', String(isPaused));
        loop.setRunning(!isPaused);
    });

    document.getElementById('reset-btn').addEventListener('click', () => {
        initSystem();
        loop.invalidate();
    });

    forceToggle.addEventListener('change', () => {
        for (const body of bodies) body.updateForceArrow(forceToggle.checked);
        loop.invalidate();
    });

    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.setSize(window.innerWidth, window.innerHeight, false);
        loop.invalidate();
    });

    initSystem();
    loop.setRunning(true);
})().catch(error => {
    console.error(error);
    document.getElementById('demo-error').hidden = false;
    for (const control of document.querySelectorAll('#controls button, #controls input')) {
        control.disabled = true;
    }
});
