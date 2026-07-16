// Importamos el módulo HTTP de Node.js
const http = require("http");

// Creamos el servidor
const servidor = http.createServer(function (request, response){
    response.end("Hola mundo")
});

// Iniciamos el servidor en el puerto 3000
servidor.listen(3000, function(){
    console.log("Servidor funciono")
});
    
