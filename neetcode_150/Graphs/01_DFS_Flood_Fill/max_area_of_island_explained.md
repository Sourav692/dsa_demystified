# Max Area of Island: execution traces

[Notebook](max_area_of_island.ipynb) | [Walkthrough](max_area_of_island.html)

Snapshots below record the state before each named state-changing Python line. Unchanged loop guards and failed neighbor probes are omitted. Every push, pop, enqueue, visited update, and output update is retained. The final row records the return value.

A component is a maximal set of side-connected land cells. A global visited set prevents rediscovering it. Diagonal cells do not connect.

## Rediscover from every land cell

Flood the component from each land cell with a fresh seen set. This repeats work on the same island.

```python
def max_area_repeated(grid: list[list[int]]) -> int:
    rows, cols = len(grid), len(grid[0])
    best = 0
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] != 1:
                continue
            seen = {(r, c)}
            stack = [(r, c)]
            while stack:
                x, y = stack.pop()
                for dx, dy in DIRECTIONS:
                    nx, ny = x + dx, y + dy
                    if 0 <= nx < rows and 0 <= ny < cols and grid[nx][ny] == 1 and (nx, ny) not in seen:
                        seen.add((nx, ny))
                        stack.append((nx, ny))
            best = max(best, len(seen))  # This baseline rediscovers an island from every land cell.
    return best
```

| Line / code | What it does |
|---|---|
| 1: `def max_area_repeated(grid: list[list[int]]) -> int:` | Update the named runtime state; its values appear in the trace below. |
| 2: `rows, cols = len(grid), len(grid[0])` | Update the named runtime state; its values appear in the trace below. |
| 3: `best = 0` | Update the named runtime state; its values appear in the trace below. |
| 4: `for r in range(rows):` | Check the next traversal condition. |
| 5: `for c in range(cols):` | Check the next traversal condition. |
| 6: `if grid[r][c] != 1:` | Check the next traversal condition. |
| 7: `continue` | Update the named runtime state; its values appear in the trace below. |
| 8: `seen = {(r, c)}` | Update the named runtime state; its values appear in the trace below. |
| 9: `stack = [(r, c)]` | Update the named runtime state; its values appear in the trace below. |
| 10: `while stack:` | Check the next traversal condition. |
| 11: `x, y = stack.pop()` | Update the named runtime state; its values appear in the trace below. |
| 12: `for dx, dy in DIRECTIONS:` | Check the next traversal condition. |
| 13: `nx, ny = x + dx, y + dy` | Update the named runtime state; its values appear in the trace below. |
| 14: `if 0 <= nx < rows and 0 <= ny < cols and grid[nx][ny] == 1 and (nx, ny) not in seen:` | Check the next traversal condition. |
| 15: `seen.add((nx, ny))` | Update the named runtime state; its values appear in the trace below. |
| 16: `stack.append((nx, ny))` | Update the named runtime state; its values appear in the trace below. |
| 17: `best = max(best, len(seen))  # This baseline rediscovers an island from every land cell.` | Update the named runtime state; its values appear in the trace below. |
| 18: `return best` | Return the result for this component or traversal. |

### Arguments `[[[1, 1, 0], [0, 1, 0], [0, 0, 1]]]`

