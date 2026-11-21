# Swim in Rising Water: execution traces

[Notebook](swim_in_rising_water.ipynb) | [Interactive walkthrough](swim_in_rising_water.html)

Each row records state before the named line executes. A final return row records the output. These are the same snapshots used by the interactive player.

## Binary search with connectivity checks

Try a candidate water level. A queue tests reachability before binary search narrows the level range.

```python
def swim_binary(grid: list[list[int]]) -> int:
    from collections import deque
    n = len(grid)
    low = max(grid[0][0], grid[-1][-1])
    high = n * n - 1
    while low < high:
        level = (low + high) // 2
        queue = deque([(0, 0)])
        seen = {(0, 0)}
        while queue:
            row, col = queue.popleft()
            for dr, dc in ((1,0),(-1,0),(0,1),(0,-1)):
                nr, nc = row + dr, col + dc
                if 0 <= nr < n and 0 <= nc < n and (nr,nc) not in seen and grid[nr][nc] <= level:
                    seen.add((nr,nc))
                    queue.append((nr,nc))
        if (n-1,n-1) in seen:
            high = level
        else:
            low = level + 1
    return low
```

| Line / code | What it does |
|---|---|
| 1: `def swim_binary(grid: list[list[int]]) -> int:` | Perform the named operation with the state shown in the next trace. |
| 2: `from collections import deque` | Perform the named operation with the state shown in the next trace. |
| 3: `n = len(grid)` | Perform the named operation with the state shown in the next trace. |
| 4: `low = max(grid[0][0], grid[-1][-1])` | Perform the named operation with the state shown in the next trace. |
| 5: `high = n * n - 1` | Perform the named operation with the state shown in the next trace. |
| 6: `while low < high:` | Perform the named operation with the state shown in the next trace. |
| 7: `level = (low + high) // 2` | Perform the named operation with the state shown in the next trace. |
| 8: `queue = deque([(0, 0)])` | Perform the named operation with the state shown in the next trace. |
| 9: `seen = {(0, 0)}` | Perform the named operation with the state shown in the next trace. |
| 10: `while queue:` | Perform the named operation with the state shown in the next trace. |
| 11: `row, col = queue.popleft()` | Perform the named operation with the state shown in the next trace. |
| 12: `for dr, dc in ((1,0),(-1,0),(0,1),(0,-1)):` | Perform the named operation with the state shown in the next trace. |
| 13: `nr, nc = row + dr, col + dc` | Perform the named operation with the state shown in the next trace. |
| 14: `if 0 <= nr < n and 0 <= nc < n and (nr,nc) not in seen and grid[nr][nc] <= level:` | Perform the named operation with the state shown in the next trace. |
| 15: `seen.add((nr,nc))` | Perform the named operation with the state shown in the next trace. |
| 16: `queue.append((nr,nc))` | Perform the named operation with the state shown in the next trace. |
| 17: `if (n-1,n-1) in seen:` | Perform the named operation with the state shown in the next trace. |
| 18: `high = level` | Perform the named operation with the state shown in the next trace. |
| 19: `else:` | Perform the named operation with the state shown in the next trace. |
| 20: `low = level + 1` | Perform the named operation with the state shown in the next trace. |
| 21: `return low` | Return the current result. |

### Arguments `[[[0, 2], [3, 1]]]`

```text
Input: [[[0, 2], [3, 1]]]
Expected output: 2
```

