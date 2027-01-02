---
title: "高中生的微积分教程"
published: 2027-01-01
description: "对于高中生的微积分课程"
updated: ''
tags:
  - "maths"
  - "calculus"
draft: false
pin: 0
toc: true
lang: "zh"
abbrlink: "calculus-for-high-schoolers"
---

# 适合高中生体质的微积分教程

## 先说点废话

本人中学生，写的东西可能有点错误或者不严谨，遇到一些不懂得我全部引用链接

其实微积分不用严谨的话来说就十分**简单**了


## 正文
> Calculus is the branch of mathematics that studies continuous change, and is the principal precursor of modern mathematical analysis. Originally called infinitesimal calculus or the calculus of infinitesimals, it has two major branches, differential calculus and integral calculus. Differential calculus studies instantaneous rates of change and slopes of curves; integral calculus studies accumulation of quantities and areas under or between curves. These two branches are related to each other by the fundamental theorem of calculus. Calculus uses convergence of infinite sequences and infinite series to a well-defined mathematical limit.
>
> —— <cite>Wikipedia Calculas[^1]</cite>
[^1]: [微积分](https://en.wikipedia.org/wiki/Calculus) 是数学中的重要学科。

### 1. 函数的概念
函数在我们初中时提到过，本质上就是两个变量的关系。

到了高中，函数变成了 $ f(x) $ , 函数又变成了一种映射

简单介绍一下：

![作者画工不好，体谅一下](../images/calculus1.png)

详细见上图，$f$ 就是函数，它代表把 $A$ 集合的东西映射到 $B$ 集合上，满足一个 $A$ 集合的东西只能有一个$B$ 集合上的东西与其对应。

但是 多个 $A$ 集合上的东西却可以映射到同一个 $B$ 集合上的东西。

为了偷懒，我们把它写成 $f(x) = x + 1$ 这类的形式。

我解释一下：$f$ 是函数的名字， $x$ 是要传给函数的变量， 后面的 $x + 1$ 是函数返回来的数值（不一定是数值，因为B集合可以装任何东西）。

可以类比成下面：

```python
def f(x):
  return x + 1
```

