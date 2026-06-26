## Tensors

### Chapter 1: Tensor Analysis and Its Physical Significance

#### 1.1 Concepts and Background

##### 1.1.1 Motivation and Background

Newton's second law:

$$m \vec{a} = \vec{F}$$【1†L4】

In an orthogonal coordinate system $\{x_1, x_2, x_3\}$:

$$m \frac{d^2 x_i}{dt^2} = F_i, \quad i = 1, 2, 3$$【1†L8-L9】

In another orthogonal coordinate system $\{\tilde{x}_1, \tilde{x}_2, \tilde{x}_3\}$, a universal law should retain the same form:

$$m \frac{d^2 \tilde{x}_i}{dt^2} = \tilde{F}_i, \quad i = 1, 2, 3$$【1†L15-L16】

Coordinate transformation:

$$\tilde{x}_i = \sum_{j=1}^3 e_{ij} x_j + b_i$$【1†L20】

where $A = (e_{ij})$ is an orthogonal matrix, and $\tilde{b} = (b_1, b_2, b_3)$ is a constant vector【1†L20-L21】.

Transformation rule for acceleration:

$$\tilde{a}_i = \sum_{j=1}^3 e_{ij} a_j$$【2†L7】

Transformation rule for force:

$$\tilde{F}_i = \sum_{j=1}^3 e_{ij} F_j$$【2†L17】

---

##### 1.1.2 Descartes Tensors

Orthogonal transformation:

$$\tilde{e}_i = a_{ij} e_j \quad \text{or} \quad \tilde{x}_i = a_{ij} x_j, \quad 1 \leq i \leq n$$【3†L13-L14】

where the coefficient matrix $A = (a_{ij})$ is an $n \times n$ orthogonal matrix with $\det A = 1$【3†L16】.

Inverse transformation:

$$e_i = a_{ij} \tilde{e}_j \quad \text{or} \quad x_i = a_{ji} \tilde{x}_j, \quad 1 \leq i \leq n$$【3†L18】

**Definition 1.3**: For an $n$-dimensional $k$-th order tensor $T = (T_{j_1 \cdots j_k})$, the transformation law under an orthogonal transformation is:

$$\tilde{T}_{j_1 \cdots j_k} = a_{j_1 i_1} \cdots a_{j_k i_k} T_{i_1 \cdots i_k}$$【4†L3】

Matrix form of the transformation for a second-order tensor:

$$(\tilde{T}_{ij}) = A (T_{ij}) A^T$$【4†L19】

Transformation of a first-order tensor (vector):

$$\tilde{r}_j = a_{ji} r_i$$【4†L12】

Tensor product: $T = \{ A_{i_1} \cdots A_{i_k} \}$ forms a $k$-th order tensor, denoted as $T = A \otimes \cdots \otimes A$【4†L24-L27】.

---

##### 1.1.3 Equivalent Definition of Tensors via $k$-linear Functions

A linear function $F: R^n \to R^1$ can be represented by the Riesz representation theorem as:

$$F(x) = f \cdot x = f_1 x_1 + \cdots + f_n x_n$$【5†L23-L24】

A bilinear function $G: R^n \times R^n \to R^1$ corresponds to a matrix:

$$g = \begin{pmatrix} g_{11} & \cdots & g_{1n} \\ \vdots & \ddots & \vdots \\ g_{n1} & \cdots & g_{nn} \end{pmatrix}, \quad g_{ij} = G(e_i, e_j)$$【6†L3-L4】

$$G(x, y) = (x_1 \cdots x_n) \begin{pmatrix} g_{11} & \cdots & g_{1n} \\ \vdots & \ddots & \vdots \\ g_{n1} & \cdots & g_{nn} \end{pmatrix} \begin{pmatrix} y_1 \\ \vdots \\ y_n \end{pmatrix}$$【6†L6-L8】

**Definition 1.6**: A $k$-linear function $F: R^n \times \cdots \times R^n \to R^1$ on $R^n$ is equivalently called an $n$-dimensional $k$-th order tensor【6†L23-L25】.

---

##### 1.1.4 Examples of Second-Order Tensors in Physics

**1. Moment of Inertia Tensor**

Angular velocity $\vec{\omega} = (\omega_1, \omega_2, \omega_3)$【7†L9】.

Velocity $\vec{v}(x) = \vec{\omega} \times \vec{r}$【7†L13】.

Angular momentum:

$$\vec{L} = \int_{\Omega} \rho(x) \, \vec{r} \times \vec{v}(x) \, dx$$【7†L16】

Relation between angular momentum and angular velocity:

$$L_i = \sum_{j=1}^3 I_{ij} \omega_j, \quad i = 1, 2, 3$$【7†L21】

where $I = \{I_{ij}\}$ is the moment of inertia tensor【7†L23-L24】.

