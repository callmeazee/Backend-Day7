
require("dotenv").config
app = require('./src/app')
connectToDb = require('./src/config/database')
connectToDb()

app.listen(3000,() => {
    console.log('server is running on port 3000')
})