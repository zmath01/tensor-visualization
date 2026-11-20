# Tensors

## Coordinate changes and Newton’s law

Let $x$ be a position column vector in an inertial Cartesian frame. In another Cartesian frame with fixed orthonormal axes and constant relative velocity, write

$$
\tilde x(t)=A x(t)+ut+b,\qquad A^T A=I.
$$

Here $A$, $u$, and $b$ are constant. The two frames use the same time coordinate. Differentiation gives $\tilde a=Aa$, and the components of a force vector obey $\tilde F=AF$. Thus $ma=F$ gives $m\tilde a=\tilde F$. Time-dependent axes or an accelerating origin require additional terms in the acceleration.

An orthogonal matrix has determinant $+1$ or $-1$. Proper rotations have determinant $+1$. Reflections are also orthogonal. For a passive change of orthonormal basis, take $A_{ij}=\tilde e_i\cdot e_j$, so $\tilde e_i=A_{ij}e_j$ and $\tilde x=Ax$ for components with a common origin. The inverse component relation is $x=A^T\tilde x$.

## Cartesian tensors and multilinear forms

In an orthonormal basis, a Cartesian tensor of order $k$ changes components by one factor of $A$ per index. Here a repeated index in a product is summed over the basis:

$$
\tilde T_{j_1\cdots j_k}=A_{j_1i_1}\cdots A_{j_ki_k}T_{i_1\cdots i_k}.
$$

In particular, a vector transforms as $\tilde v=Av$ and a second-order tensor as $\tilde T=ATA^T$. These formulas use orthonormal frames. In a general basis, a linear map transforms by similarity, while a covariant bilinear form uses a congruence transformation. The two rules agree here because $A^{-1}=A^T$.

A covariant tensor of order $k$ is a multilinear map $V^k\to\mathbb R$. A linear functional on Euclidean space can be written $F(x)=f\cdot x$, using the inner product to identify the functional with a vector. A bilinear form $B$ has entries $B_{ij}=B(e_i,e_j)$ and satisfies $B(x,y)=x^T B y$. An inner product similarly identifies vectors and covectors in the Cartesian examples. In general tensor notation, covariant and contravariant slots remain distinct.

The tensor product combines separate factors. For example, $(a\otimes b)_{ij}=a_i b_j$. If $a=(1,2)^T$ and $b=(3,4)^T$, then

$$
a\otimes b=\begin{pmatrix}3&4\\6&8\end{pmatrix}.
$$

For contraction, $A_{ij}v_j=\sum_j A_{ij}v_j$ is component $i$ of $Av$. The Kronecker delta $\delta_{ij}$ has value $1$ when $i=j$ and $0$ otherwise. In an orthonormal basis its entries give the identity matrix. [Bower, Introduction to Tensors](https://solidmechanics.org/Text/AppendixB/AppendixB.php)

## Two physical examples

### Moment of inertia

Let $r$ denote the position of a mass element relative to the center of mass or to a fixed point about which a rigid body rotates. Use the velocity relative to that origin, $v=\omega\times r$. With mass density $\rho(r)$ and volume element $dV$,

$$
L=\int_\Omega \rho(r)\,r\times(\omega\times r)\,dV,\qquad
I_{ij}=\int_\Omega \rho(r)\big(\|r\|^2\delta_{ij}-r_i r_j\big)\,dV.
$$

The vector identity $r\times(\omega\times r)=\|r\|^2\omega-(r\cdot\omega)r$ gives $L=I\omega$ about the chosen origin. Changing the origin generally changes $I$. Under an orthogonal change of axes with that origin fixed, $\tilde I=AIA^T$. Angular velocity and angular momentum are axial vectors, so each acquires an additional factor $\det A$ under a reflection. [MIT OpenCourseWare, The Inertia Tensor](https://ocw.mit.edu/courses/16-07-dynamics-fall-2009/dd277ec654440f4c2b5b07d6c286c3fd_MIT16_07F09_Lec26.pdf)

### Cauchy stress

At a material point, the Cauchy stress $P$ maps a unit plane normal $n$ to the traction $t(n)=Pn$, a force per unit current area. In the index convention here, column $j$ is the traction on the face normal to $e_j$. Angular momentum balance gives $P=P^T$ in the classical continuum without couple stresses or body couples.

The signed normal stress and the shear traction on an arbitrary plane are

$$
\sigma_n=n^T Pn,\qquad \tau=Pn-\sigma_n n.
$$

Diagonal entries give normal stresses on the coordinate faces. An oblique plane can have shear traction even when $P$ is diagonal in the chosen basis. A principal plane has its normal along a stress eigenvector and has zero shear traction. [Stress formulas and example](stress-tensor-visualization-en.md) · [Angular momentum balance](https://solidmechanics.org/Text/Chapter2_4/Chapter2_4.htm)

## Covariance and invariants

For an ODE $\dot x=f(x)$ and a fixed orthogonal change $\tilde x=Ax$, the transformed field is $\tilde f(y)=A f(A^T y)$. If the same field is to describe the ODE in both coordinates, it must satisfy $f(Ax)=Af(x)$. For the special form $f(x)=g(x)x$ with a scalar $g$, this reduces to $g(Ax)=g(x)$ for $x\ne0$.

The Euclidean norm $\|v\|$ and dot product $v\cdot w$ are invariant under orthogonal changes of basis. The three quantities $\|v\|$, $\|w\|$, and $v\cdot w$ determine the Gram matrix of the ordered pair, and classify pairs up to orthogonal transformations. If only proper rotations are allowed, orientation can supply further information. In two dimensions, for example, the signed area $\det[v\ w]$ is invariant under proper rotations and changes sign under a reflection.

### N-body gravity

For distinct point masses with positions $x^1,\dots,x^N$, Newtonian gravity gives

$$
m_k\ddot x^k=\sum_{j\ne k}
\frac{Gm_km_j(x^j-x^k)}{\|x^j-x^k\|^3}.
$$

The denominator satisfies the dimensionally consistent identity

$$
\|x^j-x^k\|^3
=\big(\|x^j\|^2+\|x^k\|^2-2x^j\cdot x^k\big)^{3/2}.
$$

For $\tilde x^k=Ax^k+b$, each separation becomes $A(x^j-x^k)$ and its length is preserved. Hence each force becomes $AF^k$ and the equations retain their form. The demo uses softened gravity at short distances. [N-body model and integrator](nbody-visualization-en.md)

## Visual checks

- Rotate the **axes** counterclockwise by $45^\circ$ while holding $v=(2,1)^T$ fixed. Its new components are $(3/\sqrt 2,-1/\sqrt 2)^T$. Actively rotating the vector by the same angle in the original axes gives $(1/\sqrt 2,3/\sqrt 2)^T$.
- In the [stress demo](https://zmath01.github.io/tensor-visualization/stress-tensor-visualization-en-fix.html), choose a coordinate normal to read one matrix column. Choose an oblique normal to see the signed normal stress and shear magnitude.
- In the [gravity demo](https://zmath01.github.io/tensor-visualization/nbody-visualization-en.html), orbit the camera to inspect the trajectories and force directions. The camera changes their screen projections. The covariance statement follows separately from the force law above.
