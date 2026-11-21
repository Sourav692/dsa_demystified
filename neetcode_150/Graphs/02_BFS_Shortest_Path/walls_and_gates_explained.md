# Walls and Gates: execution traces

[Notebook](walls_and_gates.ipynb) | [Walkthrough](walls_and_gates.html)

Snapshots below record the state before each named state-changing Python line. Unchanged loop guards and failed neighbor probes are omitted. Every push, pop, enqueue, visited update, and output update is retained. The final row records the return value.

All sources have equal initial distance. The first queue arrival at a room is a shortest route from whichever gate reaches it first. INF means unvisited, not a huge traversed distance.

## BFS from every room

Search independently from each unfilled room until its first gate is reached. Keep an original-grid copy for stable cell roles.

```python
def walls_per_room(rooms: list[list[int]]) -> list[list[int]]:
    source = [row.copy() for row in rooms]
    rows, cols = len(source), len(source[0])
    for r in range(rows):
        for c in range(cols):
            if source[r][c] != INF:
                continue
            queue = deque([(r, c, 0)])
            seen = {(r, c)}
            while queue:
                x, y, distance = queue.popleft()
                if source[x][y] == 0:
                    rooms[r][c] = distance
                    break
                for dx, dy in DIRECTIONS:
                    nx, ny = x + dx, y + dy
                    if 0 <= nx < rows and 0 <= ny < cols and source[nx][ny] != -1 and (nx, ny) not in seen:
                        seen.add((nx, ny))
                        queue.append((nx, ny, distance + 1))
    return rooms
```

| Line / code | What it does |
|---|---|
| 1: `def walls_per_room(rooms: list[list[int]]) -> list[list[int]]:` | Update the named runtime state; its values appear in the trace below. |
| 2: `source = [row.copy() for row in rooms]` | Update the named runtime state; its values appear in the trace below. |
| 3: `rows, cols = len(source), len(source[0])` | Update the named runtime state; its values appear in the trace below. |
| 4: `for r in range(rows):` | Check the next traversal condition. |
| 5: `for c in range(cols):` | Check the next traversal condition. |
| 6: `if source[r][c] != INF:` | Check the next traversal condition. |
| 7: `continue` | Update the named runtime state; its values appear in the trace below. |
| 8: `queue = deque([(r, c, 0)])` | Update the named runtime state; its values appear in the trace below. |
| 9: `seen = {(r, c)}` | Update the named runtime state; its values appear in the trace below. |
| 10: `while queue:` | Check the next traversal condition. |
| 11: `x, y, distance = queue.popleft()` | Update the named runtime state; its values appear in the trace below. |
| 12: `if source[x][y] == 0:` | Check the next traversal condition. |
| 13: `rooms[r][c] = distance` | Update the named runtime state; its values appear in the trace below. |
| 14: `break` | Update the named runtime state; its values appear in the trace below. |
| 15: `for dx, dy in DIRECTIONS:` | Check the next traversal condition. |
| 16: `nx, ny = x + dx, y + dy` | Update the named runtime state; its values appear in the trace below. |
| 17: `if 0 <= nx < rows and 0 <= ny < cols and source[nx][ny] != -1 and (nx, ny) not in seen:` | Check the next traversal condition. |
| 18: `seen.add((nx, ny))` | Update the named runtime state; its values appear in the trace below. |
| 19: `queue.append((nx, ny, distance + 1))` | Update the named runtime state; its values appear in the trace below. |
| 20: `return rooms` | Return the result for this component or traversal. |

### Arguments `[[[0, 2147483647, 2147483647], [-1, 2147483647, 0]]]`

