import { Server, Socket } from 'socket.io';

const users: Record<string, { color: string }> = {};
const COLORS = ['#e57373', '#64b5f6', '#81c784', '#ffd54f', '#ba68c8', '#4db6ac', '#f06292'];

export function setupRooms(io: Server) {
  io.on('connection', (socket: Socket) => {
    // Assign color
    const color = COLORS[Math.floor(Math.random() * COLORS.length)] || COLORS[0];
    users[socket.id] = { color: color as string };
    io.emit('user-join', { userId: socket.id, color });
    io.emit('users', users);

    socket.on('disconnect', () => {
      delete users[socket.id];
      io.emit('user-leave', { userId: socket.id });
      io.emit('users', users);
    });
  });
}
