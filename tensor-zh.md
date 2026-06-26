## 张量

### 1. 第1章 张量分析及其物理意义

#### 1.1 概念与背景

##### 1.1.1 动机与背景介绍

Newton 第二定律：

$$m \vec{a} = \vec{F}$$【1†L4】

在正交坐标系 $\{x_1, x_2, x_3\}$ 中：

$$m \frac{d^2 x_i}{dt^2} = F_i, \quad i = 1, 2, 3$$【1†L8-L9】

在另一个正交坐标系 $\{\tilde{x}_1, \tilde{x}_2, \tilde{x}_3\}$ 中，普适性定律应保持形式不变：

$$m \frac{d^2 \tilde{x}_i}{dt^2} = \tilde{F}_i, \quad i = 1, 2, 3$$【1†L15-L16】

坐标变换：

$$\tilde{x}_i = \sum_{j=1}^3 e_{ij} x_j + b_i$$【1†L20】

其中 $A = (e_{ij})$ 为正交矩阵，$\tilde{b} = (b_1, b_2, b_3)$ 为常值向量【1†L20-L21】。

加速度变换规则：

$$\tilde{a}_i = \sum_{j=1}^3 e_{ij} a_j$$【2†L7】

力的变换规则：

$$\tilde{F}_i = \sum_{j=1}^3 e_{ij} F_j$$【2†L17】

---

##### 1.1.2 Descartes 张量

正交变换：

$$\tilde{e}_i = a_{ij} e_j \quad \text{或} \quad \tilde{x}_i = a_{ij} x_j, \quad 1 \leq i \leq n$$【3†L13-L14】

其中系数矩阵 $A = (a_{ij})$ 是 $n \times n$ 正交矩阵，且 $\det A = 1$【3†L16】。

逆变换：

$$e_i = a_{ij} \tilde{e}_j \quad \text{或} \quad x_i = a_{ji} \tilde{x}_j, \quad 1 \leq i \leq n$$【3†L18】

**定义 1.3**：$n$ 维 $k$ 阶张量 $T = (T_{j_1 \cdots j_k})$ 在正交变换下的变换法则：

$$\tilde{T}_{j_1 \cdots j_k} = a_{j_1 i_1} \cdots a_{j_k i_k} T_{i_1 \cdots i_k}$$【4†L3】

二阶张量的矩阵形式变换：

$$(\tilde{T}_{ij}) = A (T_{ij}) A^T$$【4†L19】

一阶张量（向量）的变换：

$$\tilde{r}_j = a_{ji} r_i$$【4†L12】

张量积：$T = \{ A_{i_1} \cdots A_{i_k} \}$ 构成 $k$ 阶张量，记为 $T = A \otimes \cdots \otimes A$【4†L24-L27】。

---

##### 1.1.3 $k$ 重线性函数方式的张量等价定义

线性函数 $F: R^n \to R^1$ 由 Riesz 表示定理可表示为：

$$F(x) = f \cdot x = f_1 x_1 + \cdots + f_n x_n$$【5†L23-L24】

二重线性函数 $G: R^n \times R^n \to R^1$ 对应矩阵：

$$g = \begin{pmatrix} g_{11} & \cdots & g_{1n} \\ \vdots & \ddots & \vdots \\ g_{n1} & \cdots & g_{nn} \end{pmatrix}, \quad g_{ij} = G(e_i, e_j)$$【6†L3-L4】

$$G(x, y) = (x_1 \cdots x_n) \begin{pmatrix} g_{11} & \cdots & g_{1n} \\ \vdots & \ddots & \vdots \\ g_{n1} & \cdots & g_{nn} \end{pmatrix} \begin{pmatrix} y_1 \\ \vdots \\ y_n \end{pmatrix}$$【6†L6-L8】

**定义 1.6**：$R^n$ 上的 $k$ 重线性函数 $F: R^n \times \cdots \times R^n \to R^1$ 等价地称为 $n$ 维 $k$ 阶张量【6†L23-L25】。

---

##### 1.1.4 物理中二阶张量的例子

**1. 转动惯性张量**

角速度 $\vec{\omega} = (\omega_1, \omega_2, \omega_3)$【7†L9】。

速度 $\vec{v}(x) = \vec{\omega} \times \vec{r}$【7†L13】。

角动量：

$$\vec{L} = \int_{\Omega} \rho(x) \, \vec{r} \times \vec{v}(x) \, dx$$【7†L16】

角动量与角速度的关系：

$$L_i = \sum_{j=1}^3 I_{ij} \omega_j, \quad i = 1, 2, 3$$【7†L21】

其中 $I = \{I_{ij}\}$ 是转动惯量张量【7†L23-L24】。