| Step | Next operation | Runtime state | Output |
|---|---|---|---|
| 0 | `Before: rows, cols = len(grid), len(grid[0])` | `{"grid": [[1, 1, 0], [0, 1, 0], [0, 0, 1]]}` | - |
| 1 | `Before: best = 0` | `{"grid": [[1, 1, 0], [0, 1, 0], [0, 0, 1]], "rows": 3, "cols": 3}` | - |
| 2 | `Before: seen = {(r, c)}` | `{"grid": [[1, 1, 0], [0, 1, 0], [0, 0, 1]], "rows": 3, "cols": 3, "best": 0, "r": 0, "c": 0}` | - |
| 3 | `Before: stack = [(r, c)]` | `{"grid": [[1, 1, 0], [0, 1, 0], [0, 0, 1]], "rows": 3, "cols": 3, "best": 0, "r": 0, "c": 0, "seen": [[0, 0]]}` | - |
| 4 | `Before: x, y = stack.pop()` | `{"grid": [[1, 1, 0], [0, 1, 0], [0, 0, 1]], "rows": 3, "cols": 3, "best": 0, "r": 0, "c": 0, "seen": [[0, 0]], "stack": [[0, 0]]}` | - |
| 5 | `Before: seen.add((nx, ny))` | `{"grid": [[1, 1, 0], [0, 1, 0], [0, 0, 1]], "rows": 3, "cols": 3, "best": 0, "r": 0, "c": 0, "seen": [[0, 0]], "stack": [], "x": 0, "y": 0, "nx": 0, "ny": 1}` | - |
| 6 | `Before: stack.append((nx, ny))` | `{"grid": [[1, 1, 0], [0, 1, 0], [0, 0, 1]], "rows": 3, "cols": 3, "best": 0, "r": 0, "c": 0, "seen": [[0, 0], [0, 1]], "stack": [], "x": 0, "y": 0, "nx": 0, "ny": 1}` | - |
| 7 | `Before: x, y = stack.pop()` | `{"grid": [[1, 1, 0], [0, 1, 0], [0, 0, 1]], "rows": 3, "cols": 3, "best": 0, "r": 0, "c": 0, "seen": [[0, 0], [0, 1]], "stack": [[0, 1]], "x": 0, "y": 0, "nx": 0, "ny": -1}` | - |
| 8 | `Before: seen.add((nx, ny))` | `{"grid": [[1, 1, 0], [0, 1, 0], [0, 0, 1]], "rows": 3, "cols": 3, "best": 0, "r": 0, "c": 0, "seen": [[0, 0], [0, 1]], "stack": [], "x": 0, "y": 1, "nx": 1, "ny": 1}` | - |
| 9 | `Before: stack.append((nx, ny))` | `{"grid": [[1, 1, 0], [0, 1, 0], [0, 0, 1]], "rows": 3, "cols": 3, "best": 0, "r": 0, "c": 0, "seen": [[0, 0], [0, 1], [1, 1]], "stack": [], "x": 0, "y": 1, "nx": 1, "ny": 1}` | - |
| 10 | `Before: x, y = stack.pop()` | `{"grid": [[1, 1, 0], [0, 1, 0], [0, 0, 1]], "rows": 3, "cols": 3, "best": 0, "r": 0, "c": 0, "seen": [[0, 0], [0, 1], [1, 1]], "stack": [[1, 1]], "x": 0, "y": 1, "nx": 0, "ny": 0}` | - |
| 11 | `Before: best = max(best, len(seen))` | `{"grid": [[1, 1, 0], [0, 1, 0], [0, 0, 1]], "rows": 3, "cols": 3, "best": 0, "r": 0, "c": 0, "seen": [[0, 0], [0, 1], [1, 1]], "stack": [], "x": 1, "y": 1, "nx": 1, "ny": 0}` | - |
| 12 | `Before: seen = {(r, c)}` | `{"grid": [[1, 1, 0], [0, 1, 0], [0, 0, 1]], "rows": 3, "cols": 3, "best": 3, "r": 0, "c": 1, "seen": [[0, 0], [0, 1], [1, 1]], "stack": [], "x": 1, "y": 1, "nx": 1, "ny": 0}` | - |
| 13 | `Before: stack = [(r, c)]` | `{"grid": [[1, 1, 0], [0, 1, 0], [0, 0, 1]], "rows": 3, "cols": 3, "best": 3, "r": 0, "c": 1, "seen": [[0, 1]], "stack": [], "x": 1, "y": 1, "nx": 1, "ny": 0}` | - |
| 14 | `Before: x, y = stack.pop()` | `{"grid": [[1, 1, 0], [0, 1, 0], [0, 0, 1]], "rows": 3, "cols": 3, "best": 3, "r": 0, "c": 1, "seen": [[0, 1]], "stack": [[0, 1]], "x": 1, "y": 1, "nx": 1, "ny": 0}` | - |
| 15 | `Before: seen.add((nx, ny))` | `{"grid": [[1, 1, 0], [0, 1, 0], [0, 0, 1]], "rows": 3, "cols": 3, "best": 3, "r": 0, "c": 1, "seen": [[0, 1]], "stack": [], "x": 0, "y": 1, "nx": 1, "ny": 1}` | - |
| 16 | `Before: stack.append((nx, ny))` | `{"grid": [[1, 1, 0], [0, 1, 0], [0, 0, 1]], "rows": 3, "cols": 3, "best": 3, "r": 0, "c": 1, "seen": [[0, 1], [1, 1]], "stack": [], "x": 0, "y": 1, "nx": 1, "ny": 1}` | - |
| 17 | `Before: seen.add((nx, ny))` | `{"grid": [[1, 1, 0], [0, 1, 0], [0, 0, 1]], "rows": 3, "cols": 3, "best": 3, "r": 0, "c": 1, "seen": [[0, 1], [1, 1]], "stack": [[1, 1]], "x": 0, "y": 1, "nx": 0, "ny": 0}` | - |
| 18 | `Before: stack.append((nx, ny))` | `{"grid": [[1, 1, 0], [0, 1, 0], [0, 0, 1]], "rows": 3, "cols": 3, "best": 3, "r": 0, "c": 1, "seen": [[0, 0], [0, 1], [1, 1]], "stack": [[1, 1]], "x": 0, "y": 1, "nx": 0, "ny": 0}` | - |
| 19 | `Before: x, y = stack.pop()` | `{"grid": [[1, 1, 0], [0, 1, 0], [0, 0, 1]], "rows": 3, "cols": 3, "best": 3, "r": 0, "c": 1, "seen": [[0, 0], [0, 1], [1, 1]], "stack": [[1, 1], [0, 0]], "x": 0, "y": 1, "nx": 0, "ny": 0}` | - |
| 20 | `Before: x, y = stack.pop()` | `{"grid": [[1, 1, 0], [0, 1, 0], [0, 0, 1]], "rows": 3, "cols": 3, "best": 3, "r": 0, "c": 1, "seen": [[0, 0], [0, 1], [1, 1]], "stack": [[1, 1]], "x": 0, "y": 0, "nx": 0, "ny": -1}` | - |
| 21 | `Before: best = max(best, len(seen))` | `{"grid": [[1, 1, 0], [0, 1, 0], [0, 0, 1]], "rows": 3, "cols": 3, "best": 3, "r": 0, "c": 1, "seen": [[0, 0], [0, 1], [1, 1]], "stack": [], "x": 1, "y": 1, "nx": 1, "ny": 0}` | - |
| 22 | `Before: seen = {(r, c)}` | `{"grid": [[1, 1, 0], [0, 1, 0], [0, 0, 1]], "rows": 3, "cols": 3, "best": 3, "r": 1, "c": 1, "seen": [[0, 0], [0, 1], [1, 1]], "stack": [], "x": 1, "y": 1, "nx": 1, "ny": 0}` | - |
| 23 | `Before: stack = [(r, c)]` | `{"grid": [[1, 1, 0], [0, 1, 0], [0, 0, 1]], "rows": 3, "cols": 3, "best": 3, "r": 1, "c": 1, "seen": [[1, 1]], "stack": [], "x": 1, "y": 1, "nx": 1, "ny": 0}` | - |
| 24 | `Before: x, y = stack.pop()` | `{"grid": [[1, 1, 0], [0, 1, 0], [0, 0, 1]], "rows": 3, "cols": 3, "best": 3, "r": 1, "c": 1, "seen": [[1, 1]], "stack": [[1, 1]], "x": 1, "y": 1, "nx": 1, "ny": 0}` | - |
| 25 | `Before: seen.add((nx, ny))` | `{"grid": [[1, 1, 0], [0, 1, 0], [0, 0, 1]], "rows": 3, "cols": 3, "best": 3, "r": 1, "c": 1, "seen": [[1, 1]], "stack": [], "x": 1, "y": 1, "nx": 0, "ny": 1}` | - |
| 26 | `Before: stack.append((nx, ny))` | `{"grid": [[1, 1, 0], [0, 1, 0], [0, 0, 1]], "rows": 3, "cols": 3, "best": 3, "r": 1, "c": 1, "seen": [[0, 1], [1, 1]], "stack": [], "x": 1, "y": 1, "nx": 0, "ny": 1}` | - |
| 27 | `Before: x, y = stack.pop()` | `{"grid": [[1, 1, 0], [0, 1, 0], [0, 0, 1]], "rows": 3, "cols": 3, "best": 3, "r": 1, "c": 1, "seen": [[0, 1], [1, 1]], "stack": [[0, 1]], "x": 1, "y": 1, "nx": 1, "ny": 0}` | - |
| 28 | `Before: seen.add((nx, ny))` | `{"grid": [[1, 1, 0], [0, 1, 0], [0, 0, 1]], "rows": 3, "cols": 3, "best": 3, "r": 1, "c": 1, "seen": [[0, 1], [1, 1]], "stack": [], "x": 0, "y": 1, "nx": 0, "ny": 0}` | - |
| 29 | `Before: stack.append((nx, ny))` | `{"grid": [[1, 1, 0], [0, 1, 0], [0, 0, 1]], "rows": 3, "cols": 3, "best": 3, "r": 1, "c": 1, "seen": [[0, 0], [0, 1], [1, 1]], "stack": [], "x": 0, "y": 1, "nx": 0, "ny": 0}` | - |
| 30 | `Before: x, y = stack.pop()` | `{"grid": [[1, 1, 0], [0, 1, 0], [0, 0, 1]], "rows": 3, "cols": 3, "best": 3, "r": 1, "c": 1, "seen": [[0, 0], [0, 1], [1, 1]], "stack": [[0, 0]], "x": 0, "y": 1, "nx": 0, "ny": 0}` | - |
| 31 | `Before: best = max(best, len(seen))` | `{"grid": [[1, 1, 0], [0, 1, 0], [0, 0, 1]], "rows": 3, "cols": 3, "best": 3, "r": 1, "c": 1, "seen": [[0, 0], [0, 1], [1, 1]], "stack": [], "x": 0, "y": 0, "nx": 0, "ny": -1}` | - |
| 32 | `Before: seen = {(r, c)}` | `{"grid": [[1, 1, 0], [0, 1, 0], [0, 0, 1]], "rows": 3, "cols": 3, "best": 3, "r": 2, "c": 2, "seen": [[0, 0], [0, 1], [1, 1]], "stack": [], "x": 0, "y": 0, "nx": 0, "ny": -1}` | - |
| 33 | `Before: stack = [(r, c)]` | `{"grid": [[1, 1, 0], [0, 1, 0], [0, 0, 1]], "rows": 3, "cols": 3, "best": 3, "r": 2, "c": 2, "seen": [[2, 2]], "stack": [], "x": 0, "y": 0, "nx": 0, "ny": -1}` | - |
| 34 | `Before: x, y = stack.pop()` | `{"grid": [[1, 1, 0], [0, 1, 0], [0, 0, 1]], "rows": 3, "cols": 3, "best": 3, "r": 2, "c": 2, "seen": [[2, 2]], "stack": [[2, 2]], "x": 0, "y": 0, "nx": 0, "ny": -1}` | - |
| 35 | `Before: best = max(best, len(seen))` | `{"grid": [[1, 1, 0], [0, 1, 0], [0, 0, 1]], "rows": 3, "cols": 3, "best": 3, "r": 2, "c": 2, "seen": [[2, 2]], "stack": [], "x": 2, "y": 2, "nx": 2, "ny": 1}` | - |
| 36 | `Before: return best` | `{"grid": [[1, 1, 0], [0, 1, 0], [0, 0, 1]], "rows": 3, "cols": 3, "best": 3, "r": 2, "c": 2, "seen": [[2, 2]], "stack": [], "x": 2, "y": 2, "nx": 2, "ny": 1}` | - |
| 37 | `Return 3.` | `{"grid": [[1, 1, 0], [0, 1, 0], [0, 0, 1]], "rows": 3, "cols": 3, "best": 3, "r": 2, "c": 2, "seen": [[2, 2]], "stack": [], "x": 2, "y": 2, "nx": 2, "ny": 1}` | `3` |

