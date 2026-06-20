// seedData.js — البيانات الأولية للأجهزة (كموديول JS عشان يشتغل على أي بيئة بدون مشاكل import JSON).
export const SEED_DEVICES = [
  { id: 'dev-01', name: 'Core Router 01', type: 'router', ip: '10.0.0.1', status: 'online', location: 'DC-A / Rack 1', baseMbps: 600 },
  { id: 'dev-02', name: 'Edge Firewall', type: 'router', ip: '10.0.0.2', status: 'online', location: 'DC-A / Rack 1', baseMbps: 380 },
  { id: 'dev-03', name: 'App Server 01', type: 'server', ip: '10.0.1.11', status: 'online', location: 'DC-A / Rack 3', baseMbps: 250 },
  { id: 'dev-04', name: 'App Server 02', type: 'server', ip: '10.0.1.12', status: 'warning', location: 'DC-A / Rack 3', baseMbps: 250 },
  { id: 'dev-05', name: 'Database Primary', type: 'server', ip: '10.0.1.21', status: 'online', location: 'DC-A / Rack 4', baseMbps: 190 },
  { id: 'dev-06', name: 'Database Replica', type: 'server', ip: '10.0.1.22', status: 'online', location: 'DC-B / Rack 2', baseMbps: 100 },
  { id: 'dev-07', name: 'Access Switch A', type: 'switch', ip: '10.0.2.1', status: 'online', location: 'DC-A / Rack 2', baseMbps: 520 },
  { id: 'dev-08', name: 'Access Switch B', type: 'switch', ip: '10.0.2.2', status: 'offline', location: 'DC-B / Rack 1', baseMbps: 480 },
  { id: 'dev-09', name: 'Backup Node', type: 'server', ip: '10.0.1.31', status: 'online', location: 'DC-B / Rack 3', baseMbps: 70 },
  { id: 'dev-10', name: 'Ops Workstation', type: 'client', ip: '10.0.3.45', status: 'online', location: 'Office / Floor 2', baseMbps: 40 },
  { id: 'dev-11', name: 'Monitoring Probe', type: 'client', ip: '10.0.3.99', status: 'online', location: 'Office / Floor 2', baseMbps: 25 },
]