| Step | Next operation | Runtime state | Output |
|---|---|---|---|
| 0 | `Before: source = [row.copy() for row in rooms]` | `{"rooms": [[0, 2147483647, 2147483647], [-1, 2147483647, 0]]}` | - |
| 1 | `Before: rows, cols = len(source), len(source[0])` | `{"rooms": [[0, 2147483647, 2147483647], [-1, 2147483647, 0]], "source": [[0, 2147483647, 2147483647], [-1, 2147483647, 0]]}` | - |
| 2 | `Before: queue = deque([(r, c, 0)])` | `{"rooms": [[0, 2147483647, 2147483647], [-1, 2147483647, 0]], "source": [[0, 2147483647, 2147483647], [-1, 2147483647, 0]], "rows": 2, "cols": 3, "r": 0, "c": 1}` | - |
| 3 | `Before: seen = {(r, c)}` | `{"rooms": [[0, 2147483647, 2147483647], [-1, 2147483647, 0]], "source": [[0, 2147483647, 2147483647], [-1, 2147483647, 0]], "rows": 2, "cols": 3, "r": 0, "c": 1, "queue": [[0, 1, 0]]}` | - |
| 4 | `Before: x, y, distance = queue.popleft()` | `{"rooms": [[0, 2147483647, 2147483647], [-1, 2147483647, 0]], "source": [[0, 2147483647, 2147483647], [-1, 2147483647, 0]], "rows": 2, "cols": 3, "r": 0, "c": 1, "queue": [[0, 1, 0]], "seen": [[0, 1]]}` | - |
| 5 | `Before: seen.add((nx, ny))` | `{"rooms": [[0, 2147483647, 2147483647], [-1, 2147483647, 0]], "source": [[0, 2147483647, 2147483647], [-1, 2147483647, 0]], "rows": 2, "cols": 3, "r": 0, "c": 1, "queue": [], "seen": [[0, 1]], "x": 0, "y": 1, "distance": 0, "nx": 1, "ny": 1}` | - |
| 6 | `Before: queue.append((nx, ny, distance + 1))` | `{"rooms": [[0, 2147483647, 2147483647], [-1, 2147483647, 0]], "source": [[0, 2147483647, 2147483647], [-1, 2147483647, 0]], "rows": 2, "cols": 3, "r": 0, "c": 1, "queue": [], "seen": [[0, 1], [1, 1]], "x": 0, "y": 1, "distance": 0, "nx": 1, "ny": 1}` | - |
| 7 | `Before: seen.add((nx, ny))` | `{"rooms": [[0, 2147483647, 2147483647], [-1, 2147483647, 0]], "source": [[0, 2147483647, 2147483647], [-1, 2147483647, 0]], "rows": 2, "cols": 3, "r": 0, "c": 1, "queue": [[1, 1, 1]], "seen": [[0, 1], [1, 1]], "x": 0, "y": 1, "distance": 0, "nx": 0, "ny": 2}` | - |
| 8 | `Before: queue.append((nx, ny, distance + 1))` | `{"rooms": [[0, 2147483647, 2147483647], [-1, 2147483647, 0]], "source": [[0, 2147483647, 2147483647], [-1, 2147483647, 0]], "rows": 2, "cols": 3, "r": 0, "c": 1, "queue": [[1, 1, 1]], "seen": [[0, 1], [0, 2], [1, 1]], "x": 0, "y": 1, "distance": 0, "nx": 0, "ny": 2}` | - |
| 9 | `Before: seen.add((nx, ny))` | `{"rooms": [[0, 2147483647, 2147483647], [-1, 2147483647, 0]], "source": [[0, 2147483647, 2147483647], [-1, 2147483647, 0]], "rows": 2, "cols": 3, "r": 0, "c": 1, "queue": [[1, 1, 1], [0, 2, 1]], "seen": [[0, 1], [0, 2], [1, 1]], "x": 0, "y": 1, "distance": 0, "nx": 0, "ny": 0}` | - |
| 10 | `Before: queue.append((nx, ny, distance + 1))` | `{"rooms": [[0, 2147483647, 2147483647], [-1, 2147483647, 0]], "source": [[0, 2147483647, 2147483647], [-1, 2147483647, 0]], "rows": 2, "cols": 3, "r": 0, "c": 1, "queue": [[1, 1, 1], [0, 2, 1]], "seen": [[0, 0], [0, 1], [0, 2], [1, 1]], "x": 0, "y": 1, "distance": 0, "nx": 0, "ny": 0}` | - |
| 11 | `Before: x, y, distance = queue.popleft()` | `{"rooms": [[0, 2147483647, 2147483647], [-1, 2147483647, 0]], "source": [[0, 2147483647, 2147483647], [-1, 2147483647, 0]], "rows": 2, "cols": 3, "r": 0, "c": 1, "queue": [[1, 1, 1], [0, 2, 1], [0, 0, 1]], "seen": [[0, 0], [0, 1], [0, 2], [1, 1]], "x": 0, "y": 1, "distance": 0, "nx": 0, "ny": 0}` | - |
| 12 | `Before: seen.add((nx, ny))` | `{"rooms": [[0, 2147483647, 2147483647], [-1, 2147483647, 0]], "source": [[0, 2147483647, 2147483647], [-1, 2147483647, 0]], "rows": 2, "cols": 3, "r": 0, "c": 1, "queue": [[0, 2, 1], [0, 0, 1]], "seen": [[0, 0], [0, 1], [0, 2], [1, 1]], "x": 1, "y": 1, "distance": 1, "nx": 1, "ny": 2}` | - |
| 13 | `Before: queue.append((nx, ny, distance + 1))` | `{"rooms": [[0, 2147483647, 2147483647], [-1, 2147483647, 0]], "source": [[0, 2147483647, 2147483647], [-1, 2147483647, 0]], "rows": 2, "cols": 3, "r": 0, "c": 1, "queue": [[0, 2, 1], [0, 0, 1]], "seen": [[0, 0], [0, 1], [0, 2], [1, 1], [1, 2]], "x": 1, "y": 1, "distance": 1, "nx": 1, "ny": 2}` | - |
| 14 | `Before: x, y, distance = queue.popleft()` | `{"rooms": [[0, 2147483647, 2147483647], [-1, 2147483647, 0]], "source": [[0, 2147483647, 2147483647], [-1, 2147483647, 0]], "rows": 2, "cols": 3, "r": 0, "c": 1, "queue": [[0, 2, 1], [0, 0, 1], [1, 2, 2]], "seen": [[0, 0], [0, 1], [0, 2], [1, 1], [1, 2]], "x": 1, "y": 1, "distance": 1, "nx": 1, "ny": 0}` | - |
| 15 | `Before: x, y, distance = queue.popleft()` | `{"rooms": [[0, 2147483647, 2147483647], [-1, 2147483647, 0]], "source": [[0, 2147483647, 2147483647], [-1, 2147483647, 0]], "rows": 2, "cols": 3, "r": 0, "c": 1, "queue": [[0, 0, 1], [1, 2, 2]], "seen": [[0, 0], [0, 1], [0, 2], [1, 1], [1, 2]], "x": 0, "y": 2, "distance": 1, "nx": 0, "ny": 1}` | - |
| 16 | `Before: rooms[r][c] = distance` | `{"rooms": [[0, 2147483647, 2147483647], [-1, 2147483647, 0]], "source": [[0, 2147483647, 2147483647], [-1, 2147483647, 0]], "rows": 2, "cols": 3, "r": 0, "c": 1, "queue": [[1, 2, 2]], "seen": [[0, 0], [0, 1], [0, 2], [1, 1], [1, 2]], "x": 0, "y": 0, "distance": 1, "nx": 0, "ny": 1}` | - |
| 17 | `Before: queue = deque([(r, c, 0)])` | `{"rooms": [[0, 1, 2147483647], [-1, 2147483647, 0]], "source": [[0, 2147483647, 2147483647], [-1, 2147483647, 0]], "rows": 2, "cols": 3, "r": 0, "c": 2, "queue": [[1, 2, 2]], "seen": [[0, 0], [0, 1], [0, 2], [1, 1], [1, 2]], "x": 0, "y": 0, "distance": 1, "nx": 0, "ny": 1}` | - |
| 18 | `Before: seen = {(r, c)}` | `{"rooms": [[0, 1, 2147483647], [-1, 2147483647, 0]], "source": [[0, 2147483647, 2147483647], [-1, 2147483647, 0]], "rows": 2, "cols": 3, "r": 0, "c": 2, "queue": [[0, 2, 0]], "seen": [[0, 0], [0, 1], [0, 2], [1, 1], [1, 2]], "x": 0, "y": 0, "distance": 1, "nx": 0, "ny": 1}` | - |
| 19 | `Before: x, y, distance = queue.popleft()` | `{"rooms": [[0, 1, 2147483647], [-1, 2147483647, 0]], "source": [[0, 2147483647, 2147483647], [-1, 2147483647, 0]], "rows": 2, "cols": 3, "r": 0, "c": 2, "queue": [[0, 2, 0]], "seen": [[0, 2]], "x": 0, "y": 0, "distance": 1, "nx": 0, "ny": 1}` | - |
| 20 | `Before: seen.add((nx, ny))` | `{"rooms": [[0, 1, 2147483647], [-1, 2147483647, 0]], "source": [[0, 2147483647, 2147483647], [-1, 2147483647, 0]], "rows": 2, "cols": 3, "r": 0, "c": 2, "queue": [], "seen": [[0, 2]], "x": 0, "y": 2, "distance": 0, "nx": 1, "ny": 2}` | - |
| 21 | `Before: queue.append((nx, ny, distance + 1))` | `{"rooms": [[0, 1, 2147483647], [-1, 2147483647, 0]], "source": [[0, 2147483647, 2147483647], [-1, 2147483647, 0]], "rows": 2, "cols": 3, "r": 0, "c": 2, "queue": [], "seen": [[0, 2], [1, 2]], "x": 0, "y": 2, "distance": 0, "nx": 1, "ny": 2}` | - |
| 22 | `Before: seen.add((nx, ny))` | `{"rooms": [[0, 1, 2147483647], [-1, 2147483647, 0]], "source": [[0, 2147483647, 2147483647], [-1, 2147483647, 0]], "rows": 2, "cols": 3, "r": 0, "c": 2, "queue": [[1, 2, 1]], "seen": [[0, 2], [1, 2]], "x": 0, "y": 2, "distance": 0, "nx": 0, "ny": 1}` | - |
| 23 | `Before: queue.append((nx, ny, distance + 1))` | `{"rooms": [[0, 1, 2147483647], [-1, 2147483647, 0]], "source": [[0, 2147483647, 2147483647], [-1, 2147483647, 0]], "rows": 2, "cols": 3, "r": 0, "c": 2, "queue": [[1, 2, 1]], "seen": [[0, 1], [0, 2], [1, 2]], "x": 0, "y": 2, "distance": 0, "nx": 0, "ny": 1}` | - |
| 24 | `Before: x, y, distance = queue.popleft()` | `{"rooms": [[0, 1, 2147483647], [-1, 2147483647, 0]], "source": [[0, 2147483647, 2147483647], [-1, 2147483647, 0]], "rows": 2, "cols": 3, "r": 0, "c": 2, "queue": [[1, 2, 1], [0, 1, 1]], "seen": [[0, 1], [0, 2], [1, 2]], "x": 0, "y": 2, "distance": 0, "nx": 0, "ny": 1}` | - |
| 25 | `Before: rooms[r][c] = distance` | `{"rooms": [[0, 1, 2147483647], [-1, 2147483647, 0]], "source": [[0, 2147483647, 2147483647], [-1, 2147483647, 0]], "rows": 2, "cols": 3, "r": 0, "c": 2, "queue": [[0, 1, 1]], "seen": [[0, 1], [0, 2], [1, 2]], "x": 1, "y": 2, "distance": 1, "nx": 0, "ny": 1}` | - |
| 26 | `Before: queue = deque([(r, c, 0)])` | `{"rooms": [[0, 1, 1], [-1, 2147483647, 0]], "source": [[0, 2147483647, 2147483647], [-1, 2147483647, 0]], "rows": 2, "cols": 3, "r": 1, "c": 1, "queue": [[0, 1, 1]], "seen": [[0, 1], [0, 2], [1, 2]], "x": 1, "y": 2, "distance": 1, "nx": 0, "ny": 1}` | - |
| 27 | `Before: seen = {(r, c)}` | `{"rooms": [[0, 1, 1], [-1, 2147483647, 0]], "source": [[0, 2147483647, 2147483647], [-1, 2147483647, 0]], "rows": 2, "cols": 3, "r": 1, "c": 1, "queue": [[1, 1, 0]], "seen": [[0, 1], [0, 2], [1, 2]], "x": 1, "y": 2, "distance": 1, "nx": 0, "ny": 1}` | - |
| 28 | `Before: x, y, distance = queue.popleft()` | `{"rooms": [[0, 1, 1], [-1, 2147483647, 0]], "source": [[0, 2147483647, 2147483647], [-1, 2147483647, 0]], "rows": 2, "cols": 3, "r": 1, "c": 1, "queue": [[1, 1, 0]], "seen": [[1, 1]], "x": 1, "y": 2, "distance": 1, "nx": 0, "ny": 1}` | - |
| 29 | `Before: seen.add((nx, ny))` | `{"rooms": [[0, 1, 1], [-1, 2147483647, 0]], "source": [[0, 2147483647, 2147483647], [-1, 2147483647, 0]], "rows": 2, "cols": 3, "r": 1, "c": 1, "queue": [], "seen": [[1, 1]], "x": 1, "y": 1, "distance": 0, "nx": 0, "ny": 1}` | - |
| 30 | `Before: queue.append((nx, ny, distance + 1))` | `{"rooms": [[0, 1, 1], [-1, 2147483647, 0]], "source": [[0, 2147483647, 2147483647], [-1, 2147483647, 0]], "rows": 2, "cols": 3, "r": 1, "c": 1, "queue": [], "seen": [[0, 1], [1, 1]], "x": 1, "y": 1, "distance": 0, "nx": 0, "ny": 1}` | - |
| 31 | `Before: seen.add((nx, ny))` | `{"rooms": [[0, 1, 1], [-1, 2147483647, 0]], "source": [[0, 2147483647, 2147483647], [-1, 2147483647, 0]], "rows": 2, "cols": 3, "r": 1, "c": 1, "queue": [[0, 1, 1]], "seen": [[0, 1], [1, 1]], "x": 1, "y": 1, "distance": 0, "nx": 1, "ny": 2}` | - |
| 32 | `Before: queue.append((nx, ny, distance + 1))` | `{"rooms": [[0, 1, 1], [-1, 2147483647, 0]], "source": [[0, 2147483647, 2147483647], [-1, 2147483647, 0]], "rows": 2, "cols": 3, "r": 1, "c": 1, "queue": [[0, 1, 1]], "seen": [[0, 1], [1, 1], [1, 2]], "x": 1, "y": 1, "distance": 0, "nx": 1, "ny": 2}` | - |
| 33 | `Before: x, y, distance = queue.popleft()` | `{"rooms": [[0, 1, 1], [-1, 2147483647, 0]], "source": [[0, 2147483647, 2147483647], [-1, 2147483647, 0]], "rows": 2, "cols": 3, "r": 1, "c": 1, "queue": [[0, 1, 1], [1, 2, 1]], "seen": [[0, 1], [1, 1], [1, 2]], "x": 1, "y": 1, "distance": 0, "nx": 1, "ny": 0}` | - |
| 34 | `Before: seen.add((nx, ny))` | `{"rooms": [[0, 1, 1], [-1, 2147483647, 0]], "source": [[0, 2147483647, 2147483647], [-1, 2147483647, 0]], "rows": 2, "cols": 3, "r": 1, "c": 1, "queue": [[1, 2, 1]], "seen": [[0, 1], [1, 1], [1, 2]], "x": 0, "y": 1, "distance": 1, "nx": 0, "ny": 2}` | - |
| 35 | `Before: queue.append((nx, ny, distance + 1))` | `{"rooms": [[0, 1, 1], [-1, 2147483647, 0]], "source": [[0, 2147483647, 2147483647], [-1, 2147483647, 0]], "rows": 2, "cols": 3, "r": 1, "c": 1, "queue": [[1, 2, 1]], "seen": [[0, 1], [0, 2], [1, 1], [1, 2]], "x": 0, "y": 1, "distance": 1, "nx": 0, "ny": 2}` | - |
| 36 | `Before: seen.add((nx, ny))` | `{"rooms": [[0, 1, 1], [-1, 2147483647, 0]], "source": [[0, 2147483647, 2147483647], [-1, 2147483647, 0]], "rows": 2, "cols": 3, "r": 1, "c": 1, "queue": [[1, 2, 1], [0, 2, 2]], "seen": [[0, 1], [0, 2], [1, 1], [1, 2]], "x": 0, "y": 1, "distance": 1, "nx": 0, "ny": 0}` | - |
| 37 | `Before: queue.append((nx, ny, distance + 1))` | `{"rooms": [[0, 1, 1], [-1, 2147483647, 0]], "source": [[0, 2147483647, 2147483647], [-1, 2147483647, 0]], "rows": 2, "cols": 3, "r": 1, "c": 1, "queue": [[1, 2, 1], [0, 2, 2]], "seen": [[0, 0], [0, 1], [0, 2], [1, 1], [1, 2]], "x": 0, "y": 1, "distance": 1, "nx": 0, "ny": 0}` | - |
| 38 | `Before: x, y, distance = queue.popleft()` | `{"rooms": [[0, 1, 1], [-1, 2147483647, 0]], "source": [[0, 2147483647, 2147483647], [-1, 2147483647, 0]], "rows": 2, "cols": 3, "r": 1, "c": 1, "queue": [[1, 2, 1], [0, 2, 2], [0, 0, 2]], "seen": [[0, 0], [0, 1], [0, 2], [1, 1], [1, 2]], "x": 0, "y": 1, "distance": 1, "nx": 0, "ny": 0}` | - |
| 39 | `Before: rooms[r][c] = distance` | `{"rooms": [[0, 1, 1], [-1, 2147483647, 0]], "source": [[0, 2147483647, 2147483647], [-1, 2147483647, 0]], "rows": 2, "cols": 3, "r": 1, "c": 1, "queue": [[0, 2, 2], [0, 0, 2]], "seen": [[0, 0], [0, 1], [0, 2], [1, 1], [1, 2]], "x": 1, "y": 2, "distance": 1, "nx": 0, "ny": 0}` | - |
| 40 | `Before: return rooms` | `{"rooms": [[0, 1, 1], [-1, 1, 0]], "source": [[0, 2147483647, 2147483647], [-1, 2147483647, 0]], "rows": 2, "cols": 3, "r": 1, "c": 2, "queue": [[0, 2, 2], [0, 0, 2]], "seen": [[0, 0], [0, 1], [0, 2], [1, 1], [1, 2]], "x": 1, "y": 2, "distance": 1, "nx": 0, "ny": 0}` | - |
| 41 | `Return [[0, 1, 1], [-1, 1, 0]].` | `{"rooms": [[0, 1, 1], [-1, 1, 0]], "source": [[0, 2147483647, 2147483647], [-1, 2147483647, 0]], "rows": 2, "cols": 3, "r": 1, "c": 2, "queue": [[0, 2, 2], [0, 0, 2]], "seen": [[0, 0], [0, 1], [0, 2], [1, 1], [1, 2]], "x": 1, "y": 2, "distance": 1, "nx": 0, "ny": 0}` | `[[0, 1, 1], [-1, 1, 0]]` |

