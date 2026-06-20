import SummaryBar from '../components/SummaryBar.jsx'
import DeviceCard from '../components/DeviceCard.jsx'
import BandwidthChart from '../components/BandwidthChart.jsx'
import DevicesTable from '../components/DevicesTable.jsx'

export default function Dashboard({ data, t, lang }) {
  const { devices, network, summary } = data
  return (
    <div className="fade-in">
      <SummaryBar t={t} summary={summary} />

      <section className="section" aria-label={t.brand.tagline}>
        <div className="cards">
          {devices.map((d) => (
            <DeviceCard key={d.id} device={d} t={t} lang={lang} />
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <h2>{t.chart.title}</h2>
          <span className="sub">{t.chart.subtitle}</span>
        </div>
        <div className="panel">
          <BandwidthChart data={network} t={t} />
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <h2>{t.table.title}</h2>
        </div>
        <DevicesTable devices={devices} t={t} lang={lang} />
      </section>
    </div>
  )
}
