const http = require('http');
const { Server } = require('socket.io');
require('dotenv').config();

const app = require('./app');
const { registerAnnouncementSocket } = require('./sockets/announcement.socket');

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: process.env.CLIENT_URL,
    methods: ['GET', 'POST']
  }
});

app.set('io', io);

registerAnnouncementSocket(io);

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log('Server running on http://localhost:' + PORT);
});