$$\vec{r} \times (\vec{\omega} \times \vec{r}) = |\vec{r}|^2 \vec{\omega} - (\vec{r} \cdot \vec{\omega}) \vec{r}$$【7†L28】

$$\vec{L} = \int_{\Omega} \rho(x) \left[ |\vec{r}|^2 \vec{\omega} - (\vec{r} \cdot \vec{\omega}) \vec{r} \right] d\omega$$【8†L2】

$$I_{ij} = \int_{\Omega} \rho(x) \left( x_k x_k \delta_{ij} - x_i x_j \right) d\omega$$【8†L5-L6】

**2. 应力张量**

$\vec{P}_n$ 为 $x$ 点处 $\vec{n}$ 方向的应力【8†L15】。

$$\vec{P}_n = n_1 \vec{P}_1 + n_2 \vec{P}_2 + n_3 \vec{P}_3$$【8†L25】

应力张量：

$$P = \begin{pmatrix} P_{11} & P_{12} & P_{13} \\ P_{21} & P_{22} & P_{23} \\ P_{31} & P_{32} & P_{33} \end{pmatrix}$$【8†L29-L31】

---

##### 1.1.5 张量不变量与定律的协变性

一阶常微分方程：

$$\frac{dx}{dt} = g(x) x$$【9†L7】

协变性要求 $g(\tilde{x}) = g(Ax) = g(x)$【9†L15】。

**定义 1.8**：张量不变量 $g = g(T_1, \cdots, T_m)$ 在坐标变换 $\tilde{x} = Ax$ 下满足：

$$g(T_1, \cdots, T_m) = g(\tilde{T}_1, \cdots, \tilde{T}_m)$$【9†L20-L21】

**例 1.9**：一阶张量 $T = \{T_1, \cdots, T_n\}$ 的基本不变量：

$$|T| = \sqrt{T_1^2 + \cdots + T_n^2}$$【9†L26】

**例 1.10**：两个一阶张量 $T$ 和 $S$ 的基本不变量：

$$|T|, \quad |S|, \quad T \cdot S = T_i S_i$$【10†L3】

一般形式：

$$g(T, S) = f(|T|, |S|, T \cdot S)$$【10†L5】

**例 1.11**：$N$ 体运动方程：

$$m_k \ddot{x}^k = F^k(x^1, \cdots, x^N), \quad 1 \leq k \leq N$$【10†L18】

$$F^k = \sum_{j \neq k} \frac{G m_j m_k}{|x^j - x^k|^3} (x^j - x^k)$$【10†L21-L22】

正交变换下：$\tilde{x}^k = A x^k$【10†L25】。

---

**文件 `field_tensor_11.png` 开头处公式**（疑似排版有误）：

$$\frac{G m_j m_k}{|x^j - x^k|^3} = \frac{G m_j m_k}{|x^j|^2 + |x^k|^2 - 2x^j \cdot x^k \, |x^j|^3 / 2}$$

> **说明**：该公式中分母第二项 $|x^j|^3/2$ 的量纲与 $|x^j|^2$ 不一致（长度$^3$ vs 长度$^2$），推测为排版错误，正确形式应为 $|x^j - x^k|^3 = (|x^j|^2 + |x^k|^2 - 2x^j \cdot x^k)^{3/2}$。

---

## 关键数学符号解释（附具体例子）

### 1. 指标求和约定（Einstein summation convention）

**符号**：$a_{ij} b_j$ 表示 $\sum_{j=1}^n a_{ij} b_j$。

**例子**：三维空间中，$T_i = A_{ij} B_j$（$i=1,2,3$）展开为：
- $T_1 = A_{11}B_1 + A_{12}B_2 + A_{13}B_3$
- $T_2 = A_{21}B_1 + A_{22}B_2 + A_{23}B_3$
- $T_3 = A_{31}B_1 + A_{32}B_2 + A_{33}B_3$

这本质上就是矩阵 $A$ 与向量 $B$ 的乘法 $(T = A B)$【3†L13-L14】。

---

### 2. 正交矩阵 $A = (a_{ij})$

**符号**：$A$ 是 $n \times n$ 矩阵，满足 $A A^T = A^T A = I$，且 $\det A = 1$【3†L16】。

**例子**：二维旋转矩阵

$$A = \begin{pmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{pmatrix}$$

当 $\theta = 90^\circ$ 时，$A = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$，它将向量 $(1,0)$ 映射到 $(0,1)$。

---

### 3. 张量变换法则

**符号**：$\tilde{T}_{j_1 \cdots j_k} = a_{j_1 i_1} \cdots a_{j_k i_k} T_{i_1 \cdots i_k}$【4†L3】

**例子（二阶张量）**：在二维空间中，二阶张量 $T = \begin{pmatrix} T_{11} & T_{12} \\ T_{21} & T_{22} \end{pmatrix}$ 在旋转 $90^\circ$ 下的变换：

$$A = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}, \quad \tilde{T} = A T A^T = \begin{pmatrix} T_{22} & -T_{21} \\ -T_{12} & T_{11} \end{pmatrix}$$

