# Min Cost to Connect All Points: execution traces

[Notebook](min_cost_to_connect_all_points.ipynb) | [Interactive walkthrough](min_cost_to_connect_all_points.html)

Each row records state before the named line executes. A final return row records the output. These are the same snapshots used by the interactive player.

## Sort all possible edges

Join different components in increasing edge-cost order. Union by size keeps the parent trees shallow.

```python
def min_cost_kruskal(points: list[list[int]]) -> int:
    n = len(points)
    edges = []
    for a in range(n):
        for b in range(a + 1, n):
            cost = abs(points[a][0]-points[b][0]) + abs(points[a][1]-points[b][1])
            edges.append((cost, a, b))
    edges.sort()
    parent = list(range(n))
    size = [1] * n
    def find(node: int) -> int:
        while node != parent[node]:
            parent[node] = parent[parent[node]]
            node = parent[node]
        return node
    total = 0
    used = 0
    for cost, a, b in edges:
        ra, rb = find(a), find(b)
        if ra == rb:
            continue
        if size[ra] < size[rb]:
            ra, rb = rb, ra
        parent[rb] = ra
        size[ra] += size[rb]
        total += cost
        used += 1
        if used == n - 1:
            break
    return total
```

| Line / code | What it does |
|---|---|
| 1: `def min_cost_kruskal(points: list[list[int]]) -> int:` | Perform the named operation with the state shown in the next trace. |
| 2: `n = len(points)` | Perform the named operation with the state shown in the next trace. |
| 3: `edges = []` | Perform the named operation with the state shown in the next trace. |
| 4: `for a in range(n):` | Perform the named operation with the state shown in the next trace. |
| 5: `for b in range(a + 1, n):` | Perform the named operation with the state shown in the next trace. |
| 6: `cost = abs(points[a][0]-points[b][0]) + abs(points[a][1]-points[b][1])` | Perform the named operation with the state shown in the next trace. |
| 7: `edges.append((cost, a, b))` | Perform the named operation with the state shown in the next trace. |
| 8: `edges.sort()` | Perform the named operation with the state shown in the next trace. |
| 9: `parent = list(range(n))` | Perform the named operation with the state shown in the next trace. |
| 10: `size = [1] * n` | Perform the named operation with the state shown in the next trace. |
| 11: `def find(node: int) -> int:` | Perform the named operation with the state shown in the next trace. |
| 12: `while node != parent[node]:` | Perform the named operation with the state shown in the next trace. |
| 13: `parent[node] = parent[parent[node]]` | Perform the named operation with the state shown in the next trace. |
| 14: `node = parent[node]` | Perform the named operation with the state shown in the next trace. |
| 15: `return node` | Return the current result. |
| 16: `total = 0` | Perform the named operation with the state shown in the next trace. |
| 17: `used = 0` | Perform the named operation with the state shown in the next trace. |
| 18: `for cost, a, b in edges:` | Perform the named operation with the state shown in the next trace. |
| 19: `ra, rb = find(a), find(b)` | Perform the named operation with the state shown in the next trace. |
| 20: `if ra == rb:` | Perform the named operation with the state shown in the next trace. |
| 21: `continue` | Perform the named operation with the state shown in the next trace. |
| 22: `if size[ra] < size[rb]:` | Perform the named operation with the state shown in the next trace. |
| 23: `ra, rb = rb, ra` | Perform the named operation with the state shown in the next trace. |
| 24: `parent[rb] = ra` | Perform the named operation with the state shown in the next trace. |
| 25: `size[ra] += size[rb]` | Perform the named operation with the state shown in the next trace. |
| 26: `total += cost` | Perform the named operation with the state shown in the next trace. |
| 27: `used += 1` | Perform the named operation with the state shown in the next trace. |
| 28: `if used == n - 1:` | Perform the named operation with the state shown in the next trace. |
| 29: `break` | Perform the named operation with the state shown in the next trace. |
| 30: `return total` | Return the current result. |

### Arguments `[[[0, 0], [2, 2], [3, 0]]]`

```text
Input: [[[0, 0], [2, 2], [3, 0]]]
Expected output: 6
```

