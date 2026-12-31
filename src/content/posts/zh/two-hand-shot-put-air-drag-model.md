---
title: "双手过顶前抛实心球含空气阻力模型建模"
published: 2026-12-31
description: "个人对于手过顶前抛实心球含空气阻力模型建模和看法"
updated: ''
tags:
  - "maths"
  - "physics"
  - "model"
  - "PE"
draft: false
pin: 0
toc: true
lang: "zh"
abbrlink: "two-hand-shot-put-air-drag-model"
---

# 双手过顶前抛实心球含空气阻力模型推导

本文纯属中学生 `KP` 的个人观点，如有错误，欢迎 `Comments` 里指正

## 含二次空气阻力的运动方程

对质量 $m$、速度 $\mathbf v=(v_x,v_y)$ 的球体，牛顿第二定律 $ ( F = ma ) $ ：

$$
m\frac{d\mathbf v}{dt}=m\mathbf g+\mathbf F_D
$$

取 $x$ 水平、$y$ 竖直向上，$\mathbf g=(0,-g)$。空气阻力方向与速度相反。在牛顿阻力区（惯性主导，$Re\gtrsim 10^3$）下，阻力大小与速率的平方成正比：

$$
F_D=\frac12 \rho_{\rm air} C_D A v^2,\qquad v=|\mathbf v|
$$

其中 $A$ 是球的迎风投影面积，$C_D$ 是阻力系数。分量形式：

$$
\dot v_x = -\frac{F_D}{m}\frac{v_x}{v}=-\frac{\rho C_D A}{2m}\,v\,v_x
$$

$$
\dot v_y = -g-\frac{\rho C_D A}{2m}\,v\,v_y
$$

定义

$$
c=\frac{\rho_{\rm air} C_D A}{2m}
$$

则得到本模型使用的形式：

$$
\boxed{\dot v_x=-c\,v\,v_x,\qquad \dot v_y=-g-c\,v\,v_y}
$$

这一对方程是**耦合非线性方程**，一般没有初等解析解，需要数值积分。
我们可以自己写个python脚本自己算

## 球体几何与阻力系数

### 半径由质量和材质密度确定

实心球：

$$
m=\rho_{\rm ball}\frac{4}{3}\pi r^3
$$

反解：

$$
r=\left(\frac{3m}{4\pi\rho_{\rm ball}}\right)^{1/3}
$$

迎风面积：

$$
A=\pi r^2
$$

所以 $A$ 不是独立参数，必须通过 $m$ 和 $\rho_{\rm ball}$ 确定。橡胶实心球通常取 $\rho_{\rm ball}\approx 1100\sim 1400\ \mathrm{kg/m^3}$，钢球取 $7850\ \mathrm{kg/m^3}$。**同一质量下，橡胶球半径远大于钢球，阻力也远大于钢球**。

### $C_D=0.47$ 的来源与适用条件

光滑球在牛顿阻力区的阻力系数在 $Re$ 达到约 $10^5$ 时趋于平台值 **0.47**；Hoerner 的经典汇总表也给出球体 $C_D=0.47$[^1]。

验证本模型是否落在该区间：2 kg 橡胶球若 $d\approx0.15\ \mathrm m$，$v\approx10\ \mathrm{m/s}$，空气运动黏度 $\nu\approx1.5\times10^{-5}\ \mathrm{m^2/s}$：

$$
Re=\frac{vd}{\nu}\approx\frac{10\times0.15}{1.5\times10^{-5}}=1.0\times10^5
$$

确实在平台附近。因此取 $C_D=0.47$ 是自洽的。若球很小、速度很低（$Re<10^3$），$C_D$ 会显著升高，本模型会低估阻力；若 $Re$ 接近 $2\times10^5$，边界层转捩会使 $C_D$ 下降，模型会高估阻力。

空气密度取海平面标准值 $\rho_{\rm air}=1.225\ \mathrm{kg/m^3}$[^2]。海拔、温度变化会改变它，但常规投掷高度范围内影响远小于人体出手速度的不确定性。

