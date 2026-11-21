# Surrounded Regions: execution traces

[Notebook](surrounded_regions.ipynb) | [Walkthrough](surrounded_regions.html)

Snapshots below record the state before each named state-changing Python line. Unchanged loop guards and failed neighbor probes are omitted. Every push, pop, enqueue, visited update, and output update is retained. The final row records the return value.

The boundary reverses the question: discover the regions that must survive before flipping anything. One-row and one-column boards have no enclosed cells.

## Search from every O

Independently search each O region for a boundary connection. Store decisions in a copy, then commit them together.

```python
def surrounded_per_cell(board: list[list[str]]) -> list[list[str]]:
    rows, cols = len(board), len(board[0])
    result = [row.copy() for row in board]
    for r in range(rows):
        for c in range(cols):
            if board[r][c] != 'O':
                continue
            stack = [(r, c)]
            seen = {(r, c)}
            boundary = False
            while stack:
                x, y = stack.pop()
                boundary |= x in (0, rows - 1) or y in (0, cols - 1)
                for dx, dy in DIRECTIONS:
                    nx, ny = x + dx, y + dy
                    if 0 <= nx < rows and 0 <= ny < cols and board[nx][ny] == 'O' and (nx, ny) not in seen:
                        seen.add((nx, ny))
                        stack.append((nx, ny))
            if not boundary:
                result[r][c] = 'X'
    board[:] = result  # Commit simultaneously after every reachability decision.
    return board  # Return the mutated board for notebook inspection.
```

| Line / code | What it does |
|---|---|
| 1: `def surrounded_per_cell(board: list[list[str]]) -> list[list[str]]:` | Update the named runtime state; its values appear in the trace below. |
| 2: `rows, cols = len(board), len(board[0])` | Update the named runtime state; its values appear in the trace below. |
| 3: `result = [row.copy() for row in board]` | Update the named runtime state; its values appear in the trace below. |
| 4: `for r in range(rows):` | Check the next traversal condition. |
| 5: `for c in range(cols):` | Check the next traversal condition. |
| 6: `if board[r][c] != 'O':` | Check the next traversal condition. |
| 7: `continue` | Update the named runtime state; its values appear in the trace below. |
| 8: `stack = [(r, c)]` | Update the named runtime state; its values appear in the trace below. |
| 9: `seen = {(r, c)}` | Update the named runtime state; its values appear in the trace below. |
| 10: `boundary = False` | Update the named runtime state; its values appear in the trace below. |
| 11: `while stack:` | Check the next traversal condition. |
| 12: `x, y = stack.pop()` | Update the named runtime state; its values appear in the trace below. |
| 13: `boundary |= x in (0, rows - 1) or y in (0, cols - 1)` | Update the named runtime state; its values appear in the trace below. |
| 14: `for dx, dy in DIRECTIONS:` | Check the next traversal condition. |
| 15: `nx, ny = x + dx, y + dy` | Update the named runtime state; its values appear in the trace below. |
| 16: `if 0 <= nx < rows and 0 <= ny < cols and board[nx][ny] == 'O' and (nx, ny) not in seen:` | Check the next traversal condition. |
| 17: `seen.add((nx, ny))` | Update the named runtime state; its values appear in the trace below. |
| 18: `stack.append((nx, ny))` | Update the named runtime state; its values appear in the trace below. |
| 19: `if not boundary:` | Check the next traversal condition. |
| 20: `result[r][c] = 'X'` | Update the named runtime state; its values appear in the trace below. |
| 21: `board[:] = result  # Commit simultaneously after every reachability decision.` | Update the named runtime state; its values appear in the trace below. |
| 22: `return board  # Return the mutated board for notebook inspection.` | Return the result for this component or traversal. |

### Arguments `[[['X', 'X', 'X'], ['X', 'O', 'X'], ['X', 'X', 'X']]]`

