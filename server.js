import express from 'express'
import cookieParser from 'cookie-parser'

const app = express()

app.use(cookieParser())

app.get('/', (req, res) =>{
    res.send("Guena cabros")
})

app.get('/setcookies', (req, res) =>{
    res.cookie('my_cookie_name', "mi potro-cookie", {
        maxAge: 7000, //segundos que caducara la cookie
        httpOnly:true, // esto es para que no aparezca desde consola
    })
        
    res.send("Guena cabros x2")
})
//leer cookies
app.get('/getcookies', (req,res) =>{
    console.log(req.cookies)
    res.send("Leyendo potro-cookies")
})

app.listen(3000)
console.log(`Servidor escuchado desde el puerto 3000`)