## 初速度估算的推导

这是全模型中最“软”的部分，需要区分**物理约束**和**经验标定**。

### 轻物极限速度的标度

人体投掷的“轻物极限速度”由身高 $H$、手臂长 $L_{\rm arm}$、体重 $M$ 和神经肌肉爆发力共同决定。采用量纲分析与人体测量学标度：

$$
v_{\rm light,2h}=k_2\sqrt{gH}\left(\frac{M}{70}\right)^{0.10}\left(\frac{L_{\rm arm}}{0.70}\right)^{0.15}
$$

这里 $k_2$ 是**唯一没有第一性原理表达式的量**，它吸收技术、协调性、爆发力、双手动作模式等所有未显式建模的因素。对双手过顶前抛，普通人取 $k_2\approx2.2\sim2.6$，经常运动者 $2.7\sim3.0$，专项训练 $3.1\sim3.5$。默认 $k_2=2.5$ 是“普通人有一定运动习惯”的中心值。

指数 0.10 和 0.15 是弱标度——它们反映的是人体测量学上的次级相关，不准确。这意味着身高体重从 70 kg/1.75 m 变化到 90 kg/1.90 m 时，$v_{\rm light}$ 的变化只有几个百分点，**远小于 $k_2$ 的不确定性**。

### 质量修正：有效动能与手臂惯性

核心物理假设：**人体在投掷过程中能够输出的总动能近似与投掷物质量无关**。Cross 对过臂投掷的实验测量支持这一近似：质量、手和前臂的总动能“几乎与物体质量无关”，尽管出手速度随质量增加而下降，但下降幅度远小于经典“固定能量传给物体”所预言的幅度[^3]。Linthorne 对铅球的分析也给出形式类似的速度–质量关系[^4]：

$$
v_0^2=\frac{2E_0}{m+m_0}
$$

其中 $m_0$ 是参与加速的“身体部件有效质量”。

据此，把总可用动能写成 $E_0=\frac12 m_{\rm eff}v_{\rm light}^2$，分配给投掷物质量 $m$ 和有效身体质量 $m_{\rm eff}$：

$$
\frac12(m+m_{\rm eff})v_0^2=\frac12 m_{\rm eff}v_{\rm light}^2
$$

解出：

$$
\boxed{v_0=v_{\rm light}\sqrt{\frac{m_{\rm eff}}{m_{\rm eff}+m}}}
$$

其中

$$
m_{\rm eff}=\alpha M
$$

$\alpha$ 是**双手投掷中参与加速的有效质量占体重的比例**。对双手过顶前抛，$\alpha\approx0.10\sim0.12$，默认 0.11。这个范围来自对铅球/链球等投掷生物力学文献中“有效质量”量级的归纳；它的作用是把“70 kg 的人投 2 kg 球”和“70 kg 的人投 7 kg 球”的速度差异控制在合理范围内。

当 $m\to0$ 时，$v_0\to v_{\rm light}$；当 $m\gg m_{\rm eff}$ 时，$v_0\propto m^{-1/2}$，即“重物速度下降”的经典标度。本模型正好落在这个插值区间内，对 $m=2\ \mathrm{kg}$ 是合理的。

### 释放高度

双手过顶前抛的释放点高于单手，且随身高近似线性缩放。采用

$$
h_0=1.05H
$$

铅球投掷中释放高度与身高之比约 $1.17$（旋转式），但双手前抛的释放点略低，取 $1.05$ 是保守的中心值[^5]。

### 发射角

实心球投掷的生物力学与教学文献给出的最优出手角范围集中在 $36^\circ\sim42^\circ$，常见取 $38^\circ\sim40^\circ$[^6]。含二次阻力时最优角确实会低于无阻力时的 $45^\circ$，随阻力强度增大而向 $35^\circ$ 附近移动[^7]。取 $\theta=38^\circ$ 与上述来源一致。

其他双手方式可改默认参数：

