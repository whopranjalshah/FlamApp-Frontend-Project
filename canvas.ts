import { Socket } from 'socket.io-client';

let drawing = false;
let path: { x: number; y: number }[] = [];
let tool = 'brush';
let color = '#000000';
let width = 4;

export function setupCanvas(socket: Socket) {
  const canvas = document.getElementById('canvas') as HTMLCanvasElement;
  const ctx = canvas.getContext('2d')!;
  resizeCanvas();

  window.addEventListener('resize', resizeCanvas);

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight - 40;
    redraw();
  }

  // Toolbar events
  (document.getElementById('tool') as HTMLSelectElement).onchange = e => {
    tool = (e.target as HTMLSelectElement).value;
  };
  (document.getElementById('color') as HTMLInputElement).onchange = e => {
    color = (e.target as HTMLInputElement).value;
  };
  (document.getElementById('width') as HTMLInputElement).oninput = e => {
    width = +(e.target as HTMLInputElement).value;
  };
  (document.getElementById('undo') as HTMLButtonElement).onclick = () => {
    socket.emit('undo');
  };
  (document.getElementById('redo') as HTMLButtonElement).onclick = () => {
    socket.emit('redo');
  };

  // Drawing events
  canvas.onmousedown = e => {
    drawing = true;
    path = [{ x: e.offsetX, y: e.offsetY }];
  };
  canvas.onmousemove = e => {
    if (!drawing) return;
    path.push({ x: e.offsetX, y: e.offsetY });
    drawPath(path, tool, color, width);
    socket.emit('draw', { path: [path[path.length - 2], path[path.length - 1]], color, width, tool });
  };
  canvas.onmouseup = () => {
    drawing = false;
    path = [];
  };
  canvas.onmouseleave = () => {
    drawing = false;
    path = [];
  };

  // Redraw from history
  let history: any[] = [];
  function redraw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const op of history) {
      if (op.type === 'draw') {
        drawPath(op.data.path, op.data.tool, op.data.color, op.data.width);
      }
    }
  }

  function drawPath(path: { x: number; y: number }[], tool: string, color: string, width: number) {
    if (path.length < 2) return;
    ctx.save();
    ctx.strokeStyle = tool === 'eraser' ? '#fff' : color;
    ctx.lineWidth = width;
    ctx.lineCap = 'round';
    ctx.beginPath();
    if (path[0] && path[1]) {
      ctx.moveTo(path[0].x, path[0].y);
      for (let i = 1; i < path.length; i++) {
        const pt = path[i];
        if (pt && typeof pt.x === 'number' && typeof pt.y === 'number') {
          ctx.lineTo(pt.x, pt.y);
        }
      }
    }
    ctx.stroke();
    ctx.restore();
  }

  // WebSocket events
  socket.on('draw', (data: any) => {
    drawPath(data.path, data.tool, data.color, data.width);
  });
  socket.on('history', (ops: any[]) => {
    history = ops;
    redraw();
  });
  socket.on('init-state', (data: any) => {
    history = data.history;
    redraw();
  });
  socket.on('users', (users: any) => {
    const usersSpan = document.getElementById('users')!;
    usersSpan.textContent = 'Online: ' + Object.keys(users).length;
  });
}