---

### 4. Kronecker delta $\delta_{ij}$

**符号**：$\delta_{ij} = \begin{cases} 1, & i = j \\ 0, & i \neq j \end{cases}$【8†L6】

**例子**：三维空间中 $\delta_{ij}$ 对应单位矩阵：

$$\delta = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{pmatrix}$$

---

### 5. 张量积 $\otimes$

**符号**：$(S \otimes T)_{i_1 \cdots i_k j_1 \cdots j_m} = S_{i_1 \cdots i_k} T_{j_1 \cdots j_m}$【1†L31-L33】

**例子**：两个向量 $A = (A_1, A_2)$，$B = (B_1, B_2)$ 的张量积：

$$A \otimes B = \begin{pmatrix} A_1 B_1 & A_1 B_2 \\ A_2 B_1 & A_2 B_2 \end{pmatrix}$$【1†L39-L46】

---

### 6. 张量不变量

**符号**：$|T| = \sqrt{T_1^2 + \cdots + T_n^2}$【9†L26】

**例子**：三维空间中力向量 $\vec{F} = (F_1, F_2, F_3)$ 的模 $|\vec{F}| = \sqrt{F_1^2 + F_2^2 + F_3^2}$ 在坐标旋转下不变。

两个向量的内积 $T \cdot S = T_i S_i = T_1 S_1 + T_2 S_2 + T_3 S_3$ 也是不变量【10†L3】。

---

## 三、可视化建议

### 1. 向量在坐标旋转下的变换（二维）

**目的**：直观展示一阶张量（向量）在正交变换下的行为。

**可视化方案**：
- 绘制 $x$-$y$ 平面，显示原始坐标系和旋转 $45^\circ$ 后的新坐标系。
- 在原始坐标系中绘制向量 $\vec{r} = (2, 1)$。
- 计算并绘制该向量在新坐标系中的分量 $\tilde{r}_1 = r_1 \cos\theta + r_2 \sin\theta$，$\tilde{r}_2 = -r_1 \sin\theta + r_2 \cos\theta$。
- 用箭头和坐标网格展示分量变化，验证变换法则 $\tilde{r}_j = a_{ji} r_i$【4†L12】。

**工具建议**：Python Matplotlib 或 JavaScript D3.js。

---

### 2. 二阶张量的矩阵表示（应力张量）

**目的**：直观展示应力张量如何描述一点处的应力状态【8†L15-L31】。

**可视化方案**：
- 绘制一个微元立方体，在三个坐标面上分别用箭头表示应力向量 $\vec{P}_1, \vec{P}_2, \vec{P}_3$。
- 每个应力向量分解为三个分量，对应矩阵的每一列。
- 显示法向应力（对角线元素 $P_{11}, P_{22}, P_{33}$）和切向应力（非对角线元素）。
- 可以添加交互功能，改变法方向 $\vec{n}$，动态计算并显示 $\vec{P}_n = n_1 \vec{P}_1 + n_2 \vec{P}_2 + n_3 \vec{P}_3$【8†L25】。

**工具建议**：Python Mayavi 或 Three.js 3D 可视化。

---

### 3. $N$ 体引力问题

**目的**：展示 $N$ 体运动方程中引力相互作用的张量结构【10†L18-L22】。

**可视化方案**：
- 三维空间中显示多个质点，用不同颜色和大小表示质量。
- 对每个质点，绘制其受到的引力合力箭头（来自其他所有质点的引力矢量和）。
- 可以做成动画，展示质点随时间的运动轨迹。
- 坐标旋转时，所有位置向量和力向量同步变换，验证协变性。

**工具建议**：Python Matplotlib 动画或 WebGL。

---

## 四、总结

您提供的文本系统性地介绍了张量的核心概念：

1. **动机**：物理定律的协变性要求使用张量表达【2†L20-L21】【3†L5-L8】。
2. **Descartes 张量**：在正交变换下按特定规则变换的多分量对象【4†L3】。
3. **等价定义**：张量等同于多线性函数【6†L23-L25】。
4. **物理实例**：转动惯量张量【7†L21-L24】和应力张量【8†L29-L31】。
5. **不变量**：在坐标变换下保持不变的标量函数，如向量的模和内积【9†L26】【10†L3】。

这些概念构成了现代物理（从经典力学到广义相对论）的数学基础。