$$\vec{r} \times (\vec{\omega} \times \vec{r}) = |\vec{r}|^2 \vec{\omega} - (\vec{r} \cdot \vec{\omega}) \vec{r}$$【7†L28】

$$\vec{L} = \int_{\Omega} \rho(x) \left[ |\vec{r}|^2 \vec{\omega} - (\vec{r} \cdot \vec{\omega}) \vec{r} \right] d\omega$$【8†L2】

$$I_{ij} = \int_{\Omega} \rho(x) \left( x_k x_k \delta_{ij} - x_i x_j \right) d\omega$$【8†L5-L6】

**2. Stress Tensor**

$\vec{P}_n$ is the stress at point $x$ in the direction $\vec{n}$【8†L15】.

$$\vec{P}_n = n_1 \vec{P}_1 + n_2 \vec{P}_2 + n_3 \vec{P}_3$$【8†L25】

Stress tensor:

$$P = \begin{pmatrix} P_{11} & P_{12} & P_{13} \\ P_{21} & P_{22} & P_{23} \\ P_{31} & P_{32} & P_{33} \end{pmatrix}$$【8†L29-L31】

---

##### 1.1.5 Tensor Invariants and Covariance of Laws

First-order ordinary differential equation:

$$\frac{dx}{dt} = g(x) x$$【9†L7】

Covariance requires $g(\tilde{x}) = g(Ax) = g(x)$【9†L15】.

**Definition 1.8**: A tensor invariant $g = g(T_1, \cdots, T_m)$ satisfies under coordinate transformation $\tilde{x} = Ax$:

$$g(T_1, \cdots, T_m) = g(\tilde{T}_1, \cdots, \tilde{T}_m)$$【9†L20-L21】

**Example 1.9**: The fundamental invariant for a first-order tensor $T = \{T_1, \cdots, T_n\}$ is:

$$|T| = \sqrt{T_1^2 + \cdots + T_n^2}$$【9†L26】

**Example 1.10**: For two first-order tensors $T$ and $S$, the fundamental invariants are:

$$|T|, \quad |S|, \quad T \cdot S = T_i S_i$$【10†L3】

General form:

$$g(T, S) = f(|T|, |S|, T \cdot S)$$【10†L5】

**Example 1.11**: $N$-body equations of motion:

$$m_k \ddot{x}^k = F^k(x^1, \cdots, x^N), \quad 1 \leq k \leq N$$【10†L18】

$$F^k = \sum_{j \neq k} \frac{G m_j m_k}{|x^j - x^k|^3} (x^j - x^k)$$【10†L21-L22】

Under orthogonal transformation: $\tilde{x}^k = A x^k$【10†L25】.

---

**Formula at the beginning of file `field_tensor_11.png` (suspected typographical error)**:

$$\frac{G m_j m_k}{|x^j - x^k|^3} = \frac{G m_j m_k}{|x^j|^2 + |x^k|^2 - 2x^j \cdot x^k \, |x^j|^3 / 2}$$

> **Note**: In this formula, the second term in the denominator, $|x^j|^3/2$, has inconsistent dimensions with $|x^j|^2$ (length$^3$ vs length$^2$). It is conjectured to be a typo; the correct form should be $|x^j - x^k|^3 = (|x^j|^2 + |x^k|^2 - 2x^j \cdot x^k)^{3/2}$.

---

## Explanation of Key Mathematical Symbols (with Concrete Examples)

### 1. Einstein Summation Convention

**Symbol**: $a_{ij} b_j$ denotes $\sum_{j=1}^n a_{ij} b_j$.

**Example**: In three dimensions, $T_i = A_{ij} B_j$ ($i=1,2,3$) expands to:
- $T_1 = A_{11}B_1 + A_{12}B_2 + A_{13}B_3$
- $T_2 = A_{21}B_1 + A_{22}B_2 + A_{23}B_3$
- $T_3 = A_{31}B_1 + A_{32}B_2 + A_{33}B_3$

This is essentially matrix multiplication $(T = A B)$【3†L13-L14】.

---

### 2. Orthogonal Matrix $A = (a_{ij})$

**Symbol**: $A$ is an $n \times n$ matrix satisfying $A A^T = A^T A = I$ and $\det A = 1$【3†L16】.

**Example**: Two-dimensional rotation matrix

$$A = \begin{pmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{pmatrix}$$

For $\theta = 90^\circ$, $A = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$, which maps vector $(1,0)$ to $(0,1)$.

---

### 3. Tensor Transformation Law

**Symbol**: $\tilde{T}_{j_1 \cdots j_k} = a_{j_1 i_1} \cdots a_{j_k i_k} T_{i_1 \cdots i_k}$【4†L3】

**Example (second-order tensor)**: In two dimensions, a second-order tensor $T = \begin{pmatrix} T_{11} & T_{12} \\ T_{21} & T_{22} \end{pmatrix}$ under a $90^\circ$ rotation transforms as:

$$A = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}, \quad \tilde{T} = A T A^T = \begin{pmatrix} T_{22} & -T_{21} \\ -T_{12} & T_{11} \end{pmatrix}$$

