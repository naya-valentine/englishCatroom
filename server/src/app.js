import express from 'express'
import morgan from 'morgan'
import contentRouter from './routes/content.js'
import healthRouter from './routes/health.js'
import errorHanlder from './middleware/error.js'
const app = express()

app.use(express.json())
app.use(morgan('dev'))
app.use('/', contentRouter)
app.use('/health', healthRouter)
app.use((req, res)=>{
    res.status(404).json({error: 'Path not found'})
})
app.use(errorHanlder)

export default app