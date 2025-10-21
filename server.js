// server.js
const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static(__dirname + '/public'));

io.on('connection', (socket) => {
  console.log(`${socket.id} connected`);

  io.emit('message', `Socket ID ${socket.id} is present.`);

  socket.on('raise_hand', () => {
    io.emit('message', `Socket ID ${socket.id} raised hand!`);
  });

  socket.on('disconnect', () => {
    io.emit('message', `Socket ID ${socket.id} left.`);
  });
});

server.listen(3000, () => {
  console.log('Server running on port 3000');
});
