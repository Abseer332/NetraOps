import { describe, it, expect, beforeEach, vi } from 'vitest'
import { render, screen, fireEvent, waitFor, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import App from '../src/App.jsx'

const sample = {
  devices: [
    { id: 'dev-01', name: 'Core Router 01', type: 'router', ip: '10.0.0.1', status: 'online', location: 'DC-A', lastSeen: new Date().toISOString(), bandwidthMbps: 612, spark: [500,520,610,590,640] },
    { id: 'dev-08', name: 'Access Switch B', type: 'switch', ip: '10.0.2.2', status: 'offline', location: 'DC-B', lastSeen: new Date().toISOString(), bandwidthMbps: 0, spark: [0,0,0,0,0] },
  ],
  network: [
    { t: new Date(Date.now()-8000).toISOString(), totalMbps: 1200 },
    { t: new Date(Date.now()-4000).toISOString(), totalMbps: 1320 },
    { t: new Date().toISOString(), totalMbps: 1280 },
  ],
  summary: { total: 2, online: 1, warning: 0, offline: 1 },
  updatedAt: new Date().toISOString(),
}

beforeEach(() => {
  global.fetch = vi.fn(async (url) => ({
    ok: true,
    status: 200,
    json: async () => sample,
  }))
  localStorage.clear()
})

const renderApp = () => render(<MemoryRouter initialEntries={['/']}><App /></MemoryRouter>)

describe('NetraOps dashboard', () => {
  it('بيرندر الكروت والملخص من بيانات الـ API', async () => {
    renderApp()
    // الاسم بيظهر مرتين: في الكارت وفي الجدول
    const hits = await screen.findAllByText('Core Router 01')
    expect(hits.length).toBeGreaterThanOrEqual(2)
    expect(screen.getAllByText('Access Switch B').length).toBeGreaterThanOrEqual(2)
    expect(screen.getByText('Total devices')).toBeInTheDocument()
  })

  it('بيبدّل اللغة للعربي ويغيّر اتجاه المستند', async () => {
    renderApp()
    await screen.findAllByText('Core Router 01')
    fireEvent.click(screen.getByRole('button', { name: /العربية/i }))
    await waitFor(() => expect(document.documentElement.dir).toBe('rtl'))
    expect(screen.getByText('إجمالي الأجهزة')).toBeInTheDocument()
  })

  it('بيبدّل الثيم لـ light', async () => {
    renderApp()
    await screen.findAllByText('Core Router 01')
    fireEvent.click(screen.getByRole('button', { name: /switch to light/i }))
    await waitFor(() => expect(document.documentElement.getAttribute('data-theme')).toBe('light'))
  })

  it('الفلترة بالحالة بتشتغل في الجدول', async () => {
    renderApp()
    await screen.findAllByText('Core Router 01')
    // فلتر «غير متصل» المفروض يخفي الراوتر المتصل من الجدول
    const offlineChips = screen.getAllByRole('button', { name: /Offline/i })
    fireEvent.click(offlineChips[offlineChips.length - 1])
    await waitFor(() => {
      const table = document.querySelector('table.devices')
      expect(within(table).queryByText('Core Router 01')).toBeNull()
      expect(within(table).getByText('Access Switch B')).toBeInTheDocument()
    })
  })
})
