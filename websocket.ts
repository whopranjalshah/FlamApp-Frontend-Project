import { Socket, io } from 'socket.io-client';

export function setupWebSocket(): Socket {
  const socket = io();
  return socket;
}