Returned `[[0, 1, 1], [-1, 1, 0]]`, matching the notebook example. O(V²) worst-case time and O(V) auxiliary space.

### Arguments `[[[2147483647, -1]]]`

| Step | Next operation | Runtime state | Output |
|---|---|---|---|
| 0 | `Before: source = [row.copy() for row in rooms]` | `{"rooms": [[2147483647, -1]]}` | - |
| 1 | `Before: rows, cols = len(source), len(source[0])` | `{"rooms": [[2147483647, -1]], "source": [[2147483647, -1]]}` | - |
| 2 | `Before: queue = deque([(r, c, 0)])` | `{"rooms": [[2147483647, -1]], "source": [[2147483647, -1]], "rows": 1, "cols": 2, "r": 0, "c": 0}` | - |
| 3 | `Before: seen = {(r, c)}` | `{"rooms": [[2147483647, -1]], "source": [[2147483647, -1]], "rows": 1, "cols": 2, "r": 0, "c": 0, "queue": [[0, 0, 0]]}` | - |
| 4 | `Before: x, y, distance = queue.popleft()` | `{"rooms": [[2147483647, -1]], "source": [[2147483647, -1]], "rows": 1, "cols": 2, "r": 0, "c": 0, "queue": [[0, 0, 0]], "seen": [[0, 0]]}` | - |
| 5 | `Before: return rooms` | `{"rooms": [[2147483647, -1]], "source": [[2147483647, -1]], "rows": 1, "cols": 2, "r": 0, "c": 1, "queue": [], "seen": [[0, 0]], "x": 0, "y": 0, "distance": 0, "nx": 0, "ny": -1}` | - |
| 6 | `Return [[2147483647, -1]].` | `{"rooms": [[2147483647, -1]], "source": [[2147483647, -1]], "rows": 1, "cols": 2, "r": 0, "c": 1, "queue": [], "seen": [[0, 0]], "x": 0, "y": 0, "distance": 0, "nx": 0, "ny": -1}` | `[[2147483647, -1]]` |

