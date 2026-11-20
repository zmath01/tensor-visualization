/* Render only when the view or simulation changes. OrbitControls keeps its damping. */
function createDemoRenderLoop(controls, draw, advance = () => false) {
    let frame = null;
    let dirty = true;
    let running = false;
    let lastTime;

    function schedule() {
        if (frame === null && !document.hidden) frame = requestAnimationFrame(tick);
    }

    function invalidate() {
        dirty = true;
        schedule();
    }

    function tick(time) {
        // Keep the frame marked pending while controls.update() can emit a change.
        const moved = controls.update();
        const elapsed = lastTime === undefined ? 0 : Math.min((time - lastTime) / 1000, 0.05);
        const advanced = running && advance(elapsed);
        if (dirty || moved || advanced) {
            dirty = false;
            draw();
        }
        lastTime = running ? time : undefined;
        frame = null;
        if (running || moved || dirty) schedule();
    }

    function setRunning(value) {
        running = value;
        lastTime = undefined;
        if (running) schedule();
    }

    controls.addEventListener('change', invalidate);
    document.addEventListener('visibilitychange', () => {
        lastTime = undefined;
        if (frame !== null) cancelAnimationFrame(frame);
        frame = null;
        if (!document.hidden) invalidate();
    });

    return {invalidate, setRunning};
}