| Step | Next operation | Runtime state | Output |
|---|---|---|---|
| 0 | `Before: rows, cols = len(board), len(board[0])` | `{"board": [["X", "X", "X"], ["X", "O", "X"], ["X", "X", "X"]]}` | - |
| 1 | `Before: result = [row.copy() for row in board]` | `{"board": [["X", "X", "X"], ["X", "O", "X"], ["X", "X", "X"]], "rows": 3, "cols": 3}` | - |
| 2 | `Before: stack = [(r, c)]` | `{"board": [["X", "X", "X"], ["X", "O", "X"], ["X", "X", "X"]], "rows": 3, "cols": 3, "result": [["X", "X", "X"], ["X", "O", "X"], ["X", "X", "X"]], "r": 1, "c": 1}` | - |
| 3 | `Before: seen = {(r, c)}` | `{"board": [["X", "X", "X"], ["X", "O", "X"], ["X", "X", "X"]], "rows": 3, "cols": 3, "result": [["X", "X", "X"], ["X", "O", "X"], ["X", "X", "X"]], "r": 1, "c": 1, "stack": [[1, 1]]}` | - |
| 4 | `Before: boundary = False` | `{"board": [["X", "X", "X"], ["X", "O", "X"], ["X", "X", "X"]], "rows": 3, "cols": 3, "result": [["X", "X", "X"], ["X", "O", "X"], ["X", "X", "X"]], "r": 1, "c": 1, "stack": [[1, 1]], "seen": [[1, 1]]}` | - |
| 5 | `Before: x, y = stack.pop()` | `{"board": [["X", "X", "X"], ["X", "O", "X"], ["X", "X", "X"]], "rows": 3, "cols": 3, "result": [["X", "X", "X"], ["X", "O", "X"], ["X", "X", "X"]], "r": 1, "c": 1, "stack": [[1, 1]], "seen": [[1, 1]], "boundary": false}` | - |
| 6 | `Before: result[r][c] = 'X'` | `{"board": [["X", "X", "X"], ["X", "O", "X"], ["X", "X", "X"]], "rows": 3, "cols": 3, "result": [["X", "X", "X"], ["X", "O", "X"], ["X", "X", "X"]], "r": 1, "c": 1, "stack": [], "seen": [[1, 1]], "boundary": false, "x": 1, "y": 1, "nx": 1, "ny": 0}` | - |
| 7 | `Before: board[:] = result` | `{"board": [["X", "X", "X"], ["X", "O", "X"], ["X", "X", "X"]], "rows": 3, "cols": 3, "result": [["X", "X", "X"], ["X", "X", "X"], ["X", "X", "X"]], "r": 2, "c": 2, "stack": [], "seen": [[1, 1]], "boundary": false, "x": 1, "y": 1, "nx": 1, "ny": 0}` | - |
| 8 | `Before: return board` | `{"board": [["X", "X", "X"], ["X", "X", "X"], ["X", "X", "X"]], "rows": 3, "cols": 3, "result": [["X", "X", "X"], ["X", "X", "X"], ["X", "X", "X"]], "r": 2, "c": 2, "stack": [], "seen": [[1, 1]], "boundary": false, "x": 1, "y": 1, "nx": 1, "ny": 0}` | - |
| 9 | `Return [["X", "X", "X"], ["X", "X", "X"], ["X", "X", "X"]].` | `{"board": [["X", "X", "X"], ["X", "X", "X"], ["X", "X", "X"]], "rows": 3, "cols": 3, "result": [["X", "X", "X"], ["X", "X", "X"], ["X", "X", "X"]], "r": 2, "c": 2, "stack": [], "seen": [[1, 1]], "boundary": false, "x": 1, "y": 1, "nx": 1, "ny": 0}` | `[["X", "X", "X"], ["X", "X", "X"], ["X", "X", "X"]]` |

Returned `[["X", "X", "X"], ["X", "X", "X"], ["X", "X", "X"]]`, matching the notebook example. O(V²) worst-case time and O(V) auxiliary space. The board is mutated.

### Arguments `[[['O', 'O', 'O']]]`

