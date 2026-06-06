// Importa a framework Express
const express = require('express')

//Criar uma instância do Express
const app = express()

//Define a porta onde o servidor será exeutado
const port = 3000

//Configura o EJs como motor  de template
app.set('view engine', 'ejs')

//Rota
app.get('/saudacao', (req, res) => {
    res.send('Olá Mundo!')
})

app.get('/', (req, res) => {
    res.render("inicial")
})

//Faz o servidor "escutar" as requisições da porta especifica
app.listen(port, () => {
    console.log(`Servidor rodando em: http://localhost:${port}`)
})