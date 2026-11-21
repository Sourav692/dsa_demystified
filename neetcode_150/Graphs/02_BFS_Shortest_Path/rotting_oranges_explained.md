# Rotting Oranges: execution traces

[Notebook](rotting_oranges.ipynb) | [Walkthrough](rotting_oranges.html)

Snapshots below record the state before each named state-changing Python line. Unchanged loop guards and failed neighbor probes are omitted. Every push, pop, enqueue, visited update, and output update is retained. The final row records the return value.

Simultaneous spread requires a minute boundary. A newly infected orange must wait until the next minute to spread further.

## Scan each minute

Find every fresh orange adjacent to an already rotten orange, then apply those changes simultaneously.

```python
def rotting_simulate(grid: list[list[int]]) -> int:
    grid = [row.copy() for row in grid]
    rows, cols = len(grid), len(grid[0])
    minutes = 0
    while True:
        fresh = 0
        changes = []
        for r in range(rows):
            for c in range(cols):
                if grid[r][c] != 1:
                    continue
                fresh += 1
                for dx, dy in DIRECTIONS:
                    nx, ny = r + dx, c + dy
                    if 0 <= nx < rows and 0 <= ny < cols and grid[nx][ny] == 2:
                        changes.append((r, c))
                        break
        if fresh == 0:
            return minutes
        if not changes:
            return -1
        for r, c in changes:
            grid[r][c] = 2  # Apply the whole minute together, never during the scan.
        minutes += 1
```

| Line / code | What it does |
|---|---|
| 1: `def rotting_simulate(grid: list[list[int]]) -> int:` | Update the named runtime state; its values appear in the trace below. |
| 2: `grid = [row.copy() for row in grid]` | Update the named runtime state; its values appear in the trace below. |
| 3: `rows, cols = len(grid), len(grid[0])` | Update the named runtime state; its values appear in the trace below. |
| 4: `minutes = 0` | Update the named runtime state; its values appear in the trace below. |
| 5: `while True:` | Check the next traversal condition. |
| 6: `fresh = 0` | Update the named runtime state; its values appear in the trace below. |
| 7: `changes = []` | Update the named runtime state; its values appear in the trace below. |
| 8: `for r in range(rows):` | Check the next traversal condition. |
| 9: `for c in range(cols):` | Check the next traversal condition. |
| 10: `if grid[r][c] != 1:` | Check the next traversal condition. |
| 11: `continue` | Update the named runtime state; its values appear in the trace below. |
| 12: `fresh += 1` | Update the named runtime state; its values appear in the trace below. |
| 13: `for dx, dy in DIRECTIONS:` | Check the next traversal condition. |
| 14: `nx, ny = r + dx, c + dy` | Update the named runtime state; its values appear in the trace below. |
| 15: `if 0 <= nx < rows and 0 <= ny < cols and grid[nx][ny] == 2:` | Check the next traversal condition. |
| 16: `changes.append((r, c))` | Update the named runtime state; its values appear in the trace below. |
| 17: `break` | Update the named runtime state; its values appear in the trace below. |
| 18: `if fresh == 0:` | Check the next traversal condition. |
| 19: `return minutes` | Return the result for this component or traversal. |
| 20: `if not changes:` | Check the next traversal condition. |
| 21: `return -1` | Return the result for this component or traversal. |
| 22: `for r, c in changes:` | Check the next traversal condition. |
| 23: `grid[r][c] = 2  # Apply the whole minute together, never during the scan.` | Update the named runtime state; its values appear in the trace below. |
| 24: `minutes += 1` | Update the named runtime state; its values appear in the trace below. |

### Arguments `[[[2, 1, 1], [0, 1, 1]]]`

