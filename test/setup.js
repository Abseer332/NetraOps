import '@testing-library/jest-dom/vitest'
// recharts بيحتاج أبعاد للـ ResponsiveContainer؛ في jsdom منعملها mock بسيط
global.ResizeObserver = class { observe(){} unobserve(){} disconnect(){} }
Object.defineProperty(HTMLElement.prototype, 'offsetWidth', { configurable: true, value: 800 })
Object.defineProperty(HTMLElement.prototype, 'offsetHeight', { configurable: true, value: 300 })
