"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const websocket_1 = require("./websocket");
const canvas_1 = require("./canvas");
document.addEventListener('DOMContentLoaded', () => {
    const ws = (0, websocket_1.setupWebSocket)();
    (0, canvas_1.setupCanvas)(ws);
});
//# sourceMappingURL=main.js.map