| Step | Action | Runtime state before operation | Output |
|---|---|---|---|
| 0 | Before: n = len(points) | `{"points": [[0, 0], [2, 2], [3, 0]]}` | - |
| 1 | Before: edges = [] | `{"points": [[0, 0], [2, 2], [3, 0]], "n": 3}` | - |
| 2 | Before: for a in range(n): | `{"points": [[0, 0], [2, 2], [3, 0]], "n": 3, "edges": []}` | - |
| 3 | Before: for b in range(a + 1, n): | `{"points": [[0, 0], [2, 2], [3, 0]], "n": 3, "edges": [], "a": 0}` | - |
| 4 | Before: cost = abs(points[a][0]-points[b][0]) + abs(points[a][1]-points[b][1]) | `{"points": [[0, 0], [2, 2], [3, 0]], "n": 3, "edges": [], "a": 0, "b": 1}` | - |
| 5 | Before: edges.append((cost, a, b)) | `{"points": [[0, 0], [2, 2], [3, 0]], "n": 3, "edges": [], "a": 0, "b": 1, "cost": 4}` | - |
| 6 | Before: for b in range(a + 1, n): | `{"points": [[0, 0], [2, 2], [3, 0]], "n": 3, "edges": [[4, 0, 1]], "a": 0, "b": 1, "cost": 4}` | - |
| 7 | Before: cost = abs(points[a][0]-points[b][0]) + abs(points[a][1]-points[b][1]) | `{"points": [[0, 0], [2, 2], [3, 0]], "n": 3, "edges": [[4, 0, 1]], "a": 0, "b": 2, "cost": 4}` | - |
| 8 | Before: edges.append((cost, a, b)) | `{"points": [[0, 0], [2, 2], [3, 0]], "n": 3, "edges": [[4, 0, 1]], "a": 0, "b": 2, "cost": 3}` | - |
| 9 | Before: for b in range(a + 1, n): | `{"points": [[0, 0], [2, 2], [3, 0]], "n": 3, "edges": [[4, 0, 1], [3, 0, 2]], "a": 0, "b": 2, "cost": 3}` | - |
| 10 | Before: for a in range(n): | `{"points": [[0, 0], [2, 2], [3, 0]], "n": 3, "edges": [[4, 0, 1], [3, 0, 2]], "a": 0, "b": 2, "cost": 3}` | - |
| 11 | Before: for b in range(a + 1, n): | `{"points": [[0, 0], [2, 2], [3, 0]], "n": 3, "edges": [[4, 0, 1], [3, 0, 2]], "a": 1, "b": 2, "cost": 3}` | - |
| 12 | Before: cost = abs(points[a][0]-points[b][0]) + abs(points[a][1]-points[b][1]) | `{"points": [[0, 0], [2, 2], [3, 0]], "n": 3, "edges": [[4, 0, 1], [3, 0, 2]], "a": 1, "b": 2, "cost": 3}` | - |
| 13 | Before: edges.append((cost, a, b)) | `{"points": [[0, 0], [2, 2], [3, 0]], "n": 3, "edges": [[4, 0, 1], [3, 0, 2]], "a": 1, "b": 2, "cost": 3}` | - |
| 14 | Before: for b in range(a + 1, n): | `{"points": [[0, 0], [2, 2], [3, 0]], "n": 3, "edges": [[4, 0, 1], [3, 0, 2], [3, 1, 2]], "a": 1, "b": 2, "cost": 3}` | - |
| 15 | Before: for a in range(n): | `{"points": [[0, 0], [2, 2], [3, 0]], "n": 3, "edges": [[4, 0, 1], [3, 0, 2], [3, 1, 2]], "a": 1, "b": 2, "cost": 3}` | - |
| 16 | Before: for b in range(a + 1, n): | `{"points": [[0, 0], [2, 2], [3, 0]], "n": 3, "edges": [[4, 0, 1], [3, 0, 2], [3, 1, 2]], "a": 2, "b": 2, "cost": 3}` | - |
| 17 | Before: for a in range(n): | `{"points": [[0, 0], [2, 2], [3, 0]], "n": 3, "edges": [[4, 0, 1], [3, 0, 2], [3, 1, 2]], "a": 2, "b": 2, "cost": 3}` | - |
| 18 | Before: edges.sort() | `{"points": [[0, 0], [2, 2], [3, 0]], "n": 3, "edges": [[4, 0, 1], [3, 0, 2], [3, 1, 2]], "a": 2, "b": 2, "cost": 3}` | - |
| 19 | Before: parent = list(range(n)) | `{"points": [[0, 0], [2, 2], [3, 0]], "n": 3, "edges": [[3, 0, 2], [3, 1, 2], [4, 0, 1]], "a": 2, "b": 2, "cost": 3}` | - |
| 20 | Before: size = [1] * n | `{"points": [[0, 0], [2, 2], [3, 0]], "n": 3, "edges": [[3, 0, 2], [3, 1, 2], [4, 0, 1]], "a": 2, "b": 2, "cost": 3, "parent": [0, 1, 2]}` | - |
| 21 | Before: def find(node: int) -> int: | `{"points": [[0, 0], [2, 2], [3, 0]], "n": 3, "edges": [[3, 0, 2], [3, 1, 2], [4, 0, 1]], "a": 2, "b": 2, "cost": 3, "parent": [0, 1, 2], "size": [1, 1, 1]}` | - |
| 22 | Before: total = 0 | `{"points": [[0, 0], [2, 2], [3, 0]], "n": 3, "edges": [[3, 0, 2], [3, 1, 2], [4, 0, 1]], "a": 2, "b": 2, "cost": 3, "parent": [0, 1, 2], "size": [1, 1, 1]}` | - |
| 23 | Before: used = 0 | `{"points": [[0, 0], [2, 2], [3, 0]], "n": 3, "edges": [[3, 0, 2], [3, 1, 2], [4, 0, 1]], "a": 2, "b": 2, "cost": 3, "parent": [0, 1, 2], "size": [1, 1, 1], "total": 0}` | - |
| 24 | Before: for cost, a, b in edges: | `{"points": [[0, 0], [2, 2], [3, 0]], "n": 3, "edges": [[3, 0, 2], [3, 1, 2], [4, 0, 1]], "a": 2, "b": 2, "cost": 3, "parent": [0, 1, 2], "size": [1, 1, 1], "total": 0, "used": 0}` | - |
| 25 | Before: ra, rb = find(a), find(b) | `{"points": [[0, 0], [2, 2], [3, 0]], "n": 3, "edges": [[3, 0, 2], [3, 1, 2], [4, 0, 1]], "a": 0, "b": 2, "cost": 3, "parent": [0, 1, 2], "size": [1, 1, 1], "total": 0, "used": 0}` | - |
| 26 | Before: while node != parent[node]: | `{"node": 0, "parent": [0, 1, 2]}` | - |
| 27 | Before: return node | `{"node": 0, "parent": [0, 1, 2]}` | - |
| 28 | Return from find. | `{"node": 0, "parent": [0, 1, 2]}` | - |
| 29 | Before: while node != parent[node]: | `{"node": 2, "parent": [0, 1, 2]}` | - |
| 30 | Before: return node | `{"node": 2, "parent": [0, 1, 2]}` | - |
| 31 | Return from find. | `{"node": 2, "parent": [0, 1, 2]}` | - |
| 32 | Before: if ra == rb: | `{"points": [[0, 0], [2, 2], [3, 0]], "n": 3, "edges": [[3, 0, 2], [3, 1, 2], [4, 0, 1]], "a": 0, "b": 2, "cost": 3, "parent": [0, 1, 2], "size": [1, 1, 1], "total": 0, "used": 0, "ra": 0, "rb": 2}` | - |
| 33 | Before: if size[ra] < size[rb]: | `{"points": [[0, 0], [2, 2], [3, 0]], "n": 3, "edges": [[3, 0, 2], [3, 1, 2], [4, 0, 1]], "a": 0, "b": 2, "cost": 3, "parent": [0, 1, 2], "size": [1, 1, 1], "total": 0, "used": 0, "ra": 0, "rb": 2}` | - |
| 34 | Before: parent[rb] = ra | `{"points": [[0, 0], [2, 2], [3, 0]], "n": 3, "edges": [[3, 0, 2], [3, 1, 2], [4, 0, 1]], "a": 0, "b": 2, "cost": 3, "parent": [0, 1, 2], "size": [1, 1, 1], "total": 0, "used": 0, "ra": 0, "rb": 2}` | - |
| 35 | Before: size[ra] += size[rb] | `{"points": [[0, 0], [2, 2], [3, 0]], "n": 3, "edges": [[3, 0, 2], [3, 1, 2], [4, 0, 1]], "a": 0, "b": 2, "cost": 3, "parent": [0, 1, 0], "size": [1, 1, 1], "total": 0, "used": 0, "ra": 0, "rb": 2}` | - |
| 36 | Before: total += cost | `{"points": [[0, 0], [2, 2], [3, 0]], "n": 3, "edges": [[3, 0, 2], [3, 1, 2], [4, 0, 1]], "a": 0, "b": 2, "cost": 3, "parent": [0, 1, 0], "size": [2, 1, 1], "total": 0, "used": 0, "ra": 0, "rb": 2}` | - |
| 37 | Before: used += 1 | `{"points": [[0, 0], [2, 2], [3, 0]], "n": 3, "edges": [[3, 0, 2], [3, 1, 2], [4, 0, 1]], "a": 0, "b": 2, "cost": 3, "parent": [0, 1, 0], "size": [2, 1, 1], "total": 3, "used": 0, "ra": 0, "rb": 2}` | - |
| 38 | Before: if used == n - 1: | `{"points": [[0, 0], [2, 2], [3, 0]], "n": 3, "edges": [[3, 0, 2], [3, 1, 2], [4, 0, 1]], "a": 0, "b": 2, "cost": 3, "parent": [0, 1, 0], "size": [2, 1, 1], "total": 3, "used": 1, "ra": 0, "rb": 2}` | - |
| 39 | Before: for cost, a, b in edges: | `{"points": [[0, 0], [2, 2], [3, 0]], "n": 3, "edges": [[3, 0, 2], [3, 1, 2], [4, 0, 1]], "a": 0, "b": 2, "cost": 3, "parent": [0, 1, 0], "size": [2, 1, 1], "total": 3, "used": 1, "ra": 0, "rb": 2}` | - |
| 40 | Before: ra, rb = find(a), find(b) | `{"points": [[0, 0], [2, 2], [3, 0]], "n": 3, "edges": [[3, 0, 2], [3, 1, 2], [4, 0, 1]], "a": 1, "b": 2, "cost": 3, "parent": [0, 1, 0], "size": [2, 1, 1], "total": 3, "used": 1, "ra": 0, "rb": 2}` | - |
| 41 | Before: while node != parent[node]: | `{"node": 1, "parent": [0, 1, 0]}` | - |
| 42 | Before: return node | `{"node": 1, "parent": [0, 1, 0]}` | - |
| 43 | Return from find. | `{"node": 1, "parent": [0, 1, 0]}` | - |
| 44 | Before: while node != parent[node]: | `{"node": 2, "parent": [0, 1, 0]}` | - |
| 45 | Before: parent[node] = parent[parent[node]] | `{"node": 2, "parent": [0, 1, 0]}` | - |
| 46 | Before: node = parent[node] | `{"node": 2, "parent": [0, 1, 0]}` | - |
| 47 | Before: while node != parent[node]: | `{"node": 0, "parent": [0, 1, 0]}` | - |
| 48 | Before: return node | `{"node": 0, "parent": [0, 1, 0]}` | - |
| 49 | Return from find. | `{"node": 0, "parent": [0, 1, 0]}` | - |
| 50 | Before: if ra == rb: | `{"points": [[0, 0], [2, 2], [3, 0]], "n": 3, "edges": [[3, 0, 2], [3, 1, 2], [4, 0, 1]], "a": 1, "b": 2, "cost": 3, "parent": [0, 1, 0], "size": [2, 1, 1], "total": 3, "used": 1, "ra": 1, "rb": 0}` | - |
| 51 | Before: if size[ra] < size[rb]: | `{"points": [[0, 0], [2, 2], [3, 0]], "n": 3, "edges": [[3, 0, 2], [3, 1, 2], [4, 0, 1]], "a": 1, "b": 2, "cost": 3, "parent": [0, 1, 0], "size": [2, 1, 1], "total": 3, "used": 1, "ra": 1, "rb": 0}` | - |
| 52 | Before: ra, rb = rb, ra | `{"points": [[0, 0], [2, 2], [3, 0]], "n": 3, "edges": [[3, 0, 2], [3, 1, 2], [4, 0, 1]], "a": 1, "b": 2, "cost": 3, "parent": [0, 1, 0], "size": [2, 1, 1], "total": 3, "used": 1, "ra": 1, "rb": 0}` | - |
| 53 | Before: parent[rb] = ra | `{"points": [[0, 0], [2, 2], [3, 0]], "n": 3, "edges": [[3, 0, 2], [3, 1, 2], [4, 0, 1]], "a": 1, "b": 2, "cost": 3, "parent": [0, 1, 0], "size": [2, 1, 1], "total": 3, "used": 1, "ra": 0, "rb": 1}` | - |
| 54 | Before: size[ra] += size[rb] | `{"points": [[0, 0], [2, 2], [3, 0]], "n": 3, "edges": [[3, 0, 2], [3, 1, 2], [4, 0, 1]], "a": 1, "b": 2, "cost": 3, "parent": [0, 0, 0], "size": [2, 1, 1], "total": 3, "used": 1, "ra": 0, "rb": 1}` | - |
| 55 | Before: total += cost | `{"points": [[0, 0], [2, 2], [3, 0]], "n": 3, "edges": [[3, 0, 2], [3, 1, 2], [4, 0, 1]], "a": 1, "b": 2, "cost": 3, "parent": [0, 0, 0], "size": [3, 1, 1], "total": 3, "used": 1, "ra": 0, "rb": 1}` | - |
| 56 | Before: used += 1 | `{"points": [[0, 0], [2, 2], [3, 0]], "n": 3, "edges": [[3, 0, 2], [3, 1, 2], [4, 0, 1]], "a": 1, "b": 2, "cost": 3, "parent": [0, 0, 0], "size": [3, 1, 1], "total": 6, "used": 1, "ra": 0, "rb": 1}` | - |
| 57 | Before: if used == n - 1: | `{"points": [[0, 0], [2, 2], [3, 0]], "n": 3, "edges": [[3, 0, 2], [3, 1, 2], [4, 0, 1]], "a": 1, "b": 2, "cost": 3, "parent": [0, 0, 0], "size": [3, 1, 1], "total": 6, "used": 2, "ra": 0, "rb": 1}` | - |
| 58 | Before: break | `{"points": [[0, 0], [2, 2], [3, 0]], "n": 3, "edges": [[3, 0, 2], [3, 1, 2], [4, 0, 1]], "a": 1, "b": 2, "cost": 3, "parent": [0, 0, 0], "size": [3, 1, 1], "total": 6, "used": 2, "ra": 0, "rb": 1}` | - |
| 59 | Before: return total | `{"points": [[0, 0], [2, 2], [3, 0]], "n": 3, "edges": [[3, 0, 2], [3, 1, 2], [4, 0, 1]], "a": 1, "b": 2, "cost": 3, "parent": [0, 0, 0], "size": [3, 1, 1], "total": 6, "used": 2, "ra": 0, "rb": 1}` | - |
| 60 | Return 6. | `{"points": [[0, 0], [2, 2], [3, 0]], "n": 3, "edges": [[3, 0, 2], [3, 1, 2], [4, 0, 1]], "a": 1, "b": 2, "cost": 3, "parent": [0, 0, 0], "size": [3, 1, 1], "total": 6, "used": 2, "ra": 0, "rb": 1}` | `6` |