Returned `[[2147483647, -1]]`, matching the notebook example. O(V²) worst-case time and O(V) auxiliary space.

### Mental model

- All sources have equal initial distance. The first queue arrival at a room is a shortest route from whichever gate reaches it first. INF means unvisited, not a huge traversed distance.
- Search independently from each unfilled room until its first gate is reached. Keep an original-grid copy for stable cell roles.
- O(V²) worst-case time and O(V) auxiliary space.

## BFS from every gate together

Queue all gates first. Each unfilled neighbor receives one more than the current distance when first enqueued.

```python
def walls_bfs(rooms: list[list[int]]) -> list[list[int]]:
    rows, cols = len(rooms), len(rooms[0])
    queue = deque()
    for r in range(rows):
        for c in range(cols):
            if rooms[r][c] == 0:
                queue.append((r, c))  # All gates begin at distance zero.
    while queue:
        r, c = queue.popleft()
        for dx, dy in DIRECTIONS:
            nx, ny = r + dx, c + dy
            if 0 <= nx < rows and 0 <= ny < cols and rooms[nx][ny] == INF:
                rooms[nx][ny] = rooms[r][c] + 1  # First arrival is the nearest gate.
                queue.append((nx, ny))
    return rooms  # The in-place platform adapter ignores the return value.
```

