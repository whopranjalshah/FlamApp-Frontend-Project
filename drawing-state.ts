import { Server, Socket } from 'socket.io';

interface DrawEvent {
  userId: string;
  path: Array<{ x: number; y: number }>;
  color: string;
  width: number;
  tool: 'brush' | 'eraser';
}

interface Operation {
  type: 'draw' | 'undo' | 'redo';
  data: any;
  userId: string;
}

const history: Operation[] = [];

export function setupDrawingState(io: Server) {
  io.on('connection', (socket: Socket) => {
    // Send initial state
    socket.emit('init-state', { history });

    socket.on('draw', (data: DrawEvent) => {
      const op: Operation = { type: 'draw', data, userId: socket.id };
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

    socket.on('redo', (op: Operation) => {
      history.push(op);
      io.emit('history', history);
    });
  });
}
