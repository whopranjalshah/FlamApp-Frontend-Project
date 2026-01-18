import { setupWebSocket } from './websocket';
import { setupCanvas } from './canvas';

document.addEventListener('DOMContentLoaded', () => {
  const ws = setupWebSocket();
  setupCanvas(ws);
});
