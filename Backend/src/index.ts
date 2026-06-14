import express from 'express'
import cors from 'cors'
import routes from './routes/index.js'
import { logger } from './config/logger.js'

const app = express()
const PORT = Number(process.env.PORT) || 4000

app.use(cors({ origin: ['http://localhost:3000', 'http://localhost:5173'], credentials: true }))
app.use(express.json())

app.use('/api', routes)

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() })
})

app.listen(PORT, () => {
  logger.info(`Backend corriendo en http://localhost:${PORT}`)
})
