# N-body gravity visualization

[Open the demo](https://zmath01.github.io/tensor-visualization/nbody-visualization-en.html) to pause, reset, toggle force arrows, or orbit the camera. The yellow arrows show each body’s current net force. Arrow lengths are scaled and capped for readability. Sphere sizes encode mass visually. The model evolves softened point masses, with no collisions, merging, or reflecting walls.

## Force and energy

For $r_{ij}=x_j-x_i$, the force on $i$ due to $j$ and its pair potential energy are

$$
F_{i\gets j}=\frac{G m_i m_j r_{ij}}{(\|r_{ij}\|^2+\varepsilon^2)^{3/2}},
\qquad
U_{ij}=-\frac{Gm_im_j}{\sqrt{\|r_{ij}\|^2+\varepsilon^2}}.
$$

This is Plummer softening. It gives a finite potential and a zero pair force when the positions coincide. For separations much larger than $\varepsilon$, the force approaches the Newtonian inverse-square law. The demo uses $G=0.5$ and $\varepsilon=0.2$ in simulation units. The displayed energy is $\sum_i m_i\|v_i\|^2/2+\sum_{i<j}U_{ij}$, with each pair counted once. [Dehnen, *Towards optimal softening in three-dimensional N-body codes*](https://doi.org/10.1046/j.1365-8711.2001.04237.x)

The pair forces are equal and opposite and point along the separation. The continuous model conserves energy, total linear momentum, and total angular momentum. The demo advances with velocity Verlet at a fixed step of $1/180$ simulation time units. At each step it updates velocities by a half step, moves the positions, evaluates the new forces and potential together, then completes the velocity update. The numerical energy can vary, especially during close encounters. Trails show up to 300 sampled positions.

A rotation or reflection multiplies all relative position vectors and forces by the same orthogonal matrix, preserving distances. Orbiting the camera changes their screen projections. Reset samples a new configuration. Unbound bodies may leave the initial view.