| 方式 | $\alpha$ | $\theta$ | $h_0$ | $k_2$ |
|------|------------|------------|---------|----------|
| 双手过顶前抛 | 0.11 | $38^\circ$ | $1.05H$ | 2.5 |
| 双手胸前推 | 0.08 | $35^\circ$ | $0.75H$ | 2.3 |
| 双手后抛 | 0.12 | $42^\circ$ | $1.00H$ | 2.6 |

## 数值积分与落地条件

初值：

$$
x(0)=0,\quad y(0)=h_0,\quad v_x(0)=v_0\cos\theta,\quad v_y(0)=v_0\sin\theta
$$

对第 1 节的四个一阶方程积分，落地事件：

$$
y(t_{\rm end})=0,\qquad y\text{ 从正变负}
$$

射程：

$$
R=x(t_{\rm end})
$$

由于 $\dot v_x$ 始终与 $v_x$ 反号，$v_x$ 单调减小但不会变号，所以 $R$ 就是总水平位移。数值积分使用自适应步长的高阶 Runge–Kutta 是合适的。

## 示例数值与敏感性

取 $M=70\ \mathrm{kg}$，$H=1.75\ \mathrm m$，$L_{\rm arm}=0.70\ \mathrm m$，$m=2\ \mathrm{kg}$，$k_2=2.5$，$\alpha=0.11$，$\theta=38^\circ$，橡胶球 $\rho_{\rm ball}=1200\ \mathrm{kg/m^3}$：

$$
v_{\rm light}=2.5\sqrt{9.81\times1.75}\approx10.35\ \mathrm{m/s}
$$

$$
m_{\rm eff}=0.11\times70=7.7\ \mathrm{kg}
$$

$$
v_0=10.35\sqrt{\frac{7.7}{7.7+2}}\approx9.22\ \mathrm{m/s}
$$

$$
r=\left(\frac{3\times2}{4\pi\times1200}\right)^{1/3}\approx0.0735\ \mathrm m,\quad A\approx0.0170\ \mathrm{m^2}
$$

$$
c=\frac{1.225\times0.47\times0.0170}{2\times2}\approx2.45\times10^{-3}\ \mathrm{m^{-1}}
$$

这个 $c$ 意味着在 $v\approx10\ \mathrm{m/s}$ 时，阻力减速度 $c v^2\approx0.245\ \mathrm{m/s^2}$，约为 $g$ 的 2.5%。**对 2 kg 橡胶实心球，空气阻力确实是次主导效应**，射程主要取决于 $v_0$ 的估算精度。若换成同质量钢球，$r\approx0.039\ \mathrm m$，$A$ 约小 3.5 倍，阻力几乎可以忽略。

![有无空气阻力对照](../images/shot-put-mass-range.png)

在默认参数下，空气阻力使 2 kg 铅球的射程从 10.34 m 降到 10.18 m，削减约 1.5%。这说明对于重球、低出手速度的投掷场景，阻力是二阶修正而非主导项；但在 0.5 kg 轻球端，两条线的间距明显变宽，阻力占比开始上升——这也正好落在前面讨论的“雷诺数与模型适用边界”之内。

对于模型的敏感性排序：

1. $k_2$：直接乘在 $v_0$ 上，射程近似随 $v_0^2$ 变化，是最大不确定性来源；
2. $\alpha$：通过 $\sqrt{m_{\rm eff}/(m_{\rm eff}+m)}$ 影响，对 $m=2\ \mathrm{kg}$ 时约 $0.89$，$\alpha$ 从 0.10 变到 0.12 只让 $v_0$ 变约 1%；
3. $\theta$：在 $38^\circ$ 附近，几度变化对射程影响是几个百分点；
4. $C_D$、$\rho_{\rm ball}$：对 2 kg 橡胶球，阻力贡献本身只有几个百分点，$C_D$ 的不确定性被进一步压缩。

## 在线计算器

注 ：下面是 `AI` 老师编写，因为我不会写前端。