| Line / code | What it does |
|---|---|
| 1: `def walls_bfs(rooms: list[list[int]]) -> list[list[int]]:` | Update the named runtime state; its values appear in the trace below. |
| 2: `rows, cols = len(rooms), len(rooms[0])` | Update the named runtime state; its values appear in the trace below. |
| 3: `queue = deque()` | Update the named runtime state; its values appear in the trace below. |
| 4: `for r in range(rows):` | Check the next traversal condition. |
| 5: `for c in range(cols):` | Check the next traversal condition. |
| 6: `if rooms[r][c] == 0:` | Check the next traversal condition. |
| 7: `queue.append((r, c))  # All gates begin at distance zero.` | Update the named runtime state; its values appear in the trace below. |
| 8: `while queue:` | Check the next traversal condition. |
| 9: `r, c = queue.popleft()` | Update the named runtime state; its values appear in the trace below. |
| 10: `for dx, dy in DIRECTIONS:` | Check the next traversal condition. |
| 11: `nx, ny = r + dx, c + dy` | Update the named runtime state; its values appear in the trace below. |
| 12: `if 0 <= nx < rows and 0 <= ny < cols and rooms[nx][ny] == INF:` | Check the next traversal condition. |
| 13: `rooms[nx][ny] = rooms[r][c] + 1  # First arrival is the nearest gate.` | Update the named runtime state; its values appear in the trace below. |
| 14: `queue.append((nx, ny))` | Update the named runtime state; its values appear in the trace below. |
| 15: `return rooms  # The in-place platform adapter ignores the return value.` | Return the result for this component or traversal. |

