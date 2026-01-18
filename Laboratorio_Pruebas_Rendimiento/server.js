//importar los modulos en este caso express
const express = require('express');
//inicializamos la funcion de express para tener todos los metodos disponibles
const app = express();
//definimos el puerto
const port = 3000;
//middleware para parsear el cuerpo de las solicitudes JSON(servidor lee todo en formato json)
app.use(express.json());


//c y d) Trabajamos con ruta GET para simular una respuesta simple
app.get('/api/hello', (req, res) => {
    setTimeout(() => {
        res.json({ mensaje: 'Hola mundo!' }); //respuesta en formato json
    }, Math.random() * 500); //retraso aleatorio entre 0 y 500 ms
});

//e) Trabajamos con ruta POST para recibir datos y responder con lo recibido
app.post('/api/data', (req, res) => {
    const data = req.body; //obtenemos los datos del cuerpo de la solicitud
    setTimeout(() => {
        res.status(201).json({ recived: data }); //respondemos con los datos recibidos
    }, Math.random() * 800); //retraso aleatorio entre 0 y 500 ms
});

//f) Inicializamos el servidor en el puerto definido
app.listen(port, () => {
    console.log(`Servidor esta corriendo en: http://localhost:${port}`); //mensaje en consola
});

// Ruta adicional para demostrar funcionalidad extra
app.post('/data', (req, res) => {
  const receivedData = req.body;
  res.json({
    message: 'Data received successfully',
    data: receivedData
  });
});
