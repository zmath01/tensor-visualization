/* Cauchy traction in an orthonormal basis, with P[row][column]. */
(function (root) {
    'use strict';

    const example = Object.freeze([
        Object.freeze([3, 0.8, 0.4]),
        Object.freeze([0.8, 2.5, 0.9]),
        Object.freeze([0.4, 0.9, 2]),
    ]);

    function decompose(matrix, direction) {
        const length = Math.hypot(...direction);
        if (!length || !Number.isFinite(length)) return null;
        const normal = direction.map(component => component / length);
        const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
        const traction = matrix.map(row => dot(row, normal));
        const normalStress = dot(normal, traction);
        const normalPart = normal.map(component => component * normalStress);
        const shear = traction.map((component, i) => component - normalPart[i]);
        return {normal, traction, normalStress, normalPart, shear, shearMagnitude: Math.hypot(...shear)};
    }

    const stress = {example, decompose};
    if (typeof module === 'object' && module.exports) module.exports = stress;
    else root.stress = stress;
})(globalThis);