Returned `3`, matching the notebook example. O(V²) worst-case time and O(V) auxiliary space, where V = rows × cols.

### Arguments `[[[0, 0], [0, 0]]]`

| Step | Next operation | Runtime state | Output |
|---|---|---|---|
| 0 | `Before: rows, cols = len(grid), len(grid[0])` | `{"grid": [[0, 0], [0, 0]]}` | - |
| 1 | `Before: best = 0` | `{"grid": [[0, 0], [0, 0]], "rows": 2, "cols": 2}` | - |
| 2 | `Before: return best` | `{"grid": [[0, 0], [0, 0]], "rows": 2, "cols": 2, "best": 0, "r": 1, "c": 1}` | - |
| 3 | `Return 0.` | `{"grid": [[0, 0], [0, 0]], "rows": 2, "cols": 2, "best": 0, "r": 1, "c": 1}` | `0` |

Returned `0`, matching the notebook example. O(V²) worst-case time and O(V) auxiliary space, where V = rows × cols.

### Mental model

- A component is a maximal set of side-connected land cells. A global visited set prevents rediscovering it. Diagonal cells do not connect.
- Flood the component from each land cell with a fresh seen set. This repeats work on the same island.
- O(V²) worst-case time and O(V) auxiliary space, where V = rows × cols.