| Step | Action | Runtime state before operation | Output |
|---|---|---|---|
| 0 | Before: from collections import deque | `{"grid": [[0, 2], [3, 1]]}` | - |
| 1 | Before: n = len(grid) | `{"grid": [[0, 2], [3, 1]], "deque": null}` | - |
| 2 | Before: low = max(grid[0][0], grid[-1][-1]) | `{"grid": [[0, 2], [3, 1]], "deque": null, "n": 2}` | - |
| 3 | Before: high = n * n - 1 | `{"grid": [[0, 2], [3, 1]], "deque": null, "n": 2, "low": 1}` | - |
| 4 | Before: while low < high: | `{"grid": [[0, 2], [3, 1]], "deque": null, "n": 2, "low": 1, "high": 3}` | - |
| 5 | Before: level = (low + high) // 2 | `{"grid": [[0, 2], [3, 1]], "deque": null, "n": 2, "low": 1, "high": 3}` | - |
| 6 | Before: queue = deque([(0, 0)]) | `{"grid": [[0, 2], [3, 1]], "deque": null, "n": 2, "low": 1, "high": 3, "level": 2}` | - |
| 7 | Before: seen = {(0, 0)} | `{"grid": [[0, 2], [3, 1]], "deque": null, "n": 2, "low": 1, "high": 3, "level": 2, "queue": [[0, 0]]}` | - |
| 8 | Before: while queue: | `{"grid": [[0, 2], [3, 1]], "deque": null, "n": 2, "low": 1, "high": 3, "level": 2, "queue": [[0, 0]], "seen": [[0, 0]]}` | - |
| 9 | Before: row, col = queue.popleft() | `{"grid": [[0, 2], [3, 1]], "deque": null, "n": 2, "low": 1, "high": 3, "level": 2, "queue": [[0, 0]], "seen": [[0, 0]]}` | - |
| 10 | Before: for dr, dc in ((1,0),(-1,0),(0,1),(0,-1)): | `{"grid": [[0, 2], [3, 1]], "deque": null, "n": 2, "low": 1, "high": 3, "level": 2, "queue": [], "seen": [[0, 0]], "row": 0, "col": 0}` | - |
| 11 | Before: nr, nc = row + dr, col + dc | `{"grid": [[0, 2], [3, 1]], "deque": null, "n": 2, "low": 1, "high": 3, "level": 2, "queue": [], "seen": [[0, 0]], "row": 0, "col": 0, "dr": 1, "dc": 0}` | - |
| 12 | Before: if 0 <= nr < n and 0 <= nc < n and (nr,nc) not in seen and grid[nr][nc] <= level: | `{"grid": [[0, 2], [3, 1]], "deque": null, "n": 2, "low": 1, "high": 3, "level": 2, "queue": [], "seen": [[0, 0]], "row": 0, "col": 0, "dr": 1, "dc": 0, "nr": 1, "nc": 0}` | - |
| 13 | Before: for dr, dc in ((1,0),(-1,0),(0,1),(0,-1)): | `{"grid": [[0, 2], [3, 1]], "deque": null, "n": 2, "low": 1, "high": 3, "level": 2, "queue": [], "seen": [[0, 0]], "row": 0, "col": 0, "dr": 1, "dc": 0, "nr": 1, "nc": 0}` | - |
| 14 | Before: nr, nc = row + dr, col + dc | `{"grid": [[0, 2], [3, 1]], "deque": null, "n": 2, "low": 1, "high": 3, "level": 2, "queue": [], "seen": [[0, 0]], "row": 0, "col": 0, "dr": -1, "dc": 0, "nr": 1, "nc": 0}` | - |
| 15 | Before: if 0 <= nr < n and 0 <= nc < n and (nr,nc) not in seen and grid[nr][nc] <= level: | `{"grid": [[0, 2], [3, 1]], "deque": null, "n": 2, "low": 1, "high": 3, "level": 2, "queue": [], "seen": [[0, 0]], "row": 0, "col": 0, "dr": -1, "dc": 0, "nr": -1, "nc": 0}` | - |
| 16 | Before: for dr, dc in ((1,0),(-1,0),(0,1),(0,-1)): | `{"grid": [[0, 2], [3, 1]], "deque": null, "n": 2, "low": 1, "high": 3, "level": 2, "queue": [], "seen": [[0, 0]], "row": 0, "col": 0, "dr": -1, "dc": 0, "nr": -1, "nc": 0}` | - |
| 17 | Before: nr, nc = row + dr, col + dc | `{"grid": [[0, 2], [3, 1]], "deque": null, "n": 2, "low": 1, "high": 3, "level": 2, "queue": [], "seen": [[0, 0]], "row": 0, "col": 0, "dr": 0, "dc": 1, "nr": -1, "nc": 0}` | - |
| 18 | Before: if 0 <= nr < n and 0 <= nc < n and (nr,nc) not in seen and grid[nr][nc] <= level: | `{"grid": [[0, 2], [3, 1]], "deque": null, "n": 2, "low": 1, "high": 3, "level": 2, "queue": [], "seen": [[0, 0]], "row": 0, "col": 0, "dr": 0, "dc": 1, "nr": 0, "nc": 1}` | - |
| 19 | Before: seen.add((nr,nc)) | `{"grid": [[0, 2], [3, 1]], "deque": null, "n": 2, "low": 1, "high": 3, "level": 2, "queue": [], "seen": [[0, 0]], "row": 0, "col": 0, "dr": 0, "dc": 1, "nr": 0, "nc": 1}` | - |
| 20 | Before: queue.append((nr,nc)) | `{"grid": [[0, 2], [3, 1]], "deque": null, "n": 2, "low": 1, "high": 3, "level": 2, "queue": [], "seen": [[0, 0], [0, 1]], "row": 0, "col": 0, "dr": 0, "dc": 1, "nr": 0, "nc": 1}` | - |
| 21 | Before: for dr, dc in ((1,0),(-1,0),(0,1),(0,-1)): | `{"grid": [[0, 2], [3, 1]], "deque": null, "n": 2, "low": 1, "high": 3, "level": 2, "queue": [[0, 1]], "seen": [[0, 0], [0, 1]], "row": 0, "col": 0, "dr": 0, "dc": 1, "nr": 0, "nc": 1}` | - |
| 22 | Before: nr, nc = row + dr, col + dc | `{"grid": [[0, 2], [3, 1]], "deque": null, "n": 2, "low": 1, "high": 3, "level": 2, "queue": [[0, 1]], "seen": [[0, 0], [0, 1]], "row": 0, "col": 0, "dr": 0, "dc": -1, "nr": 0, "nc": 1}` | - |
| 23 | Before: if 0 <= nr < n and 0 <= nc < n and (nr,nc) not in seen and grid[nr][nc] <= level: | `{"grid": [[0, 2], [3, 1]], "deque": null, "n": 2, "low": 1, "high": 3, "level": 2, "queue": [[0, 1]], "seen": [[0, 0], [0, 1]], "row": 0, "col": 0, "dr": 0, "dc": -1, "nr": 0, "nc": -1}` | - |
| 24 | Before: for dr, dc in ((1,0),(-1,0),(0,1),(0,-1)): | `{"grid": [[0, 2], [3, 1]], "deque": null, "n": 2, "low": 1, "high": 3, "level": 2, "queue": [[0, 1]], "seen": [[0, 0], [0, 1]], "row": 0, "col": 0, "dr": 0, "dc": -1, "nr": 0, "nc": -1}` | - |
| 25 | Before: while queue: | `{"grid": [[0, 2], [3, 1]], "deque": null, "n": 2, "low": 1, "high": 3, "level": 2, "queue": [[0, 1]], "seen": [[0, 0], [0, 1]], "row": 0, "col": 0, "dr": 0, "dc": -1, "nr": 0, "nc": -1}` | - |
| 26 | Before: row, col = queue.popleft() | `{"grid": [[0, 2], [3, 1]], "deque": null, "n": 2, "low": 1, "high": 3, "level": 2, "queue": [[0, 1]], "seen": [[0, 0], [0, 1]], "row": 0, "col": 0, "dr": 0, "dc": -1, "nr": 0, "nc": -1}` | - |
| 27 | Before: for dr, dc in ((1,0),(-1,0),(0,1),(0,-1)): | `{"grid": [[0, 2], [3, 1]], "deque": null, "n": 2, "low": 1, "high": 3, "level": 2, "queue": [], "seen": [[0, 0], [0, 1]], "row": 0, "col": 1, "dr": 0, "dc": -1, "nr": 0, "nc": -1}` | - |
| 28 | Before: nr, nc = row + dr, col + dc | `{"grid": [[0, 2], [3, 1]], "deque": null, "n": 2, "low": 1, "high": 3, "level": 2, "queue": [], "seen": [[0, 0], [0, 1]], "row": 0, "col": 1, "dr": 1, "dc": 0, "nr": 0, "nc": -1}` | - |
| 29 | Before: if 0 <= nr < n and 0 <= nc < n and (nr,nc) not in seen and grid[nr][nc] <= level: | `{"grid": [[0, 2], [3, 1]], "deque": null, "n": 2, "low": 1, "high": 3, "level": 2, "queue": [], "seen": [[0, 0], [0, 1]], "row": 0, "col": 1, "dr": 1, "dc": 0, "nr": 1, "nc": 1}` | - |
| 30 | Before: seen.add((nr,nc)) | `{"grid": [[0, 2], [3, 1]], "deque": null, "n": 2, "low": 1, "high": 3, "level": 2, "queue": [], "seen": [[0, 0], [0, 1]], "row": 0, "col": 1, "dr": 1, "dc": 0, "nr": 1, "nc": 1}` | - |
| 31 | Before: queue.append((nr,nc)) | `{"grid": [[0, 2], [3, 1]], "deque": null, "n": 2, "low": 1, "high": 3, "level": 2, "queue": [], "seen": [[0, 0], [0, 1], [1, 1]], "row": 0, "col": 1, "dr": 1, "dc": 0, "nr": 1, "nc": 1}` | - |
| 32 | Before: for dr, dc in ((1,0),(-1,0),(0,1),(0,-1)): | `{"grid": [[0, 2], [3, 1]], "deque": null, "n": 2, "low": 1, "high": 3, "level": 2, "queue": [[1, 1]], "seen": [[0, 0], [0, 1], [1, 1]], "row": 0, "col": 1, "dr": 1, "dc": 0, "nr": 1, "nc": 1}` | - |
| 33 | Before: nr, nc = row + dr, col + dc | `{"grid": [[0, 2], [3, 1]], "deque": null, "n": 2, "low": 1, "high": 3, "level": 2, "queue": [[1, 1]], "seen": [[0, 0], [0, 1], [1, 1]], "row": 0, "col": 1, "dr": -1, "dc": 0, "nr": 1, "nc": 1}` | - |
| 34 | Before: if 0 <= nr < n and 0 <= nc < n and (nr,nc) not in seen and grid[nr][nc] <= level: | `{"grid": [[0, 2], [3, 1]], "deque": null, "n": 2, "low": 1, "high": 3, "level": 2, "queue": [[1, 1]], "seen": [[0, 0], [0, 1], [1, 1]], "row": 0, "col": 1, "dr": -1, "dc": 0, "nr": -1, "nc": 1}` | - |
| 35 | Before: for dr, dc in ((1,0),(-1,0),(0,1),(0,-1)): | `{"grid": [[0, 2], [3, 1]], "deque": null, "n": 2, "low": 1, "high": 3, "level": 2, "queue": [[1, 1]], "seen": [[0, 0], [0, 1], [1, 1]], "row": 0, "col": 1, "dr": -1, "dc": 0, "nr": -1, "nc": 1}` | - |
| 36 | Before: nr, nc = row + dr, col + dc | `{"grid": [[0, 2], [3, 1]], "deque": null, "n": 2, "low": 1, "high": 3, "level": 2, "queue": [[1, 1]], "seen": [[0, 0], [0, 1], [1, 1]], "row": 0, "col": 1, "dr": 0, "dc": 1, "nr": -1, "nc": 1}` | - |
| 37 | Before: if 0 <= nr < n and 0 <= nc < n and (nr,nc) not in seen and grid[nr][nc] <= level: | `{"grid": [[0, 2], [3, 1]], "deque": null, "n": 2, "low": 1, "high": 3, "level": 2, "queue": [[1, 1]], "seen": [[0, 0], [0, 1], [1, 1]], "row": 0, "col": 1, "dr": 0, "dc": 1, "nr": 0, "nc": 2}` | - |
| 38 | Before: for dr, dc in ((1,0),(-1,0),(0,1),(0,-1)): | `{"grid": [[0, 2], [3, 1]], "deque": null, "n": 2, "low": 1, "high": 3, "level": 2, "queue": [[1, 1]], "seen": [[0, 0], [0, 1], [1, 1]], "row": 0, "col": 1, "dr": 0, "dc": 1, "nr": 0, "nc": 2}` | - |
| 39 | Before: nr, nc = row + dr, col + dc | `{"grid": [[0, 2], [3, 1]], "deque": null, "n": 2, "low": 1, "high": 3, "level": 2, "queue": [[1, 1]], "seen": [[0, 0], [0, 1], [1, 1]], "row": 0, "col": 1, "dr": 0, "dc": -1, "nr": 0, "nc": 2}` | - |
| 40 | Before: if 0 <= nr < n and 0 <= nc < n and (nr,nc) not in seen and grid[nr][nc] <= level: | `{"grid": [[0, 2], [3, 1]], "deque": null, "n": 2, "low": 1, "high": 3, "level": 2, "queue": [[1, 1]], "seen": [[0, 0], [0, 1], [1, 1]], "row": 0, "col": 1, "dr": 0, "dc": -1, "nr": 0, "nc": 0}` | - |
| 41 | Before: for dr, dc in ((1,0),(-1,0),(0,1),(0,-1)): | `{"grid": [[0, 2], [3, 1]], "deque": null, "n": 2, "low": 1, "high": 3, "level": 2, "queue": [[1, 1]], "seen": [[0, 0], [0, 1], [1, 1]], "row": 0, "col": 1, "dr": 0, "dc": -1, "nr": 0, "nc": 0}` | - |
| 42 | Before: while queue: | `{"grid": [[0, 2], [3, 1]], "deque": null, "n": 2, "low": 1, "high": 3, "level": 2, "queue": [[1, 1]], "seen": [[0, 0], [0, 1], [1, 1]], "row": 0, "col": 1, "dr": 0, "dc": -1, "nr": 0, "nc": 0}` | - |
| 43 | Before: row, col = queue.popleft() | `{"grid": [[0, 2], [3, 1]], "deque": null, "n": 2, "low": 1, "high": 3, "level": 2, "queue": [[1, 1]], "seen": [[0, 0], [0, 1], [1, 1]], "row": 0, "col": 1, "dr": 0, "dc": -1, "nr": 0, "nc": 0}` | - |
| 44 | Before: for dr, dc in ((1,0),(-1,0),(0,1),(0,-1)): | `{"grid": [[0, 2], [3, 1]], "deque": null, "n": 2, "low": 1, "high": 3, "level": 2, "queue": [], "seen": [[0, 0], [0, 1], [1, 1]], "row": 1, "col": 1, "dr": 0, "dc": -1, "nr": 0, "nc": 0}` | - |
| 45 | Before: nr, nc = row + dr, col + dc | `{"grid": [[0, 2], [3, 1]], "deque": null, "n": 2, "low": 1, "high": 3, "level": 2, "queue": [], "seen": [[0, 0], [0, 1], [1, 1]], "row": 1, "col": 1, "dr": 1, "dc": 0, "nr": 0, "nc": 0}` | - |
| 46 | Before: if 0 <= nr < n and 0 <= nc < n and (nr,nc) not in seen and grid[nr][nc] <= level: | `{"grid": [[0, 2], [3, 1]], "deque": null, "n": 2, "low": 1, "high": 3, "level": 2, "queue": [], "seen": [[0, 0], [0, 1], [1, 1]], "row": 1, "col": 1, "dr": 1, "dc": 0, "nr": 2, "nc": 1}` | - |
| 47 | Before: for dr, dc in ((1,0),(-1,0),(0,1),(0,-1)): | `{"grid": [[0, 2], [3, 1]], "deque": null, "n": 2, "low": 1, "high": 3, "level": 2, "queue": [], "seen": [[0, 0], [0, 1], [1, 1]], "row": 1, "col": 1, "dr": 1, "dc": 0, "nr": 2, "nc": 1}` | - |
| 48 | Before: nr, nc = row + dr, col + dc | `{"grid": [[0, 2], [3, 1]], "deque": null, "n": 2, "low": 1, "high": 3, "level": 2, "queue": [], "seen": [[0, 0], [0, 1], [1, 1]], "row": 1, "col": 1, "dr": -1, "dc": 0, "nr": 2, "nc": 1}` | - |
| 49 | Before: if 0 <= nr < n and 0 <= nc < n and (nr,nc) not in seen and grid[nr][nc] <= level: | `{"grid": [[0, 2], [3, 1]], "deque": null, "n": 2, "low": 1, "high": 3, "level": 2, "queue": [], "seen": [[0, 0], [0, 1], [1, 1]], "row": 1, "col": 1, "dr": -1, "dc": 0, "nr": 0, "nc": 1}` | - |
| 50 | Before: for dr, dc in ((1,0),(-1,0),(0,1),(0,-1)): | `{"grid": [[0, 2], [3, 1]], "deque": null, "n": 2, "low": 1, "high": 3, "level": 2, "queue": [], "seen": [[0, 0], [0, 1], [1, 1]], "row": 1, "col": 1, "dr": -1, "dc": 0, "nr": 0, "nc": 1}` | - |
| 51 | Before: nr, nc = row + dr, col + dc | `{"grid": [[0, 2], [3, 1]], "deque": null, "n": 2, "low": 1, "high": 3, "level": 2, "queue": [], "seen": [[0, 0], [0, 1], [1, 1]], "row": 1, "col": 1, "dr": 0, "dc": 1, "nr": 0, "nc": 1}` | - |
| 52 | Before: if 0 <= nr < n and 0 <= nc < n and (nr,nc) not in seen and grid[nr][nc] <= level: | `{"grid": [[0, 2], [3, 1]], "deque": null, "n": 2, "low": 1, "high": 3, "level": 2, "queue": [], "seen": [[0, 0], [0, 1], [1, 1]], "row": 1, "col": 1, "dr": 0, "dc": 1, "nr": 1, "nc": 2}` | - |
| 53 | Before: for dr, dc in ((1,0),(-1,0),(0,1),(0,-1)): | `{"grid": [[0, 2], [3, 1]], "deque": null, "n": 2, "low": 1, "high": 3, "level": 2, "queue": [], "seen": [[0, 0], [0, 1], [1, 1]], "row": 1, "col": 1, "dr": 0, "dc": 1, "nr": 1, "nc": 2}` | - |
| 54 | Before: nr, nc = row + dr, col + dc | `{"grid": [[0, 2], [3, 1]], "deque": null, "n": 2, "low": 1, "high": 3, "level": 2, "queue": [], "seen": [[0, 0], [0, 1], [1, 1]], "row": 1, "col": 1, "dr": 0, "dc": -1, "nr": 1, "nc": 2}` | - |
| 55 | Before: if 0 <= nr < n and 0 <= nc < n and (nr,nc) not in seen and grid[nr][nc] <= level: | `{"grid": [[0, 2], [3, 1]], "deque": null, "n": 2, "low": 1, "high": 3, "level": 2, "queue": [], "seen": [[0, 0], [0, 1], [1, 1]], "row": 1, "col": 1, "dr": 0, "dc": -1, "nr": 1, "nc": 0}` | - |
| 56 | Before: for dr, dc in ((1,0),(-1,0),(0,1),(0,-1)): | `{"grid": [[0, 2], [3, 1]], "deque": null, "n": 2, "low": 1, "high": 3, "level": 2, "queue": [], "seen": [[0, 0], [0, 1], [1, 1]], "row": 1, "col": 1, "dr": 0, "dc": -1, "nr": 1, "nc": 0}` | - |
| 57 | Before: while queue: | `{"grid": [[0, 2], [3, 1]], "deque": null, "n": 2, "low": 1, "high": 3, "level": 2, "queue": [], "seen": [[0, 0], [0, 1], [1, 1]], "row": 1, "col": 1, "dr": 0, "dc": -1, "nr": 1, "nc": 0}` | - |
| 58 | Before: if (n-1,n-1) in seen: | `{"grid": [[0, 2], [3, 1]], "deque": null, "n": 2, "low": 1, "high": 3, "level": 2, "queue": [], "seen": [[0, 0], [0, 1], [1, 1]], "row": 1, "col": 1, "dr": 0, "dc": -1, "nr": 1, "nc": 0}` | - |
| 59 | Before: high = level | `{"grid": [[0, 2], [3, 1]], "deque": null, "n": 2, "low": 1, "high": 3, "level": 2, "queue": [], "seen": [[0, 0], [0, 1], [1, 1]], "row": 1, "col": 1, "dr": 0, "dc": -1, "nr": 1, "nc": 0}` | - |
| 60 | Before: while low < high: | `{"grid": [[0, 2], [3, 1]], "deque": null, "n": 2, "low": 1, "high": 2, "level": 2, "queue": [], "seen": [[0, 0], [0, 1], [1, 1]], "row": 1, "col": 1, "dr": 0, "dc": -1, "nr": 1, "nc": 0}` | - |
| 61 | Before: level = (low + high) // 2 | `{"grid": [[0, 2], [3, 1]], "deque": null, "n": 2, "low": 1, "high": 2, "level": 2, "queue": [], "seen": [[0, 0], [0, 1], [1, 1]], "row": 1, "col": 1, "dr": 0, "dc": -1, "nr": 1, "nc": 0}` | - |
| 62 | Before: queue = deque([(0, 0)]) | `{"grid": [[0, 2], [3, 1]], "deque": null, "n": 2, "low": 1, "high": 2, "level": 1, "queue": [], "seen": [[0, 0], [0, 1], [1, 1]], "row": 1, "col": 1, "dr": 0, "dc": -1, "nr": 1, "nc": 0}` | - |
| 63 | Before: seen = {(0, 0)} | `{"grid": [[0, 2], [3, 1]], "deque": null, "n": 2, "low": 1, "high": 2, "level": 1, "queue": [[0, 0]], "seen": [[0, 0], [0, 1], [1, 1]], "row": 1, "col": 1, "dr": 0, "dc": -1, "nr": 1, "nc": 0}` | - |
| 64 | Before: while queue: | `{"grid": [[0, 2], [3, 1]], "deque": null, "n": 2, "low": 1, "high": 2, "level": 1, "queue": [[0, 0]], "seen": [[0, 0]], "row": 1, "col": 1, "dr": 0, "dc": -1, "nr": 1, "nc": 0}` | - |
| 65 | Before: row, col = queue.popleft() | `{"grid": [[0, 2], [3, 1]], "deque": null, "n": 2, "low": 1, "high": 2, "level": 1, "queue": [[0, 0]], "seen": [[0, 0]], "row": 1, "col": 1, "dr": 0, "dc": -1, "nr": 1, "nc": 0}` | - |
| 66 | Before: for dr, dc in ((1,0),(-1,0),(0,1),(0,-1)): | `{"grid": [[0, 2], [3, 1]], "deque": null, "n": 2, "low": 1, "high": 2, "level": 1, "queue": [], "seen": [[0, 0]], "row": 0, "col": 0, "dr": 0, "dc": -1, "nr": 1, "nc": 0}` | - |
| 67 | Before: nr, nc = row + dr, col + dc | `{"grid": [[0, 2], [3, 1]], "deque": null, "n": 2, "low": 1, "high": 2, "level": 1, "queue": [], "seen": [[0, 0]], "row": 0, "col": 0, "dr": 1, "dc": 0, "nr": 1, "nc": 0}` | - |
| 68 | Before: if 0 <= nr < n and 0 <= nc < n and (nr,nc) not in seen and grid[nr][nc] <= level: | `{"grid": [[0, 2], [3, 1]], "deque": null, "n": 2, "low": 1, "high": 2, "level": 1, "queue": [], "seen": [[0, 0]], "row": 0, "col": 0, "dr": 1, "dc": 0, "nr": 1, "nc": 0}` | - |
| 69 | Before: for dr, dc in ((1,0),(-1,0),(0,1),(0,-1)): | `{"grid": [[0, 2], [3, 1]], "deque": null, "n": 2, "low": 1, "high": 2, "level": 1, "queue": [], "seen": [[0, 0]], "row": 0, "col": 0, "dr": 1, "dc": 0, "nr": 1, "nc": 0}` | - |
| 70 | Before: nr, nc = row + dr, col + dc | `{"grid": [[0, 2], [3, 1]], "deque": null, "n": 2, "low": 1, "high": 2, "level": 1, "queue": [], "seen": [[0, 0]], "row": 0, "col": 0, "dr": -1, "dc": 0, "nr": 1, "nc": 0}` | - |
| 71 | Before: if 0 <= nr < n and 0 <= nc < n and (nr,nc) not in seen and grid[nr][nc] <= level: | `{"grid": [[0, 2], [3, 1]], "deque": null, "n": 2, "low": 1, "high": 2, "level": 1, "queue": [], "seen": [[0, 0]], "row": 0, "col": 0, "dr": -1, "dc": 0, "nr": -1, "nc": 0}` | - |
| 72 | Before: for dr, dc in ((1,0),(-1,0),(0,1),(0,-1)): | `{"grid": [[0, 2], [3, 1]], "deque": null, "n": 2, "low": 1, "high": 2, "level": 1, "queue": [], "seen": [[0, 0]], "row": 0, "col": 0, "dr": -1, "dc": 0, "nr": -1, "nc": 0}` | - |
| 73 | Before: nr, nc = row + dr, col + dc | `{"grid": [[0, 2], [3, 1]], "deque": null, "n": 2, "low": 1, "high": 2, "level": 1, "queue": [], "seen": [[0, 0]], "row": 0, "col": 0, "dr": 0, "dc": 1, "nr": -1, "nc": 0}` | - |
| 74 | Before: if 0 <= nr < n and 0 <= nc < n and (nr,nc) not in seen and grid[nr][nc] <= level: | `{"grid": [[0, 2], [3, 1]], "deque": null, "n": 2, "low": 1, "high": 2, "level": 1, "queue": [], "seen": [[0, 0]], "row": 0, "col": 0, "dr": 0, "dc": 1, "nr": 0, "nc": 1}` | - |
| 75 | Before: for dr, dc in ((1,0),(-1,0),(0,1),(0,-1)): | `{"grid": [[0, 2], [3, 1]], "deque": null, "n": 2, "low": 1, "high": 2, "level": 1, "queue": [], "seen": [[0, 0]], "row": 0, "col": 0, "dr": 0, "dc": 1, "nr": 0, "nc": 1}` | - |
| 76 | Before: nr, nc = row + dr, col + dc | `{"grid": [[0, 2], [3, 1]], "deque": null, "n": 2, "low": 1, "high": 2, "level": 1, "queue": [], "seen": [[0, 0]], "row": 0, "col": 0, "dr": 0, "dc": -1, "nr": 0, "nc": 1}` | - |
| 77 | Before: if 0 <= nr < n and 0 <= nc < n and (nr,nc) not in seen and grid[nr][nc] <= level: | `{"grid": [[0, 2], [3, 1]], "deque": null, "n": 2, "low": 1, "high": 2, "level": 1, "queue": [], "seen": [[0, 0]], "row": 0, "col": 0, "dr": 0, "dc": -1, "nr": 0, "nc": -1}` | - |
| 78 | Before: for dr, dc in ((1,0),(-1,0),(0,1),(0,-1)): | `{"grid": [[0, 2], [3, 1]], "deque": null, "n": 2, "low": 1, "high": 2, "level": 1, "queue": [], "seen": [[0, 0]], "row": 0, "col": 0, "dr": 0, "dc": -1, "nr": 0, "nc": -1}` | - |
| 79 | Before: while queue: | `{"grid": [[0, 2], [3, 1]], "deque": null, "n": 2, "low": 1, "high": 2, "level": 1, "queue": [], "seen": [[0, 0]], "row": 0, "col": 0, "dr": 0, "dc": -1, "nr": 0, "nc": -1}` | - |
| 80 | Before: if (n-1,n-1) in seen: | `{"grid": [[0, 2], [3, 1]], "deque": null, "n": 2, "low": 1, "high": 2, "level": 1, "queue": [], "seen": [[0, 0]], "row": 0, "col": 0, "dr": 0, "dc": -1, "nr": 0, "nc": -1}` | - |
| 81 | Before: low = level + 1 | `{"grid": [[0, 2], [3, 1]], "deque": null, "n": 2, "low": 1, "high": 2, "level": 1, "queue": [], "seen": [[0, 0]], "row": 0, "col": 0, "dr": 0, "dc": -1, "nr": 0, "nc": -1}` | - |
| 82 | Before: while low < high: | `{"grid": [[0, 2], [3, 1]], "deque": null, "n": 2, "low": 2, "high": 2, "level": 1, "queue": [], "seen": [[0, 0]], "row": 0, "col": 0, "dr": 0, "dc": -1, "nr": 0, "nc": -1}` | - |
| 83 | Before: return low | `{"grid": [[0, 2], [3, 1]], "deque": null, "n": 2, "low": 2, "high": 2, "level": 1, "queue": [], "seen": [[0, 0]], "row": 0, "col": 0, "dr": 0, "dc": -1, "nr": 0, "nc": -1}` | - |
| 84 | Return 2. | `{"grid": [[0, 2], [3, 1]], "deque": null, "n": 2, "low": 2, "high": 2, "level": 1, "queue": [], "seen": [[0, 0]], "row": 0, "col": 0, "dr": 0, "dc": -1, "nr": 0, "nc": -1}` | `2` |

