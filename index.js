const express = require('express');
const {errorLogs, handlerError} = require ('./middleware/error.handler')
const apiRouter = require ('./server');
const app = express();
const cors = require('cors');
const port = process.env.PORT || 3000;

app.use(cors()) //habilitar cors
app.use(express.json()); //middleware para que el servidor entienda json

//rec -> request (solicitud)
//res -> response (respuesta)
app.get('/', (req, res) => {
  res.send('Hola mundo');
});

//llamando al server
apiRouter(app)

//siempre denajo de la ruta colocal cada uno0 de los errores que hay
app.use(handlerError)
app.use(errorLogs)

//para correr en el puerto 3000
app.listen(port, (req,res) => {
  console.log(`Servidor escuchando en http://localhost:${port}`);
});


module.exports = { app };