## One global visited set

Start a stack flood only at unseen land. Mark on push, count popped cells, and retain the largest component.

```python
def max_area_dfs(grid: list[list[int]]) -> int:
    rows, cols = len(grid), len(grid[0])
    seen = set()
    best = 0
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] != 1 or (r, c) in seen:
                continue
            seen.add((r, c))  # Mark on push so a cell enters the stack only once.
            stack = [(r, c)]
            area = 0
            while stack:
                x, y = stack.pop()
                area += 1
                for dx, dy in DIRECTIONS:
                    nx, ny = x + dx, y + dy
                    if 0 <= nx < rows and 0 <= ny < cols and grid[nx][ny] == 1 and (nx, ny) not in seen:
                        seen.add((nx, ny))
                        stack.append((nx, ny))
            best = max(best, area)
    return best
```

| Line / code | What it does |
|---|---|
| 1: `def max_area_dfs(grid: list[list[int]]) -> int:` | Update the named runtime state; its values appear in the trace below. |
| 2: `rows, cols = len(grid), len(grid[0])` | Update the named runtime state; its values appear in the trace below. |
| 3: `seen = set()` | Update the named runtime state; its values appear in the trace below. |
| 4: `best = 0` | Update the named runtime state; its values appear in the trace below. |
| 5: `for r in range(rows):` | Check the next traversal condition. |
| 6: `for c in range(cols):` | Check the next traversal condition. |
| 7: `if grid[r][c] != 1 or (r, c) in seen:` | Check the next traversal condition. |
| 8: `continue` | Update the named runtime state; its values appear in the trace below. |
| 9: `seen.add((r, c))  # Mark on push so a cell enters the stack only once.` | Update the named runtime state; its values appear in the trace below. |
| 10: `stack = [(r, c)]` | Update the named runtime state; its values appear in the trace below. |
| 11: `area = 0` | Update the named runtime state; its values appear in the trace below. |
| 12: `while stack:` | Check the next traversal condition. |
| 13: `x, y = stack.pop()` | Update the named runtime state; its values appear in the trace below. |
| 14: `area += 1` | Update the named runtime state; its values appear in the trace below. |
| 15: `for dx, dy in DIRECTIONS:` | Check the next traversal condition. |
| 16: `nx, ny = x + dx, y + dy` | Update the named runtime state; its values appear in the trace below. |
| 17: `if 0 <= nx < rows and 0 <= ny < cols and grid[nx][ny] == 1 and (nx, ny) not in seen:` | Check the next traversal condition. |
| 18: `seen.add((nx, ny))` | Update the named runtime state; its values appear in the trace below. |
| 19: `stack.append((nx, ny))` | Update the named runtime state; its values appear in the trace below. |
| 20: `best = max(best, area)` | Update the named runtime state; its values appear in the trace below. |
| 21: `return best` | Return the result for this component or traversal. |