Returned `2`, matching the notebook assertions. O(N log N) time and O(N) auxiliary space for N=n*n cells.

### Arguments `[[[0]]]`

```text
Input: [[[0]]]
Expected output: 0
```

| Step | Action | Runtime state before operation | Output |
|---|---|---|---|
| 0 | Before: from collections import deque | `{"grid": [[0]]}` | - |
| 1 | Before: n = len(grid) | `{"grid": [[0]], "deque": null}` | - |
| 2 | Before: low = max(grid[0][0], grid[-1][-1]) | `{"grid": [[0]], "deque": null, "n": 1}` | - |
| 3 | Before: high = n * n - 1 | `{"grid": [[0]], "deque": null, "n": 1, "low": 0}` | - |
| 4 | Before: while low < high: | `{"grid": [[0]], "deque": null, "n": 1, "low": 0, "high": 0}` | - |
| 5 | Before: return low | `{"grid": [[0]], "deque": null, "n": 1, "low": 0, "high": 0}` | - |
| 6 | Return 0. | `{"grid": [[0]], "deque": null, "n": 1, "low": 0, "high": 0}` | `0` |

Returned `0`, matching the notebook assertions. O(N log N) time and O(N) auxiliary space for N=n*n cells.

### Mental model

- A minimax path combines edge extensions with max instead of sum.
- The start and end elevations both lower-bound the answer.
- Binary search needs a monotone feasibility predicate.
- Related practice: Network Delay minimizes sums, Min Cost to Connect All Points connects every vertex, and Pacific Atlantic Water Flow explores directed elevation reachability.