### Arguments `[[[0, 2147483647, 2147483647], [-1, 2147483647, 0]]]`

| Step | Next operation | Runtime state | Output |
|---|---|---|---|
| 0 | `Before: rows, cols = len(rooms), len(rooms[0])` | `{"rooms": [[0, 2147483647, 2147483647], [-1, 2147483647, 0]]}` | - |
| 1 | `Before: queue = deque()` | `{"rooms": [[0, 2147483647, 2147483647], [-1, 2147483647, 0]], "rows": 2, "cols": 3}` | - |
| 2 | `Before: queue.append((r, c))` | `{"rooms": [[0, 2147483647, 2147483647], [-1, 2147483647, 0]], "rows": 2, "cols": 3, "queue": [], "r": 0, "c": 0}` | - |
| 3 | `Before: queue.append((r, c))` | `{"rooms": [[0, 2147483647, 2147483647], [-1, 2147483647, 0]], "rows": 2, "cols": 3, "queue": [[0, 0]], "r": 1, "c": 2}` | - |
| 4 | `Before: r, c = queue.popleft()` | `{"rooms": [[0, 2147483647, 2147483647], [-1, 2147483647, 0]], "rows": 2, "cols": 3, "queue": [[0, 0], [1, 2]], "r": 1, "c": 2}` | - |
| 5 | `Before: rooms[nx][ny] = rooms[r][c] + 1` | `{"rooms": [[0, 2147483647, 2147483647], [-1, 2147483647, 0]], "rows": 2, "cols": 3, "queue": [[1, 2]], "r": 0, "c": 0, "nx": 0, "ny": 1}` | - |
| 6 | `Before: queue.append((nx, ny))` | `{"rooms": [[0, 1, 2147483647], [-1, 2147483647, 0]], "rows": 2, "cols": 3, "queue": [[1, 2]], "r": 0, "c": 0, "nx": 0, "ny": 1}` | - |
| 7 | `Before: r, c = queue.popleft()` | `{"rooms": [[0, 1, 2147483647], [-1, 2147483647, 0]], "rows": 2, "cols": 3, "queue": [[1, 2], [0, 1]], "r": 0, "c": 0, "nx": 0, "ny": -1}` | - |
| 8 | `Before: rooms[nx][ny] = rooms[r][c] + 1` | `{"rooms": [[0, 1, 2147483647], [-1, 2147483647, 0]], "rows": 2, "cols": 3, "queue": [[0, 1]], "r": 1, "c": 2, "nx": 0, "ny": 2}` | - |
| 9 | `Before: queue.append((nx, ny))` | `{"rooms": [[0, 1, 1], [-1, 2147483647, 0]], "rows": 2, "cols": 3, "queue": [[0, 1]], "r": 1, "c": 2, "nx": 0, "ny": 2}` | - |
| 10 | `Before: rooms[nx][ny] = rooms[r][c] + 1` | `{"rooms": [[0, 1, 1], [-1, 2147483647, 0]], "rows": 2, "cols": 3, "queue": [[0, 1], [0, 2]], "r": 1, "c": 2, "nx": 1, "ny": 1}` | - |
| 11 | `Before: queue.append((nx, ny))` | `{"rooms": [[0, 1, 1], [-1, 1, 0]], "rows": 2, "cols": 3, "queue": [[0, 1], [0, 2]], "r": 1, "c": 2, "nx": 1, "ny": 1}` | - |
| 12 | `Before: r, c = queue.popleft()` | `{"rooms": [[0, 1, 1], [-1, 1, 0]], "rows": 2, "cols": 3, "queue": [[0, 1], [0, 2], [1, 1]], "r": 1, "c": 2, "nx": 1, "ny": 1}` | - |
| 13 | `Before: r, c = queue.popleft()` | `{"rooms": [[0, 1, 1], [-1, 1, 0]], "rows": 2, "cols": 3, "queue": [[0, 2], [1, 1]], "r": 0, "c": 1, "nx": 0, "ny": 0}` | - |
| 14 | `Before: r, c = queue.popleft()` | `{"rooms": [[0, 1, 1], [-1, 1, 0]], "rows": 2, "cols": 3, "queue": [[1, 1]], "r": 0, "c": 2, "nx": 0, "ny": 1}` | - |
| 15 | `Before: return rooms` | `{"rooms": [[0, 1, 1], [-1, 1, 0]], "rows": 2, "cols": 3, "queue": [], "r": 1, "c": 1, "nx": 1, "ny": 0}` | - |
| 16 | `Return [[0, 1, 1], [-1, 1, 0]].` | `{"rooms": [[0, 1, 1], [-1, 1, 0]], "rows": 2, "cols": 3, "queue": [], "r": 1, "c": 1, "nx": 1, "ny": 0}` | `[[0, 1, 1], [-1, 1, 0]]` |