下面按本文的公式直接算。默认参数就是上面示例里的那一组：70 kg、1.75 m、2 kg 橡胶球、38°。改完点“计算射程”就行，也可以切换三种投掷方式的预设。

<section class="shot-calc" data-shot-calc>
  <div class="shot-calc__presets" role="group" aria-label="预设投掷方式">
    <button type="button" data-preset="overhead">双手过顶前抛</button>
    <button type="button" data-preset="chest">双手胸前推</button>
    <button type="button" data-preset="back">双手后抛</button>
  </div>

  <form class="shot-calc__form">
    <label>
      <span>体重 M (kg)</span>
      <input type="number" data-field="M" value="70" step="any" min="1">
    </label>
    <label>
      <span>身高 H (m)</span>
      <input type="number" data-field="H" value="1.75" step="any" min="0.5">
    </label>
    <label>
      <span>肩到指尖 L_arm (m)</span>
      <input type="number" data-field="L_arm" value="0.70" step="any" min="0.1">
    </label>
    <label>
      <span>球质量 m (kg)</span>
      <input type="number" data-field="m" value="2" step="any" min="0.01">
    </label>
    <label>
      <span>爆发系数 k₂</span>
      <input type="number" data-field="k2" value="2.5" step="any" min="0.1">
    </label>
    <label>
      <span>有效质量系数 α</span>
      <input type="number" data-field="alpha" value="0.11" step="any" min="0.01" max="1">
    </label>
    <label>
      <span>发射角 θ (°)</span>
      <input type="number" data-field="theta" value="38" step="any" min="1" max="89">
    </label>
    <label>
      <span>释放高度比 h₀/H</span>
      <input type="number" data-field="h_ratio" value="1.05" step="any" min="0.2" max="2">
    </label>
    <label>
      <span>球密度 ρ_ball (kg/m³)</span>
      <input type="number" data-field="rho_ball" value="1200" step="any" min="100">
    </label>
    <label>
      <span>空气密度 ρ_air (kg/m³)</span>
      <input type="number" data-field="rho_air" value="1.225" step="any" min="0">
    </label>
    <label>
      <span>阻力系数 C_D</span>
      <input type="number" data-field="Cd" value="0.47" step="any" min="0">
    </label>
    <label>
      <span>重力加速度 g (m/s²)</span>
      <input type="number" data-field="g" value="9.81" step="any" min="0.1">
    </label>
  </form>

  <div class="shot-calc__actions">
    <button type="button" class="shot-calc__calc" data-calc>计算射程</button>
    <span class="shot-calc__note">RK4 数值积分，步长 0.001 s</span>
  </div>

  <div class="shot-calc__error" data-error hidden></div>
  <div class="shot-calc__results" data-results aria-live="polite" hidden>
    <div class="shot-calc__main">
      <span>估算射程</span>
      <strong><span data-out="range">--</span> m</strong>
    </div>
    <dl class="shot-calc__grid">
      <div><dt>无阻力射程</dt><dd><span data-out="range_no_drag">--</span> m</dd></div>
      <div><dt>估算初速度 v₀</dt><dd><span data-out="v0">--</span> m/s</dd></div>
      <div><dt>轻物参考速度</dt><dd><span data-out="v_light">--</span> m/s</dd></div>
      <div><dt>球半径 r</dt><dd><span data-out="r">--</span> cm</dd></div>
      <div><dt>迎风面积 A</dt><dd><span data-out="A">--</span> cm²</dd></div>
      <div><dt>阻力参数 c</dt><dd><span data-out="c">--</span> m⁻¹</dd></div>
      <div><dt>飞行时间</dt><dd><span data-out="t_end">--</span> s</dd></div>
      <div><dt>最大高度</dt><dd><span data-out="max_y">--</span> m</dd></div>
    </dl>
  </div>

  <div class="shot-calc__inverse">
    <div class="shot-calc__inverse-title">用实测射程反推 k₂</div>
    <div class="shot-calc__inverse-row">
      <label>
        <span>实测射程 R (m)</span>
        <input type="number" data-field="R_meas" value="10.18" step="any" min="0.01">
      </label>
      <label>
        <span>射程误差 ± (m)</span>
        <input type="number" data-field="R_err" value="0.10" step="any" min="0">
      </label>
      <button type="button" data-invert>反推 k₂</button>
    </div>
    <div class="shot-calc__inverse-out" data-inv-results aria-live="polite" hidden>
      <span>反推结果：k₂ ≈ <strong data-inv-out="k2_est">--</strong> ± <strong data-inv-out="k2_err">--</strong></span>
    </div>
  </div>