| Step | Next operation | Runtime state | Output |
|---|---|---|---|
| 0 | `Before: grid = [row.copy() for row in grid]` | `{"grid": [[2, 1, 1], [0, 1, 1]]}` | - |
| 1 | `Before: rows, cols = len(grid), len(grid[0])` | `{"grid": [[2, 1, 1], [0, 1, 1]]}` | - |
| 2 | `Before: minutes = 0` | `{"grid": [[2, 1, 1], [0, 1, 1]], "rows": 2, "cols": 3}` | - |
| 3 | `Before: fresh = 0` | `{"grid": [[2, 1, 1], [0, 1, 1]], "rows": 2, "cols": 3, "minutes": 0}` | - |
| 4 | `Before: changes = []` | `{"grid": [[2, 1, 1], [0, 1, 1]], "rows": 2, "cols": 3, "minutes": 0, "fresh": 0}` | - |
| 5 | `Before: fresh += 1` | `{"grid": [[2, 1, 1], [0, 1, 1]], "rows": 2, "cols": 3, "minutes": 0, "fresh": 0, "changes": [], "r": 0, "c": 1}` | - |
| 6 | `Before: changes.append((r, c))` | `{"grid": [[2, 1, 1], [0, 1, 1]], "rows": 2, "cols": 3, "minutes": 0, "fresh": 1, "changes": [], "r": 0, "c": 1, "nx": 0, "ny": 0}` | - |
| 7 | `Before: fresh += 1` | `{"grid": [[2, 1, 1], [0, 1, 1]], "rows": 2, "cols": 3, "minutes": 0, "fresh": 1, "changes": [[0, 1]], "r": 0, "c": 2, "nx": 0, "ny": 0}` | - |
| 8 | `Before: fresh += 1` | `{"grid": [[2, 1, 1], [0, 1, 1]], "rows": 2, "cols": 3, "minutes": 0, "fresh": 2, "changes": [[0, 1]], "r": 1, "c": 1, "nx": 0, "ny": 1}` | - |
| 9 | `Before: fresh += 1` | `{"grid": [[2, 1, 1], [0, 1, 1]], "rows": 2, "cols": 3, "minutes": 0, "fresh": 3, "changes": [[0, 1]], "r": 1, "c": 2, "nx": 1, "ny": 0}` | - |
| 10 | `Before: grid[r][c] = 2` | `{"grid": [[2, 1, 1], [0, 1, 1]], "rows": 2, "cols": 3, "minutes": 0, "fresh": 4, "changes": [[0, 1]], "r": 0, "c": 1, "nx": 1, "ny": 1}` | - |
| 11 | `Before: minutes += 1` | `{"grid": [[2, 2, 1], [0, 1, 1]], "rows": 2, "cols": 3, "minutes": 0, "fresh": 4, "changes": [[0, 1]], "r": 0, "c": 1, "nx": 1, "ny": 1}` | - |
| 12 | `Before: fresh = 0` | `{"grid": [[2, 2, 1], [0, 1, 1]], "rows": 2, "cols": 3, "minutes": 1, "fresh": 4, "changes": [[0, 1]], "r": 0, "c": 1, "nx": 1, "ny": 1}` | - |
| 13 | `Before: changes = []` | `{"grid": [[2, 2, 1], [0, 1, 1]], "rows": 2, "cols": 3, "minutes": 1, "fresh": 0, "changes": [[0, 1]], "r": 0, "c": 1, "nx": 1, "ny": 1}` | - |
| 14 | `Before: fresh += 1` | `{"grid": [[2, 2, 1], [0, 1, 1]], "rows": 2, "cols": 3, "minutes": 1, "fresh": 0, "changes": [], "r": 0, "c": 2, "nx": 1, "ny": 1}` | - |
| 15 | `Before: changes.append((r, c))` | `{"grid": [[2, 2, 1], [0, 1, 1]], "rows": 2, "cols": 3, "minutes": 1, "fresh": 1, "changes": [], "r": 0, "c": 2, "nx": 0, "ny": 1}` | - |
| 16 | `Before: fresh += 1` | `{"grid": [[2, 2, 1], [0, 1, 1]], "rows": 2, "cols": 3, "minutes": 1, "fresh": 1, "changes": [[0, 2]], "r": 1, "c": 1, "nx": 0, "ny": 1}` | - |
| 17 | `Before: changes.append((r, c))` | `{"grid": [[2, 2, 1], [0, 1, 1]], "rows": 2, "cols": 3, "minutes": 1, "fresh": 2, "changes": [[0, 2]], "r": 1, "c": 1, "nx": 0, "ny": 1}` | - |
| 18 | `Before: fresh += 1` | `{"grid": [[2, 2, 1], [0, 1, 1]], "rows": 2, "cols": 3, "minutes": 1, "fresh": 2, "changes": [[0, 2], [1, 1]], "r": 1, "c": 2, "nx": 0, "ny": 1}` | - |
| 19 | `Before: grid[r][c] = 2` | `{"grid": [[2, 2, 1], [0, 1, 1]], "rows": 2, "cols": 3, "minutes": 1, "fresh": 3, "changes": [[0, 2], [1, 1]], "r": 0, "c": 2, "nx": 1, "ny": 1}` | - |
| 20 | `Before: grid[r][c] = 2` | `{"grid": [[2, 2, 2], [0, 1, 1]], "rows": 2, "cols": 3, "minutes": 1, "fresh": 3, "changes": [[0, 2], [1, 1]], "r": 1, "c": 1, "nx": 1, "ny": 1}` | - |
| 21 | `Before: minutes += 1` | `{"grid": [[2, 2, 2], [0, 2, 1]], "rows": 2, "cols": 3, "minutes": 1, "fresh": 3, "changes": [[0, 2], [1, 1]], "r": 1, "c": 1, "nx": 1, "ny": 1}` | - |
| 22 | `Before: fresh = 0` | `{"grid": [[2, 2, 2], [0, 2, 1]], "rows": 2, "cols": 3, "minutes": 2, "fresh": 3, "changes": [[0, 2], [1, 1]], "r": 1, "c": 1, "nx": 1, "ny": 1}` | - |
| 23 | `Before: changes = []` | `{"grid": [[2, 2, 2], [0, 2, 1]], "rows": 2, "cols": 3, "minutes": 2, "fresh": 0, "changes": [[0, 2], [1, 1]], "r": 1, "c": 1, "nx": 1, "ny": 1}` | - |
| 24 | `Before: fresh += 1` | `{"grid": [[2, 2, 2], [0, 2, 1]], "rows": 2, "cols": 3, "minutes": 2, "fresh": 0, "changes": [], "r": 1, "c": 2, "nx": 1, "ny": 1}` | - |
| 25 | `Before: changes.append((r, c))` | `{"grid": [[2, 2, 2], [0, 2, 1]], "rows": 2, "cols": 3, "minutes": 2, "fresh": 1, "changes": [], "r": 1, "c": 2, "nx": 0, "ny": 2}` | - |
| 26 | `Before: grid[r][c] = 2` | `{"grid": [[2, 2, 2], [0, 2, 1]], "rows": 2, "cols": 3, "minutes": 2, "fresh": 1, "changes": [[1, 2]], "r": 1, "c": 2, "nx": 0, "ny": 2}` | - |
| 27 | `Before: minutes += 1` | `{"grid": [[2, 2, 2], [0, 2, 2]], "rows": 2, "cols": 3, "minutes": 2, "fresh": 1, "changes": [[1, 2]], "r": 1, "c": 2, "nx": 0, "ny": 2}` | - |
| 28 | `Before: fresh = 0` | `{"grid": [[2, 2, 2], [0, 2, 2]], "rows": 2, "cols": 3, "minutes": 3, "fresh": 1, "changes": [[1, 2]], "r": 1, "c": 2, "nx": 0, "ny": 2}` | - |
| 29 | `Before: changes = []` | `{"grid": [[2, 2, 2], [0, 2, 2]], "rows": 2, "cols": 3, "minutes": 3, "fresh": 0, "changes": [[1, 2]], "r": 1, "c": 2, "nx": 0, "ny": 2}` | - |
| 30 | `Before: return minutes` | `{"grid": [[2, 2, 2], [0, 2, 2]], "rows": 2, "cols": 3, "minutes": 3, "fresh": 0, "changes": [], "r": 1, "c": 2, "nx": 0, "ny": 2}` | - |
| 31 | `Return 3.` | `{"grid": [[2, 2, 2], [0, 2, 2]], "rows": 2, "cols": 3, "minutes": 3, "fresh": 0, "changes": [], "r": 1, "c": 2, "nx": 0, "ny": 2}` | `3` |

