import express from 'express';
import http from 'http';
import path from 'path';
import { Server } from 'socket.io';
import { setupRooms } from './rooms';
import { setupDrawingState } from './drawing-state';

const app = express();
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: '*' } });

const staticPath = path.resolve(__dirname, '.');
app.use(express.static(staticPath));

setupRooms(io);
setupDrawingState(io);

const PORT = 3000;
server.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
