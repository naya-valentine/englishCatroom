import 'dotenv/config'
import app from './app.js'

const PORT = process.env.PORT

const server = app.listen(PORT, ()=>{
    console.log(`App is listening in ${PORT}`)
})

let shuttingDown = false
const shutdown = (signal) => {
    if (shuttingDown) {
        return
    }
    shuttingDown = true
    
    server.closeIdleConnections()
    const timer = setTimeout(()=>{
        console.log('Forced shutdown')
        process.exit(1)
    }, 15000)
    timer.unref()
    server.close((err)=>{
        clearTimeout(timer)
        if (err) {
            console.log('Error occured')
            process.exit(1)
        } else {
            console.log('Server closed cleanly')
            process.exit(0)
        }
    })
    
}

process.on('SIGINT', ()=>(shutdown('SIGINT')))
process.on('SIGTERM', ()=>(shutdown('SIGTERM')))