Returned `6`, matching the notebook assertions. O(V² log V) time and O(V²) auxiliary storage for all point-pair edges.

### Arguments `[[[1, 1]]]`

```text
Input: [[[1, 1]]]
Expected output: 0
```

| Step | Action | Runtime state before operation | Output |
|---|---|---|---|
| 0 | Before: n = len(points) | `{"points": [[1, 1]]}` | - |
| 1 | Before: edges = [] | `{"points": [[1, 1]], "n": 1}` | - |
| 2 | Before: for a in range(n): | `{"points": [[1, 1]], "n": 1, "edges": []}` | - |
| 3 | Before: for b in range(a + 1, n): | `{"points": [[1, 1]], "n": 1, "edges": [], "a": 0}` | - |
| 4 | Before: for a in range(n): | `{"points": [[1, 1]], "n": 1, "edges": [], "a": 0}` | - |
| 5 | Before: edges.sort() | `{"points": [[1, 1]], "n": 1, "edges": [], "a": 0}` | - |
| 6 | Before: parent = list(range(n)) | `{"points": [[1, 1]], "n": 1, "edges": [], "a": 0}` | - |
| 7 | Before: size = [1] * n | `{"points": [[1, 1]], "n": 1, "edges": [], "a": 0, "parent": [0]}` | - |
| 8 | Before: def find(node: int) -> int: | `{"points": [[1, 1]], "n": 1, "edges": [], "a": 0, "parent": [0], "size": [1]}` | - |
| 9 | Before: total = 0 | `{"points": [[1, 1]], "n": 1, "edges": [], "a": 0, "parent": [0], "size": [1]}` | - |
| 10 | Before: used = 0 | `{"points": [[1, 1]], "n": 1, "edges": [], "a": 0, "parent": [0], "size": [1], "total": 0}` | - |
| 11 | Before: for cost, a, b in edges: | `{"points": [[1, 1]], "n": 1, "edges": [], "a": 0, "parent": [0], "size": [1], "total": 0, "used": 0}` | - |
| 12 | Before: return total | `{"points": [[1, 1]], "n": 1, "edges": [], "a": 0, "parent": [0], "size": [1], "total": 0, "used": 0}` | - |
| 13 | Return 0. | `{"points": [[1, 1]], "n": 1, "edges": [], "a": 0, "parent": [0], "size": [1], "total": 0, "used": 0}` | `0` |