Returned `3`, matching the notebook example. O(V²) worst-case time and O(V) auxiliary space. A copied grid preserves the input.

### Arguments `[[[1, 0, 2]]]`

| Step | Next operation | Runtime state | Output |
|---|---|---|---|
| 0 | `Before: grid = [row.copy() for row in grid]` | `{"grid": [[1, 0, 2]]}` | - |
| 1 | `Before: rows, cols = len(grid), len(grid[0])` | `{"grid": [[1, 0, 2]]}` | - |
| 2 | `Before: minutes = 0` | `{"grid": [[1, 0, 2]], "rows": 1, "cols": 3}` | - |
| 3 | `Before: fresh = 0` | `{"grid": [[1, 0, 2]], "rows": 1, "cols": 3, "minutes": 0}` | - |
| 4 | `Before: changes = []` | `{"grid": [[1, 0, 2]], "rows": 1, "cols": 3, "minutes": 0, "fresh": 0}` | - |
| 5 | `Before: fresh += 1` | `{"grid": [[1, 0, 2]], "rows": 1, "cols": 3, "minutes": 0, "fresh": 0, "changes": [], "r": 0, "c": 0}` | - |
| 6 | `Before: return -1` | `{"grid": [[1, 0, 2]], "rows": 1, "cols": 3, "minutes": 0, "fresh": 1, "changes": [], "r": 0, "c": 2, "nx": 0, "ny": -1}` | - |
| 7 | `Return -1.` | `{"grid": [[1, 0, 2]], "rows": 1, "cols": 3, "minutes": 0, "fresh": 1, "changes": [], "r": 0, "c": 2, "nx": 0, "ny": -1}` | `-1` |

