/* Shared English and Chinese Cauchy stress demo. */
(async function () {
    const [THREE, {OrbitControls}, {CSS2DRenderer, CSS2DObject}] = await Promise.all([
        import('three'),
        import('three/addons/controls/OrbitControls.js'),
        import('three/addons/renderers/CSS2DRenderer.js'),
    ]);

    const viewport = document.getElementById('stress-view');
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x10121d);
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 50);
    camera.position.set(5.7, 4.5, 6);
    const renderer = new THREE.WebGLRenderer({antialias: true});
    const labels = new CSS2DRenderer();
    labels.domElement.className = 'scene-labels';
    viewport.append(renderer.domElement, labels.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.1;
    controls.minDistance = 2;
    controls.maxDistance = 24;

    const loop = createDemoRenderLoop(controls, () => {
        renderer.render(scene, camera);
        labels.render(scene, camera);
    });

    const cubeHalf = 0.9;
    const scale = 0.7;
    const origin = new THREE.Vector3();
    const axis = new THREE.Vector3(1, 0, 0);
    const vector = new THREE.Vector3();
    const geometry = new THREE.BoxGeometry(cubeHalf * 2, cubeHalf * 2, cubeHalf * 2);
    const cube = new THREE.Mesh(geometry, new THREE.MeshBasicMaterial({
        color: 0x4584bb,
        transparent: true,
        opacity: 0.12,
        depthWrite: false,
    }));
    scene.add(cube, new THREE.LineSegments(new THREE.EdgesGeometry(geometry),
        new THREE.LineBasicMaterial({color: 0x8cbbe1})));

    const disk = new THREE.Mesh(new THREE.CircleGeometry(cubeHalf, 48),
        new THREE.MeshBasicMaterial({
            color: 0x70a7ff,
            transparent: true,
            opacity: 0.28,
            side: THREE.DoubleSide,
            depthWrite: false,
        }));
    scene.add(disk);

    function makeArrow(color, text) {
        const arrow = new THREE.ArrowHelper(axis, origin, 1, color);
        const element = document.createElement('span');
        element.className = 'vector-label';
        element.textContent = text;
        element.style.color = new THREE.Color(color).getStyle();
        const label = new CSS2DObject(element);
        scene.add(arrow, label);
        return {arrow, label};
    }

    function showArrow(item, anchor, components, lengthScale) {
        vector.fromArray(components);
        const length = vector.length();
        const visible = length > 1e-10;
        item.arrow.visible = item.label.visible = visible;
        if (!visible) return;
        item.arrow.position.copy(anchor);
        item.arrow.setDirection(vector.divideScalar(length));
        const scaledLength = length * lengthScale;
        item.arrow.setLength(scaledLength, Math.min(0.18, scaledLength * 0.45), Math.min(0.13, scaledLength * 0.3));
        item.label.position.copy(anchor).addScaledVector(vector, scaledLength + 0.17);
    }

    const matrix = stress.example;
    document.querySelectorAll('.matrix-cell').forEach((cell, i) => {
        cell.querySelector('strong').textContent = matrix[Math.floor(i / 3)][i % 3].toFixed(1);
    });
    const faceColors = [0xff7777, 0x7dffb3, 0x88baff];
    for (let j = 0; j < 3; j++) {
        const anchor = new THREE.Vector3().setComponent(j, cubeHalf);
        showArrow(makeArrow(faceColors[j], ['P₁', 'P₂', 'P₃'][j]), anchor, matrix.map(row => row[j]), scale);
    }

    const normal = makeArrow(0xffffff, 'n');
    const traction = makeArrow(0xffd35f, 'Pₙ');
    const normalPart = makeArrow(0x70f2d4, 'σₙ n');
    const shear = makeArrow(0xf9a5ef, 'τ');
    const normalOffset = new THREE.Vector3();
    const positiveZ = new THREE.Vector3(0, 0, 1);
    const sliders = [1, 2, 3].map(i => document.getElementById('n' + i));
    const sliderValues = [1, 2, 3].map(i => document.getElementById('n' + i + '-val'));
    const fields = ['disp-n1', 'disp-n2', 'disp-n3', 'disp-pn1', 'disp-pn2', 'disp-pn3',
        'disp-normal', 'disp-shear'].map(id => document.getElementById(id));
    const normalStatus = document.getElementById('normal-status');
    const partsToggle = document.getElementById('show-components');

    function update() {
        const direction = sliders.map(slider => Number(slider.value));
        direction.forEach((value, i) => { sliderValues[i].textContent = value.toFixed(2); });
        const result = stress.decompose(matrix, direction);
        normalStatus.hidden = Boolean(result);
        disk.visible = Boolean(result);
        if (result) {
            const values = [...result.normal, ...result.traction, result.normalStress, result.shearMagnitude];
            fields.forEach((field, i) => {
                field.textContent = (Math.abs(values[i]) < 0.0005 ? 0 : values[i]).toFixed(3);
            });
            disk.quaternion.setFromUnitVectors(positiveZ, vector.fromArray(result.normal));
            showArrow(normal, origin, result.normal, 0.95);
            showArrow(traction, origin, result.traction, scale);
            if (partsToggle.checked) {
                showArrow(normalPart, origin, result.normalPart, scale);
                normalOffset.fromArray(result.normalPart).multiplyScalar(scale);
                showArrow(shear, normalOffset, result.shear, scale);
            }
        } else {
            for (const field of fields) field.textContent = '—';
            for (const item of [normal, traction]) item.arrow.visible = item.label.visible = false;
        }
        if (!result || !partsToggle.checked) {
            for (const item of [normalPart, shear]) item.arrow.visible = item.label.visible = false;
        }
        loop.invalidate();
    }

    for (const slider of sliders) slider.addEventListener('input', update);
    partsToggle.addEventListener('change', update);

    function resize() {
        const {clientWidth: width, clientHeight: height} = viewport;
        if (!width || !height) return;
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.setSize(width, height, false);
        labels.setSize(width, height);
        loop.invalidate();
    }

    new ResizeObserver(resize).observe(viewport);
    window.addEventListener('resize', resize);
    controls.update();
    resize();
    update();
})().catch(error => {
    console.error(error);
    document.getElementById('demo-error').hidden = false;
    for (const control of document.querySelectorAll('#info-panel input')) control.disabled = true;
});
