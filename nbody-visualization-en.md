# N-body gravity visualization

[Open the demo](nbody-visualization-en.html) to pause, reset, or toggle force arrows. Trails show the last 300 physics steps.

The simulation uses softened gravity (ε = 0.2) and fixed-step velocity Verlet integration. The energy readout uses the matching softened potential. Orbiting the camera changes the view of the force vectors.

For a pair with displacement `r = xⱼ − xᵢ`, the force on body i is `G mᵢ mⱼ r / (|r|² + ε²)^(3/2)`. Body j receives the opposite force. The arrows show direction and scaled magnitude, with a length cap for readability. The system has no artificial walls, so unbound bodies can leave the initial view.

The force is a vector. Rotating the coordinates also rotates the force components by the same orthogonal matrix because the pair distance is invariant. Dragging the view illustrates this geometry. Reset generates a new configuration. Use the wheel to zoom and right-drag to pan.