---

### 4. Kronecker Delta $\delta_{ij}$

**Symbol**: $\delta_{ij} = \begin{cases} 1, & i = j \\ 0, & i \neq j \end{cases}$【8†L6】

**Example**: In three dimensions, $\delta_{ij}$ corresponds to the identity matrix:

$$\delta = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{pmatrix}$$

---

### 5. Tensor Product $\otimes$

**Symbol**: $(S \otimes T)_{i_1 \cdots i_k j_1 \cdots j_m} = S_{i_1 \cdots i_k} T_{j_1 \cdots j_m}$【1†L31-L33】

**Example**: Tensor product of two vectors $A = (A_1, A_2)$ and $B = (B_1, B_2)$:

$$A \otimes B = \begin{pmatrix} A_1 B_1 & A_1 B_2 \\ A_2 B_1 & A_2 B_2 \end{pmatrix}$$【1†L39-L46】

---

### 6. Tensor Invariants

**Symbol**: $|T| = \sqrt{T_1^2 + \cdots + T_n^2}$【9†L26】

**Example**: In three dimensions, the magnitude of a force vector $\vec{F} = (F_1, F_2, F_3)$ is $|\vec{F}| = \sqrt{F_1^2 + F_2^2 + F_3^2}$, which is invariant under coordinate rotations.

The inner product of two vectors $T \cdot S = T_i S_i = T_1 S_1 + T_2 S_2 + T_3 S_3$ is also invariant【10†L3】.

---

## Visualization Suggestions

### 1. Vector Transformation under Coordinate Rotation (2D)

**Purpose**: To visually demonstrate the behavior of a first-order tensor (vector) under an orthogonal transformation.

**Visualization approach**:
- Draw the $x$-$y$ plane showing the original coordinate system and a new system rotated by $45^\circ$.
- Plot a vector $\vec{r} = (2, 1)$ in the original coordinate system.
- Compute and display its components in the new system: $\tilde{r}_1 = r_1 \cos\theta + r_2 \sin\theta$, $\tilde{r}_2 = -r_1 \sin\theta + r_2 \cos\theta$.
- Use arrows and coordinate grids to show component changes, verifying the transformation law $\tilde{r}_j = a_{ji} r_i$【4†L12】.

**Recommended tools**: Python Matplotlib or JavaScript D3.js.

---

### 2. Matrix Representation of a Second-Order Tensor (Stress Tensor)

**Purpose**: To intuitively illustrate how the stress tensor describes the stress state at a point【8†L15-L31】.

**Visualization approach**:
- Draw an infinitesimal cube with arrows on three coordinate faces representing the stress vectors $\vec{P}_1, \vec{P}_2, \vec{P}_3$.
- Decompose each stress vector into three components, corresponding to each column of the matrix.
- Show normal stresses (diagonal elements $P_{11}, P_{22}, P_{33}$) and shear stresses (off-diagonal elements).
- Add interactivity to change the normal direction $\vec{n}$ and dynamically compute and display $\vec{P}_n = n_1 \vec{P}_1 + n_2 \vec{P}_2 + n_3 \vec{P}_3$【8†L25】.

**Recommended tools**: Python Mayavi or Three.js 3D visualization.

---

### 3. $N$-Body Gravitational Problem

**Purpose**: To demonstrate the tensor structure of gravitational interactions in the $N$-body equations of motion【10†L18-L22】.

**Visualization approach**:
- Display multiple point masses in 3D space using different colors and sizes to represent mass.
- For each mass, draw an arrow showing the resultant gravitational force (vector sum of forces from all other masses).
- Animate the system to show the trajectories of the masses over time.
- When rotating the coordinate system, all position vectors and force vectors transform simultaneously, verifying covariance.

**Recommended tools**: Python Matplotlib animation or WebGL.

---

## Summary

The provided text systematically introduces the core concepts of tensors:

1. **Motivation**: The covariance of physical laws requires the use of tensors【2†L20-L21】【3†L5-L8】.
2. **Descartes Tensors**: Multi-component objects transforming according to specific rules under orthogonal transformations【4†L3】.
3. **Equivalent Definition**: Tensors are equivalent to multilinear functions【6†L23-L25】.
4. **Physical Examples**: Moment of inertia tensor【7†L21-L24】 and stress tensor【8†L29-L31】.
5. **Invariants**: Scalar functions that remain unchanged under coordinate transformations, such as the norm and inner product of vectors【9†L26】【10†L3】.

These concepts form the mathematical foundation of modern physics, from classical mechanics to general relativity.