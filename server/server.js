// server.js — نقطة الدخول للتشغيل المحلي. على Vercel بيُستخدم api/index.js بدله.
import 'dotenv/config'
import app from './app.js'

const PORT = Number(process.env.PORT) || 4000
app.listen(PORT, () => {
  console.log(`[server] NetraOps API شغّال على http://localhost:${PORT}`)
})