</section>

## 用实测射程反推 $k_2$

前面说了，$k_2$ 是模型里最“玄学”的参数，与其硬猜，不如拿卷尺量一次射程然后反推

固定其他参数后，射程 $R(k_2)$ 随 $k_2$ 单调增大，所以可以直接解

$$
R_{\rm model}(k_2) = R_{\rm measured}
$$

用二分法就能求出对应的 $k_2$，上面的计算器里已经加了一个“反推 $k_2$”的输入框

拿默认参数算一组：$M=70\ \mathrm{kg}$、$H=1.75\ \mathrm m$、$L_{\rm arm}=0.70\ \mathrm m$、$m=2\ \mathrm{kg}$、$\alpha=0.11$、$\theta=38^\circ$、$h_0/H=1.05$、$\rho_{\rm ball}=1200\ \mathrm{kg/m^3}$、$C_D=0.47$、$\rho_{\rm air}=1.225\ \mathrm{kg/m^3}$、$g=9.81\ \mathrm{m/s^2}$

取 $k_2=2.5$ 时：

$$
R \approx 10.18\ \mathrm m
$$

无阻力射程是 $10.34\ \mathrm m$，空气阻力大概吃掉了 $0.16\ \mathrm m$

数值积分这边，dt 从 $0.001\ \mathrm s$ 改成 $0.0001\ \mathrm s$，射程只差不到 $0.001\ \mathrm m$，所以数值误差基本可以忽略

如果实测射程是 $10.18\pm0.10\ \mathrm m$，反推出来：

$$
k_2 \approx 2.50 \pm 0.015
$$

也就是每 $0.1\ \mathrm m$ 的射程误差，大约对应 $\Delta k_2\approx0.015$。注意这组数只是拿默认参数演示，真正测的时候要用你自己的身高、体重、球质量和实测射程

## 模型局限与使用边界

- **$k_2$ 不是物理常数**，它是把技术、力量、协调性全部压缩进一个数的经验参数。要获得可靠预测，必须用至少一次实测射程来校准 $k_2$ 或直接反推 $v_0$。
- **有效质量模型是集总参数近似**，不能区分上下肢发力顺序、躯干旋转的贡献；它对 2～7 kg 投掷物的质量趋势是合理的，但不能用来优化技术动作。
- **$C_D=0.47$ 假设球不旋转**。实心球若带有明显旋转，马格努斯力会改变轨迹，本模型不包含该项。
- **空气密度恒定**：若在高原或高温环境使用，$\rho_{\rm air}$ 应替换为当地值，但修正量通常小于 $k_2$ 的不确定性。

## 完整代码

