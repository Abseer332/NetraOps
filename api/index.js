// api/index.js — نقطة دخول الـ API على Vercel (serverless function).
// vercel.json بيوجّه كل /api/* للملف ده، وتطبيق Express بيتولّى التوجيه الداخلي.
import app from '../server/app.js'

export default app
