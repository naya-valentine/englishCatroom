export default function errorHandler (err, req, res, next) {
    console.log(err.stack)
    const status = err.status || err.statusCode || 500
    if (status>=500) {
        res.status(500).json({error: 'Internal server error'})
    } else {
        res.status(status).json({error: err.message})
    }
}