| Step | Next operation | Runtime state | Output |
|---|---|---|---|
| 0 | `Before: rows, cols = len(board), len(board[0])` | `{"board": [["O", "O", "O"]]}` | - |
| 1 | `Before: result = [row.copy() for row in board]` | `{"board": [["O", "O", "O"]], "rows": 1, "cols": 3}` | - |
| 2 | `Before: stack = [(r, c)]` | `{"board": [["O", "O", "O"]], "rows": 1, "cols": 3, "result": [["O", "O", "O"]], "r": 0, "c": 0}` | - |
| 3 | `Before: seen = {(r, c)}` | `{"board": [["O", "O", "O"]], "rows": 1, "cols": 3, "result": [["O", "O", "O"]], "r": 0, "c": 0, "stack": [[0, 0]]}` | - |
| 4 | `Before: boundary = False` | `{"board": [["O", "O", "O"]], "rows": 1, "cols": 3, "result": [["O", "O", "O"]], "r": 0, "c": 0, "stack": [[0, 0]], "seen": [[0, 0]]}` | - |
| 5 | `Before: x, y = stack.pop()` | `{"board": [["O", "O", "O"]], "rows": 1, "cols": 3, "result": [["O", "O", "O"]], "r": 0, "c": 0, "stack": [[0, 0]], "seen": [[0, 0]], "boundary": false}` | - |
| 6 | `Before: seen.add((nx, ny))` | `{"board": [["O", "O", "O"]], "rows": 1, "cols": 3, "result": [["O", "O", "O"]], "r": 0, "c": 0, "stack": [], "seen": [[0, 0]], "boundary": true, "x": 0, "y": 0, "nx": 0, "ny": 1}` | - |
| 7 | `Before: stack.append((nx, ny))` | `{"board": [["O", "O", "O"]], "rows": 1, "cols": 3, "result": [["O", "O", "O"]], "r": 0, "c": 0, "stack": [], "seen": [[0, 0], [0, 1]], "boundary": true, "x": 0, "y": 0, "nx": 0, "ny": 1}` | - |
| 8 | `Before: x, y = stack.pop()` | `{"board": [["O", "O", "O"]], "rows": 1, "cols": 3, "result": [["O", "O", "O"]], "r": 0, "c": 0, "stack": [[0, 1]], "seen": [[0, 0], [0, 1]], "boundary": true, "x": 0, "y": 0, "nx": 0, "ny": -1}` | - |
| 9 | `Before: seen.add((nx, ny))` | `{"board": [["O", "O", "O"]], "rows": 1, "cols": 3, "result": [["O", "O", "O"]], "r": 0, "c": 0, "stack": [], "seen": [[0, 0], [0, 1]], "boundary": true, "x": 0, "y": 1, "nx": 0, "ny": 2}` | - |
| 10 | `Before: stack.append((nx, ny))` | `{"board": [["O", "O", "O"]], "rows": 1, "cols": 3, "result": [["O", "O", "O"]], "r": 0, "c": 0, "stack": [], "seen": [[0, 0], [0, 1], [0, 2]], "boundary": true, "x": 0, "y": 1, "nx": 0, "ny": 2}` | - |
| 11 | `Before: x, y = stack.pop()` | `{"board": [["O", "O", "O"]], "rows": 1, "cols": 3, "result": [["O", "O", "O"]], "r": 0, "c": 0, "stack": [[0, 2]], "seen": [[0, 0], [0, 1], [0, 2]], "boundary": true, "x": 0, "y": 1, "nx": 0, "ny": 0}` | - |
| 12 | `Before: stack = [(r, c)]` | `{"board": [["O", "O", "O"]], "rows": 1, "cols": 3, "result": [["O", "O", "O"]], "r": 0, "c": 1, "stack": [], "seen": [[0, 0], [0, 1], [0, 2]], "boundary": true, "x": 0, "y": 2, "nx": 0, "ny": 1}` | - |
| 13 | `Before: seen = {(r, c)}` | `{"board": [["O", "O", "O"]], "rows": 1, "cols": 3, "result": [["O", "O", "O"]], "r": 0, "c": 1, "stack": [[0, 1]], "seen": [[0, 0], [0, 1], [0, 2]], "boundary": true, "x": 0, "y": 2, "nx": 0, "ny": 1}` | - |
| 14 | `Before: boundary = False` | `{"board": [["O", "O", "O"]], "rows": 1, "cols": 3, "result": [["O", "O", "O"]], "r": 0, "c": 1, "stack": [[0, 1]], "seen": [[0, 1]], "boundary": true, "x": 0, "y": 2, "nx": 0, "ny": 1}` | - |
| 15 | `Before: x, y = stack.pop()` | `{"board": [["O", "O", "O"]], "rows": 1, "cols": 3, "result": [["O", "O", "O"]], "r": 0, "c": 1, "stack": [[0, 1]], "seen": [[0, 1]], "boundary": false, "x": 0, "y": 2, "nx": 0, "ny": 1}` | - |
| 16 | `Before: seen.add((nx, ny))` | `{"board": [["O", "O", "O"]], "rows": 1, "cols": 3, "result": [["O", "O", "O"]], "r": 0, "c": 1, "stack": [], "seen": [[0, 1]], "boundary": true, "x": 0, "y": 1, "nx": 0, "ny": 2}` | - |
| 17 | `Before: stack.append((nx, ny))` | `{"board": [["O", "O", "O"]], "rows": 1, "cols": 3, "result": [["O", "O", "O"]], "r": 0, "c": 1, "stack": [], "seen": [[0, 1], [0, 2]], "boundary": true, "x": 0, "y": 1, "nx": 0, "ny": 2}` | - |
| 18 | `Before: seen.add((nx, ny))` | `{"board": [["O", "O", "O"]], "rows": 1, "cols": 3, "result": [["O", "O", "O"]], "r": 0, "c": 1, "stack": [[0, 2]], "seen": [[0, 1], [0, 2]], "boundary": true, "x": 0, "y": 1, "nx": 0, "ny": 0}` | - |
| 19 | `Before: stack.append((nx, ny))` | `{"board": [["O", "O", "O"]], "rows": 1, "cols": 3, "result": [["O", "O", "O"]], "r": 0, "c": 1, "stack": [[0, 2]], "seen": [[0, 0], [0, 1], [0, 2]], "boundary": true, "x": 0, "y": 1, "nx": 0, "ny": 0}` | - |
| 20 | `Before: x, y = stack.pop()` | `{"board": [["O", "O", "O"]], "rows": 1, "cols": 3, "result": [["O", "O", "O"]], "r": 0, "c": 1, "stack": [[0, 2], [0, 0]], "seen": [[0, 0], [0, 1], [0, 2]], "boundary": true, "x": 0, "y": 1, "nx": 0, "ny": 0}` | - |
| 21 | `Before: x, y = stack.pop()` | `{"board": [["O", "O", "O"]], "rows": 1, "cols": 3, "result": [["O", "O", "O"]], "r": 0, "c": 1, "stack": [[0, 2]], "seen": [[0, 0], [0, 1], [0, 2]], "boundary": true, "x": 0, "y": 0, "nx": 0, "ny": -1}` | - |
| 22 | `Before: stack = [(r, c)]` | `{"board": [["O", "O", "O"]], "rows": 1, "cols": 3, "result": [["O", "O", "O"]], "r": 0, "c": 2, "stack": [], "seen": [[0, 0], [0, 1], [0, 2]], "boundary": true, "x": 0, "y": 2, "nx": 0, "ny": 1}` | - |
| 23 | `Before: seen = {(r, c)}` | `{"board": [["O", "O", "O"]], "rows": 1, "cols": 3, "result": [["O", "O", "O"]], "r": 0, "c": 2, "stack": [[0, 2]], "seen": [[0, 0], [0, 1], [0, 2]], "boundary": true, "x": 0, "y": 2, "nx": 0, "ny": 1}` | - |
| 24 | `Before: boundary = False` | `{"board": [["O", "O", "O"]], "rows": 1, "cols": 3, "result": [["O", "O", "O"]], "r": 0, "c": 2, "stack": [[0, 2]], "seen": [[0, 2]], "boundary": true, "x": 0, "y": 2, "nx": 0, "ny": 1}` | - |
| 25 | `Before: x, y = stack.pop()` | `{"board": [["O", "O", "O"]], "rows": 1, "cols": 3, "result": [["O", "O", "O"]], "r": 0, "c": 2, "stack": [[0, 2]], "seen": [[0, 2]], "boundary": false, "x": 0, "y": 2, "nx": 0, "ny": 1}` | - |
| 26 | `Before: seen.add((nx, ny))` | `{"board": [["O", "O", "O"]], "rows": 1, "cols": 3, "result": [["O", "O", "O"]], "r": 0, "c": 2, "stack": [], "seen": [[0, 2]], "boundary": true, "x": 0, "y": 2, "nx": 0, "ny": 1}` | - |
| 27 | `Before: stack.append((nx, ny))` | `{"board": [["O", "O", "O"]], "rows": 1, "cols": 3, "result": [["O", "O", "O"]], "r": 0, "c": 2, "stack": [], "seen": [[0, 1], [0, 2]], "boundary": true, "x": 0, "y": 2, "nx": 0, "ny": 1}` | - |
| 28 | `Before: x, y = stack.pop()` | `{"board": [["O", "O", "O"]], "rows": 1, "cols": 3, "result": [["O", "O", "O"]], "r": 0, "c": 2, "stack": [[0, 1]], "seen": [[0, 1], [0, 2]], "boundary": true, "x": 0, "y": 2, "nx": 0, "ny": 1}` | - |
| 29 | `Before: seen.add((nx, ny))` | `{"board": [["O", "O", "O"]], "rows": 1, "cols": 3, "result": [["O", "O", "O"]], "r": 0, "c": 2, "stack": [], "seen": [[0, 1], [0, 2]], "boundary": true, "x": 0, "y": 1, "nx": 0, "ny": 0}` | - |
| 30 | `Before: stack.append((nx, ny))` | `{"board": [["O", "O", "O"]], "rows": 1, "cols": 3, "result": [["O", "O", "O"]], "r": 0, "c": 2, "stack": [], "seen": [[0, 0], [0, 1], [0, 2]], "boundary": true, "x": 0, "y": 1, "nx": 0, "ny": 0}` | - |
| 31 | `Before: x, y = stack.pop()` | `{"board": [["O", "O", "O"]], "rows": 1, "cols": 3, "result": [["O", "O", "O"]], "r": 0, "c": 2, "stack": [[0, 0]], "seen": [[0, 0], [0, 1], [0, 2]], "boundary": true, "x": 0, "y": 1, "nx": 0, "ny": 0}` | - |
| 32 | `Before: board[:] = result` | `{"board": [["O", "O", "O"]], "rows": 1, "cols": 3, "result": [["O", "O", "O"]], "r": 0, "c": 2, "stack": [], "seen": [[0, 0], [0, 1], [0, 2]], "boundary": true, "x": 0, "y": 0, "nx": 0, "ny": -1}` | - |
| 33 | `Before: return board` | `{"board": [["O", "O", "O"]], "rows": 1, "cols": 3, "result": [["O", "O", "O"]], "r": 0, "c": 2, "stack": [], "seen": [[0, 0], [0, 1], [0, 2]], "boundary": true, "x": 0, "y": 0, "nx": 0, "ny": -1}` | - |
| 34 | `Return [["O", "O", "O"]].` | `{"board": [["O", "O", "O"]], "rows": 1, "cols": 3, "result": [["O", "O", "O"]], "r": 0, "c": 2, "stack": [], "seen": [[0, 0], [0, 1], [0, 2]], "boundary": true, "x": 0, "y": 0, "nx": 0, "ny": -1}` | `[["O", "O", "O"]]` |

