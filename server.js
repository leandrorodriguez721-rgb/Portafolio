    // Importamos el módulo HTTP de Node.js
    const http = require("http");

    // Creamos el servidor
    const servidor = http.createServer(function(request, response){
        if (request.url === "/health") {
            response.end("Ok")
            
        } else {
            response.end("Fallo")
        }
    });

    //Llamada puerto

    servidor.listen(3000, function(){
        console.log("Servidor funciono")
    }

)


