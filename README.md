# Tensor Visualization

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

Interactive 3D visualizations of tensors and their physical applications, built with [Three.js](https://threejs.org/).

## Live Demos

| Visualization | English | Chinese |
|---|---|---|
| **Stress Tensor** - Explore the second-order stress tensor. Rotate the view, drag sliders to adjust the plane normal, and see the traction vector update in real time. | [stress-tensor-visualization-en-fix.html](./stress-tensor-visualization-en-fix.html) | [stress-tensor-visualization-zh.html](./stress-tensor-visualization-zh.html) |
| **N-Body Gravity** - Simulate gravitational interactions between multiple particles. Yellow arrows show the net softened gravitational force on each body. | [nbody-visualization-en.html](./nbody-visualization-en.html) | [nbody-visualization-zh.html](./nbody-visualization-zh.html) |

### Direct Links (GitHub Pages)

- [Stress Tensor (EN)](https://zmath01.github.io/tensor-visualization/stress-tensor-visualization-en-fix.html)
- [N-Body Gravity (EN)](https://zmath01.github.io/tensor-visualization/nbody-visualization-en.html)

## Articles

| Topic | English | 中文 |
|---|---|---|
| Cartesian tensors, inertia, and covariance | [Tensor notes](tensor-en.md) | [张量笔记](tensor-zh.md) |
| Cauchy traction and the normal/shear split | [Stress formulas](stress-tensor-visualization-en.md) | [应力公式](stress-tensor-visualization-zh.md) |
| Softened forces, energy, and integration | [Gravity model](nbody-visualization-en.md) | [引力模型](nbody-visualization-zh.md) |

## Features

- **Stress Tensor**: Interactive 3D visualization of Cauchy stress tensor with real-time traction, signed normal stress and shear magnitude
- **N-Body Gravity**: Particle simulation with softened pair forces, trajectory trails, and a consistent energy readout

## Usage

Open any HTML demo in a browser with WebGL and import-map support. The demos load Three.js from a CDN and require no build step.

To run locally:

```bash
git clone https://github.com/zmath01/tensor-visualization.git
cd tensor-visualization
# Open a file in your browser (macOS)
open stress-tensor-visualization-en-fix.html
# or on Linux
xdg-open stress-tensor-visualization-en-fix.html
```

## Tests

Run the numerical and trail-buffer regressions with Node.js 20 or later.

```bash
node --test tests/physics.test.cjs
```

## Deployment

This repository is configured for automatic deployment to GitHub Pages via GitHub Actions. Every push to the `main` branch triggers a workflow that deploys the static files.

## License

[MIT](LICENSE)
