---
title: "对于旋转矩阵的个人看法"
published: 2026-12-29
description: "我对于旋转矩阵的看法，以及我的推导过程"
updated: ''
tags:
  - "maths"
  - "linear-algebra"
draft: false
pin: 0
toc: true
lang: "zh"
abbrlink: "my-opinion-to-rotation-matrix"
---

## 我个人对旋转矩阵的看法

[线性代数](https://en.wikipedia.org/wiki/Linear_algebra) 是个很有意思的学科，初学时，完全不知道该学什么

每天沉浸在算**逆矩阵、解线性方程组**里，感觉就是一堆公式

但是我有幸看到了 [3Blue1Brown](https://www.3blue1brown.com/) 的[视频](https://www.bilibili.com/video/BV1ys411472E/)，用**可视化**的过程理解了线性代数，情况就好很多

现在，我偶然了解到线性代数在计算机领域，**esp.** [OI](https://oi-wiki.org/)、3D Games 这些领域的应用

在游戏这一块，详情可以参考[这位大佬做的视频](https://www.bilibili.com/video/BV1HWVV63Ej1/)

所以这篇文章就当作我的学习笔记，顺便把旋转矩阵自己推一遍，看看能不能讲明白

## 正题：如何推导旋转矩阵？

> Unfortunately, no one can be told what the Matrix is. You have to see it for yourself. --Morpheus

> A rotation matrix is a square matrix that, when multiplied by a vector, rotates that vector by a specified angle around the origin without changing its length. In two dimensions, a rotation matrix is a 2×2 matrix defined by a single angle θ. \
> 中译：旋转矩阵就是一个方阵，把它乘到一个向量上时，该向量会绕原点旋转指定角度，而长度不变。在二维空间中，旋转矩阵是一个由单一角度 θ 决定的 2×2 矩阵。

首先让我们看一下 3Blue1Brown 制作的[启蒙视频](https://www.bilibili.com/video/BV1ys411472E/)，里面明确说到：

1. **矩阵变换是线性的**

这很重要，因为如果不是线性的，你就**无法通过局部观察全体**。这个思路**很重要**，很多著名的数学思想都运用着这种方式

它导致**你只需要记录两个基向量 $\vec{i}$ 和 $\vec{j}$ 变换后的位置，其余向量都会随之而动**

![基向量 i、j 和向量 v = -i + 2j](../_images/Matrix.png)

![向量变换时，只需要看基向量变换后的位置](../_images/Matrix2.png)

利用这个思路，对于一个向量 $a\vec{i} + b\vec{j}$，我们只需要取出 $\vec{i}, \vec{j}$ 来先进行变换，之后把对应的 $a, b$ 乘对应的向量，最后把结果相加，经过变换后的向量就出来了

我们可以把这整个过程写成一句话：

$$ T(\vec{x}) = A\vec{x} = \vec{x}' $$

这里 $\vec{x}$ 是变换前的向量，$\vec{x}'$ 是变换后的向量，$A$ 就是那个矩阵。注意别和线性方程组里的 $A\vec{x} = \vec{b}$ 搞混，意思差不多，但这里我们关心的是**变换**

而对 $\vec{i}, \vec{j}$ 做的变换，可以写成如下形式：

![矩阵乘向量的展开：x 乘第一列加 y 乘第二列](../_images/Matrix3.png)

$$
\begin{bmatrix}
a & b \\
c & d
\end{bmatrix}
\begin{bmatrix}
x \\
y
\end{bmatrix}
=
x
\begin{bmatrix}
a \\
c
\end{bmatrix}
+
y
\begin{bmatrix}
b \\
d
\end{bmatrix}
$$

也就是说：**矩阵的第一列就是 $\vec{i}$ 变换后的向量，第二列就是 $\vec{j}$ 变换后的向量**

记住这句话，旋转矩阵基本就推完了

## 推导二维旋转矩阵

假设我们要把向量绕原点**逆时针**旋转 $\theta$ 角

先看 $\vec{i} = (1, 0)$。它本来指向 x 轴正方向，长度是 1，逆时针转 $\theta$ 之后，就跑到了单位圆上的 $(\cos\theta, \sin\theta)$

再看 $\vec{j} = (0, 1)$。它本来指向 y 轴正方向，逆时针转 $\theta$ 之后，跑到了 $(-\sin\theta, \cos\theta)$

| 原基向量 | 旋转后的向量 |
| --- | --- |
| $\vec{i} = (1, 0)$ | $(\cos\theta, \sin\theta)$ |
| $\vec{j} = (0, 1)$ | $(-\sin\theta, \cos\theta)$ |

然后把变换后的 $\vec{i}$ 放在第一列，变换后的 $\vec{j}$ 放在第二列：

$$
R(\theta) =
\begin{bmatrix}
\cos\theta & -\sin\theta \\
\sin\theta & \cos\theta
\end{bmatrix}
$$

这就是二维旋转矩阵

## 验证一下

随便拿一个向量 $(x, y)$ 乘上去：

$$
R(\theta)
\begin{bmatrix}
x \\
y
\end{bmatrix}
=
\begin{bmatrix}
x\cos\theta - y\sin\theta \\
x\sin\theta + y\cos\theta
\end{bmatrix}
$$

看起来挺对的，再验证一下长度变没变：

$$
(x\cos\theta - y\sin\theta)^2 + (x\sin\theta + y\cos\theta)^2
$$

展开：

$$
= x^2\cos^2\theta - 2xy\sin\theta\cos\theta + y^2\sin^2\theta
+ x^2\sin^2\theta + 2xy\sin\theta\cos\theta + y^2\cos^2\theta
$$

中间两项抵消，再用 $\sin^2\theta + \cos^2\theta = 1$：

$$
= x^2 + y^2
$$

长度确实没变

再代入一个特殊值，$\theta = 90^\circ$：

$$
R(90^\circ) =
\begin{bmatrix}
0 & -1 \\
1 & 0
\end{bmatrix}
$$

$\vec{i} = (1,0)$ 变成了 $(0,1)$，$\vec{j} = (0,1)$ 变成了 $(-1,0)$，正好是逆时针转 90 度，没问题

## 来个例子：把 $f(x) = \frac{1}{x}$ 逆时针转 45°

光看公式可能还是有点抽象，那我们直接拿反比例函数试试

原来的方程是：

$$
y = \frac{1}{x}
$$

逆时针旋转 $45^\circ$ 的矩阵是：

$$
R(45^\circ) =
\begin{bmatrix}
\cos 45^\circ & -\sin 45^\circ \\
\sin 45^\circ & \cos 45^\circ
\end{bmatrix}
=
\frac{1}{\sqrt{2}}
\begin{bmatrix}
1 & -1 \\
1 & 1
\end{bmatrix}
$$

设旋转后的坐标是 $(x', y')$，那么：

$$
\begin{bmatrix}
x' \\
y'
\end{bmatrix}
=
R(45^\circ)
\begin{bmatrix}
x \\
y
\end{bmatrix}
$$

我们要把原来的 $x, y$ 用 $x', y'$ 表示，所以两边乘逆矩阵。旋转矩阵的逆矩阵就是转回去，也就是逆时针转 $-45^\circ$：

$$
\begin{bmatrix}
x \\
y
\end{bmatrix}
=
R(-45^\circ)
\begin{bmatrix}
x' \\
y'
\end{bmatrix}
=
\frac{1}{\sqrt{2}}
\begin{bmatrix}
1 & 1 \\
-1 & 1
\end{bmatrix}
\begin{bmatrix}
x' \\
y'
\end{bmatrix}
$$

展开：

$$
x = \frac{x' + y'}{\sqrt{2}}, \qquad
y = \frac{-x' + y'}{\sqrt{2}}
$$

代回 $y = \frac{1}{x}$：

$$
\frac{-x' + y'}{\sqrt{2}}
=
\frac{1}{\frac{x' + y'}{\sqrt{2}}}
$$

右边上下同乘 $\sqrt{2}$：

$$
\frac{-x' + y'}{\sqrt{2}}
=
\frac{\sqrt{2}}{x' + y'}
$$

两边乘 $\sqrt{2}(x' + y')$：

$$
(-x' + y')(x' + y') = 2
$$

用平方差：

$$
y'^2 - x'^2 = 2
$$

把撇号去掉，最后得到：

$$
y^2 - x^2 = 2
$$

也就是：

$$
\frac{y^2}{2} - \frac{x^2}{2} = 1
$$

原来的双曲线 $y = \frac{1}{x}$ 开口在右上和左下，两根渐近线是 $x = 0$ 和 $y = 0$；逆时针转 $45^\circ$ 之后，渐近线变成了 $y = x$ 和 $y = -x$，开口变成了上下方向，方程就变成 $y^2 - x^2 = 2$

拿一个点验证一下：$(1, 1)$ 在 $y = \frac{1}{x}$ 上，逆时针转 $45^\circ$ 后：

$$
\begin{bmatrix}
x' \\
y'
\end{bmatrix}
=
\frac{1}{\sqrt{2}}
\begin{bmatrix}
1 & -1 \\
1 & 1
\end{bmatrix}
\begin{bmatrix}
1 \\
1
\end{bmatrix}
=
\begin{bmatrix}
0 \\
\sqrt{2}
\end{bmatrix}
$$

代入 $y^2 - x^2 = 2$：$(\sqrt{2})^2 - 0^2 = 2$，正好在曲线上，没问题

## 最后

其实旋转矩阵没有什么神秘的，核心就一句话：

**矩阵的列 = 基向量变换后的位置**

记住这个，不光是旋转，缩放、剪切、反射这些矩阵都能自己推出来

再往深一点，旋转矩阵还是正交矩阵，满足 $R^T R = I$，而且 $\det R = 1$，这也是它只旋转、不拉伸的原因

三维的旋转其实也是一个道理，只是基向量变成了 $\vec{i}, \vec{j}, \vec{k}$ 三个。不过三维会涉及绕哪个轴转、旋转顺序这些问题，甚至还有万向锁，这里先挖个坑，以后再填