Returned `[["O", "O", "O"]]`, matching the notebook example. O(V²) worst-case time and O(V) auxiliary space. The board is mutated.

### Mental model

- The boundary reverses the question: discover the regions that must survive before flipping anything. One-row and one-column boards have no enclosed cells.
- Independently search each O region for a boundary connection. Store decisions in a copy, then commit them together.
- O(V²) worst-case time and O(V) auxiliary space. The board is mutated.

## Flood from the boundary

Mark every O reachable from any boundary O as safe. Flip precisely the unmarked O cells.

```python
def surrounded_boundary(board: list[list[str]]) -> list[list[str]]:
    rows, cols = len(board), len(board[0])
    safe = set()
    stack = []
    for r in range(rows):
        for c in range(cols):
            if (r in (0, rows - 1) or c in (0, cols - 1)) and board[r][c] == 'O':
                safe.add((r, c))
                stack.append((r, c))
    while stack:
        x, y = stack.pop()
        for dx, dy in DIRECTIONS:
            nx, ny = x + dx, y + dy
            if 0 <= nx < rows and 0 <= ny < cols and board[nx][ny] == 'O' and (nx, ny) not in safe:
                safe.add((nx, ny))
                stack.append((nx, ny))
    for r in range(rows):
        for c in range(cols):
            if board[r][c] == 'O' and (r, c) not in safe:
                board[r][c] = 'X'
    return board  # LeetCode's solve adapter can ignore this convenience return.
```