Returned `0`, matching the notebook assertions. O(V² log V) time and O(V²) auxiliary storage for all point-pair edges.

### Mental model

- A spanning tree connects all vertices while a shortest-path tree optimizes routes from a source.
- In Prim, cheapest[v] is one joining edge, not a source-to-v path sum.
- The complete point graph can stay implicit to avoid O(V²) stored edges.
- Related practice: Redundant Connection detects a cycle, Network Delay finds source distances, and Swim minimizes a path maximum.

## Dense Prim without stored edges

Keep one cheapest joining edge per outside vertex. Scan for the next point, then update all remaining joining costs.

```python
def min_cost_prim(points: list[list[int]]) -> int:
    n = len(points)
    connected = [False] * n
    cheapest = [float("inf")] * n
    cheapest[0] = 0
    total = 0
    for _ in range(n):
        node = min((i for i in range(n) if not connected[i]), key=lambda i: cheapest[i])
        connected[node] = True
        total += cheapest[node]
        for neighbor in range(n):
            if not connected[neighbor]:
                cost = abs(points[node][0]-points[neighbor][0]) + abs(points[node][1]-points[neighbor][1])
                cheapest[neighbor] = min(cheapest[neighbor], cost)
    return total
```

| Line / code | What it does |
|---|---|
| 1: `def min_cost_prim(points: list[list[int]]) -> int:` | Perform the named operation with the state shown in the next trace. |
| 2: `n = len(points)` | Perform the named operation with the state shown in the next trace. |
| 3: `connected = [False] * n` | Perform the named operation with the state shown in the next trace. |
| 4: `cheapest = [float("inf")] * n` | Perform the named operation with the state shown in the next trace. |
| 5: `cheapest[0] = 0` | Perform the named operation with the state shown in the next trace. |
| 6: `total = 0` | Perform the named operation with the state shown in the next trace. |
| 7: `for _ in range(n):` | Perform the named operation with the state shown in the next trace. |
| 8: `node = min((i for i in range(n) if not connected[i]), key=lambda i: cheapest[i])` | Perform the named operation with the state shown in the next trace. |
| 9: `connected[node] = True` | Perform the named operation with the state shown in the next trace. |
| 10: `total += cheapest[node]` | Perform the named operation with the state shown in the next trace. |
| 11: `for neighbor in range(n):` | Perform the named operation with the state shown in the next trace. |
| 12: `if not connected[neighbor]:` | Perform the named operation with the state shown in the next trace. |
| 13: `cost = abs(points[node][0]-points[neighbor][0]) + abs(points[node][1]-points[neighbor][1])` | Perform the named operation with the state shown in the next trace. |
| 14: `cheapest[neighbor] = min(cheapest[neighbor], cost)` | Perform the named operation with the state shown in the next trace. |
| 15: `return total` | Return the current result. |