### Arguments `[[[1, 1, 0], [0, 1, 0], [0, 0, 1]]]`

| Step | Next operation | Runtime state | Output |
|---|---|---|---|
| 0 | `Before: rows, cols = len(grid), len(grid[0])` | `{"grid": [[1, 1, 0], [0, 1, 0], [0, 0, 1]]}` | - |
| 1 | `Before: seen = set()` | `{"grid": [[1, 1, 0], [0, 1, 0], [0, 0, 1]], "rows": 3, "cols": 3}` | - |
| 2 | `Before: best = 0` | `{"grid": [[1, 1, 0], [0, 1, 0], [0, 0, 1]], "rows": 3, "cols": 3, "seen": []}` | - |
| 3 | `Before: seen.add((r, c))` | `{"grid": [[1, 1, 0], [0, 1, 0], [0, 0, 1]], "rows": 3, "cols": 3, "seen": [], "best": 0, "r": 0, "c": 0}` | - |
| 4 | `Before: stack = [(r, c)]` | `{"grid": [[1, 1, 0], [0, 1, 0], [0, 0, 1]], "rows": 3, "cols": 3, "seen": [[0, 0]], "best": 0, "r": 0, "c": 0}` | - |
| 5 | `Before: area = 0` | `{"grid": [[1, 1, 0], [0, 1, 0], [0, 0, 1]], "rows": 3, "cols": 3, "seen": [[0, 0]], "best": 0, "r": 0, "c": 0, "stack": [[0, 0]]}` | - |
| 6 | `Before: x, y = stack.pop()` | `{"grid": [[1, 1, 0], [0, 1, 0], [0, 0, 1]], "rows": 3, "cols": 3, "seen": [[0, 0]], "best": 0, "r": 0, "c": 0, "stack": [[0, 0]], "area": 0}` | - |
| 7 | `Before: area += 1` | `{"grid": [[1, 1, 0], [0, 1, 0], [0, 0, 1]], "rows": 3, "cols": 3, "seen": [[0, 0]], "best": 0, "r": 0, "c": 0, "stack": [], "area": 0, "x": 0, "y": 0}` | - |
| 8 | `Before: seen.add((nx, ny))` | `{"grid": [[1, 1, 0], [0, 1, 0], [0, 0, 1]], "rows": 3, "cols": 3, "seen": [[0, 0]], "best": 0, "r": 0, "c": 0, "stack": [], "area": 1, "x": 0, "y": 0, "nx": 0, "ny": 1}` | - |
| 9 | `Before: stack.append((nx, ny))` | `{"grid": [[1, 1, 0], [0, 1, 0], [0, 0, 1]], "rows": 3, "cols": 3, "seen": [[0, 0], [0, 1]], "best": 0, "r": 0, "c": 0, "stack": [], "area": 1, "x": 0, "y": 0, "nx": 0, "ny": 1}` | - |
| 10 | `Before: x, y = stack.pop()` | `{"grid": [[1, 1, 0], [0, 1, 0], [0, 0, 1]], "rows": 3, "cols": 3, "seen": [[0, 0], [0, 1]], "best": 0, "r": 0, "c": 0, "stack": [[0, 1]], "area": 1, "x": 0, "y": 0, "nx": 0, "ny": -1}` | - |
| 11 | `Before: area += 1` | `{"grid": [[1, 1, 0], [0, 1, 0], [0, 0, 1]], "rows": 3, "cols": 3, "seen": [[0, 0], [0, 1]], "best": 0, "r": 0, "c": 0, "stack": [], "area": 1, "x": 0, "y": 1, "nx": 0, "ny": -1}` | - |
| 12 | `Before: seen.add((nx, ny))` | `{"grid": [[1, 1, 0], [0, 1, 0], [0, 0, 1]], "rows": 3, "cols": 3, "seen": [[0, 0], [0, 1]], "best": 0, "r": 0, "c": 0, "stack": [], "area": 2, "x": 0, "y": 1, "nx": 1, "ny": 1}` | - |
| 13 | `Before: stack.append((nx, ny))` | `{"grid": [[1, 1, 0], [0, 1, 0], [0, 0, 1]], "rows": 3, "cols": 3, "seen": [[0, 0], [0, 1], [1, 1]], "best": 0, "r": 0, "c": 0, "stack": [], "area": 2, "x": 0, "y": 1, "nx": 1, "ny": 1}` | - |
| 14 | `Before: x, y = stack.pop()` | `{"grid": [[1, 1, 0], [0, 1, 0], [0, 0, 1]], "rows": 3, "cols": 3, "seen": [[0, 0], [0, 1], [1, 1]], "best": 0, "r": 0, "c": 0, "stack": [[1, 1]], "area": 2, "x": 0, "y": 1, "nx": 0, "ny": 0}` | - |
| 15 | `Before: area += 1` | `{"grid": [[1, 1, 0], [0, 1, 0], [0, 0, 1]], "rows": 3, "cols": 3, "seen": [[0, 0], [0, 1], [1, 1]], "best": 0, "r": 0, "c": 0, "stack": [], "area": 2, "x": 1, "y": 1, "nx": 0, "ny": 0}` | - |
| 16 | `Before: best = max(best, area)` | `{"grid": [[1, 1, 0], [0, 1, 0], [0, 0, 1]], "rows": 3, "cols": 3, "seen": [[0, 0], [0, 1], [1, 1]], "best": 0, "r": 0, "c": 0, "stack": [], "area": 3, "x": 1, "y": 1, "nx": 1, "ny": 0}` | - |
| 17 | `Before: seen.add((r, c))` | `{"grid": [[1, 1, 0], [0, 1, 0], [0, 0, 1]], "rows": 3, "cols": 3, "seen": [[0, 0], [0, 1], [1, 1]], "best": 3, "r": 2, "c": 2, "stack": [], "area": 3, "x": 1, "y": 1, "nx": 1, "ny": 0}` | - |
| 18 | `Before: stack = [(r, c)]` | `{"grid": [[1, 1, 0], [0, 1, 0], [0, 0, 1]], "rows": 3, "cols": 3, "seen": [[0, 0], [0, 1], [1, 1], [2, 2]], "best": 3, "r": 2, "c": 2, "stack": [], "area": 3, "x": 1, "y": 1, "nx": 1, "ny": 0}` | - |
| 19 | `Before: area = 0` | `{"grid": [[1, 1, 0], [0, 1, 0], [0, 0, 1]], "rows": 3, "cols": 3, "seen": [[0, 0], [0, 1], [1, 1], [2, 2]], "best": 3, "r": 2, "c": 2, "stack": [[2, 2]], "area": 3, "x": 1, "y": 1, "nx": 1, "ny": 0}` | - |
| 20 | `Before: x, y = stack.pop()` | `{"grid": [[1, 1, 0], [0, 1, 0], [0, 0, 1]], "rows": 3, "cols": 3, "seen": [[0, 0], [0, 1], [1, 1], [2, 2]], "best": 3, "r": 2, "c": 2, "stack": [[2, 2]], "area": 0, "x": 1, "y": 1, "nx": 1, "ny": 0}` | - |
| 21 | `Before: area += 1` | `{"grid": [[1, 1, 0], [0, 1, 0], [0, 0, 1]], "rows": 3, "cols": 3, "seen": [[0, 0], [0, 1], [1, 1], [2, 2]], "best": 3, "r": 2, "c": 2, "stack": [], "area": 0, "x": 2, "y": 2, "nx": 1, "ny": 0}` | - |
| 22 | `Before: best = max(best, area)` | `{"grid": [[1, 1, 0], [0, 1, 0], [0, 0, 1]], "rows": 3, "cols": 3, "seen": [[0, 0], [0, 1], [1, 1], [2, 2]], "best": 3, "r": 2, "c": 2, "stack": [], "area": 1, "x": 2, "y": 2, "nx": 2, "ny": 1}` | - |
| 23 | `Before: return best` | `{"grid": [[1, 1, 0], [0, 1, 0], [0, 0, 1]], "rows": 3, "cols": 3, "seen": [[0, 0], [0, 1], [1, 1], [2, 2]], "best": 3, "r": 2, "c": 2, "stack": [], "area": 1, "x": 2, "y": 2, "nx": 2, "ny": 1}` | - |
| 24 | `Return 3.` | `{"grid": [[1, 1, 0], [0, 1, 0], [0, 0, 1]], "rows": 3, "cols": 3, "seen": [[0, 0], [0, 1], [1, 1], [2, 2]], "best": 3, "r": 2, "c": 2, "stack": [], "area": 1, "x": 2, "y": 2, "nx": 2, "ny": 1}` | `3` |