| Line / code | What it does |
|---|---|
| 1: `def surrounded_boundary(board: list[list[str]]) -> list[list[str]]:` | Update the named runtime state; its values appear in the trace below. |
| 2: `rows, cols = len(board), len(board[0])` | Update the named runtime state; its values appear in the trace below. |
| 3: `safe = set()` | Update the named runtime state; its values appear in the trace below. |
| 4: `stack = []` | Update the named runtime state; its values appear in the trace below. |
| 5: `for r in range(rows):` | Check the next traversal condition. |
| 6: `for c in range(cols):` | Check the next traversal condition. |
| 7: `if (r in (0, rows - 1) or c in (0, cols - 1)) and board[r][c] == 'O':` | Check the next traversal condition. |
| 8: `safe.add((r, c))` | Update the named runtime state; its values appear in the trace below. |
| 9: `stack.append((r, c))` | Update the named runtime state; its values appear in the trace below. |
| 10: `while stack:` | Check the next traversal condition. |
| 11: `x, y = stack.pop()` | Update the named runtime state; its values appear in the trace below. |
| 12: `for dx, dy in DIRECTIONS:` | Check the next traversal condition. |
| 13: `nx, ny = x + dx, y + dy` | Update the named runtime state; its values appear in the trace below. |
| 14: `if 0 <= nx < rows and 0 <= ny < cols and board[nx][ny] == 'O' and (nx, ny) not in safe:` | Check the next traversal condition. |
| 15: `safe.add((nx, ny))` | Update the named runtime state; its values appear in the trace below. |
| 16: `stack.append((nx, ny))` | Update the named runtime state; its values appear in the trace below. |
| 17: `for r in range(rows):` | Check the next traversal condition. |
| 18: `for c in range(cols):` | Check the next traversal condition. |
| 19: `if board[r][c] == 'O' and (r, c) not in safe:` | Check the next traversal condition. |
| 20: `board[r][c] = 'X'` | Update the named runtime state; its values appear in the trace below. |
| 21: `return board  # LeetCode's solve adapter can ignore this convenience return.` | Return the result for this component or traversal. |

