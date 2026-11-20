const assert = require('node:assert/strict');
const test = require('node:test');
const gravity = require('../gravity.js');
const stress = require('../stress.js');
const TrailBuffer = require('../trail.js');

class Vec {
    constructor(x = 0, y = 0, z = 0) { this.set(x, y, z); }
    set(x, y, z) { Object.assign(this, {x, y, z}); return this; }
    subVectors(a, b) { return this.set(a.x - b.x, a.y - b.y, a.z - b.z); }
    lengthSq() { return this.x ** 2 + this.y ** 2 + this.z ** 2; }
    multiplyScalar(k) { return this.set(this.x * k, this.y * k, this.z * k); }
    addScaledVector(a, k) { return this.set(this.x + a.x * k, this.y + a.y * k, this.z + a.z * k); }
    add(a) { return this.addScaledVector(a, 1); }
    sub(a) { return this.addScaledVector(a, -1); }
    distanceToSquared(a) { return (this.x - a.x) ** 2 + (this.y - a.y) ** 2 + (this.z - a.z) ** 2; }
}
const body = (pos, vel, mass) => ({pos: new Vec(...pos), vel: new Vec(...vel), force: new Vec(), mass});
function near(actual, expected, tolerance = 1e-12) {
    assert.ok(Math.abs(actual - expected) <= tolerance, 'expected ' + expected + ', received ' + actual);
}
const dot = (a, b) => a.reduce((sum, value, i) => sum + value * b[i], 0);
const checkVector = (actual, expected) => actual.forEach((value, i) => near(value, expected[i]));

test('traction uses columns on coordinate faces and projects correctly on an oblique plane', () => {
    const P = stress.example;
    for (let j = 0; j < 3; j++) {
        const n = [0, 0, 0];
        n[j] = 4;
        const result = stress.decompose(P, n);
        checkVector(result.traction, P.map(row => row[j]));
        near(result.normalStress, P[j][j]);
        near(dot(result.normal, result.shear), 0);
    }
    const result = stress.decompose(P, [1, 1, 0]);
    near(result.normalStress, 3.55);
    near(result.shearMagnitude, Math.sqrt(0.9075));
    const reversed = stress.decompose(P, [-1, -1, 0]);
    checkVector(reversed.traction, result.traction.map(x => -x));
    near(reversed.normalStress, result.normalStress);
    near(reversed.shearMagnitude, result.shearMagnitude);
    assert.equal(stress.decompose(P, [0, 0, 0]), null);
});

test('diagonal stress can shear an oblique plane and compression remains signed', () => {
    const P = [[-3, 0, 0], [0, -1, 0], [0, 0, -1]];
    const oblique = stress.decompose(P, [1, 1, 0]);
    near(oblique.normalStress, -2);
    near(oblique.shearMagnitude, 1);
    near(stress.decompose(P, [1, 0, 0]).shearMagnitude, 0);
});

test('stress decomposition commutes with an orthogonal change including reflection', () => {
    const c = Math.cos(0.713), s = Math.sin(0.713);
    const Q = [[c, -s, 0], [s, c, 0], [0, 0, -1]];
    const apply = v => Q.map(row => dot(row, v));
    const P = stress.example;
    const transformed = Q.map(row => Q.map(other => dot(row, P.map(p => dot(p, other)))));
    const result = stress.decompose(P, [2, -1, 0.7]);
    const rotated = stress.decompose(transformed, apply(result.normal));
    checkVector(rotated.traction, apply(result.traction));
    checkVector(rotated.shear, apply(result.shear));
    near(rotated.normalStress, result.normalStress);
    near(rotated.shearMagnitude, result.shearMagnitude);
});

test('softened force equals the negative gradient of the displayed potential', () => {
    const bodies = [body([1.2, 0.6, 0.2], [0, 0, 0], 2), body([1, 0.7, 0.3], [0, 0, 0], 3)];
    const displacement = new Vec();
    const potential = gravity.computeForces(bodies, displacement);
    near(gravity.energy(bodies, potential), gravity.energy(bodies));
    const estimateStep = 1e-6;
    for (const axis of ['x', 'y', 'z']) {
        const initial = bodies[0].pos[axis];
        bodies[0].pos[axis] = initial + estimateStep;
        const plus = gravity.energy(bodies);
        bodies[0].pos[axis] = initial - estimateStep;
        const minus = gravity.energy(bodies);
        bodies[0].pos[axis] = initial;
        near(bodies[0].force[axis], (minus - plus) / (2 * estimateStep), 3e-8);
        near(bodies[0].force[axis] + bodies[1].force[axis], 0);
    }
    const transformed = bodies.map(b => body([-b.pos.y + 5, b.pos.x - 3, -b.pos.z], [0, 0, 0], b.mass));
    near(gravity.computeForces(transformed, displacement), potential);
    for (let i = 0; i < bodies.length; i++) {
        const f = bodies[i].force, rotated = transformed[i].force;
        checkVector([rotated.x, rotated.y, rotated.z], [-f.y, f.x, -f.z]);
    }
    bodies[0].pos = bodies[1].pos;
    assert.ok(Number.isFinite(gravity.computeForces(bodies, displacement)));
    near(bodies[0].force.lengthSq(), 0);
});

test('velocity Verlet keeps a softened circular orbit bounded over 18,000 fixed steps', () => {
    const speed = Math.sqrt(2 * gravity.G / (4 + gravity.softeningSquared) ** 1.5);
    const bodies = [-1, 1].map(sign => body([sign, 0, 0], [0, sign * speed, 0], 1));
    const displacement = new Vec();
    const initialEnergy = gravity.energy(bodies, gravity.computeForces(bodies, displacement));
    let maxDrift = 0;
    for (let i = 0; i < 18000; i++) {
        const potential = gravity.step(bodies, 1 / 180, displacement);
        maxDrift = Math.max(maxDrift, Math.abs((gravity.energy(bodies, potential) - initialEnergy) / initialEnergy));
    }
    assert.ok(maxDrift < 1e-9, String(maxDrift));
    for (const axis of ['x', 'y', 'z']) near(bodies[0].vel[axis] + bodies[1].vel[axis], 0);
    console.log('Peak relative energy drift in this controlled orbit:', maxDrift);
});

test('trail retains the most recent samples in order and uploads wraparound offsets', () => {
    const trail = new TrailBuffer(4);
    const gpu = new Float32Array(trail.positions.length);
    const ranges = [];
    const attribute = {
        clearUpdateRanges() { ranges.length = 0; },
        addUpdateRange(start, count) { ranges.push({start, count}); },
    };
    let drawWindow;
    const geometry = {setDrawRange(start, count) { drawWindow = [start * 3, (start + count) * 3]; }};
    for (const batch of [[1, 2, 3], [4, 5], [6, 7, 8, 9, 10, 11]]) {
        for (const x of batch) trail.push(x, -x, 2 * x);
        trail.flush(geometry, attribute);
        for (const {start, count} of ranges) gpu.set(trail.positions.subarray(start, start + count), start);
        const last = batch.at(-1);
        const expected = Array.from({length: Math.min(last, 4)}, (_, i) => Math.max(1, last - 3) + i)
            .flatMap(x => [x, -x, 2 * x]);
        assert.deepEqual([...gpu.slice(...drawWindow)], expected);
    }
});