## Minimax Dijkstra

Pop the least path maximum and extend it using max, not addition. Stop when the destination is popped.

```python
def swim_minimax(grid: list[list[int]]) -> int:
    import heapq
    n = len(grid)
    distance = [[float("inf")] * n for _ in range(n)]
    distance[0][0] = grid[0][0]
    heap = [(grid[0][0], 0, 0)]
    while heap:
        level, row, col = heapq.heappop(heap)
        if level != distance[row][col]:
            continue
        if row == n-1 and col == n-1:
            return level
        for dr, dc in ((1,0),(-1,0),(0,1),(0,-1)):
            nr, nc = row + dr, col + dc
            if 0 <= nr < n and 0 <= nc < n:
                candidate = max(level, grid[nr][nc])
                if candidate < distance[nr][nc]:
                    distance[nr][nc] = candidate
                    heapq.heappush(heap, (candidate, nr, nc))
    raise ValueError("A full square grid always has a path.")
```

| Line / code | What it does |
|---|---|
| 1: `def swim_minimax(grid: list[list[int]]) -> int:` | Perform the named operation with the state shown in the next trace. |
| 2: `import heapq` | Perform the named operation with the state shown in the next trace. |
| 3: `n = len(grid)` | Perform the named operation with the state shown in the next trace. |
| 4: `distance = [[float("inf")] * n for _ in range(n)]` | Perform the named operation with the state shown in the next trace. |
| 5: `distance[0][0] = grid[0][0]` | Perform the named operation with the state shown in the next trace. |
| 6: `heap = [(grid[0][0], 0, 0)]` | Perform the named operation with the state shown in the next trace. |
| 7: `while heap:` | Perform the named operation with the state shown in the next trace. |
| 8: `level, row, col = heapq.heappop(heap)` | Perform the named operation with the state shown in the next trace. |
| 9: `if level != distance[row][col]:` | Perform the named operation with the state shown in the next trace. |
| 10: `continue` | Perform the named operation with the state shown in the next trace. |
| 11: `if row == n-1 and col == n-1:` | Perform the named operation with the state shown in the next trace. |
| 12: `return level` | Return the current result. |
| 13: `for dr, dc in ((1,0),(-1,0),(0,1),(0,-1)):` | Perform the named operation with the state shown in the next trace. |
| 14: `nr, nc = row + dr, col + dc` | Perform the named operation with the state shown in the next trace. |
| 15: `if 0 <= nr < n and 0 <= nc < n:` | Perform the named operation with the state shown in the next trace. |
| 16: `candidate = max(level, grid[nr][nc])` | Perform the named operation with the state shown in the next trace. |
| 17: `if candidate < distance[nr][nc]:` | Perform the named operation with the state shown in the next trace. |
| 18: `distance[nr][nc] = candidate` | Perform the named operation with the state shown in the next trace. |
| 19: `heapq.heappush(heap, (candidate, nr, nc))` | Perform the named operation with the state shown in the next trace. |
| 20: `raise ValueError("A full square grid always has a path.")` | Perform the named operation with the state shown in the next trace. |

