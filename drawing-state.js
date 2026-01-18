"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.setupDrawingState = setupDrawingState;
const history = [];
function setupDrawingState(io) {
    io.on('connection', (socket) => {
        // Send initial state
        socket.emit('init-state', { history });
        socket.on('draw', (data) => {
            const op = { type: 'draw', data, userId: socket.id };
            history.push(op);
            io.emit('draw', data);
        });
        socket.on('undo', () => {
            // Remove last op by any user
            for (let i = history.length - 1; i >= 0; i--) {
                const op = history[i];
                if (op && typeof op === 'object' && 'type' in op && op.type === 'draw') {
                    history.splice(i, 1);
                    break;
                }
            }
            io.emit('history', history);
        });
        socket.on('redo', (op) => {
            history.push(op);
            io.emit('history', history);
        });
    });
}
//# sourceMappingURL=drawing-state.js.map