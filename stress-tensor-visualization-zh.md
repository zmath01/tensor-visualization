# 柯西应力张量可视化

## 平面上的牵引

在材料点处，柯西应力张量 $P$ 将定向平面的单位法向量 $n$ 映射为牵引向量 $t$：

$$
t(n)=Pn,\qquad t_i(n)=\sum_j P_{ij}n_j.
$$

牵引是单位当前面积上的力，量纲与压强相同。本文约定第一个指标表示牵引分量，第二个指标表示作用面的法向。单位法向为 $e_j$ 的正向坐标面上的牵引为第 $j$ 列 $P_j=Pe_j$；在同一点，反向面上的牵引为 $t(-e_j)=-P_j$。在没有体偶力和偶应力的经典连续介质中，角动量平衡给出 $P=P^T$。[Bower：连续介质运动方程](https://solidmechanics.org/Text/Chapter2_4/Chapter2_4.htm)

## 法向应力与剪应力

任意选定平面上的带符号法向应力 $\sigma_n$ 与切向牵引 $\tau$ 为

$$
\sigma_n=n\cdot t=n^T Pn,\qquad
t_{\mathrm{normal}}=\sigma_n n,\qquad
\tau=t-\sigma_n n,\qquad
n\cdot\tau=0.
$$

采用拉应力为正的约定时，$\sigma_n<0$ 表示受压。剪应力大小为 $\|\tau\|$。反转法向后，$t$、$t_{\mathrm{normal}}$ 和 $\tau$ 反向，而 $\sigma_n$ 与 $\|\tau\|$ 保持原值。

对于法向为 $e_1$ 的坐标面，$P_{11}$ 是法向应力，$P_{21}$ 与 $P_{31}$ 是剪应力分量。其余坐标面按相同的列规则读取。对于斜截面，分解取决于 $n$。例如，取 $P=\operatorname{diag}(3,1,1)$，在 $n=(1,1,0)^T/\sqrt 2$ 的平面上有 $\sigma_n=2$ 和 $\|\tau\|=1$。若 $n$ 沿着 $P$ 的特征向量，则该平面上的剪应力为零。

## 交互算例

[打开演示](https://zmath01.github.io/tensor-visualization/stress-tensor-visualization-zh.html)

三根彩色箭头分别从三个正向坐标面出发，表示示例矩阵的三列。白色箭头和蓝色圆盘分别标记所选单位法向及过立方体中心的平面。黄色箭头表示该平面上的牵引。打开分解选项可查看首尾相接的 $\sigma_n n$ 与 $\tau$。

$$
P=\begin{pmatrix}
3.0&0.8&0.4\\
0.8&2.5&0.9\\
0.4&0.9&2.0
\end{pmatrix}.
$$

数值采用示意应力单位。取 $n=e_1$ 时，$t=(3,0.8,0.4)^T$、$\sigma_n=3$、$\|\tau\|=\sqrt{0.8^2+0.4^2}\approx0.894$。将滑块设为 $(1,1,0)$ 可得到 $n=(1,1,0)^T/\sqrt 2$、$\sigma_n=3.55$ 和 $\|\tau\|\approx0.953$。非零输入会自动归一化。零输入无法确定平面。
