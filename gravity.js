/* Softened pair gravity and velocity Verlet. Vectors use the Three.js Vector3 API. */
(function (root) {
    'use strict';

    const G = 0.5;
    const softeningSquared = 0.2 ** 2;

    function computeForces(bodies, displacement) {
        let potential = 0;
        for (const body of bodies) body.force.set(0, 0, 0);
        for (let i = 0; i < bodies.length; i++) {
            const a = bodies[i];
            for (let j = i + 1; j < bodies.length; j++) {
                const b = bodies[j];
                displacement.subVectors(b.pos, a.pos);
                const r2 = displacement.lengthSq() + softeningSquared;
                const pairPotential = -G * a.mass * b.mass / Math.sqrt(r2);
                potential += pairPotential;
                displacement.multiplyScalar(-pairPotential / r2);
                a.force.add(displacement);
                b.force.sub(displacement);
            }
        }
        return potential;
    }

    function step(bodies, dt, displacement) {
        for (const body of bodies) {
            body.vel.addScaledVector(body.force, dt / (2 * body.mass));
            body.pos.addScaledVector(body.vel, dt);
        }
        const potential = computeForces(bodies, displacement);
        for (const body of bodies) {
            body.vel.addScaledVector(body.force, dt / (2 * body.mass));
        }
        return potential;
    }

    function energy(bodies, potential) {
        let total = potential ?? 0;
        for (let i = 0; i < bodies.length; i++) {
            const a = bodies[i];
            total += 0.5 * a.mass * a.vel.lengthSq();
            if (potential !== undefined) continue;
            for (let j = i + 1; j < bodies.length; j++) {
                const b = bodies[j];
                total -= G * a.mass * b.mass /
                    Math.sqrt(a.pos.distanceToSquared(b.pos) + softeningSquared);
            }
        }
        return total;
    }

    const gravity = {G, softeningSquared, computeForces, step, energy};
    if (typeof module === 'object' && module.exports) module.exports = gravity;
    else root.gravity = gravity;
})(globalThis);