Returned `[[0, 1, 1], [-1, 1, 0]]`, matching the notebook example. O(V) time and O(V) auxiliary queue storage.

### Arguments `[[[2147483647, -1]]]`

| Step | Next operation | Runtime state | Output |
|---|---|---|---|
| 0 | `Before: rows, cols = len(rooms), len(rooms[0])` | `{"rooms": [[2147483647, -1]]}` | - |
| 1 | `Before: queue = deque()` | `{"rooms": [[2147483647, -1]], "rows": 1, "cols": 2}` | - |
| 2 | `Before: return rooms` | `{"rooms": [[2147483647, -1]], "rows": 1, "cols": 2, "queue": [], "r": 0, "c": 1}` | - |
| 3 | `Return [[2147483647, -1]].` | `{"rooms": [[2147483647, -1]], "rows": 1, "cols": 2, "queue": [], "r": 0, "c": 1}` | `[[2147483647, -1]]` |

Returned `[[2147483647, -1]]`, matching the notebook example. O(V) time and O(V) auxiliary queue storage.

### Mental model

- All sources have equal initial distance. The first queue arrival at a room is a shortest route from whichever gate reaches it first. INF means unvisited, not a huge traversed distance.
- Queue all gates first. Each unfilled neighbor receives one more than the current distance when first enqueued.
- O(V) time and O(V) auxiliary queue storage.
