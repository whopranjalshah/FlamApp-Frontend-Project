"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.setupCanvas = setupCanvas;
let drawing = false;
let path = [];
let tool = 'brush';
let color = '#000000';
let width = 4;
function setupCanvas(socket) {
    const canvas = document.getElementById('canvas');
    const ctx = canvas.getContext('2d');
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight - 40;
        redraw();
    }
    // Toolbar events
    document.getElementById('tool').onchange = e => {
        tool = e.target.value;
    };
    document.getElementById('color').onchange = e => {
        color = e.target.value;
    };
    document.getElementById('width').oninput = e => {
        width = +e.target.value;
    };
    document.getElementById('undo').onclick = () => {
        socket.emit('undo');
    };
    document.getElementById('redo').onclick = () => {
        socket.emit('redo');
    };
    // Drawing events
    canvas.onmousedown = e => {
        drawing = true;
        path = [{ x: e.offsetX, y: e.offsetY }];
    };
    canvas.onmousemove = e => {
        if (!drawing)
            return;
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
    let history = [];
    function redraw() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        for (const op of history) {
            if (op.type === 'draw') {
                drawPath(op.data.path, op.data.tool, op.data.color, op.data.width);
            }
        }
    }
    function drawPath(path, tool, color, width) {
        if (path.length < 2)
            return;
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
    socket.on('draw', (data) => {
        drawPath(data.path, data.tool, data.color, data.width);
    });
    socket.on('history', (ops) => {
        history = ops;
        redraw();
    });
    socket.on('init-state', (data) => {
        history = data.history;
        redraw();
    });
    socket.on('users', (users) => {
        const usersSpan = document.getElementById('users');
        usersSpan.textContent = 'Online: ' + Object.keys(users).length;
    });
}
//# sourceMappingURL=canvas.js.map