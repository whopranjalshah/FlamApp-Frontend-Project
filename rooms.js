"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.setupRooms = setupRooms;
const users = {};
const COLORS = ['#e57373', '#64b5f6', '#81c784', '#ffd54f', '#ba68c8', '#4db6ac', '#f06292'];
function setupRooms(io) {
    io.on('connection', (socket) => {
        // Assign color
        const color = COLORS[Math.floor(Math.random() * COLORS.length)] || COLORS[0];
        users[socket.id] = { color: color };
        io.emit('user-join', { userId: socket.id, color });
        io.emit('users', users);
        socket.on('disconnect', () => {
            delete users[socket.id];
            io.emit('user-leave', { userId: socket.id });
            io.emit('users', users);
        });
    });
}
//# sourceMappingURL=rooms.js.map