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


## 最后的最后
这里附上一段manim代码，用于可视化旋转矩阵的推导过程

预览：
<video autoplay loop muted playsinline width="100%">
  <source src="/videos/RotationMatrixDerivation.mp4" type="video/mp4">
</video>

这视频怎么必须传public啊好烦啊

```python
from manim import *
import numpy as np

MONO = "JetBrains Mono"


def T(s, **kwargs):
    return Text(s, font=MONO, weight="MEDIUM", **kwargs)


class RotationMatrixDerivation(Scene):
    def construct(self):
        # 自定义 LaTeX 模板：加载 xcolor 的 HTML 颜色选项，供 \textcolor[HTML]{...} 使用
        color_template = TexTemplate()
        color_template.add_to_preamble(r"\usepackage[HTML]{xcolor}")

        title = T("用基向量推导旋转矩阵", font_size=26).to_edge(UP, buff=0.3)
        self.play(Write(title), run_time=0.7)

        # ===== 坐标系固定左侧 =====
        axes = Axes(
            x_range=[-1.2, 2.0, 1],
            y_range=[-1.2, 2.0, 1],
            x_length=4.5,
            y_length=4.5,
            tips=False,
        ).shift(LEFT * 3.0 + DOWN * 0.3)
        origin = axes.c2p(0, 0)
        unit_len = axes.c2p(1, 0)[0] - origin[0]
        circle = Circle(radius=unit_len, color=GRAY, stroke_opacity=0.35).move_to(origin)

        self.play(Create(axes), run_time=0.7)
        self.play(Create(circle), run_time=0.5)

        e1 = Arrow(origin, axes.c2p(1, 0), color=RED, buff=0, tip_length=0.16)
        e2 = Arrow(origin, axes.c2p(0, 1), color=GREEN, buff=0, tip_length=0.16)
        lab_e1 = MathTex(r"e_1", font_size=28, color=RED).next_to(axes.c2p(1, 0), DOWN + RIGHT, buff=0.05)
        lab_e2 = MathTex(r"e_2", font_size=28, color=GREEN).next_to(axes.c2p(0, 1), LEFT, buff=0.05)

        self.play(GrowArrow(e1), GrowArrow(e2), FadeIn(lab_e1), FadeIn(lab_e2), run_time=0.9)
        self.wait(0.3)

        text_anchor = [1.5, 2.0, 0]
        theta_val = PI / 3

        # ===== ① 旋转 e1，弧随线转 =====
        step1 = T("① 把 e₁ 绕原点旋转 θ", font_size=16).move_to(text_anchor)
        self.play(Write(step1), run_time=0.4)
        self.wait(0.2)

        self.play(FadeOut(title), FadeOut(step1), FadeOut(lab_e1), FadeOut(lab_e2), run_time=0.4)

        theta_tracker = ValueTracker(0)

        e1_rot = always_redraw(
            lambda: Arrow(
                origin,
                axes.c2p(np.cos(theta_tracker.get_value()), np.sin(theta_tracker.get_value())),
                color=RED,
                buff=0,
                tip_length=0.16,
            )
        )
        arc1 = always_redraw(
            lambda: Arc(
                radius=unit_len * 0.55,
                start_angle=0,
                angle=max(theta_tracker.get_value(), 0.001),
                color=YELLOW,
                arc_center=origin,
            )
        )
        theta_lab1 = always_redraw(
            lambda: MathTex(r"\theta", font_size=26, color=YELLOW).move_to(
                origin
                + np.array(
                    [
                        unit_len * 0.55 * 0.78 * np.cos(theta_tracker.get_value() / 2),
                        unit_len * 0.55 * 0.78 * np.sin(theta_tracker.get_value() / 2),
                        0,
                    ]
                )
            )
        )

        self.remove(e1)
        self.add(e1_rot, arc1, theta_lab1)
        self.play(theta_tracker.animate.set_value(theta_val), run_time=1.5, rate_func=smooth)
        self.wait(0.3)

        self.remove(e1_rot, arc1, theta_lab1)
        target_e1 = axes.c2p(np.cos(theta_val), np.sin(theta_val))
        e1_fixed = Arrow(origin, target_e1, color=RED, buff=0, tip_length=0.16)
        arc1_fixed = Arc(radius=unit_len * 0.55, start_angle=0, angle=theta_val, color=YELLOW, arc_center=origin)
        theta_lab1_fixed = MathTex(r"\theta", font_size=26, color=YELLOW).move_to(
            origin
            + np.array(
                [unit_len * 0.55 * 0.78 * np.cos(theta_val / 2), unit_len * 0.55 * 0.78 * np.sin(theta_val / 2), 0]
            )
        )
        self.add(e1_fixed, arc1_fixed, theta_lab1_fixed)
        lab_e1_rot = MathTex(r"e_1'", font_size=28, color=RED).next_to(target_e1, UP + RIGHT, buff=0.05)
        self.play(Write(lab_e1_rot), run_time=0.3)
        self.wait(0.2)

        # ===== e1' 的直角三角形 =====
        x_comp_end = axes.c2p(np.cos(theta_val), 0)
        y_comp_end = axes.c2p(0, np.sin(theta_val))
        x_seg = Line(origin, x_comp_end, color=RED, stroke_width=5)
        y_seg = Line(origin, y_comp_end, color=RED, stroke_width=5)
        drop_x = DashedLine(target_e1, x_comp_end, color=YELLOW, stroke_width=2)
        drop_y = DashedLine(target_e1, y_comp_end, color=YELLOW, stroke_width=2)
        adj_lab = MathTex(r"\cos\theta", font_size=24, color=RED).next_to((origin + x_comp_end) / 2, DOWN, buff=0.08)
        opp_lab = MathTex(r"\sin\theta", font_size=24, color=RED).next_to((origin + y_comp_end) / 2, LEFT, buff=0.08)

        self.play(Create(drop_x), Create(drop_y), run_time=0.3)
        self.play(Create(x_seg), Create(y_seg), run_time=0.3)
        self.play(Write(adj_lab), Write(opp_lab), run_time=0.4)
        self.wait(0.3)

        # 右侧：参数式 x = ..., y = ...
        step2 = T("② e₁' 是单位向量，斜边 = 1", font_size=16).move_to(text_anchor)
        step3 = T("   x = 斜边 · cosθ = cosθ", font_size=16).next_to(step2, DOWN, aligned_edge=LEFT, buff=0.25)
        step4 = T("   y = 斜边 · sinθ = sinθ", font_size=16).next_to(step3, DOWN, aligned_edge=LEFT, buff=0.25)
        e1_coord = MathTex(
            r"e_1' = (\cos\theta,\, \sin\theta)",
            font_size=32,
            color=RED,
        ).next_to(step4, DOWN, aligned_edge=LEFT, buff=0.3)

        self.play(Write(step2), run_time=0.4)
        self.play(Write(step3), Write(step4), run_time=0.6)
        self.play(Write(e1_coord), run_time=0.5)
        self.wait(0.5)

        self.play(
            FadeOut(x_seg),
            FadeOut(y_seg),
            FadeOut(drop_x),
            FadeOut(drop_y),
            FadeOut(adj_lab),
            FadeOut(opp_lab),
            FadeOut(arc1_fixed),
            FadeOut(theta_lab1_fixed),
            FadeOut(step2),
            FadeOut(step3),
            FadeOut(step4),
            FadeOut(e1_coord),
            run_time=0.4,
        )

        # ===== ③ 旋转 e2，弧随线转 =====
        theta_tracker2 = ValueTracker(0)

        e2_rot = always_redraw(
            lambda: Arrow(
                origin,
                axes.c2p(-np.sin(theta_tracker2.get_value()), np.cos(theta_tracker2.get_value())),
                color=GREEN,
                buff=0,
                tip_length=0.16,
            )
        )
        arc2 = always_redraw(
            lambda: Arc(
                radius=unit_len * 0.45,
                start_angle=PI / 2,
                angle=max(theta_tracker2.get_value(), 0.001),
                color=YELLOW,
                arc_center=origin,
            )
        )
        theta_lab2 = always_redraw(
            lambda: MathTex(r"\theta", font_size=24, color=YELLOW).move_to(
                origin
                + np.array(
                    [
                        unit_len * 0.45 * 0.78 * np.cos(PI / 2 + theta_tracker2.get_value() / 2),
                        unit_len * 0.45 * 0.78 * np.sin(PI / 2 + theta_tracker2.get_value() / 2),
                        0,
                    ]
                )
            )
        )

        self.remove(e2)
        self.add(e2_rot, arc2, theta_lab2)
        self.play(theta_tracker2.animate.set_value(theta_val), run_time=1.5, rate_func=smooth)
        self.wait(0.3)

        self.remove(e2_rot, arc2, theta_lab2)
        target_e2 = axes.c2p(-np.sin(theta_val), np.cos(theta_val))
        e2_fixed = Arrow(origin, target_e2, color=GREEN, buff=0, tip_length=0.16)
        arc2_fixed = Arc(radius=unit_len * 0.45, start_angle=PI / 2, angle=theta_val, color=YELLOW, arc_center=origin)
        mid2 = PI / 2 + theta_val / 2
        theta_lab2_fixed = MathTex(r"\theta", font_size=24, color=YELLOW).move_to(
            origin + np.array([unit_len * 0.45 * 0.78 * np.cos(mid2), unit_len * 0.45 * 0.78 * np.sin(mid2), 0])
        )
        self.add(e2_fixed, arc2_fixed, theta_lab2_fixed)
        lab_e2_rot = MathTex(r"e_2'", font_size=28, color=GREEN).next_to(target_e2, LEFT + UP, buff=0.05)
        self.play(Write(lab_e2_rot), run_time=0.3)

        y_comp_end2 = axes.c2p(0, np.cos(theta_val))
        x_comp_end2 = axes.c2p(-np.sin(theta_val), 0)
        y_seg2 = Line(origin, y_comp_end2, color=GREEN, stroke_width=5)
        x_seg2 = Line(origin, x_comp_end2, color=GREEN, stroke_width=5)
        drop_y2 = DashedLine(target_e2, y_comp_end2, color=YELLOW, stroke_width=2)
        drop_x2 = DashedLine(target_e2, x_comp_end2, color=YELLOW, stroke_width=2)
        adj_lab2 = MathTex(r"\cos\theta", font_size=24, color=GREEN).next_to(
            (origin + y_comp_end2) / 2, LEFT, buff=0.08
        )
        opp_lab2 = MathTex(r"\sin\theta", font_size=24, color=GREEN).next_to(
            (origin + x_comp_end2) / 2, DOWN, buff=0.08
        )

        self.play(Create(drop_y2), Create(drop_x2), run_time=0.3)
        self.play(Create(y_seg2), Create(x_seg2), run_time=0.3)
        self.play(Write(adj_lab2), Write(opp_lab2), run_time=0.4)
        self.wait(0.3)

        step5 = T("③ e₂' 与 y 轴夹角也是 θ", font_size=16).move_to(text_anchor)
        step6 = T("   x = -斜边 · sinθ = -sinθ", font_size=16).next_to(step5, DOWN, aligned_edge=LEFT, buff=0.25)
        step7 = T("   y = 斜边 · cosθ = cosθ", font_size=16).next_to(step6, DOWN, aligned_edge=LEFT, buff=0.25)
        note = T("   （朝左，x 取负）", font_size=14, color=GRAY_A).next_to(step7, DOWN, aligned_edge=LEFT, buff=0.15)
        e2_coord = MathTex(
            r"e_2' = (-\sin\theta,\, \cos\theta)",
            font_size=32,
            color=GREEN,
        ).next_to(note, DOWN, aligned_edge=LEFT, buff=0.25)

        self.play(Write(step5), run_time=0.4)
        self.play(Write(step6), Write(step7), run_time=0.6)
        self.play(Write(note), run_time=0.4)
        self.play(Write(e2_coord), run_time=0.5)
        self.wait(0.5)

        self.play(
            FadeOut(y_seg2),
            FadeOut(x_seg2),
            FadeOut(drop_y2),
            FadeOut(drop_x2),
            FadeOut(adj_lab2),
            FadeOut(opp_lab2),
            FadeOut(arc2_fixed),
            FadeOut(theta_lab2_fixed),
            FadeOut(step5),
            FadeOut(step6),
            FadeOut(step7),
            FadeOut(note),
            FadeOut(e2_coord),
            run_time=0.4,
        )

        # ===== ④ 符号列：R(θ) = [ e₁'  e₂' ] =====
        step8 = T("④ 旋转矩阵以 e₁'、e₂' 为列", font_size=16).move_to(text_anchor)
        self.play(Write(step8), run_time=0.5)

        param_formula = MathTex(
            r"R(\theta) = \begin{bmatrix} e_1' & e_2' \end{bmatrix}",
            substrings_to_isolate=[r"e_1'", r"e_2'"],
            font_size=40,
        ).next_to(step8, DOWN, buff=0.4, aligned_edge=LEFT)
        param_formula.set_color_by_tex(r"e_1'", RED)
        param_formula.set_color_by_tex(r"e_2'", GREEN)

        self.play(Write(param_formula), run_time=0.9)
        self.wait(0.4)

        # ===== ⑤ 代入参数式 =====
        step9 = T("⑤ 代入参数式：", font_size=16).next_to(param_formula, DOWN, buff=0.35, aligned_edge=LEFT)
        self.play(Write(step9), run_time=0.4)

        param_sub1 = MathTex(
            r"e_1':\ x = \cos\theta,\ \ y = \sin\theta",
            font_size=28,
            color=RED,
        ).next_to(step9, DOWN, aligned_edge=LEFT, buff=0.2)
        param_sub2 = MathTex(
            r"e_2':\ x = -\sin\theta,\ \ y = \cos\theta",
            font_size=28,
            color=GREEN,
        ).next_to(param_sub1, DOWN, aligned_edge=LEFT, buff=0.15)

        self.play(Write(param_sub1), run_time=0.5)
        self.play(Write(param_sub2), run_time=0.5)
        self.wait(0.4)

        # ===== ⑥ 展开成矩阵 =====
        step10 = T("⑥ 写成矩阵", font_size=16).next_to(param_sub2, DOWN, buff=0.35, aligned_edge=LEFT)

        final_formula = MathTex(
            r"R(\theta) = \begin{bmatrix} "
            r"\textcolor[HTML]{FC6255}{\cos\theta} & "
            r"\textcolor[HTML]{83C167}{-\sin\theta} \\ "
            r"\textcolor[HTML]{FC6255}{\sin\theta} & "
            r"\textcolor[HTML]{83C167}{\cos\theta} "
            r"\end{bmatrix}",
            font_size=40,
            tex_template=color_template,
        ).next_to(step10, DOWN, buff=0.4, aligned_edge=LEFT)

        self.play(Write(step10), run_time=0.4)
        self.play(Write(final_formula), run_time=1.0)
        self.wait(2.0)

```