### Arguments `[[[0, 2], [3, 1]]]`

```text
Input: [[[0, 2], [3, 1]]]
Expected output: 2
```

| Step | Action | Runtime state before operation | Output |
|---|---|---|---|
| 0 | Before: import heapq | `{"grid": [[0, 2], [3, 1]]}` | - |
| 1 | Before: n = len(grid) | `{"grid": [[0, 2], [3, 1]]}` | - |
| 2 | Before: distance = [[float("inf")] * n for _ in range(n)] | `{"grid": [[0, 2], [3, 1]], "n": 2}` | - |
| 3 | Before: distance[0][0] = grid[0][0] | `{"grid": [[0, 2], [3, 1]], "n": 2, "distance": [["inf", "inf"], ["inf", "inf"]]}` | - |
| 4 | Before: heap = [(grid[0][0], 0, 0)] | `{"grid": [[0, 2], [3, 1]], "n": 2, "distance": [[0, "inf"], ["inf", "inf"]]}` | - |
| 5 | Before: while heap: | `{"grid": [[0, 2], [3, 1]], "n": 2, "distance": [[0, "inf"], ["inf", "inf"]], "heap": [[0, 0, 0]]}` | - |
| 6 | Before: level, row, col = heapq.heappop(heap) | `{"grid": [[0, 2], [3, 1]], "n": 2, "distance": [[0, "inf"], ["inf", "inf"]], "heap": [[0, 0, 0]]}` | - |
| 7 | Before: if level != distance[row][col]: | `{"grid": [[0, 2], [3, 1]], "n": 2, "distance": [[0, "inf"], ["inf", "inf"]], "heap": [], "level": 0, "row": 0, "col": 0}` | - |
| 8 | Before: if row == n-1 and col == n-1: | `{"grid": [[0, 2], [3, 1]], "n": 2, "distance": [[0, "inf"], ["inf", "inf"]], "heap": [], "level": 0, "row": 0, "col": 0}` | - |
| 9 | Before: for dr, dc in ((1,0),(-1,0),(0,1),(0,-1)): | `{"grid": [[0, 2], [3, 1]], "n": 2, "distance": [[0, "inf"], ["inf", "inf"]], "heap": [], "level": 0, "row": 0, "col": 0}` | - |
| 10 | Before: nr, nc = row + dr, col + dc | `{"grid": [[0, 2], [3, 1]], "n": 2, "distance": [[0, "inf"], ["inf", "inf"]], "heap": [], "level": 0, "row": 0, "col": 0, "dr": 1, "dc": 0}` | - |
| 11 | Before: if 0 <= nr < n and 0 <= nc < n: | `{"grid": [[0, 2], [3, 1]], "n": 2, "distance": [[0, "inf"], ["inf", "inf"]], "heap": [], "level": 0, "row": 0, "col": 0, "dr": 1, "dc": 0, "nr": 1, "nc": 0}` | - |
| 12 | Before: candidate = max(level, grid[nr][nc]) | `{"grid": [[0, 2], [3, 1]], "n": 2, "distance": [[0, "inf"], ["inf", "inf"]], "heap": [], "level": 0, "row": 0, "col": 0, "dr": 1, "dc": 0, "nr": 1, "nc": 0}` | - |
| 13 | Before: if candidate < distance[nr][nc]: | `{"grid": [[0, 2], [3, 1]], "n": 2, "distance": [[0, "inf"], ["inf", "inf"]], "heap": [], "level": 0, "row": 0, "col": 0, "dr": 1, "dc": 0, "nr": 1, "nc": 0, "candidate": 3}` | - |
| 14 | Before: distance[nr][nc] = candidate | `{"grid": [[0, 2], [3, 1]], "n": 2, "distance": [[0, "inf"], ["inf", "inf"]], "heap": [], "level": 0, "row": 0, "col": 0, "dr": 1, "dc": 0, "nr": 1, "nc": 0, "candidate": 3}` | - |
| 15 | Before: heapq.heappush(heap, (candidate, nr, nc)) | `{"grid": [[0, 2], [3, 1]], "n": 2, "distance": [[0, "inf"], [3, "inf"]], "heap": [], "level": 0, "row": 0, "col": 0, "dr": 1, "dc": 0, "nr": 1, "nc": 0, "candidate": 3}` | - |
| 16 | Before: for dr, dc in ((1,0),(-1,0),(0,1),(0,-1)): | `{"grid": [[0, 2], [3, 1]], "n": 2, "distance": [[0, "inf"], [3, "inf"]], "heap": [[3, 1, 0]], "level": 0, "row": 0, "col": 0, "dr": 1, "dc": 0, "nr": 1, "nc": 0, "candidate": 3}` | - |
| 17 | Before: nr, nc = row + dr, col + dc | `{"grid": [[0, 2], [3, 1]], "n": 2, "distance": [[0, "inf"], [3, "inf"]], "heap": [[3, 1, 0]], "level": 0, "row": 0, "col": 0, "dr": -1, "dc": 0, "nr": 1, "nc": 0, "candidate": 3}` | - |
| 18 | Before: if 0 <= nr < n and 0 <= nc < n: | `{"grid": [[0, 2], [3, 1]], "n": 2, "distance": [[0, "inf"], [3, "inf"]], "heap": [[3, 1, 0]], "level": 0, "row": 0, "col": 0, "dr": -1, "dc": 0, "nr": -1, "nc": 0, "candidate": 3}` | - |
| 19 | Before: for dr, dc in ((1,0),(-1,0),(0,1),(0,-1)): | `{"grid": [[0, 2], [3, 1]], "n": 2, "distance": [[0, "inf"], [3, "inf"]], "heap": [[3, 1, 0]], "level": 0, "row": 0, "col": 0, "dr": -1, "dc": 0, "nr": -1, "nc": 0, "candidate": 3}` | - |
| 20 | Before: nr, nc = row + dr, col + dc | `{"grid": [[0, 2], [3, 1]], "n": 2, "distance": [[0, "inf"], [3, "inf"]], "heap": [[3, 1, 0]], "level": 0, "row": 0, "col": 0, "dr": 0, "dc": 1, "nr": -1, "nc": 0, "candidate": 3}` | - |
| 21 | Before: if 0 <= nr < n and 0 <= nc < n: | `{"grid": [[0, 2], [3, 1]], "n": 2, "distance": [[0, "inf"], [3, "inf"]], "heap": [[3, 1, 0]], "level": 0, "row": 0, "col": 0, "dr": 0, "dc": 1, "nr": 0, "nc": 1, "candidate": 3}` | - |
| 22 | Before: candidate = max(level, grid[nr][nc]) | `{"grid": [[0, 2], [3, 1]], "n": 2, "distance": [[0, "inf"], [3, "inf"]], "heap": [[3, 1, 0]], "level": 0, "row": 0, "col": 0, "dr": 0, "dc": 1, "nr": 0, "nc": 1, "candidate": 3}` | - |
| 23 | Before: if candidate < distance[nr][nc]: | `{"grid": [[0, 2], [3, 1]], "n": 2, "distance": [[0, "inf"], [3, "inf"]], "heap": [[3, 1, 0]], "level": 0, "row": 0, "col": 0, "dr": 0, "dc": 1, "nr": 0, "nc": 1, "candidate": 2}` | - |
| 24 | Before: distance[nr][nc] = candidate | `{"grid": [[0, 2], [3, 1]], "n": 2, "distance": [[0, "inf"], [3, "inf"]], "heap": [[3, 1, 0]], "level": 0, "row": 0, "col": 0, "dr": 0, "dc": 1, "nr": 0, "nc": 1, "candidate": 2}` | - |
| 25 | Before: heapq.heappush(heap, (candidate, nr, nc)) | `{"grid": [[0, 2], [3, 1]], "n": 2, "distance": [[0, 2], [3, "inf"]], "heap": [[3, 1, 0]], "level": 0, "row": 0, "col": 0, "dr": 0, "dc": 1, "nr": 0, "nc": 1, "candidate": 2}` | - |
| 26 | Before: for dr, dc in ((1,0),(-1,0),(0,1),(0,-1)): | `{"grid": [[0, 2], [3, 1]], "n": 2, "distance": [[0, 2], [3, "inf"]], "heap": [[2, 0, 1], [3, 1, 0]], "level": 0, "row": 0, "col": 0, "dr": 0, "dc": 1, "nr": 0, "nc": 1, "candidate": 2}` | - |
| 27 | Before: nr, nc = row + dr, col + dc | `{"grid": [[0, 2], [3, 1]], "n": 2, "distance": [[0, 2], [3, "inf"]], "heap": [[2, 0, 1], [3, 1, 0]], "level": 0, "row": 0, "col": 0, "dr": 0, "dc": -1, "nr": 0, "nc": 1, "candidate": 2}` | - |
| 28 | Before: if 0 <= nr < n and 0 <= nc < n: | `{"grid": [[0, 2], [3, 1]], "n": 2, "distance": [[0, 2], [3, "inf"]], "heap": [[2, 0, 1], [3, 1, 0]], "level": 0, "row": 0, "col": 0, "dr": 0, "dc": -1, "nr": 0, "nc": -1, "candidate": 2}` | - |
| 29 | Before: for dr, dc in ((1,0),(-1,0),(0,1),(0,-1)): | `{"grid": [[0, 2], [3, 1]], "n": 2, "distance": [[0, 2], [3, "inf"]], "heap": [[2, 0, 1], [3, 1, 0]], "level": 0, "row": 0, "col": 0, "dr": 0, "dc": -1, "nr": 0, "nc": -1, "candidate": 2}` | - |
| 30 | Before: while heap: | `{"grid": [[0, 2], [3, 1]], "n": 2, "distance": [[0, 2], [3, "inf"]], "heap": [[2, 0, 1], [3, 1, 0]], "level": 0, "row": 0, "col": 0, "dr": 0, "dc": -1, "nr": 0, "nc": -1, "candidate": 2}` | - |
| 31 | Before: level, row, col = heapq.heappop(heap) | `{"grid": [[0, 2], [3, 1]], "n": 2, "distance": [[0, 2], [3, "inf"]], "heap": [[2, 0, 1], [3, 1, 0]], "level": 0, "row": 0, "col": 0, "dr": 0, "dc": -1, "nr": 0, "nc": -1, "candidate": 2}` | - |
| 32 | Before: if level != distance[row][col]: | `{"grid": [[0, 2], [3, 1]], "n": 2, "distance": [[0, 2], [3, "inf"]], "heap": [[3, 1, 0]], "level": 2, "row": 0, "col": 1, "dr": 0, "dc": -1, "nr": 0, "nc": -1, "candidate": 2}` | - |
| 33 | Before: if row == n-1 and col == n-1: | `{"grid": [[0, 2], [3, 1]], "n": 2, "distance": [[0, 2], [3, "inf"]], "heap": [[3, 1, 0]], "level": 2, "row": 0, "col": 1, "dr": 0, "dc": -1, "nr": 0, "nc": -1, "candidate": 2}` | - |
| 34 | Before: for dr, dc in ((1,0),(-1,0),(0,1),(0,-1)): | `{"grid": [[0, 2], [3, 1]], "n": 2, "distance": [[0, 2], [3, "inf"]], "heap": [[3, 1, 0]], "level": 2, "row": 0, "col": 1, "dr": 0, "dc": -1, "nr": 0, "nc": -1, "candidate": 2}` | - |
| 35 | Before: nr, nc = row + dr, col + dc | `{"grid": [[0, 2], [3, 1]], "n": 2, "distance": [[0, 2], [3, "inf"]], "heap": [[3, 1, 0]], "level": 2, "row": 0, "col": 1, "dr": 1, "dc": 0, "nr": 0, "nc": -1, "candidate": 2}` | - |
| 36 | Before: if 0 <= nr < n and 0 <= nc < n: | `{"grid": [[0, 2], [3, 1]], "n": 2, "distance": [[0, 2], [3, "inf"]], "heap": [[3, 1, 0]], "level": 2, "row": 0, "col": 1, "dr": 1, "dc": 0, "nr": 1, "nc": 1, "candidate": 2}` | - |
| 37 | Before: candidate = max(level, grid[nr][nc]) | `{"grid": [[0, 2], [3, 1]], "n": 2, "distance": [[0, 2], [3, "inf"]], "heap": [[3, 1, 0]], "level": 2, "row": 0, "col": 1, "dr": 1, "dc": 0, "nr": 1, "nc": 1, "candidate": 2}` | - |
| 38 | Before: if candidate < distance[nr][nc]: | `{"grid": [[0, 2], [3, 1]], "n": 2, "distance": [[0, 2], [3, "inf"]], "heap": [[3, 1, 0]], "level": 2, "row": 0, "col": 1, "dr": 1, "dc": 0, "nr": 1, "nc": 1, "candidate": 2}` | - |
| 39 | Before: distance[nr][nc] = candidate | `{"grid": [[0, 2], [3, 1]], "n": 2, "distance": [[0, 2], [3, "inf"]], "heap": [[3, 1, 0]], "level": 2, "row": 0, "col": 1, "dr": 1, "dc": 0, "nr": 1, "nc": 1, "candidate": 2}` | - |
| 40 | Before: heapq.heappush(heap, (candidate, nr, nc)) | `{"grid": [[0, 2], [3, 1]], "n": 2, "distance": [[0, 2], [3, 2]], "heap": [[3, 1, 0]], "level": 2, "row": 0, "col": 1, "dr": 1, "dc": 0, "nr": 1, "nc": 1, "candidate": 2}` | - |
| 41 | Before: for dr, dc in ((1,0),(-1,0),(0,1),(0,-1)): | `{"grid": [[0, 2], [3, 1]], "n": 2, "distance": [[0, 2], [3, 2]], "heap": [[2, 1, 1], [3, 1, 0]], "level": 2, "row": 0, "col": 1, "dr": 1, "dc": 0, "nr": 1, "nc": 1, "candidate": 2}` | - |
| 42 | Before: nr, nc = row + dr, col + dc | `{"grid": [[0, 2], [3, 1]], "n": 2, "distance": [[0, 2], [3, 2]], "heap": [[2, 1, 1], [3, 1, 0]], "level": 2, "row": 0, "col": 1, "dr": -1, "dc": 0, "nr": 1, "nc": 1, "candidate": 2}` | - |
| 43 | Before: if 0 <= nr < n and 0 <= nc < n: | `{"grid": [[0, 2], [3, 1]], "n": 2, "distance": [[0, 2], [3, 2]], "heap": [[2, 1, 1], [3, 1, 0]], "level": 2, "row": 0, "col": 1, "dr": -1, "dc": 0, "nr": -1, "nc": 1, "candidate": 2}` | - |
| 44 | Before: for dr, dc in ((1,0),(-1,0),(0,1),(0,-1)): | `{"grid": [[0, 2], [3, 1]], "n": 2, "distance": [[0, 2], [3, 2]], "heap": [[2, 1, 1], [3, 1, 0]], "level": 2, "row": 0, "col": 1, "dr": -1, "dc": 0, "nr": -1, "nc": 1, "candidate": 2}` | - |
| 45 | Before: nr, nc = row + dr, col + dc | `{"grid": [[0, 2], [3, 1]], "n": 2, "distance": [[0, 2], [3, 2]], "heap": [[2, 1, 1], [3, 1, 0]], "level": 2, "row": 0, "col": 1, "dr": 0, "dc": 1, "nr": -1, "nc": 1, "candidate": 2}` | - |
| 46 | Before: if 0 <= nr < n and 0 <= nc < n: | `{"grid": [[0, 2], [3, 1]], "n": 2, "distance": [[0, 2], [3, 2]], "heap": [[2, 1, 1], [3, 1, 0]], "level": 2, "row": 0, "col": 1, "dr": 0, "dc": 1, "nr": 0, "nc": 2, "candidate": 2}` | - |
| 47 | Before: for dr, dc in ((1,0),(-1,0),(0,1),(0,-1)): | `{"grid": [[0, 2], [3, 1]], "n": 2, "distance": [[0, 2], [3, 2]], "heap": [[2, 1, 1], [3, 1, 0]], "level": 2, "row": 0, "col": 1, "dr": 0, "dc": 1, "nr": 0, "nc": 2, "candidate": 2}` | - |
| 48 | Before: nr, nc = row + dr, col + dc | `{"grid": [[0, 2], [3, 1]], "n": 2, "distance": [[0, 2], [3, 2]], "heap": [[2, 1, 1], [3, 1, 0]], "level": 2, "row": 0, "col": 1, "dr": 0, "dc": -1, "nr": 0, "nc": 2, "candidate": 2}` | - |
| 49 | Before: if 0 <= nr < n and 0 <= nc < n: | `{"grid": [[0, 2], [3, 1]], "n": 2, "distance": [[0, 2], [3, 2]], "heap": [[2, 1, 1], [3, 1, 0]], "level": 2, "row": 0, "col": 1, "dr": 0, "dc": -1, "nr": 0, "nc": 0, "candidate": 2}` | - |
| 50 | Before: candidate = max(level, grid[nr][nc]) | `{"grid": [[0, 2], [3, 1]], "n": 2, "distance": [[0, 2], [3, 2]], "heap": [[2, 1, 1], [3, 1, 0]], "level": 2, "row": 0, "col": 1, "dr": 0, "dc": -1, "nr": 0, "nc": 0, "candidate": 2}` | - |
| 51 | Before: if candidate < distance[nr][nc]: | `{"grid": [[0, 2], [3, 1]], "n": 2, "distance": [[0, 2], [3, 2]], "heap": [[2, 1, 1], [3, 1, 0]], "level": 2, "row": 0, "col": 1, "dr": 0, "dc": -1, "nr": 0, "nc": 0, "candidate": 2}` | - |
| 52 | Before: for dr, dc in ((1,0),(-1,0),(0,1),(0,-1)): | `{"grid": [[0, 2], [3, 1]], "n": 2, "distance": [[0, 2], [3, 2]], "heap": [[2, 1, 1], [3, 1, 0]], "level": 2, "row": 0, "col": 1, "dr": 0, "dc": -1, "nr": 0, "nc": 0, "candidate": 2}` | - |
| 53 | Before: while heap: | `{"grid": [[0, 2], [3, 1]], "n": 2, "distance": [[0, 2], [3, 2]], "heap": [[2, 1, 1], [3, 1, 0]], "level": 2, "row": 0, "col": 1, "dr": 0, "dc": -1, "nr": 0, "nc": 0, "candidate": 2}` | - |
| 54 | Before: level, row, col = heapq.heappop(heap) | `{"grid": [[0, 2], [3, 1]], "n": 2, "distance": [[0, 2], [3, 2]], "heap": [[2, 1, 1], [3, 1, 0]], "level": 2, "row": 0, "col": 1, "dr": 0, "dc": -1, "nr": 0, "nc": 0, "candidate": 2}` | - |
| 55 | Before: if level != distance[row][col]: | `{"grid": [[0, 2], [3, 1]], "n": 2, "distance": [[0, 2], [3, 2]], "heap": [[3, 1, 0]], "level": 2, "row": 1, "col": 1, "dr": 0, "dc": -1, "nr": 0, "nc": 0, "candidate": 2}` | - |
| 56 | Before: if row == n-1 and col == n-1: | `{"grid": [[0, 2], [3, 1]], "n": 2, "distance": [[0, 2], [3, 2]], "heap": [[3, 1, 0]], "level": 2, "row": 1, "col": 1, "dr": 0, "dc": -1, "nr": 0, "nc": 0, "candidate": 2}` | - |
| 57 | Before: return level | `{"grid": [[0, 2], [3, 1]], "n": 2, "distance": [[0, 2], [3, 2]], "heap": [[3, 1, 0]], "level": 2, "row": 1, "col": 1, "dr": 0, "dc": -1, "nr": 0, "nc": 0, "candidate": 2}` | - |
| 58 | Return 2. | `{"grid": [[0, 2], [3, 1]], "n": 2, "distance": [[0, 2], [3, 2]], "heap": [[3, 1, 0]], "level": 2, "row": 1, "col": 1, "dr": 0, "dc": -1, "nr": 0, "nc": 0, "candidate": 2}` | `2` |

