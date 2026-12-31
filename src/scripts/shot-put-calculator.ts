const presets: Record<string, Record<string, string>> = {
  overhead: { alpha: '0.11', theta: '38', h_ratio: '1.05', k2: '2.5' },
  chest: { alpha: '0.08', theta: '35', h_ratio: '0.75', k2: '2.3' },
  back: { alpha: '0.12', theta: '42', h_ratio: '1.00', k2: '2.6' },
}

function readNumber(root: HTMLElement, field: string): number {
  const input = root.querySelector<HTMLInputElement>(`[data-field="${field}"]`)
  return Number(input?.value)
}

function format(value: number, digits = 2): string {
  return Number.isFinite(value) ? value.toFixed(digits) : '--'
}

interface Params {
  M: number
  H: number
  L_arm: number
  m: number
  alpha: number
  thetaDeg: number
  hRatio: number
  rhoBall: number
  rhoAir: number
  Cd: number
  g: number
}

function readParams(root: HTMLElement) {
  const params: Params = {
    M: readNumber(root, 'M'),
    H: readNumber(root, 'H'),
    L_arm: readNumber(root, 'L_arm'),
    m: readNumber(root, 'm'),
    alpha: readNumber(root, 'alpha'),
    thetaDeg: readNumber(root, 'theta'),
    hRatio: readNumber(root, 'h_ratio'),
    rhoBall: readNumber(root, 'rho_ball'),
    rhoAir: readNumber(root, 'rho_air'),
    Cd: readNumber(root, 'Cd'),
    g: readNumber(root, 'g'),
  }
  const k2 = readNumber(root, 'k2')
  const values = [...Object.values(params), k2]
  const valid = values.every(Number.isFinite)
    && params.M > 0 && params.H > 0 && params.L_arm > 0 && params.m > 0
    && k2 > 0 && params.alpha > 0 && params.alpha <= 1
    && params.thetaDeg > 0 && params.thetaDeg < 90
    && params.hRatio > 0 && params.rhoBall > 0 && params.rhoAir >= 0
    && params.Cd >= 0 && params.g > 0
  return valid ? { params, k2 } : null
}

function derive(params: Params, k2: number) {
  const { M, H, L_arm, m, alpha, thetaDeg, hRatio, rhoBall, rhoAir, Cd, g } = params
  const vLight = k2 * Math.sqrt(g * H) * (M / 70) ** 0.10 * (L_arm / 0.70) ** 0.15
  const mEff = alpha * M
  const v0 = vLight * Math.sqrt(mEff / (mEff + m))
  const volume = m / rhoBall
  const r = (3 * volume / (4 * Math.PI)) ** (1 / 3)
  const A = Math.PI * r * r
  const c = rhoAir * Cd * A / (2 * m)
  const theta = thetaDeg * Math.PI / 180
  const y0 = hRatio * H
  const vx0 = v0 * Math.cos(theta)
  const vy0 = v0 * Math.sin(theta)
  return { vLight, mEff, v0, r, A, c, y0, vx0, vy0 }
}

function simulate(g: number, c: number, y0: number, vx0: number, vy0: number) {
  const dt = 0.001
  let t = 0
  let x = 0
  let y = y0
  let vx = vx0
  let vy = vy0
  let maxY = y
  const maxT = 60

  const deriv = (svx: number, svy: number) => {
    const v = Math.hypot(svx, svy)
    return [svx, svy, -c * v * svx, -g - c * v * svy]
  }

  while (t < maxT) {
    const px = x
    const py = y
    const k1 = deriv(vx, vy)
    const k2 = deriv(vx + 0.5 * dt * k1[2], vy + 0.5 * dt * k1[3])
    const k3 = deriv(vx + 0.5 * dt * k2[2], vy + 0.5 * dt * k2[3])
    const k4 = deriv(vx + dt * k3[2], vy + dt * k3[3])

    x += dt / 6 * (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0])
    y += dt / 6 * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1])
    vx += dt / 6 * (k1[2] + 2 * k2[2] + 2 * k3[2] + k4[2])
    vy += dt / 6 * (k1[3] + 2 * k2[3] + 2 * k3[3] + k4[3])
    t += dt
    maxY = Math.max(maxY, y)

    if (y <= 0) {
      const ratio = py / (py - y)
      return {
        tEnd: t - dt + ratio * dt,
        range: px + ratio * (x - px),
        maxY,
      }
    }
  }

  return { tEnd: t, range: x, maxY }
}

function rangeForK2(params: Params, k2: number): number {
  const derived = derive(params, k2)
  return simulate(params.g, derived.c, derived.y0, derived.vx0, derived.vy0).range
}