### Arguments `[[[0, 0], [2, 2], [3, 0]]]`

```text
Input: [[[0, 0], [2, 2], [3, 0]]]
Expected output: 6
```

| Step | Action | Runtime state before operation | Output |
|---|---|---|---|
| 0 | Before: n = len(points) | `{"points": [[0, 0], [2, 2], [3, 0]]}` | - |
| 1 | Before: connected = [False] * n | `{"points": [[0, 0], [2, 2], [3, 0]], "n": 3}` | - |
| 2 | Before: cheapest = [float("inf")] * n | `{"points": [[0, 0], [2, 2], [3, 0]], "n": 3, "connected": [false, false, false]}` | - |
| 3 | Before: cheapest[0] = 0 | `{"points": [[0, 0], [2, 2], [3, 0]], "n": 3, "connected": [false, false, false], "cheapest": ["inf", "inf", "inf"]}` | - |
| 4 | Before: total = 0 | `{"points": [[0, 0], [2, 2], [3, 0]], "n": 3, "connected": [false, false, false], "cheapest": [0, "inf", "inf"]}` | - |
| 5 | Before: for _ in range(n): | `{"points": [[0, 0], [2, 2], [3, 0]], "n": 3, "connected": [false, false, false], "cheapest": [0, "inf", "inf"], "total": 0}` | - |
| 6 | Before: node = min((i for i in range(n) if not connected[i]), key=lambda i: cheapest[i]) | `{"points": [[0, 0], [2, 2], [3, 0]], "n": 3, "connected": [false, false, false], "cheapest": [0, "inf", "inf"], "total": 0}` | - |
| 7 | Before: connected[node] = True | `{"points": [[0, 0], [2, 2], [3, 0]], "n": 3, "connected": [false, false, false], "cheapest": [0, "inf", "inf"], "total": 0, "node": 0}` | - |
| 8 | Before: total += cheapest[node] | `{"points": [[0, 0], [2, 2], [3, 0]], "n": 3, "connected": [true, false, false], "cheapest": [0, "inf", "inf"], "total": 0, "node": 0}` | - |
| 9 | Before: for neighbor in range(n): | `{"points": [[0, 0], [2, 2], [3, 0]], "n": 3, "connected": [true, false, false], "cheapest": [0, "inf", "inf"], "total": 0, "node": 0}` | - |
| 10 | Before: if not connected[neighbor]: | `{"points": [[0, 0], [2, 2], [3, 0]], "n": 3, "connected": [true, false, false], "cheapest": [0, "inf", "inf"], "total": 0, "node": 0, "neighbor": 0}` | - |
| 11 | Before: for neighbor in range(n): | `{"points": [[0, 0], [2, 2], [3, 0]], "n": 3, "connected": [true, false, false], "cheapest": [0, "inf", "inf"], "total": 0, "node": 0, "neighbor": 0}` | - |
| 12 | Before: if not connected[neighbor]: | `{"points": [[0, 0], [2, 2], [3, 0]], "n": 3, "connected": [true, false, false], "cheapest": [0, "inf", "inf"], "total": 0, "node": 0, "neighbor": 1}` | - |
| 13 | Before: cost = abs(points[node][0]-points[neighbor][0]) + abs(points[node][1]-points[neighbor][1]) | `{"points": [[0, 0], [2, 2], [3, 0]], "n": 3, "connected": [true, false, false], "cheapest": [0, "inf", "inf"], "total": 0, "node": 0, "neighbor": 1}` | - |
| 14 | Before: cheapest[neighbor] = min(cheapest[neighbor], cost) | `{"points": [[0, 0], [2, 2], [3, 0]], "n": 3, "connected": [true, false, false], "cheapest": [0, "inf", "inf"], "total": 0, "node": 0, "neighbor": 1, "cost": 4}` | - |
| 15 | Before: for neighbor in range(n): | `{"points": [[0, 0], [2, 2], [3, 0]], "n": 3, "connected": [true, false, false], "cheapest": [0, 4, "inf"], "total": 0, "node": 0, "neighbor": 1, "cost": 4}` | - |
| 16 | Before: if not connected[neighbor]: | `{"points": [[0, 0], [2, 2], [3, 0]], "n": 3, "connected": [true, false, false], "cheapest": [0, 4, "inf"], "total": 0, "node": 0, "neighbor": 2, "cost": 4}` | - |
| 17 | Before: cost = abs(points[node][0]-points[neighbor][0]) + abs(points[node][1]-points[neighbor][1]) | `{"points": [[0, 0], [2, 2], [3, 0]], "n": 3, "connected": [true, false, false], "cheapest": [0, 4, "inf"], "total": 0, "node": 0, "neighbor": 2, "cost": 4}` | - |
| 18 | Before: cheapest[neighbor] = min(cheapest[neighbor], cost) | `{"points": [[0, 0], [2, 2], [3, 0]], "n": 3, "connected": [true, false, false], "cheapest": [0, 4, "inf"], "total": 0, "node": 0, "neighbor": 2, "cost": 3}` | - |
| 19 | Before: for neighbor in range(n): | `{"points": [[0, 0], [2, 2], [3, 0]], "n": 3, "connected": [true, false, false], "cheapest": [0, 4, 3], "total": 0, "node": 0, "neighbor": 2, "cost": 3}` | - |
| 20 | Before: for _ in range(n): | `{"points": [[0, 0], [2, 2], [3, 0]], "n": 3, "connected": [true, false, false], "cheapest": [0, 4, 3], "total": 0, "node": 0, "neighbor": 2, "cost": 3}` | - |
| 21 | Before: node = min((i for i in range(n) if not connected[i]), key=lambda i: cheapest[i]) | `{"points": [[0, 0], [2, 2], [3, 0]], "n": 3, "connected": [true, false, false], "cheapest": [0, 4, 3], "total": 0, "node": 0, "neighbor": 2, "cost": 3}` | - |
| 22 | Before: connected[node] = True | `{"points": [[0, 0], [2, 2], [3, 0]], "n": 3, "connected": [true, false, false], "cheapest": [0, 4, 3], "total": 0, "node": 2, "neighbor": 2, "cost": 3}` | - |
| 23 | Before: total += cheapest[node] | `{"points": [[0, 0], [2, 2], [3, 0]], "n": 3, "connected": [true, false, true], "cheapest": [0, 4, 3], "total": 0, "node": 2, "neighbor": 2, "cost": 3}` | - |
| 24 | Before: for neighbor in range(n): | `{"points": [[0, 0], [2, 2], [3, 0]], "n": 3, "connected": [true, false, true], "cheapest": [0, 4, 3], "total": 3, "node": 2, "neighbor": 2, "cost": 3}` | - |
| 25 | Before: if not connected[neighbor]: | `{"points": [[0, 0], [2, 2], [3, 0]], "n": 3, "connected": [true, false, true], "cheapest": [0, 4, 3], "total": 3, "node": 2, "neighbor": 0, "cost": 3}` | - |
| 26 | Before: for neighbor in range(n): | `{"points": [[0, 0], [2, 2], [3, 0]], "n": 3, "connected": [true, false, true], "cheapest": [0, 4, 3], "total": 3, "node": 2, "neighbor": 0, "cost": 3}` | - |
| 27 | Before: if not connected[neighbor]: | `{"points": [[0, 0], [2, 2], [3, 0]], "n": 3, "connected": [true, false, true], "cheapest": [0, 4, 3], "total": 3, "node": 2, "neighbor": 1, "cost": 3}` | - |
| 28 | Before: cost = abs(points[node][0]-points[neighbor][0]) + abs(points[node][1]-points[neighbor][1]) | `{"points": [[0, 0], [2, 2], [3, 0]], "n": 3, "connected": [true, false, true], "cheapest": [0, 4, 3], "total": 3, "node": 2, "neighbor": 1, "cost": 3}` | - |
| 29 | Before: cheapest[neighbor] = min(cheapest[neighbor], cost) | `{"points": [[0, 0], [2, 2], [3, 0]], "n": 3, "connected": [true, false, true], "cheapest": [0, 4, 3], "total": 3, "node": 2, "neighbor": 1, "cost": 3}` | - |
| 30 | Before: for neighbor in range(n): | `{"points": [[0, 0], [2, 2], [3, 0]], "n": 3, "connected": [true, false, true], "cheapest": [0, 3, 3], "total": 3, "node": 2, "neighbor": 1, "cost": 3}` | - |
| 31 | Before: if not connected[neighbor]: | `{"points": [[0, 0], [2, 2], [3, 0]], "n": 3, "connected": [true, false, true], "cheapest": [0, 3, 3], "total": 3, "node": 2, "neighbor": 2, "cost": 3}` | - |
| 32 | Before: for neighbor in range(n): | `{"points": [[0, 0], [2, 2], [3, 0]], "n": 3, "connected": [true, false, true], "cheapest": [0, 3, 3], "total": 3, "node": 2, "neighbor": 2, "cost": 3}` | - |
| 33 | Before: for _ in range(n): | `{"points": [[0, 0], [2, 2], [3, 0]], "n": 3, "connected": [true, false, true], "cheapest": [0, 3, 3], "total": 3, "node": 2, "neighbor": 2, "cost": 3}` | - |
| 34 | Before: node = min((i for i in range(n) if not connected[i]), key=lambda i: cheapest[i]) | `{"points": [[0, 0], [2, 2], [3, 0]], "n": 3, "connected": [true, false, true], "cheapest": [0, 3, 3], "total": 3, "node": 2, "neighbor": 2, "cost": 3}` | - |
| 35 | Before: connected[node] = True | `{"points": [[0, 0], [2, 2], [3, 0]], "n": 3, "connected": [true, false, true], "cheapest": [0, 3, 3], "total": 3, "node": 1, "neighbor": 2, "cost": 3}` | - |
| 36 | Before: total += cheapest[node] | `{"points": [[0, 0], [2, 2], [3, 0]], "n": 3, "connected": [true, true, true], "cheapest": [0, 3, 3], "total": 3, "node": 1, "neighbor": 2, "cost": 3}` | - |
| 37 | Before: for neighbor in range(n): | `{"points": [[0, 0], [2, 2], [3, 0]], "n": 3, "connected": [true, true, true], "cheapest": [0, 3, 3], "total": 6, "node": 1, "neighbor": 2, "cost": 3}` | - |
| 38 | Before: if not connected[neighbor]: | `{"points": [[0, 0], [2, 2], [3, 0]], "n": 3, "connected": [true, true, true], "cheapest": [0, 3, 3], "total": 6, "node": 1, "neighbor": 0, "cost": 3}` | - |
| 39 | Before: for neighbor in range(n): | `{"points": [[0, 0], [2, 2], [3, 0]], "n": 3, "connected": [true, true, true], "cheapest": [0, 3, 3], "total": 6, "node": 1, "neighbor": 0, "cost": 3}` | - |
| 40 | Before: if not connected[neighbor]: | `{"points": [[0, 0], [2, 2], [3, 0]], "n": 3, "connected": [true, true, true], "cheapest": [0, 3, 3], "total": 6, "node": 1, "neighbor": 1, "cost": 3}` | - |
| 41 | Before: for neighbor in range(n): | `{"points": [[0, 0], [2, 2], [3, 0]], "n": 3, "connected": [true, true, true], "cheapest": [0, 3, 3], "total": 6, "node": 1, "neighbor": 1, "cost": 3}` | - |
| 42 | Before: if not connected[neighbor]: | `{"points": [[0, 0], [2, 2], [3, 0]], "n": 3, "connected": [true, true, true], "cheapest": [0, 3, 3], "total": 6, "node": 1, "neighbor": 2, "cost": 3}` | - |
| 43 | Before: for neighbor in range(n): | `{"points": [[0, 0], [2, 2], [3, 0]], "n": 3, "connected": [true, true, true], "cheapest": [0, 3, 3], "total": 6, "node": 1, "neighbor": 2, "cost": 3}` | - |
| 44 | Before: for _ in range(n): | `{"points": [[0, 0], [2, 2], [3, 0]], "n": 3, "connected": [true, true, true], "cheapest": [0, 3, 3], "total": 6, "node": 1, "neighbor": 2, "cost": 3}` | - |
| 45 | Before: return total | `{"points": [[0, 0], [2, 2], [3, 0]], "n": 3, "connected": [true, true, true], "cheapest": [0, 3, 3], "total": 6, "node": 1, "neighbor": 2, "cost": 3}` | - |
| 46 | Return 6. | `{"points": [[0, 0], [2, 2], [3, 0]], "n": 3, "connected": [true, true, true], "cheapest": [0, 3, 3], "total": 6, "node": 1, "neighbor": 2, "cost": 3}` | `6` |

