# Stress Tensor Visualization en

## 1. Why Are Normal Stresses Diagonal Elements and Shear Stresses Off-Diagonal Elements?

In continuum mechanics, the stress tensor $P$ (often denoted as $\sigma$) has the physical meaning of a **linear map**: it maps the **unit normal vector** $\vec{n}$ of a plane to the **stress vector** (i.e., traction vector) $\vec{P}_n$ acting on that plane.

Mathematically:
$$
\vec{P}_n = P \cdot \vec{n}
$$

In index notation (using the summation convention):
$$
(\vec{P}_n)_i = P_{ij} n_j
$$
where the first index $i$ of $P_{ij}$ indicates the **direction of the stress component**, and the second index $j$ indicates the **normal direction of the surface** on which it acts.

To understand this intuitively, let us analyze the three coordinate planes separately:

1. **Taking the plane with normal along the $x_1$-axis**, i.e., $\vec{n} = (1, 0, 0)$.
   Substituting into the formula gives:
   $$
   \vec{P}_n = P \cdot (1, 0, 0)^T = (P_{11}, P_{21}, P_{31}) = \vec{P}_1
   $$
   This vector $\vec{P}_1$ is the total stress acting on the $x_1$-face.

   - The component **along the normal direction** (i.e., the $x_1$ direction) is $P_{11}$. Since its direction coincides with the normal, $P_{11}$ is the **normal stress**.
   - The components **perpendicular to the normal direction** (i.e., the $x_2$ and $x_3$ directions) are $P_{21}$ and $P_{31}$. Because they act perpendicular to the normal, representing a "shearing" force on the face, $P_{21}$ and $P_{31}$ are **shear stresses**.

2. **Taking the plane with normal along the $x_2$-axis**, i.e., $\vec{n} = (0, 1, 0)$.
   Similarly, $\vec{P}_2 = (P_{12}, P_{22}, P_{32})$.
   - The normal component is $P_{22}$ (diagonal).
   - The shear components are $P_{12}$ and $P_{32}$ (off-diagonal).

3. **Taking the plane with normal along the $x_3$-axis**, i.e., $\vec{n} = (0, 0, 1)$.
   - The normal component is $P_{33}$ (diagonal).
   - The shear components are $P_{13}$ and $P_{23}$ (off-diagonal).

**Conclusion**: In the tensor matrix, elements with **identical subscripts** ($i = j$) represent forces whose direction aligns with the surface normal, thus describing **normal stresses**. Elements with **different subscripts** ($i \neq j$) represent forces whose direction is perpendicular to the surface normal, thus describing **shear stresses**.

---

## 2. Interactive 3D Visualization of the Second-Order Stress Tensor

**Visualization Features:**
1. **3D Infinitesimal Cube**: Displays the spatial position of the point under consideration.
2. **Three Colored Stress Vectors**: Red $\vec{P}_1$ (acting on the $x_1$-face), Green $\vec{P}_2$ (acting on the $x_2$-face), and Blue $\vec{P}_3$ (acting on the $x_3$-face). Each vector is shown with its components along the coordinate axes.
3. **Matrix Panel**: Dynamically highlights the diagonal entries (green/normal) and off-diagonal entries (orange/shear).
4. **Interactive Sliders**: Adjust any normal vector $\vec{n} = (n_1, n_2, n_3)$ to compute and display the resulting total stress vector $\vec{P}_n$ (yellow arrow) on that plane in real-time, along with its normal and shear component magnitudes.

[Open the interactive demo](stress-tensor-visualization-en.html)

---

### How to Use and Understand This Visualization:

1. **Matrix Panel**: At the top left, $P_{11}, P_{22}, P_{33}$ are clearly marked in green (Normal stress), while the rest are in orange (Shear stress).
2. **3D View**:
   - The **red/green/blue arrows** represent the total stress vectors $\vec{P}_1, \vec{P}_2, \vec{P}_3$ acting on the three coordinate faces. You can see that they not only have components along the coordinate axes (normal) but also point in other directions (shear).
   - The **yellow arrow** represents the total stress $\vec{P}_n$ corresponding to the custom normal vector $\vec{n}$ that you define using the sliders below.
3. **Interactive Verification**:
   - Try setting the sliders to $n=(1, 0, 0)$. The yellow arrow $\vec{P}_n$ will perfectly overlap with the red arrow $\vec{P}_1$. The panel on the right will display the normal component equal to $P_{11}$, and the shear component equal to $\sqrt{P_{21}^2 + P_{31}^2}$.
   - Try setting the sliders to $n=(0, 1, 0)$ or $n=(0, 0, 1)$ to verify the corresponding relationships for the other faces.

This visualization embodies the traction law $\vec{P}_n = P \cdot \vec{n}$ and intuitively reveals the physical essence of the diagonal versus off-diagonal elements.

---

### Notes:

1. **Slider Initial Values**: `n₁=1.0`, `n₂=0.0`, `n₃=0.0`, so the page loads with `n=(1,0,0)`.
2. **Slider Range**: Explicitly set to `min="-1" max="1" step="0.01"` to allow reaching `±1` precisely.
3. **Hint Added**: The bottom of the information panel displays "💡 Initially n=(1,0,0), Pₙ coincides with P₁...", guiding you to verify the theoretical relationship immediately.

You can now drag the slider to `(1,0,0)` (the default), observe the yellow arrow perfectly overlapping the red arrow, and confirm that the normal component equals `P₁₁` (in this case `3.000`) and the shear component equals `√(0.8²+0.4²) = √0.8 ≈ 0.894`. Similarly, slide to `(0,1,0)` or `(0,0,1)` to verify the other faces.

------

已将信息面板移至右侧，并做了适当宽度调整，避免遮挡 3D 视图。英文文本较长，现在面板位于右上角，不会覆盖左侧图形区域。

（核心改动为 `#info-panel` 的定位从 `left:20px` 改为 `right:20px; left:auto;`，并增加了 `max-width` 限制）

### 主要改动说明：
- **位置调整**：`#info-panel` 的 `left: 20px` 改为 `right: 20px; left: auto;`，将面板固定在右上角。
- **宽度限制**：增加 `max-width: 340px`，防止英文文本过长导致面板过宽而遮挡过多视图。
- **其余功能不变**：所有交互、矩阵高亮、滑块、3D 箭头均保持原样。

现在英文版面板位于右侧，不会遮挡左侧的 3D 立方体和应力箭头，可以顺畅地操作滑块并观察应力变化。
