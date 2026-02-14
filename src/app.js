const  express = require('express')
const noteModel = require('./models/notes.model')
const app = express()
app.use(express.json())

/* 
  post
 req.body = {title, description}
*/

app.post('/note', async(req,res) => {
    const {title, description} = req.body
   const note =  await noteModel.create({
        title, description
    })
    res.status(201).json({
        message: "Note created Successfully",
        note
    })

    noteModel

} )




module.exports = app