Returned `-1`, matching the notebook example. O(V²) worst-case time and O(V) auxiliary space. A copied grid preserves the input.

### Mental model

- Simultaneous spread requires a minute boundary. A newly infected orange must wait until the next minute to spread further.
- Find every fresh orange adjacent to an already rotten orange, then apply those changes simultaneously.
- O(V²) worst-case time and O(V) auxiliary space. A copied grid preserves the input.

## Multi-source BFS

Queue all initially rotten oranges. Process the current queue length as one minute and enqueue newly rotten neighbors for the next.

```python
def rotting_bfs(grid: list[list[int]]) -> int:
    grid = [row.copy() for row in grid]
    rows, cols = len(grid), len(grid[0])
    queue = deque()
    fresh = 0
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == 2:
                queue.append((r, c))
            fresh += grid[r][c] == 1
    minutes = 0
    while queue and fresh:
        for _ in range(len(queue)):  # Only oranges present at this minute's start spread now.
            r, c = queue.popleft()
            for dx, dy in DIRECTIONS:
                nx, ny = r + dx, c + dy
                if 0 <= nx < rows and 0 <= ny < cols and grid[nx][ny] == 1:
                    grid[nx][ny] = 2
                    fresh -= 1
                    queue.append((nx, ny))
        minutes += 1
    return minutes if fresh == 0 else -1
```

| Line / code | What it does |
|---|---|
| 1: `def rotting_bfs(grid: list[list[int]]) -> int:` | Update the named runtime state; its values appear in the trace below. |
| 2: `grid = [row.copy() for row in grid]` | Update the named runtime state; its values appear in the trace below. |
| 3: `rows, cols = len(grid), len(grid[0])` | Update the named runtime state; its values appear in the trace below. |
| 4: `queue = deque()` | Update the named runtime state; its values appear in the trace below. |
| 5: `fresh = 0` | Update the named runtime state; its values appear in the trace below. |
| 6: `for r in range(rows):` | Check the next traversal condition. |
| 7: `for c in range(cols):` | Check the next traversal condition. |
| 8: `if grid[r][c] == 2:` | Check the next traversal condition. |
| 9: `queue.append((r, c))` | Update the named runtime state; its values appear in the trace below. |
| 10: `fresh += grid[r][c] == 1` | Update the named runtime state; its values appear in the trace below. |
| 11: `minutes = 0` | Update the named runtime state; its values appear in the trace below. |
| 12: `while queue and fresh:` | Check the next traversal condition. |
| 13: `for _ in range(len(queue)):  # Only oranges present at this minute's start spread now.` | Check the next traversal condition. |
| 14: `r, c = queue.popleft()` | Update the named runtime state; its values appear in the trace below. |
| 15: `for dx, dy in DIRECTIONS:` | Check the next traversal condition. |
| 16: `nx, ny = r + dx, c + dy` | Update the named runtime state; its values appear in the trace below. |
| 17: `if 0 <= nx < rows and 0 <= ny < cols and grid[nx][ny] == 1:` | Check the next traversal condition. |
| 18: `grid[nx][ny] = 2` | Update the named runtime state; its values appear in the trace below. |
| 19: `fresh -= 1` | Update the named runtime state; its values appear in the trace below. |
| 20: `queue.append((nx, ny))` | Update the named runtime state; its values appear in the trace below. |
| 21: `minutes += 1` | Update the named runtime state; its values appear in the trace below. |
| 22: `return minutes if fresh == 0 else -1` | Return the result for this component or traversal. |

