const express = require('express')
const SongsRoutes = require('./routes/songs.routes')

const app = express()
app.use(express.json())
app.use('/', SongsRoutes)



module.exports = app