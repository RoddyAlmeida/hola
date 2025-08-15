import express from 'express'

import answers_router from './routes/answers.js'

console.log("Servicio de Administración de Sistemas Operativos")

const PORT=3000

const app = express()

app.use('/answers', answers_router)

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.listen(PORT, ()=>{
    console.log(`Servicio activo en http://localhost:${PORT}/answers`)
})