### Arguments `[[['X', 'X', 'X'], ['X', 'O', 'X'], ['X', 'X', 'X']]]`

| Step | Next operation | Runtime state | Output |
|---|---|---|---|
| 0 | `Before: rows, cols = len(board), len(board[0])` | `{"board": [["X", "X", "X"], ["X", "O", "X"], ["X", "X", "X"]]}` | - |
| 1 | `Before: safe = set()` | `{"board": [["X", "X", "X"], ["X", "O", "X"], ["X", "X", "X"]], "rows": 3, "cols": 3}` | - |
| 2 | `Before: stack = []` | `{"board": [["X", "X", "X"], ["X", "O", "X"], ["X", "X", "X"]], "rows": 3, "cols": 3, "safe": []}` | - |
| 3 | `Before: board[r][c] = 'X'` | `{"board": [["X", "X", "X"], ["X", "O", "X"], ["X", "X", "X"]], "rows": 3, "cols": 3, "safe": [], "stack": [], "r": 1, "c": 1}` | - |
| 4 | `Before: return board` | `{"board": [["X", "X", "X"], ["X", "X", "X"], ["X", "X", "X"]], "rows": 3, "cols": 3, "safe": [], "stack": [], "r": 2, "c": 2}` | - |
| 5 | `Return [["X", "X", "X"], ["X", "X", "X"], ["X", "X", "X"]].` | `{"board": [["X", "X", "X"], ["X", "X", "X"], ["X", "X", "X"]], "rows": 3, "cols": 3, "safe": [], "stack": [], "r": 2, "c": 2}` | `[["X", "X", "X"], ["X", "X", "X"], ["X", "X", "X"]]` |

