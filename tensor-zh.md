# 张量

## 坐标变换与牛顿第二定律

设 $x$ 为惯性笛卡尔坐标系中的位置列向量。另一个坐标系的正交归一坐标轴保持固定，原点以恒定速度相对运动，两个坐标系使用同一个时间坐标。可写成

$$
\tilde x(t)=A x(t)+ut+b,\qquad A^T A=I.
$$

这里 $A$、$u$、$b$ 均为常量。对时间求导得到 $\tilde a=Aa$，力的分量满足 $\tilde F=AF$。因此 $ma=F$ 在新坐标系中仍写成 $m\tilde a=\tilde F$。若坐标轴随时间转动或原点加速，加速度变换会出现附加项。

正交矩阵的行列式可以是 $+1$ 或 $-1$。其中 $\det A=+1$ 的正交变换是正旋转，反射也是正交变换。对于正交归一基底的被动变换，取 $A_{ij}=\tilde e_i\cdot e_j$，则 $\tilde e_i=A_{ij}e_j$，而同一原点下的分量满足 $\tilde x=Ax$。逆变换为 $x=A^T\tilde x$。

## 笛卡尔张量与多线性形式

在正交归一基底下，$k$ 阶笛卡尔张量的每个指标都对应一个变换因子 $A$。以下采用重复指标求和约定：

$$
\tilde T_{j_1\cdots j_k}=A_{j_1i_1}\cdots A_{j_ki_k}T_{i_1\cdots i_k}.
$$

向量满足 $\tilde v=Av$，二阶张量满足 $\tilde T=ATA^T$。这些公式采用正交归一基底。一般换基时，线性映射的矩阵作相似变换，协变双线性形式的矩阵作合同变换。在此处两者的公式相同，因为 $A^{-1}=A^T$。

$k$ 阶协变张量是多线性映射 $V^k\to\mathbb R$。欧氏空间上的线性泛函可写成 $F(x)=f\cdot x$，即通过内积把泛函与向量对应起来。双线性形式 $B$ 的矩阵分量为 $B_{ij}=B(e_i,e_j)$，因此 $B(x,y)=x^T B y$。在一般张量记号中，协变与逆变指标仍需区分。

张量积可以有不同的因子。例如 $(a\otimes b)_{ij}=a_i b_j$。对于 $a=(1,2)^T$ 和 $b=(3,4)^T$，

$$
a\otimes b=\begin{pmatrix}3&4\\6&8\end{pmatrix}.
$$

缩并 $A_{ij}v_j=\sum_j A_{ij}v_j$ 得到 $Av$ 的第 $i$ 个分量。Kronecker 符号 $\delta_{ij}$ 在 $i=j$ 时为 $1$，否则为 $0$。在正交归一基底下，这些分量构成单位矩阵。[Bower：张量导论](https://solidmechanics.org/Text/AppendixB/AppendixB.php)

## 两个物理实例

### 转动惯量张量

设 $r$ 为质元相对于质心或刚体转动固定点的位置，取相对于该原点的速度 $v=\omega\times r$。若质量密度为 $\rho(r)$，体积元为 $dV$，则

$$
L=\int_\Omega \rho(r)\,r\times(\omega\times r)\,dV,\qquad
I_{ij}=\int_\Omega \rho(r)\big(\|r\|^2\delta_{ij}-r_i r_j\big)\,dV.
$$

由向量恒等式 $r\times(\omega\times r)=\|r\|^2\omega-(r\cdot\omega)r$ 得到相对于所选原点的关系 $L=I\omega$。改变原点通常会改变 $I$。保持原点不变，仅作正交换基时，$\tilde I=AIA^T$。角速度和角动量是轴向向量，在反射下各自还要乘上 $\det A$。[MIT OCW：转动惯量张量](https://ocw.mit.edu/courses/16-07-dynamics-fall-2009/dd277ec654440f4c2b5b07d6c286c3fd_MIT16_07F09_Lec26.pdf)

### 柯西应力

在材料点处，柯西应力 $P$ 将单位面法向 $n$ 映射为牵引向量 $t(n)=Pn$，即单位当前面积上的力。本文约定第 $j$ 列为法向为 $e_j$ 的面所受的牵引。在没有偶应力与体偶力的经典连续介质中，角动量平衡给出 $P=P^T$。

任意平面上的带符号法向应力与切向牵引为

$$
\sigma_n=n^T Pn,\qquad \tau=Pn-\sigma_n n.
$$

对角元给出各坐标面上的法向应力。即使 $P$ 在当前基底中为对角矩阵，斜截面仍然可能受到剪切。主平面的法向是应力张量的特征向量，该平面的切向牵引为零。[应力公式与算例](stress-tensor-visualization-zh.md) · [角动量平衡](https://solidmechanics.org/Text/Chapter2_4/Chapter2_4.htm)

## 协变性与不变量

对常微分方程 $\dot x=f(x)$ 和固定的正交换基 $\tilde x=Ax$，变换后的向量场是 $\tilde f(y)=A f(A^T y)$。要让同一函数描述变换前后的方程，须满足 $f(Ax)=Af(x)$。对于标量函数 $g$ 给出的特殊形式 $f(x)=g(x)x$，当 $x\ne0$ 时，这归结为 $g(Ax)=g(x)$。

欧氏范数 $\|v\|$ 与内积 $v\cdot w$ 在正交换基下保持不变。$\|v\|$、$\|w\|$、$v\cdot w$ 确定这对向量的 Gram 矩阵，并确定它们在正交变换下的等价类。若只允许正旋转，方向信息还可能提供其他不变量。例如二维的有向面积 $\det[v\ w]$ 在正旋转下保持不变，在反射下改变符号。

### N 体引力

对位置互异的点质量 $x^1,\dots,x^N$，牛顿引力方程为

$$
m_k\ddot x^k=\sum_{j\ne k}
\frac{Gm_km_j(x^j-x^k)}{\|x^j-x^k\|^3}.
$$

分母可用内积展开，等式两边的量纲都是长度的三次方：

$$
\|x^j-x^k\|^3
=\big(\|x^j\|^2+\|x^k\|^2-2x^j\cdot x^k\big)^{3/2}.
$$

若 $\tilde x^k=Ax^k+b$，每对质点的位移差变成 $A(x^j-x^k)$，距离不变。因此每个合力变成 $AF^k$，方程保持形式不变。演示在短距离采用软化引力。[N 体模型与积分方法](nbody-visualization-zh.md)

## 可视化检验

- 保持 $v=(2,1)^T$ 不动，将**坐标轴**逆时针旋转 $45^\circ$，新分量为 $(3/\sqrt 2,-1/\sqrt 2)^T$。在原坐标轴中主动旋转向量 $45^\circ$，则得到 $(1/\sqrt 2,3/\sqrt 2)^T$。
- 在[应力演示](https://zmath01.github.io/tensor-visualization/stress-tensor-visualization-zh.html)中选择坐标面法向，读出矩阵的一列。选择斜截面法向，观察带符号法向应力与剪应力大小。
- 在[引力演示](https://zmath01.github.io/tensor-visualization/nbody-visualization-zh.html)中改变视角，可以观察轨迹与力的方向。摄像机改变的是它们在屏幕上的投影。方程的协变性由上面的力学公式推出。