function invertK2(params: Params, targetRange: number): number | null {
  let lo = 0.05
  let hi = 10
  const rLo = rangeForK2(params, lo)
  const rHi = rangeForK2(params, hi)
  if (targetRange < rLo || targetRange > rHi)
    return null
  for (let i = 0; i < 60; i++) {
    const mid = (lo + hi) / 2
    if (rangeForK2(params, mid) < targetRange)
      lo = mid
    else
      hi = mid
  }
  return (lo + hi) / 2
}

function calculate(root: HTMLElement) {
  const errorBox = root.querySelector<HTMLElement>('[data-error]')!
  const resultsBox = root.querySelector<HTMLElement>('[data-results]')!
  const showError = (message: string) => {
    errorBox.textContent = message
    errorBox.hidden = false
    resultsBox.hidden = true
  }

  const read = readParams(root)
  if (!read) {
    showError('参数不合法：请检查是否都为正数，α 在 (0,1]，θ 在 (0°,90°)。')
    return
  }

  const { params, k2 } = read
  const d = derive(params, k2)
  const result = simulate(params.g, d.c, d.y0, d.vx0, d.vy0)
  const tNoDrag = (d.vy0 + Math.sqrt(d.vy0 * d.vy0 + 2 * params.g * d.y0)) / params.g
  const rangeNoDrag = d.vx0 * tNoDrag

  errorBox.hidden = true
  resultsBox.hidden = false
  const outputs: Record<string, string> = {
    range: format(result.range),
    range_no_drag: format(rangeNoDrag),
    v0: format(d.v0),
    v_light: format(d.vLight),
    r: format(d.r * 100),
    A: format(d.A * 10000),
    c: format(d.c, 5),
    t_end: format(result.tEnd),
    max_y: format(result.maxY),
  }
  resultsBox.querySelectorAll<HTMLElement>('[data-out]').forEach((node) => {
    const key = node.dataset.out ?? ''
    node.textContent = outputs[key] ?? '--'
  })
}

function invertFromInput(root: HTMLElement) {
  const errorBox = root.querySelector<HTMLElement>('[data-error]')!
  const invBox = root.querySelector<HTMLElement>('[data-inv-results]')!
  const showError = (message: string) => {
    errorBox.textContent = message
    errorBox.hidden = false
    invBox.hidden = true
  }

  const read = readParams(root)
  if (!read) {
    showError('参数不合法：请检查是否都为正数，α 在 (0,1]，θ 在 (0°,90°)。')
    return
  }

  const Rmeas = readNumber(root, 'R_meas')
  const Rerr = readNumber(root, 'R_err')
  if (!Number.isFinite(Rmeas) || !Number.isFinite(Rerr) || Rmeas <= 0 || Rerr < 0) {
    showError('实测射程必须为正数，误差范围不能为负。')
    return
  }

  const kEst = invertK2(read.params, Rmeas)
  if (kEst === null) {
    showError('这个射程超出了当前参数下的可解范围。')
    return
  }

  const kLo = invertK2(read.params, Math.max(0.001, Rmeas - Rerr))
  const kHi = invertK2(read.params, Rmeas + Rerr)
  const kErr = kLo !== null && kHi !== null ? (kHi - kLo) / 2 : 0

  errorBox.hidden = true
  invBox.hidden = false
  const setOut = (name: string, value: string) => {
    const node = invBox.querySelector<HTMLElement>(`[data-inv-out="${name}"]`)
    if (node)
      node.textContent = value
  }
  setOut('k2_est', format(kEst, 3))
  setOut('k2_err', format(kErr, 3))
}

function initCalculator(root: HTMLElement) {
  if (root.dataset.ready === '1')
    return
  root.dataset.ready = '1'

  root.querySelector<HTMLElement>('[data-calc]')?.addEventListener('click', () => calculate(root))
  root.querySelector<HTMLElement>('[data-invert]')?.addEventListener('click', () => invertFromInput(root))
  root.querySelectorAll<HTMLButtonElement>('[data-preset]').forEach((button) => {
    button.addEventListener('click', () => {
      const preset = presets[button.dataset.preset ?? '']
      if (!preset)
        return
      Object.entries(preset).forEach(([field, value]) => {
        const input = root.querySelector<HTMLInputElement>(`[data-field="${field}"]`)
        if (input)
          input.value = value
      })
      calculate(root)
      invertFromInput(root)
    })
  })
  root.querySelector<HTMLFormElement>('form')?.addEventListener('submit', (event) => {
    event.preventDefault()
    calculate(root)
  })

  calculate(root)
  invertFromInput(root)
}

function initAll() {
  document.querySelectorAll<HTMLElement>('[data-shot-calc]').forEach(initCalculator)
}

if (document.readyState === 'loading')
  document.addEventListener('DOMContentLoaded', initAll)
else
  initAll()
document.addEventListener('astro:page-load', initAll)
