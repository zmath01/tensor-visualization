# Cauchy stress visualization

## Traction on a plane

At a material point, the Cauchy stress tensor $P$ maps the unit normal $n$ of an oriented plane to a traction vector $t$:

$$
t(n)=Pn,\qquad t_i(n)=\sum_j P_{ij}n_j.
$$

Traction is force per unit current area, with units of pressure. In the convention used here, the first index gives the traction component and the second gives the face normal. The traction on the positive coordinate face with unit normal $e_j$ is the $j$-th column $P_j=Pe_j$. The opposite face has traction $t(-e_j)=-P_j$ at the same point. Angular momentum balance gives $P=P^T$ in classical continua without body couples or couple stresses. [Bower, Forces in Solids and Equations of Motion](https://solidmechanics.org/Text/Chapter2_4/Chapter2_4.htm)

## Normal and shear stress

The signed normal stress $\sigma_n$ and the tangential traction $\tau$ on the chosen plane are

$$
\sigma_n=n\cdot t=n^T Pn,\qquad
t_{\mathrm{normal}}=\sigma_n n,\qquad
\tau=t-\sigma_n n,\qquad
n\cdot\tau=0.
$$

With tension taken as positive, $\sigma_n<0$ indicates compression. The shear magnitude is $\|\tau\|$. Reversing the normal reverses $t$, $t_{\mathrm{normal}}$, and $\tau$, while $\sigma_n$ and $\|\tau\|$ retain their values.

On the face normal to $e_1$, $P_{11}$ is the normal stress and $P_{21},P_{31}$ are shear components. The same column-wise rule applies to the other coordinate faces. On an oblique plane the split depends on $n$. For instance, $P=\operatorname{diag}(3,1,1)$ with $n=(1,1,0)^T/\sqrt 2$ gives $\sigma_n=2$ and $\|\tau\|=1$. A normal aligned with an eigenvector of $P$ gives zero shear.

## Interactive example

[Open the demo](https://zmath01.github.io/tensor-visualization/stress-tensor-visualization-en-fix.html)

The colored arrows start on the three positive coordinate faces and show the columns of the symmetric example matrix. The white arrow and blue disk mark the selected unit normal and its plane through the center. The yellow arrow shows that plane’s traction. Enable the component arrows to see $\sigma_n n$ and $\tau$ drawn head to tail.

$$
P=\begin{pmatrix}
3.0&0.8&0.4\\
0.8&2.5&0.9\\
0.4&0.9&2.0
\end{pmatrix}.
$$

The values are illustrative stress units. For $n=e_1$, $t=(3,0.8,0.4)^T$, $\sigma_n=3$, and $\|\tau\|=\sqrt{0.8^2+0.4^2}\approx 0.894$. Try the slider inputs $(1,1,0)$ to get $n=(1,1,0)^T/\sqrt 2$, $\sigma_n=3.55$, and $\|\tau\|\approx0.953$. All nonzero inputs are normalized. The zero input leaves the plane undefined.
