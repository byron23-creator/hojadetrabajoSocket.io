const express = require('express');
const http = require('http');
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server);
const PORT = 3000;

const messageHistory = [];

app.get('/', (req, res) => {
  res.sendFile(__dirname + '/index.html');
});

io.on('connection', (socket) => {
  console.log('Un usuario se ha conectado');

  socket.broadcast.emit('user connected', 'Un nuevo usuario se ha unido al chat.');

  socket.emit('chat history', messageHistory);

  socket.on('chat message', (msg) => {
    console.log('Mensaje recibido: ' + msg);
    
    messageHistory.push(msg);
    if (messageHistory.length > 10) {
      messageHistory.shift();
    }
    
    io.emit('chat message', msg);
  });

  socket.on('disconnect', () => {
    console.log('Un usuario se ha desconectado');
    io.emit('user disconnected', 'Un usuario ha abandonado el chat.');
  });
});

server.listen(PORT, () => {
  console.log(`Servidor escuchando en el puerto ${PORT}`);
});