Returned `2`, matching the notebook assertions. O(N log N) time and O(N) auxiliary space for N=n*n cells.

### Arguments `[[[0]]]`

```text
Input: [[[0]]]
Expected output: 0
```

| Step | Action | Runtime state before operation | Output |
|---|---|---|---|
| 0 | Before: import heapq | `{"grid": [[0]]}` | - |
| 1 | Before: n = len(grid) | `{"grid": [[0]]}` | - |
| 2 | Before: distance = [[float("inf")] * n for _ in range(n)] | `{"grid": [[0]], "n": 1}` | - |
| 3 | Before: distance[0][0] = grid[0][0] | `{"grid": [[0]], "n": 1, "distance": [["inf"]]}` | - |
| 4 | Before: heap = [(grid[0][0], 0, 0)] | `{"grid": [[0]], "n": 1, "distance": [[0]]}` | - |
| 5 | Before: while heap: | `{"grid": [[0]], "n": 1, "distance": [[0]], "heap": [[0, 0, 0]]}` | - |
| 6 | Before: level, row, col = heapq.heappop(heap) | `{"grid": [[0]], "n": 1, "distance": [[0]], "heap": [[0, 0, 0]]}` | - |
| 7 | Before: if level != distance[row][col]: | `{"grid": [[0]], "n": 1, "distance": [[0]], "heap": [], "level": 0, "row": 0, "col": 0}` | - |
| 8 | Before: if row == n-1 and col == n-1: | `{"grid": [[0]], "n": 1, "distance": [[0]], "heap": [], "level": 0, "row": 0, "col": 0}` | - |
| 9 | Before: return level | `{"grid": [[0]], "n": 1, "distance": [[0]], "heap": [], "level": 0, "row": 0, "col": 0}` | - |
| 10 | Return 0. | `{"grid": [[0]], "n": 1, "distance": [[0]], "heap": [], "level": 0, "row": 0, "col": 0}` | `0` |

Returned `0`, matching the notebook assertions. O(N log N) time and O(N) auxiliary space for N=n*n cells.

### Mental model

- A minimax path combines edge extensions with max instead of sum.
- The start and end elevations both lower-bound the answer.
- Binary search needs a monotone feasibility predicate.
- Related practice: Network Delay minimizes sums, Min Cost to Connect All Points connects every vertex, and Pacific Atlantic Water Flow explores directed elevation reachability.