```python
# AI老师编写，我不会NUMPY

import numpy as np
from scipy.integrate import solve_ivp

# ===== 输入 =====
M = 70.0          # 体重 kg
H = 1.75          # 身高 m
L_arm = 0.70      # 肩到指尖 m，可取 0.40*H
m = 2.0           # 投掷物质量 kg；若 W 是重量N，则 m = W/9.81

# 双手过顶前抛默认参数
k2 = 2.5          # 普通人2.2-2.6，经常运动2.7-3.0，专项3.1-3.5
alpha = 0.11      # 双手有效质量系数 0.10-0.12
theta_deg = 38.0  # 发射角
h_ratio = 1.05    # 释放高度/身高

# 球和空气参数
rho_ball = 1200.0 # 橡胶实心球约1100-1400；钢球7850
rho_air = 1.225
Cd = 0.47
g = 9.81

# ===== 初速度估算 =====
v_light = k2 * np.sqrt(g*H) * (M/70.0)**0.10 * (L_arm/0.70)**0.15
m_eff = alpha * M
v0 = v_light * np.sqrt(m_eff / (m_eff + m))

# ===== 球半径和阻力系数 =====
V_ball = m / rho_ball
r = (3*V_ball/(4*np.pi))**(1/3)
A = np.pi * r**2
c = rho_air * Cd * A / (2*m)

# ===== 初始条件 =====
theta = np.deg2rad(theta_deg)
x0 = 0.0
y0 = h_ratio * H
vx0 = v0 * np.cos(theta)
vy0 = v0 * np.sin(theta)

def rhs(t, state):
    x, y, vx, vy = state
    v = np.hypot(vx, vy)
    ax = -c * v * vx
    ay = -g - c * v * vy
    return [vx, vy, ax, ay]

def hit_ground(t, state):
    return state[1]
hit_ground.terminal = True
hit_ground.direction = -1

sol = solve_ivp(
    rhs, [0, 30], [x0, y0, vx0, vy0],
    events=hit_ground,
    max_step=0.01,
    rtol=1e-8,
    atol=1e-10
)

t_end = sol.t_events[0][0]
x_end = sol.y_events[0][0][0]

print(f"双手轻物参考速度 = {v_light:.2f} m/s")
print(f"估算初速度 v0 = {v0:.2f} m/s")
print(f"球半径 r = {r*100:.2f} cm")
print(f"落地时间 = {t_end:.2f} s")
print(f"估算射程 = {x_end:.2f} m")
```

## 引用来源

[^1]: Hoerner, S. F. *Fluid-Dynamic Drag: Practical Information on Aerodynamic Drag and Hydrodynamic Resistance*. Hoerner Fluid Dynamics, 1965；球体阻力系数平台值 $C_D\approx0.47$。[Archive.org 在线全文](https://archive.org/details/FluidDynamicDragHoerner1965)

[^2]: 国际标准大气（ISA），海平面标准空气密度 $\rho_0=1.225\ \mathrm{kg/m^3}$。[International Standard Atmosphere](https://en.wikipedia.org/wiki/International_Standard_Atmosphere)

[^3]: Cross, R. "Physics of overarm throwing and the effect of projectile mass." *American Journal of Physics* **72**, 305–312 (2004). [DOI: 10.1119/1.1634964](https://doi.org/10.1119/1.1634964)

[^4]: Linthorne, N. P. "Optimum release angle in the shot put." *Journal of Sports Sciences* **19**, 359–372 (2001)；给出 $v_0^2=2E_0/(m+m_0)$ 形式的出手速度–质量关系。[DOI: 10.1080/02640410152006135](https://doi.org/10.1080/02640410152006135)

[^5]: Linthorne, N. P. "Optimum release angle in the shot put." *Journal of Sports Sciences* **19**, 359–372 (2001)；铅球释放高度/身高比约 1.17（旋转式），双手前抛取 1.05 为保守中心值。[DOI: 10.1080/02640410152006135](https://doi.org/10.1080/02640410152006135)

[^6]: 实心球投掷教学与生物力学文献给出的最优出手角范围 $36^\circ\sim42^\circ$。[Linthorne 2006](https://arxiv.org/abs/physics/0601148)；[Ogata & Sekioka 1994](https://doi.org/10.7219/jjses.14.49)

[^7]: Parker, G. W. "Projectile motion with air resistance quadratic in the speed." *American Journal of Physics* **45**, 606–610 (1977). [DOI: 10.1119/1.10812](https://doi.org/10.1119/1.10812)；Corvo, A. "Subtle features in projectile motion with quadratic drag found through Taylor series expansions." *American Journal of Physics* **90**, 135–140 (2022). [DOI: 10.1119/10.0009227](https://doi.org/10.1119/10.0009227)