Returned `6`, matching the notebook assertions. O(V²) time and O(V) auxiliary space. Edges are computed only when needed.

### Arguments `[[[1, 1]]]`

```text
Input: [[[1, 1]]]
Expected output: 0
```

| Step | Action | Runtime state before operation | Output |
|---|---|---|---|
| 0 | Before: n = len(points) | `{"points": [[1, 1]]}` | - |
| 1 | Before: connected = [False] * n | `{"points": [[1, 1]], "n": 1}` | - |
| 2 | Before: cheapest = [float("inf")] * n | `{"points": [[1, 1]], "n": 1, "connected": [false]}` | - |
| 3 | Before: cheapest[0] = 0 | `{"points": [[1, 1]], "n": 1, "connected": [false], "cheapest": ["inf"]}` | - |
| 4 | Before: total = 0 | `{"points": [[1, 1]], "n": 1, "connected": [false], "cheapest": [0]}` | - |
| 5 | Before: for _ in range(n): | `{"points": [[1, 1]], "n": 1, "connected": [false], "cheapest": [0], "total": 0}` | - |
| 6 | Before: node = min((i for i in range(n) if not connected[i]), key=lambda i: cheapest[i]) | `{"points": [[1, 1]], "n": 1, "connected": [false], "cheapest": [0], "total": 0}` | - |
| 7 | Before: connected[node] = True | `{"points": [[1, 1]], "n": 1, "connected": [false], "cheapest": [0], "total": 0, "node": 0}` | - |
| 8 | Before: total += cheapest[node] | `{"points": [[1, 1]], "n": 1, "connected": [true], "cheapest": [0], "total": 0, "node": 0}` | - |
| 9 | Before: for neighbor in range(n): | `{"points": [[1, 1]], "n": 1, "connected": [true], "cheapest": [0], "total": 0, "node": 0}` | - |
| 10 | Before: if not connected[neighbor]: | `{"points": [[1, 1]], "n": 1, "connected": [true], "cheapest": [0], "total": 0, "node": 0, "neighbor": 0}` | - |
| 11 | Before: for neighbor in range(n): | `{"points": [[1, 1]], "n": 1, "connected": [true], "cheapest": [0], "total": 0, "node": 0, "neighbor": 0}` | - |
| 12 | Before: for _ in range(n): | `{"points": [[1, 1]], "n": 1, "connected": [true], "cheapest": [0], "total": 0, "node": 0, "neighbor": 0}` | - |
| 13 | Before: return total | `{"points": [[1, 1]], "n": 1, "connected": [true], "cheapest": [0], "total": 0, "node": 0, "neighbor": 0}` | - |
| 14 | Return 0. | `{"points": [[1, 1]], "n": 1, "connected": [true], "cheapest": [0], "total": 0, "node": 0, "neighbor": 0}` | `0` |

Returned `0`, matching the notebook assertions. O(V²) time and O(V) auxiliary space. Edges are computed only when needed.

### Mental model

- A spanning tree connects all vertices while a shortest-path tree optimizes routes from a source.
- In Prim, cheapest[v] is one joining edge, not a source-to-v path sum.
- The complete point graph can stay implicit to avoid O(V²) stored edges.
- Related practice: Redundant Connection detects a cycle, Network Delay finds source distances, and Swim minimizes a path maximum.