Returned `[["X", "X", "X"], ["X", "X", "X"], ["X", "X", "X"]]`, matching the notebook example. O(V) time and O(V) auxiliary space. The board is mutated.

### Arguments `[[['O', 'O', 'O']]]`

| Step | Next operation | Runtime state | Output |
|---|---|---|---|
| 0 | `Before: rows, cols = len(board), len(board[0])` | `{"board": [["O", "O", "O"]]}` | - |
| 1 | `Before: safe = set()` | `{"board": [["O", "O", "O"]], "rows": 1, "cols": 3}` | - |
| 2 | `Before: stack = []` | `{"board": [["O", "O", "O"]], "rows": 1, "cols": 3, "safe": []}` | - |
| 3 | `Before: safe.add((r, c))` | `{"board": [["O", "O", "O"]], "rows": 1, "cols": 3, "safe": [], "stack": [], "r": 0, "c": 0}` | - |
| 4 | `Before: stack.append((r, c))` | `{"board": [["O", "O", "O"]], "rows": 1, "cols": 3, "safe": [[0, 0]], "stack": [], "r": 0, "c": 0}` | - |
| 5 | `Before: safe.add((r, c))` | `{"board": [["O", "O", "O"]], "rows": 1, "cols": 3, "safe": [[0, 0]], "stack": [[0, 0]], "r": 0, "c": 1}` | - |
| 6 | `Before: stack.append((r, c))` | `{"board": [["O", "O", "O"]], "rows": 1, "cols": 3, "safe": [[0, 0], [0, 1]], "stack": [[0, 0]], "r": 0, "c": 1}` | - |
| 7 | `Before: safe.add((r, c))` | `{"board": [["O", "O", "O"]], "rows": 1, "cols": 3, "safe": [[0, 0], [0, 1]], "stack": [[0, 0], [0, 1]], "r": 0, "c": 2}` | - |
| 8 | `Before: stack.append((r, c))` | `{"board": [["O", "O", "O"]], "rows": 1, "cols": 3, "safe": [[0, 0], [0, 1], [0, 2]], "stack": [[0, 0], [0, 1]], "r": 0, "c": 2}` | - |
| 9 | `Before: x, y = stack.pop()` | `{"board": [["O", "O", "O"]], "rows": 1, "cols": 3, "safe": [[0, 0], [0, 1], [0, 2]], "stack": [[0, 0], [0, 1], [0, 2]], "r": 0, "c": 2}` | - |
| 10 | `Before: x, y = stack.pop()` | `{"board": [["O", "O", "O"]], "rows": 1, "cols": 3, "safe": [[0, 0], [0, 1], [0, 2]], "stack": [[0, 0], [0, 1]], "r": 0, "c": 2, "x": 0, "y": 2, "nx": 0, "ny": 1}` | - |
| 11 | `Before: x, y = stack.pop()` | `{"board": [["O", "O", "O"]], "rows": 1, "cols": 3, "safe": [[0, 0], [0, 1], [0, 2]], "stack": [[0, 0]], "r": 0, "c": 2, "x": 0, "y": 1, "nx": 0, "ny": 0}` | - |
| 12 | `Before: return board` | `{"board": [["O", "O", "O"]], "rows": 1, "cols": 3, "safe": [[0, 0], [0, 1], [0, 2]], "stack": [], "r": 0, "c": 2, "x": 0, "y": 0, "nx": 0, "ny": -1}` | - |
| 13 | `Return [["O", "O", "O"]].` | `{"board": [["O", "O", "O"]], "rows": 1, "cols": 3, "safe": [[0, 0], [0, 1], [0, 2]], "stack": [], "r": 0, "c": 2, "x": 0, "y": 0, "nx": 0, "ny": -1}` | `[["O", "O", "O"]]` |

Returned `[["O", "O", "O"]]`, matching the notebook example. O(V) time and O(V) auxiliary space. The board is mutated.

### Mental model

- The boundary reverses the question: discover the regions that must survive before flipping anything. One-row and one-column boards have no enclosed cells.
- Mark every O reachable from any boundary O as safe. Flip precisely the unmarked O cells.
- O(V) time and O(V) auxiliary space. The board is mutated.
