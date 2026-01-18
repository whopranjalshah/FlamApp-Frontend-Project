# Architecture: Collaborative Canvas

## Data Flow Diagram

1. User draws on canvas →
2. Client serializes drawing event →
3. Sends via WebSocket to server →
4. Server broadcasts to all clients in room →
5. Clients update canvas in real-time

## WebSocket Protocol
- `draw`: { userId, path, color, width, tool }
- `cursor`: { userId, x, y }
- `undo`, `redo`: { userId }
- `user-join`, `user-leave`: { userId, color }
- `init-state`: { history, users }

## Undo/Redo Strategy
- Server maintains operation history (stack)
- Undo/redo pops/pushes from stack, broadcasts new state
- All clients re-render from history
- Each op tagged with userId for global undo/redo

## Performance Decisions
- Batch points for smooth lines
- Only send deltas, not full canvas
- Redraw from history for consistency

## Conflict Resolution
- Last-write-wins for overlapping strokes
- Global undo/redo affects all users
- Server is source of truth
