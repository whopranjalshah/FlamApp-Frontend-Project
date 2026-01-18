"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.setupWebSocket = setupWebSocket;
const socket_io_client_1 = require("socket.io-client");
function setupWebSocket() {
    const socket = (0, socket_io_client_1.io)();
    return socket;
}
//# sourceMappingURL=websocket.js.map