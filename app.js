const http = require('http'); // Importa el módulo HTTP de Node.js

//crear el servidor
const server = http.createServer((req, res) => {
    res.statusCode = 200; // Setea el código de estado HTTP a 200 (OK)
    res.setHeader('Content-Type', 'text/plain'); // Setea el content type a texto plano
    res.end('Hola Mundo\n'); // Envia la respuesta "Hola Mundo"
});

// Escuchar el Puerto 3000
const PORT = 3000;
server.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}/`); // Loguea la URL del servidor cuando está corriendo
});