### Arguments `[[[2, 1, 1], [0, 1, 1]]]`

| Step | Next operation | Runtime state | Output |
|---|---|---|---|
| 0 | `Before: grid = [row.copy() for row in grid]` | `{"grid": [[2, 1, 1], [0, 1, 1]]}` | - |
| 1 | `Before: rows, cols = len(grid), len(grid[0])` | `{"grid": [[2, 1, 1], [0, 1, 1]]}` | - |
| 2 | `Before: queue = deque()` | `{"grid": [[2, 1, 1], [0, 1, 1]], "rows": 2, "cols": 3}` | - |
| 3 | `Before: fresh = 0` | `{"grid": [[2, 1, 1], [0, 1, 1]], "rows": 2, "cols": 3, "queue": []}` | - |
| 4 | `Before: queue.append((r, c))` | `{"grid": [[2, 1, 1], [0, 1, 1]], "rows": 2, "cols": 3, "queue": [], "fresh": 0, "r": 0, "c": 0}` | - |
| 5 | `Before: fresh += grid[r][c] == 1` | `{"grid": [[2, 1, 1], [0, 1, 1]], "rows": 2, "cols": 3, "queue": [[0, 0]], "fresh": 0, "r": 0, "c": 0}` | - |
| 6 | `Before: fresh += grid[r][c] == 1` | `{"grid": [[2, 1, 1], [0, 1, 1]], "rows": 2, "cols": 3, "queue": [[0, 0]], "fresh": 0, "r": 0, "c": 1}` | - |
| 7 | `Before: fresh += grid[r][c] == 1` | `{"grid": [[2, 1, 1], [0, 1, 1]], "rows": 2, "cols": 3, "queue": [[0, 0]], "fresh": 1, "r": 0, "c": 2}` | - |
| 8 | `Before: fresh += grid[r][c] == 1` | `{"grid": [[2, 1, 1], [0, 1, 1]], "rows": 2, "cols": 3, "queue": [[0, 0]], "fresh": 2, "r": 1, "c": 0}` | - |
| 9 | `Before: fresh += grid[r][c] == 1` | `{"grid": [[2, 1, 1], [0, 1, 1]], "rows": 2, "cols": 3, "queue": [[0, 0]], "fresh": 2, "r": 1, "c": 1}` | - |
| 10 | `Before: fresh += grid[r][c] == 1` | `{"grid": [[2, 1, 1], [0, 1, 1]], "rows": 2, "cols": 3, "queue": [[0, 0]], "fresh": 3, "r": 1, "c": 2}` | - |
| 11 | `Before: minutes = 0` | `{"grid": [[2, 1, 1], [0, 1, 1]], "rows": 2, "cols": 3, "queue": [[0, 0]], "fresh": 4, "r": 1, "c": 2}` | - |
| 12 | `Before: r, c = queue.popleft()` | `{"grid": [[2, 1, 1], [0, 1, 1]], "rows": 2, "cols": 3, "queue": [[0, 0]], "fresh": 4, "r": 1, "c": 2, "minutes": 0}` | - |
| 13 | `Before: grid[nx][ny] = 2` | `{"grid": [[2, 1, 1], [0, 1, 1]], "rows": 2, "cols": 3, "queue": [], "fresh": 4, "r": 0, "c": 0, "minutes": 0, "nx": 0, "ny": 1}` | - |
| 14 | `Before: fresh -= 1` | `{"grid": [[2, 2, 1], [0, 1, 1]], "rows": 2, "cols": 3, "queue": [], "fresh": 4, "r": 0, "c": 0, "minutes": 0, "nx": 0, "ny": 1}` | - |
| 15 | `Before: queue.append((nx, ny))` | `{"grid": [[2, 2, 1], [0, 1, 1]], "rows": 2, "cols": 3, "queue": [], "fresh": 3, "r": 0, "c": 0, "minutes": 0, "nx": 0, "ny": 1}` | - |
| 16 | `Before: minutes += 1` | `{"grid": [[2, 2, 1], [0, 1, 1]], "rows": 2, "cols": 3, "queue": [[0, 1]], "fresh": 3, "r": 0, "c": 0, "minutes": 0, "nx": 0, "ny": -1}` | - |
| 17 | `Before: r, c = queue.popleft()` | `{"grid": [[2, 2, 1], [0, 1, 1]], "rows": 2, "cols": 3, "queue": [[0, 1]], "fresh": 3, "r": 0, "c": 0, "minutes": 1, "nx": 0, "ny": -1}` | - |
| 18 | `Before: grid[nx][ny] = 2` | `{"grid": [[2, 2, 1], [0, 1, 1]], "rows": 2, "cols": 3, "queue": [], "fresh": 3, "r": 0, "c": 1, "minutes": 1, "nx": 1, "ny": 1}` | - |
| 19 | `Before: fresh -= 1` | `{"grid": [[2, 2, 1], [0, 2, 1]], "rows": 2, "cols": 3, "queue": [], "fresh": 3, "r": 0, "c": 1, "minutes": 1, "nx": 1, "ny": 1}` | - |
| 20 | `Before: queue.append((nx, ny))` | `{"grid": [[2, 2, 1], [0, 2, 1]], "rows": 2, "cols": 3, "queue": [], "fresh": 2, "r": 0, "c": 1, "minutes": 1, "nx": 1, "ny": 1}` | - |
| 21 | `Before: grid[nx][ny] = 2` | `{"grid": [[2, 2, 1], [0, 2, 1]], "rows": 2, "cols": 3, "queue": [[1, 1]], "fresh": 2, "r": 0, "c": 1, "minutes": 1, "nx": 0, "ny": 2}` | - |
| 22 | `Before: fresh -= 1` | `{"grid": [[2, 2, 2], [0, 2, 1]], "rows": 2, "cols": 3, "queue": [[1, 1]], "fresh": 2, "r": 0, "c": 1, "minutes": 1, "nx": 0, "ny": 2}` | - |
| 23 | `Before: queue.append((nx, ny))` | `{"grid": [[2, 2, 2], [0, 2, 1]], "rows": 2, "cols": 3, "queue": [[1, 1]], "fresh": 1, "r": 0, "c": 1, "minutes": 1, "nx": 0, "ny": 2}` | - |
| 24 | `Before: minutes += 1` | `{"grid": [[2, 2, 2], [0, 2, 1]], "rows": 2, "cols": 3, "queue": [[1, 1], [0, 2]], "fresh": 1, "r": 0, "c": 1, "minutes": 1, "nx": 0, "ny": 0}` | - |
| 25 | `Before: r, c = queue.popleft()` | `{"grid": [[2, 2, 2], [0, 2, 1]], "rows": 2, "cols": 3, "queue": [[1, 1], [0, 2]], "fresh": 1, "r": 0, "c": 1, "minutes": 2, "nx": 0, "ny": 0}` | - |
| 26 | `Before: grid[nx][ny] = 2` | `{"grid": [[2, 2, 2], [0, 2, 1]], "rows": 2, "cols": 3, "queue": [[0, 2]], "fresh": 1, "r": 1, "c": 1, "minutes": 2, "nx": 1, "ny": 2}` | - |
| 27 | `Before: fresh -= 1` | `{"grid": [[2, 2, 2], [0, 2, 2]], "rows": 2, "cols": 3, "queue": [[0, 2]], "fresh": 1, "r": 1, "c": 1, "minutes": 2, "nx": 1, "ny": 2}` | - |
| 28 | `Before: queue.append((nx, ny))` | `{"grid": [[2, 2, 2], [0, 2, 2]], "rows": 2, "cols": 3, "queue": [[0, 2]], "fresh": 0, "r": 1, "c": 1, "minutes": 2, "nx": 1, "ny": 2}` | - |
| 29 | `Before: r, c = queue.popleft()` | `{"grid": [[2, 2, 2], [0, 2, 2]], "rows": 2, "cols": 3, "queue": [[0, 2], [1, 2]], "fresh": 0, "r": 1, "c": 1, "minutes": 2, "nx": 1, "ny": 0}` | - |
| 30 | `Before: minutes += 1` | `{"grid": [[2, 2, 2], [0, 2, 2]], "rows": 2, "cols": 3, "queue": [[1, 2]], "fresh": 0, "r": 0, "c": 2, "minutes": 2, "nx": 0, "ny": 1}` | - |
| 31 | `Before: return minutes if fresh == 0 else -1` | `{"grid": [[2, 2, 2], [0, 2, 2]], "rows": 2, "cols": 3, "queue": [[1, 2]], "fresh": 0, "r": 0, "c": 2, "minutes": 3, "nx": 0, "ny": 1}` | - |
| 32 | `Return 3.` | `{"grid": [[2, 2, 2], [0, 2, 2]], "rows": 2, "cols": 3, "queue": [[1, 2]], "fresh": 0, "r": 0, "c": 2, "minutes": 3, "nx": 0, "ny": 1}` | `3` |

