// quick example server. In production, secure and validate data.
import express from 'express'
import cors from 'cors'


const app = express()
app.use(cors())
app.use(express.json())


app.post('/api/contact', (req, res) => {
const { name, email, message } = req.body
console.log('Contact:', name, email, message)
// Here you'd send an email (SendGrid/SES) or store to DB
res.json({ ok: true })
})


app.listen(5173, ()=>console.log('Contact API running on :5173'))