Returned `3`, matching the notebook example. O(V) time and O(V) auxiliary space. The input is unchanged.

### Arguments `[[[0, 0], [0, 0]]]`

| Step | Next operation | Runtime state | Output |
|---|---|---|---|
| 0 | `Before: rows, cols = len(grid), len(grid[0])` | `{"grid": [[0, 0], [0, 0]]}` | - |
| 1 | `Before: seen = set()` | `{"grid": [[0, 0], [0, 0]], "rows": 2, "cols": 2}` | - |
| 2 | `Before: best = 0` | `{"grid": [[0, 0], [0, 0]], "rows": 2, "cols": 2, "seen": []}` | - |
| 3 | `Before: return best` | `{"grid": [[0, 0], [0, 0]], "rows": 2, "cols": 2, "seen": [], "best": 0, "r": 1, "c": 1}` | - |
| 4 | `Return 0.` | `{"grid": [[0, 0], [0, 0]], "rows": 2, "cols": 2, "seen": [], "best": 0, "r": 1, "c": 1}` | `0` |

Returned `0`, matching the notebook example. O(V) time and O(V) auxiliary space. The input is unchanged.

### Mental model

- A component is a maximal set of side-connected land cells. A global visited set prevents rediscovering it. Diagonal cells do not connect.
- Start a stack flood only at unseen land. Mark on push, count popped cells, and retain the largest component.
- O(V) time and O(V) auxiliary space. The input is unchanged.