Returned `3`, matching the notebook example. O(V) time and O(V) auxiliary space, including a grid copy.

### Arguments `[[[1, 0, 2]]]`

| Step | Next operation | Runtime state | Output |
|---|---|---|---|
| 0 | `Before: grid = [row.copy() for row in grid]` | `{"grid": [[1, 0, 2]]}` | - |
| 1 | `Before: rows, cols = len(grid), len(grid[0])` | `{"grid": [[1, 0, 2]]}` | - |
| 2 | `Before: queue = deque()` | `{"grid": [[1, 0, 2]], "rows": 1, "cols": 3}` | - |
| 3 | `Before: fresh = 0` | `{"grid": [[1, 0, 2]], "rows": 1, "cols": 3, "queue": []}` | - |
| 4 | `Before: fresh += grid[r][c] == 1` | `{"grid": [[1, 0, 2]], "rows": 1, "cols": 3, "queue": [], "fresh": 0, "r": 0, "c": 0}` | - |
| 5 | `Before: fresh += grid[r][c] == 1` | `{"grid": [[1, 0, 2]], "rows": 1, "cols": 3, "queue": [], "fresh": 1, "r": 0, "c": 1}` | - |
| 6 | `Before: queue.append((r, c))` | `{"grid": [[1, 0, 2]], "rows": 1, "cols": 3, "queue": [], "fresh": 1, "r": 0, "c": 2}` | - |
| 7 | `Before: fresh += grid[r][c] == 1` | `{"grid": [[1, 0, 2]], "rows": 1, "cols": 3, "queue": [[0, 2]], "fresh": 1, "r": 0, "c": 2}` | - |
| 8 | `Before: minutes = 0` | `{"grid": [[1, 0, 2]], "rows": 1, "cols": 3, "queue": [[0, 2]], "fresh": 1, "r": 0, "c": 2}` | - |
| 9 | `Before: r, c = queue.popleft()` | `{"grid": [[1, 0, 2]], "rows": 1, "cols": 3, "queue": [[0, 2]], "fresh": 1, "r": 0, "c": 2, "minutes": 0}` | - |
| 10 | `Before: minutes += 1` | `{"grid": [[1, 0, 2]], "rows": 1, "cols": 3, "queue": [], "fresh": 1, "r": 0, "c": 2, "minutes": 0, "nx": 0, "ny": 1}` | - |
| 11 | `Before: return minutes if fresh == 0 else -1` | `{"grid": [[1, 0, 2]], "rows": 1, "cols": 3, "queue": [], "fresh": 1, "r": 0, "c": 2, "minutes": 1, "nx": 0, "ny": 1}` | - |
| 12 | `Return -1.` | `{"grid": [[1, 0, 2]], "rows": 1, "cols": 3, "queue": [], "fresh": 1, "r": 0, "c": 2, "minutes": 1, "nx": 0, "ny": 1}` | `-1` |

Returned `-1`, matching the notebook example. O(V) time and O(V) auxiliary space, including a grid copy.

### Mental model

- Simultaneous spread requires a minute boundary. A newly infected orange must wait until the next minute to spread further.
- Queue all initially rotten oranges. Process the current queue length as one minute and enqueue newly rotten neighbors for the next.
- O(V) time and O(V) auxiliary space, including a grid copy.
