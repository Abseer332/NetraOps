// content.js — كل النصوص ثنائية اللغة في مكان واحد (نفس أسلوب مشروع بُنيان).
// مفيش أي نص مكتوب جوه المكوّنات؛ كله بيتسحب من هنا حسب اللغة المختارة.

export const STRINGS = {
  en: {
    dir: 'ltr',
    brand: { name: 'NetraOps', tagline: 'Network operations center' },
    header: {
      live: 'Live',
      paused: 'Reconnecting',
      updated: 'Updated',
      toLight: 'Switch to light',
      toDark: 'Switch to dark',
      toArabic: 'العربية',
      toEnglish: 'English',
    },
    summary: {
      total: 'Total devices',
      online: 'Online',
      warning: 'Warning',
      offline: 'Offline',
    },
    status: { online: 'Online', warning: 'Warning', offline: 'Offline' },
    type: { server: 'Server', router: 'Router', switch: 'Switch', client: 'Client' },
    card: {
      bandwidth: 'Bandwidth',
      lastSeen: 'Last seen',
      open: 'Open device',
    },
    chart: {
      title: 'Network bandwidth',
      subtitle: 'Total throughput across active devices',
      unit: 'Mbps',
      now: 'Now',
    },
    table: {
      title: 'All devices',
      search: 'Search by name or IP…',
      all: 'All',
      device: 'Device',
      type: 'Type',
      ip: 'IP address',
      status: 'Status',
      bandwidth: 'Bandwidth',
      lastSeen: 'Last seen',
      empty: 'No devices match your filters.',
      countLabel: 'shown',
    },
    alert: {
      offlineTitle: 'Device offline',
      offlineBody: (name) => `${name} stopped responding and is now offline.`,
      dismiss: 'Dismiss',
    },
    detail: {
      back: 'Back to dashboard',
      overview: 'Overview',
      ip: 'IP address',
      type: 'Device type',
      location: 'Location',
      uptime: 'Uptime',
      lastSeen: 'Last seen',
      status: 'Status',
      history: 'Bandwidth history',
      controls: 'Manual control',
      controlsHint: 'Override this device status (sent to the API).',
      setOnline: 'Set online',
      setWarning: 'Set warning',
      setOffline: 'Set offline',
      updating: 'Updating…',
      updateError: 'Could not update the device. Try again.',
      notFound: 'This device does not exist.',
    },
    footer: {
      note: 'Demo project — simulated network data.',
      by: 'Built by',
    },
    common: {
      loading: 'Loading network…',
      error: 'Could not reach the API. Is the server running?',
      retry: 'Retry',
    },
    time: {
      now: 'just now',
      sec: (n) => `${n}s ago`,
      min: (n) => `${n} min ago`,
      hour: (n) => `${n}h ago`,
      day: (n) => `${n}d ago`,
      uptime: (d, h, m) => {
        const parts = []
        if (d) parts.push(`${d}d`)
        if (h || d) parts.push(`${h}h`)
        parts.push(`${m}m`)
        return parts.join(' ')
      },
    },
  },

  ar: {
    dir: 'rtl',
    brand: { name: 'NetraOps', tagline: 'مركز عمليات الشبكة' },
    header: {
      live: 'مباشر',
      paused: 'إعادة اتصال',
      updated: 'آخر تحديث',
      toLight: 'الوضع الفاتح',
      toDark: 'الوضع الداكن',
      toArabic: 'العربية',
      toEnglish: 'English',
    },
    summary: {
      total: 'إجمالي الأجهزة',
      online: 'متصل',
      warning: 'تحذير',
      offline: 'غير متصل',
    },
    status: { online: 'متصل', warning: 'تحذير', offline: 'غير متصل' },
    type: { server: 'سيرفر', router: 'راوتر', switch: 'سويتش', client: 'جهاز عميل' },
    card: {
      bandwidth: 'استهلاك الباندويث',
      lastSeen: 'آخر ظهور',
      open: 'فتح الجهاز',
    },
    chart: {
      title: 'استهلاك الشبكة',
      subtitle: 'إجمالي التدفق عبر الأجهزة النشطة',
      unit: 'ميجابت/ث',
      now: 'الآن',
    },
    table: {
      title: 'كل الأجهزة',
      search: 'ابحث بالاسم أو الـ IP…',
      all: 'الكل',
      device: 'الجهاز',
      type: 'النوع',
      ip: 'عنوان الـ IP',
      status: 'الحالة',
      bandwidth: 'الباندويث',
      lastSeen: 'آخر ظهور',
      empty: 'مفيش أجهزة مطابقة للفلاتر.',
      countLabel: 'ظاهر',
    },
    alert: {
      offlineTitle: 'جهاز غير متصل',
      offlineBody: (name) => `${name} توقف عن الاستجابة وبقى غير متصل.`,
      dismiss: 'إغلاق',
    },
    detail: {
      back: 'رجوع للوحة',
      overview: 'نظرة عامة',
      ip: 'عنوان الـ IP',
      type: 'نوع الجهاز',
      location: 'الموقع',
      uptime: 'مدة التشغيل',
      lastSeen: 'آخر ظهور',
      status: 'الحالة',
      history: 'سجل الباندويث',
      controls: 'تحكم يدوي',
      controlsHint: 'غيّر حالة الجهاز يدويًا (بيتبعت للـ API).',
      setOnline: 'تعيين متصل',
      setWarning: 'تعيين تحذير',
      setOffline: 'تعيين غير متصل',
      updating: 'بيتحدّث…',
      updateError: 'مش قادر أحدّث الجهاز. جرّب تاني.',
      notFound: 'الجهاز ده مش موجود.',
    },
    footer: {
      note: 'مشروع Demo — بيانات شبكة محاكاة.',
      by: 'تنفيذ',
    },
    common: {
      loading: 'بيحمّل الشبكة…',
      error: 'مش قادر أوصل للـ API. اتأكد إن السيرفر شغّال.',
      retry: 'إعادة المحاولة',
    },
    time: {
      now: 'الآن',
      sec: (n) => `من ${n} ثانية`,
      min: (n) => `من ${n} دقيقة`,
      hour: (n) => `من ${n} ساعة`,
      day: (n) => `من ${n} يوم`,
      uptime: (d, h, m) => {
        const parts = []
        if (d) parts.push(`${d}ي`)
        if (h || d) parts.push(`${h}س`)
        parts.push(`${m}د`)
        return parts.join(' ')
      },
    },
  },
}

// وقت نسبي مقروء («من 3 دقايق») بحسب اللغة
export function formatRelative(iso, lang) {
  const tt = STRINGS[lang].time
  const diff = Math.max(0, Date.now() - new Date(iso).getTime())
  const s = Math.floor(diff / 1000)
  if (s < 5) return tt.now
  if (s < 60) return tt.sec(s)
  const m = Math.floor(s / 60)
  if (m < 60) return tt.min(m)
  const h = Math.floor(m / 60)
  if (h < 24) return tt.hour(h)
  return tt.day(Math.floor(h / 24))
}

// مدة التشغيل بصيغة مختصرة
export function formatUptime(seconds, lang) {
  const tt = STRINGS[lang].time
  const d = Math.floor(seconds / 86400)
  const h = Math.floor((seconds % 86400) / 3600)
  const m = Math.floor((seconds % 3600) / 60)
  return tt.uptime(d, h, m)
}
