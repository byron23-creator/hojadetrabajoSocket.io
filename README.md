# Chat en Tiempo Real con Node.js y Socket.IO

<img width="1904" height="998" alt="Captura de pantalla 2025-09-16 a la(s) 10 49 48 p  m" src="https://github.com/user-attachments/assets/b7e6712b-d120-4ac3-8b22-f49ba9f711b9" />

Hoja de trabajo de conceptos básicos de la comunicación en tiempo real utilizando WebSockets a través de la librería Socket.IO.

## ¿Qué construí?

Construí una aplicación de chat que permite a múltiples usuarios conectarse y comunicarse al instante. Las características principales son:

* **Comunicación Bidireccional**: Los usuarios pueden enviar y recibir mensajes en tiempo real sin necesidad de recargar la página.
* **Notificaciones de Estado**: Todos los usuarios son notificados cuando alguien se une o abandona el chat.
* **Historial de Mensajes**: Cuando un nuevo usuario se conecta, recibe automáticamente los últimos 10 mensajes enviados en el chat, para tener contexto de la conversación.

## ¿Cómo funciona la comunicación con sockets?

La comunicación en esta aplicación crea un canal de comunicación persistente entre el cliente y el servidor.



1.  **Conexión Inicial**: Cuando abrimos la página `index.html`, el script del cliente (`socket.io.js`) establece una conexión con el servidor Node.js. El servidor detecta esta nueva conexión (`io.on('connection', ...)`) y la mantiene abierta.

2.  **El Cliente Envía un Mensaje**:
    * Se escribe un mensaje en el campo de texto y se presiona "Enviar".
    * El JavaScript del cliente captura este evento y usa `socket.emit('chat message', 'Tu mensaje')` para enviar un evento llamado `chat message` al servidor, junto con el texto.

3.  **El Servidor Recibe y Retransmite**:
    * El servidor está escuchando ese evento específico con `socket.on('chat message', ...)`.
    * Al recibirlo, el servidor no se lo queda para sí mismo. Utiliza `io.emit('chat message', 'Tu mensaje')` para retransmitir ese mismo evento y mensaje a **todos** los clientes que están conectados en ese momento, incluido el que lo envió.

4.  **Los Clientes Reciben el Mensaje**:
    * Todos los clientes tienen un "oyente" (`socket.on('chat message', ...)`) esperando ese evento.
    * Cuando lo reciben del servidor, su código JavaScript se ejecuta, toma el texto del mensaje y lo añade a la lista en la pantalla.


## ¿Qué aprendí al realizar este ejercicio?

* **La diferencia con HTTP**: Entendí que, a diferencia del ciclo de petición-respuesta de HTTP, los WebSockets crean una conexión "siempre activa" , lo que permite al servidor enviar datos al cliente sin que este los pida primero.
* **El poder de los Eventos**: La comunicación se basa en "emitir" y "escuchar" eventos con nombres específicos. Esto hace que el código sea muy intuitivo y fácil de organizar.
* **Broadcasting**: Comprendí la diferencia clave entre `socket.emit`, `io.emit` (enviar a todos) y `socket.broadcast.emit` (enviar a todos menos al que realizó la acción).
