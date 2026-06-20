// illustrations.jsx — كل الرسومات المخصصة بالكود (مفيش صور خارجية محمية بحقوق).
// العنصر المميز للمشروع: خط إشارة/نبض زي شاشة الـ oscilloscope بيتحرك حي،
// بيمثّل «نبض الشبكة». بيتجمّد تلقائيًا لو المستخدم مفعّل prefers-reduced-motion (عبر CSS).

// نمط متكرّر لموجة الإشارة (tile عرضه 240). البداية والنهاية على نفس الارتفاع
// عشان التكرار يبقى متصل بدون قطع.
const WAVE =
  'M0 28 H34 l5 -5 l5 10 l4 -16 l5 11 H80 l6 0 l6 -16 l7 26 l6 -10 H150 l5 -4 l6 8 l5 -4 H240'

export function SignalLine({ height = 44, className = '' }) {
  // ثلاث نسخ من الموجة جنب بعض (0 / 240 / 480) داخل مجموعة بتتحرك بمقدار tile واحد،
  // فالشاشة (0..480) دايمًا مغطّاة بدون فراغ.
  return (
    <svg
      className={`signal ${className}`}
      viewBox="0 0 480 56"
      preserveAspectRatio="none"
      height={height}
      width="100%"
      role="img"
      aria-label="Network signal monitor"
    >
      <g className="signal-scroll" fill="none" stroke="var(--signal)" strokeWidth="2"
         strokeLinecap="round" strokeLinejoin="round">
        <path d={WAVE} />
        <path d={WAVE} transform="translate(240,0)" />
        <path d={WAVE} transform="translate(480,0)" />
      </g>
    </svg>
  )
}

export function LogoMark({ size = 30 }) {
  // علامة مميزة: عقدة مركزية تطلع منها أقواس إشارة (broadcast/pulse).
  const s = size
  return (
    <svg width={s} height={s} viewBox="0 0 32 32" role="img" aria-label="NetraOps">
      <circle cx="16" cy="16" r="3.4" fill="var(--accent)" />
      <g fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" opacity="0.9">
        <path d="M22 10a8.5 8.5 0 0 1 0 12" />
        <path d="M10 22a8.5 8.5 0 0 1 0 -12" />
      </g>
      <g fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" opacity="0.45">
        <path d="M25.5 6a13 13 0 0 1 0 20" />
        <path d="M6.5 26a13 13 0 0 1 0 -20" />
      </g>
    </svg>
  )
}

export function Flatline() {
  // رسمة الحالة الفارغة: خط ثابت فيه فجوة صغيرة (مفيش إشارة).
  return (
    <svg width="120" height="40" viewBox="0 0 120 40" role="img" aria-hidden="true"
         fill="none" stroke="var(--muted)" strokeWidth="2" strokeLinecap="round">
      <path d="M4 20 H52" opacity="0.6" />
      <path d="M68 20 H116" opacity="0.6" />
      <circle cx="60" cy="20" r="2.5" fill="var(--muted)" stroke="none" opacity="0.6" />
    </svg>
  )
}
