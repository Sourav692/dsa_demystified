# Cheapest Flights Within K Stops: execution traces

[Notebook](cheapest_flights_within_k_stops.ipynb) | [Interactive walkthrough](cheapest_flights_within_k_stops.html)

Each row records state before the named line executes. A final return row records the output. These are the same snapshots used by the interactive player.

## Enumerate bounded routes

Try every outgoing flight until the edge budget runs out. This small-input baseline makes the edge count explicit.

```python
def cheapest_flights_search(n: int, flights: list[list[int]], src: int, dst: int, k: int) -> int:
    graph = [[] for _ in range(n)]
    for u, v, price in flights:
        graph[u].append((v, price))
    best = float("inf")
    def visit(node: int, edges_left: int, cost: int) -> None:
        nonlocal best
        if node == dst:
            best = min(best, cost)
            return
        if edges_left == 0 or cost >= best:
            return
        for neighbor, price in graph[node]:
            visit(neighbor, edges_left - 1, cost + price)
    visit(src, k + 1, 0)
    return -1 if best == float("inf") else best
```

| Line / code | What it does |
|---|---|
| 1: `def cheapest_flights_search(n: int, flights: list[list[int]], src: int, dst: int, k: int) -> int:` | Perform the named operation with the state shown in the next trace. |
| 2: `graph = [[] for _ in range(n)]` | Perform the named operation with the state shown in the next trace. |
| 3: `for u, v, price in flights:` | Perform the named operation with the state shown in the next trace. |
| 4: `graph[u].append((v, price))` | Perform the named operation with the state shown in the next trace. |
| 5: `best = float("inf")` | Perform the named operation with the state shown in the next trace. |
| 6: `def visit(node: int, edges_left: int, cost: int) -> None:` | Perform the named operation with the state shown in the next trace. |
| 7: `nonlocal best` | Perform the named operation with the state shown in the next trace. |
| 8: `if node == dst:` | Perform the named operation with the state shown in the next trace. |
| 9: `best = min(best, cost)` | Perform the named operation with the state shown in the next trace. |
| 10: `return` | Return the current result. |
| 11: `if edges_left == 0 or cost >= best:` | Perform the named operation with the state shown in the next trace. |
| 12: `return` | Return the current result. |
| 13: `for neighbor, price in graph[node]:` | Perform the named operation with the state shown in the next trace. |
| 14: `visit(neighbor, edges_left - 1, cost + price)` | Perform the named operation with the state shown in the next trace. |
| 15: `visit(src, k + 1, 0)` | Perform the named operation with the state shown in the next trace. |
| 16: `return -1 if best == float("inf") else best` | Return the current result. |

### Arguments `[3, [[0, 1, 1], [1, 2, 1], [0, 2, 9]], 0, 2, 0]`

```text
Input: [3, [[0, 1, 1], [1, 2, 1], [0, 2, 9]], 0, 2, 0]
Expected output: 9
```

| Step | Action | Runtime state before operation | Output |
|---|---|---|---|
| 0 | Before: graph = [[] for _ in range(n)] | `{"n": 3, "flights": [[0, 1, 1], [1, 2, 1], [0, 2, 9]], "src": 0, "k": 0, "dst": 2}` | - |
| 1 | Before: for u, v, price in flights: | `{"n": 3, "flights": [[0, 1, 1], [1, 2, 1], [0, 2, 9]], "src": 0, "k": 0, "dst": 2, "graph": [[], [], []]}` | - |
| 2 | Before: graph[u].append((v, price)) | `{"n": 3, "flights": [[0, 1, 1], [1, 2, 1], [0, 2, 9]], "src": 0, "k": 0, "dst": 2, "graph": [[], [], []], "u": 0, "v": 1, "price": 1}` | - |
| 3 | Before: for u, v, price in flights: | `{"n": 3, "flights": [[0, 1, 1], [1, 2, 1], [0, 2, 9]], "src": 0, "k": 0, "dst": 2, "graph": [[[1, 1]], [], []], "u": 0, "v": 1, "price": 1}` | - |
| 4 | Before: graph[u].append((v, price)) | `{"n": 3, "flights": [[0, 1, 1], [1, 2, 1], [0, 2, 9]], "src": 0, "k": 0, "dst": 2, "graph": [[[1, 1]], [], []], "u": 1, "v": 2, "price": 1}` | - |
| 5 | Before: for u, v, price in flights: | `{"n": 3, "flights": [[0, 1, 1], [1, 2, 1], [0, 2, 9]], "src": 0, "k": 0, "dst": 2, "graph": [[[1, 1]], [[2, 1]], []], "u": 1, "v": 2, "price": 1}` | - |
| 6 | Before: graph[u].append((v, price)) | `{"n": 3, "flights": [[0, 1, 1], [1, 2, 1], [0, 2, 9]], "src": 0, "k": 0, "dst": 2, "graph": [[[1, 1]], [[2, 1]], []], "u": 0, "v": 2, "price": 9}` | - |
| 7 | Before: for u, v, price in flights: | `{"n": 3, "flights": [[0, 1, 1], [1, 2, 1], [0, 2, 9]], "src": 0, "k": 0, "dst": 2, "graph": [[[1, 1], [2, 9]], [[2, 1]], []], "u": 0, "v": 2, "price": 9}` | - |
| 8 | Before: best = float("inf") | `{"n": 3, "flights": [[0, 1, 1], [1, 2, 1], [0, 2, 9]], "src": 0, "k": 0, "dst": 2, "graph": [[[1, 1], [2, 9]], [[2, 1]], []], "u": 0, "v": 2, "price": 9}` | - |
| 9 | Before: def visit(node: int, edges_left: int, cost: int) -> None: | `{"n": 3, "flights": [[0, 1, 1], [1, 2, 1], [0, 2, 9]], "src": 0, "k": 0, "dst": 2, "graph": [[[1, 1], [2, 9]], [[2, 1]], []], "u": 0, "v": 2, "price": 9, "best": "inf"}` | - |
| 10 | Before: visit(src, k + 1, 0) | `{"n": 3, "flights": [[0, 1, 1], [1, 2, 1], [0, 2, 9]], "src": 0, "k": 0, "dst": 2, "graph": [[[1, 1], [2, 9]], [[2, 1]], []], "u": 0, "v": 2, "price": 9, "best": "inf"}` | - |
| 11 | Before: if node == dst: | `{"node": 0, "edges_left": 1, "cost": 0, "best": "inf", "dst": 2, "graph": [[[1, 1], [2, 9]], [[2, 1]], []]}` | - |
| 12 | Before: if edges_left == 0 or cost >= best: | `{"node": 0, "edges_left": 1, "cost": 0, "best": "inf", "dst": 2, "graph": [[[1, 1], [2, 9]], [[2, 1]], []]}` | - |
| 13 | Before: for neighbor, price in graph[node]: | `{"node": 0, "edges_left": 1, "cost": 0, "best": "inf", "dst": 2, "graph": [[[1, 1], [2, 9]], [[2, 1]], []]}` | - |
| 14 | Before: visit(neighbor, edges_left - 1, cost + price) | `{"node": 0, "edges_left": 1, "cost": 0, "best": "inf", "dst": 2, "graph": [[[1, 1], [2, 9]], [[2, 1]], []], "neighbor": 1, "price": 1}` | - |
| 15 | Before: if node == dst: | `{"node": 1, "edges_left": 0, "cost": 1, "best": "inf", "dst": 2, "graph": [[[1, 1], [2, 9]], [[2, 1]], []]}` | - |
| 16 | Before: if edges_left == 0 or cost >= best: | `{"node": 1, "edges_left": 0, "cost": 1, "best": "inf", "dst": 2, "graph": [[[1, 1], [2, 9]], [[2, 1]], []]}` | - |
| 17 | Before: return | `{"node": 1, "edges_left": 0, "cost": 1, "best": "inf", "dst": 2, "graph": [[[1, 1], [2, 9]], [[2, 1]], []]}` | - |
| 18 | Return from visit. | `{"node": 1, "edges_left": 0, "cost": 1, "best": "inf", "dst": 2, "graph": [[[1, 1], [2, 9]], [[2, 1]], []]}` | - |
| 19 | Before: for neighbor, price in graph[node]: | `{"node": 0, "edges_left": 1, "cost": 0, "best": "inf", "dst": 2, "graph": [[[1, 1], [2, 9]], [[2, 1]], []], "neighbor": 1, "price": 1}` | - |
| 20 | Before: visit(neighbor, edges_left - 1, cost + price) | `{"node": 0, "edges_left": 1, "cost": 0, "best": "inf", "dst": 2, "graph": [[[1, 1], [2, 9]], [[2, 1]], []], "neighbor": 2, "price": 9}` | - |
| 21 | Before: if node == dst: | `{"node": 2, "edges_left": 0, "cost": 9, "best": "inf", "dst": 2, "graph": [[[1, 1], [2, 9]], [[2, 1]], []]}` | - |
| 22 | Before: best = min(best, cost) | `{"node": 2, "edges_left": 0, "cost": 9, "best": "inf", "dst": 2, "graph": [[[1, 1], [2, 9]], [[2, 1]], []]}` | - |
| 23 | Before: return | `{"node": 2, "edges_left": 0, "cost": 9, "best": 9, "dst": 2, "graph": [[[1, 1], [2, 9]], [[2, 1]], []]}` | - |
| 24 | Return from visit. | `{"node": 2, "edges_left": 0, "cost": 9, "best": 9, "dst": 2, "graph": [[[1, 1], [2, 9]], [[2, 1]], []]}` | - |
| 25 | Before: for neighbor, price in graph[node]: | `{"node": 0, "edges_left": 1, "cost": 0, "best": 9, "dst": 2, "graph": [[[1, 1], [2, 9]], [[2, 1]], []], "neighbor": 2, "price": 9}` | - |
| 26 | Return from visit. | `{"node": 0, "edges_left": 1, "cost": 0, "best": 9, "dst": 2, "graph": [[[1, 1], [2, 9]], [[2, 1]], []], "neighbor": 2, "price": 9}` | - |
| 27 | Before: return -1 if best == float("inf") else best | `{"n": 3, "flights": [[0, 1, 1], [1, 2, 1], [0, 2, 9]], "src": 0, "k": 0, "dst": 2, "graph": [[[1, 1], [2, 9]], [[2, 1]], []], "u": 0, "v": 2, "price": 9, "best": 9}` | - |
| 28 | Return 9. | `{"n": 3, "flights": [[0, 1, 1], [1, 2, 1], [0, 2, 9]], "src": 0, "k": 0, "dst": 2, "graph": [[[1, 1], [2, 9]], [[2, 1]], []], "u": 0, "v": 2, "price": 9, "best": 9}` | `9` |

Returned `9`, matching the notebook assertions. O(V+E+(E+1)^(K+1)) time as a loose bound; O(V+E+K) graph and recursion storage.

### Arguments `[3, [[0, 1, 1], [1, 2, 1], [0, 2, 9]], 0, 2, 1]`

```text
Input: [3, [[0, 1, 1], [1, 2, 1], [0, 2, 9]], 0, 2, 1]
Expected output: 2
```

| Step | Action | Runtime state before operation | Output |
|---|---|---|---|
| 0 | Before: graph = [[] for _ in range(n)] | `{"n": 3, "flights": [[0, 1, 1], [1, 2, 1], [0, 2, 9]], "src": 0, "k": 1, "dst": 2}` | - |
| 1 | Before: for u, v, price in flights: | `{"n": 3, "flights": [[0, 1, 1], [1, 2, 1], [0, 2, 9]], "src": 0, "k": 1, "dst": 2, "graph": [[], [], []]}` | - |
| 2 | Before: graph[u].append((v, price)) | `{"n": 3, "flights": [[0, 1, 1], [1, 2, 1], [0, 2, 9]], "src": 0, "k": 1, "dst": 2, "graph": [[], [], []], "u": 0, "v": 1, "price": 1}` | - |
| 3 | Before: for u, v, price in flights: | `{"n": 3, "flights": [[0, 1, 1], [1, 2, 1], [0, 2, 9]], "src": 0, "k": 1, "dst": 2, "graph": [[[1, 1]], [], []], "u": 0, "v": 1, "price": 1}` | - |
| 4 | Before: graph[u].append((v, price)) | `{"n": 3, "flights": [[0, 1, 1], [1, 2, 1], [0, 2, 9]], "src": 0, "k": 1, "dst": 2, "graph": [[[1, 1]], [], []], "u": 1, "v": 2, "price": 1}` | - |
| 5 | Before: for u, v, price in flights: | `{"n": 3, "flights": [[0, 1, 1], [1, 2, 1], [0, 2, 9]], "src": 0, "k": 1, "dst": 2, "graph": [[[1, 1]], [[2, 1]], []], "u": 1, "v": 2, "price": 1}` | - |
| 6 | Before: graph[u].append((v, price)) | `{"n": 3, "flights": [[0, 1, 1], [1, 2, 1], [0, 2, 9]], "src": 0, "k": 1, "dst": 2, "graph": [[[1, 1]], [[2, 1]], []], "u": 0, "v": 2, "price": 9}` | - |
| 7 | Before: for u, v, price in flights: | `{"n": 3, "flights": [[0, 1, 1], [1, 2, 1], [0, 2, 9]], "src": 0, "k": 1, "dst": 2, "graph": [[[1, 1], [2, 9]], [[2, 1]], []], "u": 0, "v": 2, "price": 9}` | - |
| 8 | Before: best = float("inf") | `{"n": 3, "flights": [[0, 1, 1], [1, 2, 1], [0, 2, 9]], "src": 0, "k": 1, "dst": 2, "graph": [[[1, 1], [2, 9]], [[2, 1]], []], "u": 0, "v": 2, "price": 9}` | - |
| 9 | Before: def visit(node: int, edges_left: int, cost: int) -> None: | `{"n": 3, "flights": [[0, 1, 1], [1, 2, 1], [0, 2, 9]], "src": 0, "k": 1, "dst": 2, "graph": [[[1, 1], [2, 9]], [[2, 1]], []], "u": 0, "v": 2, "price": 9, "best": "inf"}` | - |
| 10 | Before: visit(src, k + 1, 0) | `{"n": 3, "flights": [[0, 1, 1], [1, 2, 1], [0, 2, 9]], "src": 0, "k": 1, "dst": 2, "graph": [[[1, 1], [2, 9]], [[2, 1]], []], "u": 0, "v": 2, "price": 9, "best": "inf"}` | - |
| 11 | Before: if node == dst: | `{"node": 0, "edges_left": 2, "cost": 0, "best": "inf", "dst": 2, "graph": [[[1, 1], [2, 9]], [[2, 1]], []]}` | - |
| 12 | Before: if edges_left == 0 or cost >= best: | `{"node": 0, "edges_left": 2, "cost": 0, "best": "inf", "dst": 2, "graph": [[[1, 1], [2, 9]], [[2, 1]], []]}` | - |
| 13 | Before: for neighbor, price in graph[node]: | `{"node": 0, "edges_left": 2, "cost": 0, "best": "inf", "dst": 2, "graph": [[[1, 1], [2, 9]], [[2, 1]], []]}` | - |
| 14 | Before: visit(neighbor, edges_left - 1, cost + price) | `{"node": 0, "edges_left": 2, "cost": 0, "best": "inf", "dst": 2, "graph": [[[1, 1], [2, 9]], [[2, 1]], []], "neighbor": 1, "price": 1}` | - |
| 15 | Before: if node == dst: | `{"node": 1, "edges_left": 1, "cost": 1, "best": "inf", "dst": 2, "graph": [[[1, 1], [2, 9]], [[2, 1]], []]}` | - |
| 16 | Before: if edges_left == 0 or cost >= best: | `{"node": 1, "edges_left": 1, "cost": 1, "best": "inf", "dst": 2, "graph": [[[1, 1], [2, 9]], [[2, 1]], []]}` | - |
| 17 | Before: for neighbor, price in graph[node]: | `{"node": 1, "edges_left": 1, "cost": 1, "best": "inf", "dst": 2, "graph": [[[1, 1], [2, 9]], [[2, 1]], []]}` | - |
| 18 | Before: visit(neighbor, edges_left - 1, cost + price) | `{"node": 1, "edges_left": 1, "cost": 1, "best": "inf", "dst": 2, "graph": [[[1, 1], [2, 9]], [[2, 1]], []], "neighbor": 2, "price": 1}` | - |
| 19 | Before: if node == dst: | `{"node": 2, "edges_left": 0, "cost": 2, "best": "inf", "dst": 2, "graph": [[[1, 1], [2, 9]], [[2, 1]], []]}` | - |
| 20 | Before: best = min(best, cost) | `{"node": 2, "edges_left": 0, "cost": 2, "best": "inf", "dst": 2, "graph": [[[1, 1], [2, 9]], [[2, 1]], []]}` | - |
| 21 | Before: return | `{"node": 2, "edges_left": 0, "cost": 2, "best": 2, "dst": 2, "graph": [[[1, 1], [2, 9]], [[2, 1]], []]}` | - |
| 22 | Return from visit. | `{"node": 2, "edges_left": 0, "cost": 2, "best": 2, "dst": 2, "graph": [[[1, 1], [2, 9]], [[2, 1]], []]}` | - |
| 23 | Before: for neighbor, price in graph[node]: | `{"node": 1, "edges_left": 1, "cost": 1, "best": 2, "dst": 2, "graph": [[[1, 1], [2, 9]], [[2, 1]], []], "neighbor": 2, "price": 1}` | - |
| 24 | Return from visit. | `{"node": 1, "edges_left": 1, "cost": 1, "best": 2, "dst": 2, "graph": [[[1, 1], [2, 9]], [[2, 1]], []], "neighbor": 2, "price": 1}` | - |
| 25 | Before: for neighbor, price in graph[node]: | `{"node": 0, "edges_left": 2, "cost": 0, "best": 2, "dst": 2, "graph": [[[1, 1], [2, 9]], [[2, 1]], []], "neighbor": 1, "price": 1}` | - |
| 26 | Before: visit(neighbor, edges_left - 1, cost + price) | `{"node": 0, "edges_left": 2, "cost": 0, "best": 2, "dst": 2, "graph": [[[1, 1], [2, 9]], [[2, 1]], []], "neighbor": 2, "price": 9}` | - |
| 27 | Before: if node == dst: | `{"node": 2, "edges_left": 1, "cost": 9, "best": 2, "dst": 2, "graph": [[[1, 1], [2, 9]], [[2, 1]], []]}` | - |
| 28 | Before: best = min(best, cost) | `{"node": 2, "edges_left": 1, "cost": 9, "best": 2, "dst": 2, "graph": [[[1, 1], [2, 9]], [[2, 1]], []]}` | - |
| 29 | Before: return | `{"node": 2, "edges_left": 1, "cost": 9, "best": 2, "dst": 2, "graph": [[[1, 1], [2, 9]], [[2, 1]], []]}` | - |
| 30 | Return from visit. | `{"node": 2, "edges_left": 1, "cost": 9, "best": 2, "dst": 2, "graph": [[[1, 1], [2, 9]], [[2, 1]], []]}` | - |
| 31 | Before: for neighbor, price in graph[node]: | `{"node": 0, "edges_left": 2, "cost": 0, "best": 2, "dst": 2, "graph": [[[1, 1], [2, 9]], [[2, 1]], []], "neighbor": 2, "price": 9}` | - |
| 32 | Return from visit. | `{"node": 0, "edges_left": 2, "cost": 0, "best": 2, "dst": 2, "graph": [[[1, 1], [2, 9]], [[2, 1]], []], "neighbor": 2, "price": 9}` | - |
| 33 | Before: return -1 if best == float("inf") else best | `{"n": 3, "flights": [[0, 1, 1], [1, 2, 1], [0, 2, 9]], "src": 0, "k": 1, "dst": 2, "graph": [[[1, 1], [2, 9]], [[2, 1]], []], "u": 0, "v": 2, "price": 9, "best": 2}` | - |
| 34 | Return 2. | `{"n": 3, "flights": [[0, 1, 1], [1, 2, 1], [0, 2, 9]], "src": 0, "k": 1, "dst": 2, "graph": [[[1, 1], [2, 9]], [[2, 1]], []], "u": 0, "v": 2, "price": 9, "best": 2}` | `2` |

Returned `2`, matching the notebook assertions. O(V+E+(E+1)^(K+1)) time as a loose bound; O(V+E+K) graph and recursion storage.

### Mental model

- The edge budget belongs to the state. A city-only visited flag discards feasible alternatives.
- Copying the previous layer prevents extra flights from slipping into one round.
- With K stops, perform K+1 rounds.
- Related practice: Network Delay has no edge budget, Course Schedule orders prerequisites, and Coin Change counts transitions in another state space.

## Copied distance layers

Run K+1 relaxation rounds. Each old layer describes routes using at most the previous number of edges.

```python
def cheapest_flights_layered(n: int, flights: list[list[int]], src: int, dst: int, k: int) -> int:
    distance = [float("inf")] * n
    distance[src] = 0
    for edges_used in range(k + 1):
        updated = distance.copy()  # Retain routes using fewer edges.
        for u, v, price in flights:
            updated[v] = min(updated[v], distance[u] + price)
        distance = updated  # Only now may the new distances feed another edge.
    return -1 if distance[dst] == float("inf") else distance[dst]
```

| Line / code | What it does |
|---|---|
| 1: `def cheapest_flights_layered(n: int, flights: list[list[int]], src: int, dst: int, k: int) -> int:` | Perform the named operation with the state shown in the next trace. |
| 2: `distance = [float("inf")] * n` | Perform the named operation with the state shown in the next trace. |
| 3: `distance[src] = 0` | Perform the named operation with the state shown in the next trace. |
| 4: `for edges_used in range(k + 1):` | Perform the named operation with the state shown in the next trace. |
| 5: `updated = distance.copy()  # Retain routes using fewer edges.` | Perform the named operation with the state shown in the next trace. |
| 6: `for u, v, price in flights:` | Perform the named operation with the state shown in the next trace. |
| 7: `updated[v] = min(updated[v], distance[u] + price)` | Perform the named operation with the state shown in the next trace. |
| 8: `distance = updated  # Only now may the new distances feed another edge.` | Perform the named operation with the state shown in the next trace. |
| 9: `return -1 if distance[dst] == float("inf") else distance[dst]` | Return the current result. |

### Arguments `[3, [[0, 1, 1], [1, 2, 1], [0, 2, 9]], 0, 2, 0]`

```text
Input: [3, [[0, 1, 1], [1, 2, 1], [0, 2, 9]], 0, 2, 0]
Expected output: 9
```

| Step | Action | Runtime state before operation | Output |
|---|---|---|---|
| 0 | Before: distance = [float("inf")] * n | `{"n": 3, "flights": [[0, 1, 1], [1, 2, 1], [0, 2, 9]], "src": 0, "dst": 2, "k": 0}` | - |
| 1 | Before: distance[src] = 0 | `{"n": 3, "flights": [[0, 1, 1], [1, 2, 1], [0, 2, 9]], "src": 0, "dst": 2, "k": 0, "distance": ["inf", "inf", "inf"]}` | - |
| 2 | Before: for edges_used in range(k + 1): | `{"n": 3, "flights": [[0, 1, 1], [1, 2, 1], [0, 2, 9]], "src": 0, "dst": 2, "k": 0, "distance": [0, "inf", "inf"]}` | - |
| 3 | Before: updated = distance.copy()  | `{"n": 3, "flights": [[0, 1, 1], [1, 2, 1], [0, 2, 9]], "src": 0, "dst": 2, "k": 0, "distance": [0, "inf", "inf"], "edges_used": 0}` | - |
| 4 | Before: for u, v, price in flights: | `{"n": 3, "flights": [[0, 1, 1], [1, 2, 1], [0, 2, 9]], "src": 0, "dst": 2, "k": 0, "distance": [0, "inf", "inf"], "edges_used": 0, "updated": [0, "inf", "inf"]}` | - |
| 5 | Before: updated[v] = min(updated[v], distance[u] + price) | `{"n": 3, "flights": [[0, 1, 1], [1, 2, 1], [0, 2, 9]], "src": 0, "dst": 2, "k": 0, "distance": [0, "inf", "inf"], "edges_used": 0, "updated": [0, "inf", "inf"], "u": 0, "v": 1, "price": 1}` | - |
| 6 | Before: for u, v, price in flights: | `{"n": 3, "flights": [[0, 1, 1], [1, 2, 1], [0, 2, 9]], "src": 0, "dst": 2, "k": 0, "distance": [0, "inf", "inf"], "edges_used": 0, "updated": [0, 1, "inf"], "u": 0, "v": 1, "price": 1}` | - |
| 7 | Before: updated[v] = min(updated[v], distance[u] + price) | `{"n": 3, "flights": [[0, 1, 1], [1, 2, 1], [0, 2, 9]], "src": 0, "dst": 2, "k": 0, "distance": [0, "inf", "inf"], "edges_used": 0, "updated": [0, 1, "inf"], "u": 1, "v": 2, "price": 1}` | - |
| 8 | Before: for u, v, price in flights: | `{"n": 3, "flights": [[0, 1, 1], [1, 2, 1], [0, 2, 9]], "src": 0, "dst": 2, "k": 0, "distance": [0, "inf", "inf"], "edges_used": 0, "updated": [0, 1, "inf"], "u": 1, "v": 2, "price": 1}` | - |
| 9 | Before: updated[v] = min(updated[v], distance[u] + price) | `{"n": 3, "flights": [[0, 1, 1], [1, 2, 1], [0, 2, 9]], "src": 0, "dst": 2, "k": 0, "distance": [0, "inf", "inf"], "edges_used": 0, "updated": [0, 1, "inf"], "u": 0, "v": 2, "price": 9}` | - |
| 10 | Before: for u, v, price in flights: | `{"n": 3, "flights": [[0, 1, 1], [1, 2, 1], [0, 2, 9]], "src": 0, "dst": 2, "k": 0, "distance": [0, "inf", "inf"], "edges_used": 0, "updated": [0, 1, 9], "u": 0, "v": 2, "price": 9}` | - |
| 11 | Before: distance = updated  | `{"n": 3, "flights": [[0, 1, 1], [1, 2, 1], [0, 2, 9]], "src": 0, "dst": 2, "k": 0, "distance": [0, "inf", "inf"], "edges_used": 0, "updated": [0, 1, 9], "u": 0, "v": 2, "price": 9}` | - |
| 12 | Before: for edges_used in range(k + 1): | `{"n": 3, "flights": [[0, 1, 1], [1, 2, 1], [0, 2, 9]], "src": 0, "dst": 2, "k": 0, "distance": [0, 1, 9], "edges_used": 0, "updated": [0, 1, 9], "u": 0, "v": 2, "price": 9}` | - |
| 13 | Before: return -1 if distance[dst] == float("inf") else distance[dst] | `{"n": 3, "flights": [[0, 1, 1], [1, 2, 1], [0, 2, 9]], "src": 0, "dst": 2, "k": 0, "distance": [0, 1, 9], "edges_used": 0, "updated": [0, 1, 9], "u": 0, "v": 2, "price": 9}` | - |
| 14 | Return 9. | `{"n": 3, "flights": [[0, 1, 1], [1, 2, 1], [0, 2, 9]], "src": 0, "dst": 2, "k": 0, "distance": [0, 1, 9], "edges_used": 0, "updated": [0, 1, 9], "u": 0, "v": 2, "price": 9}` | `9` |

Returned `9`, matching the notebook assertions. O((K+1)(V+E)) time; O(V) auxiliary distance storage, excluding the input.

### Arguments `[3, [[0, 1, 1], [1, 2, 1], [0, 2, 9]], 0, 2, 1]`

```text
Input: [3, [[0, 1, 1], [1, 2, 1], [0, 2, 9]], 0, 2, 1]
Expected output: 2
```

| Step | Action | Runtime state before operation | Output |
|---|---|---|---|
| 0 | Before: distance = [float("inf")] * n | `{"n": 3, "flights": [[0, 1, 1], [1, 2, 1], [0, 2, 9]], "src": 0, "dst": 2, "k": 1}` | - |
| 1 | Before: distance[src] = 0 | `{"n": 3, "flights": [[0, 1, 1], [1, 2, 1], [0, 2, 9]], "src": 0, "dst": 2, "k": 1, "distance": ["inf", "inf", "inf"]}` | - |
| 2 | Before: for edges_used in range(k + 1): | `{"n": 3, "flights": [[0, 1, 1], [1, 2, 1], [0, 2, 9]], "src": 0, "dst": 2, "k": 1, "distance": [0, "inf", "inf"]}` | - |
| 3 | Before: updated = distance.copy()  | `{"n": 3, "flights": [[0, 1, 1], [1, 2, 1], [0, 2, 9]], "src": 0, "dst": 2, "k": 1, "distance": [0, "inf", "inf"], "edges_used": 0}` | - |
| 4 | Before: for u, v, price in flights: | `{"n": 3, "flights": [[0, 1, 1], [1, 2, 1], [0, 2, 9]], "src": 0, "dst": 2, "k": 1, "distance": [0, "inf", "inf"], "edges_used": 0, "updated": [0, "inf", "inf"]}` | - |
| 5 | Before: updated[v] = min(updated[v], distance[u] + price) | `{"n": 3, "flights": [[0, 1, 1], [1, 2, 1], [0, 2, 9]], "src": 0, "dst": 2, "k": 1, "distance": [0, "inf", "inf"], "edges_used": 0, "updated": [0, "inf", "inf"], "u": 0, "v": 1, "price": 1}` | - |
| 6 | Before: for u, v, price in flights: | `{"n": 3, "flights": [[0, 1, 1], [1, 2, 1], [0, 2, 9]], "src": 0, "dst": 2, "k": 1, "distance": [0, "inf", "inf"], "edges_used": 0, "updated": [0, 1, "inf"], "u": 0, "v": 1, "price": 1}` | - |
| 7 | Before: updated[v] = min(updated[v], distance[u] + price) | `{"n": 3, "flights": [[0, 1, 1], [1, 2, 1], [0, 2, 9]], "src": 0, "dst": 2, "k": 1, "distance": [0, "inf", "inf"], "edges_used": 0, "updated": [0, 1, "inf"], "u": 1, "v": 2, "price": 1}` | - |
| 8 | Before: for u, v, price in flights: | `{"n": 3, "flights": [[0, 1, 1], [1, 2, 1], [0, 2, 9]], "src": 0, "dst": 2, "k": 1, "distance": [0, "inf", "inf"], "edges_used": 0, "updated": [0, 1, "inf"], "u": 1, "v": 2, "price": 1}` | - |
| 9 | Before: updated[v] = min(updated[v], distance[u] + price) | `{"n": 3, "flights": [[0, 1, 1], [1, 2, 1], [0, 2, 9]], "src": 0, "dst": 2, "k": 1, "distance": [0, "inf", "inf"], "edges_used": 0, "updated": [0, 1, "inf"], "u": 0, "v": 2, "price": 9}` | - |
| 10 | Before: for u, v, price in flights: | `{"n": 3, "flights": [[0, 1, 1], [1, 2, 1], [0, 2, 9]], "src": 0, "dst": 2, "k": 1, "distance": [0, "inf", "inf"], "edges_used": 0, "updated": [0, 1, 9], "u": 0, "v": 2, "price": 9}` | - |
| 11 | Before: distance = updated  | `{"n": 3, "flights": [[0, 1, 1], [1, 2, 1], [0, 2, 9]], "src": 0, "dst": 2, "k": 1, "distance": [0, "inf", "inf"], "edges_used": 0, "updated": [0, 1, 9], "u": 0, "v": 2, "price": 9}` | - |
| 12 | Before: for edges_used in range(k + 1): | `{"n": 3, "flights": [[0, 1, 1], [1, 2, 1], [0, 2, 9]], "src": 0, "dst": 2, "k": 1, "distance": [0, 1, 9], "edges_used": 0, "updated": [0, 1, 9], "u": 0, "v": 2, "price": 9}` | - |
| 13 | Before: updated = distance.copy()  | `{"n": 3, "flights": [[0, 1, 1], [1, 2, 1], [0, 2, 9]], "src": 0, "dst": 2, "k": 1, "distance": [0, 1, 9], "edges_used": 1, "updated": [0, 1, 9], "u": 0, "v": 2, "price": 9}` | - |
| 14 | Before: for u, v, price in flights: | `{"n": 3, "flights": [[0, 1, 1], [1, 2, 1], [0, 2, 9]], "src": 0, "dst": 2, "k": 1, "distance": [0, 1, 9], "edges_used": 1, "updated": [0, 1, 9], "u": 0, "v": 2, "price": 9}` | - |
| 15 | Before: updated[v] = min(updated[v], distance[u] + price) | `{"n": 3, "flights": [[0, 1, 1], [1, 2, 1], [0, 2, 9]], "src": 0, "dst": 2, "k": 1, "distance": [0, 1, 9], "edges_used": 1, "updated": [0, 1, 9], "u": 0, "v": 1, "price": 1}` | - |
| 16 | Before: for u, v, price in flights: | `{"n": 3, "flights": [[0, 1, 1], [1, 2, 1], [0, 2, 9]], "src": 0, "dst": 2, "k": 1, "distance": [0, 1, 9], "edges_used": 1, "updated": [0, 1, 9], "u": 0, "v": 1, "price": 1}` | - |
| 17 | Before: updated[v] = min(updated[v], distance[u] + price) | `{"n": 3, "flights": [[0, 1, 1], [1, 2, 1], [0, 2, 9]], "src": 0, "dst": 2, "k": 1, "distance": [0, 1, 9], "edges_used": 1, "updated": [0, 1, 9], "u": 1, "v": 2, "price": 1}` | - |
| 18 | Before: for u, v, price in flights: | `{"n": 3, "flights": [[0, 1, 1], [1, 2, 1], [0, 2, 9]], "src": 0, "dst": 2, "k": 1, "distance": [0, 1, 9], "edges_used": 1, "updated": [0, 1, 2], "u": 1, "v": 2, "price": 1}` | - |
| 19 | Before: updated[v] = min(updated[v], distance[u] + price) | `{"n": 3, "flights": [[0, 1, 1], [1, 2, 1], [0, 2, 9]], "src": 0, "dst": 2, "k": 1, "distance": [0, 1, 9], "edges_used": 1, "updated": [0, 1, 2], "u": 0, "v": 2, "price": 9}` | - |
| 20 | Before: for u, v, price in flights: | `{"n": 3, "flights": [[0, 1, 1], [1, 2, 1], [0, 2, 9]], "src": 0, "dst": 2, "k": 1, "distance": [0, 1, 9], "edges_used": 1, "updated": [0, 1, 2], "u": 0, "v": 2, "price": 9}` | - |
| 21 | Before: distance = updated  | `{"n": 3, "flights": [[0, 1, 1], [1, 2, 1], [0, 2, 9]], "src": 0, "dst": 2, "k": 1, "distance": [0, 1, 9], "edges_used": 1, "updated": [0, 1, 2], "u": 0, "v": 2, "price": 9}` | - |
| 22 | Before: for edges_used in range(k + 1): | `{"n": 3, "flights": [[0, 1, 1], [1, 2, 1], [0, 2, 9]], "src": 0, "dst": 2, "k": 1, "distance": [0, 1, 2], "edges_used": 1, "updated": [0, 1, 2], "u": 0, "v": 2, "price": 9}` | - |
| 23 | Before: return -1 if distance[dst] == float("inf") else distance[dst] | `{"n": 3, "flights": [[0, 1, 1], [1, 2, 1], [0, 2, 9]], "src": 0, "dst": 2, "k": 1, "distance": [0, 1, 2], "edges_used": 1, "updated": [0, 1, 2], "u": 0, "v": 2, "price": 9}` | - |
| 24 | Return 2. | `{"n": 3, "flights": [[0, 1, 1], [1, 2, 1], [0, 2, 9]], "src": 0, "dst": 2, "k": 1, "distance": [0, 1, 2], "edges_used": 1, "updated": [0, 1, 2], "u": 0, "v": 2, "price": 9}` | `2` |

Returned `2`, matching the notebook assertions. O((K+1)(V+E)) time; O(V) auxiliary distance storage, excluding the input.

### Mental model

- The edge budget belongs to the state. A city-only visited flag discards feasible alternatives.
- Copying the previous layer prevents extra flights from slipping into one round.
- With K stops, perform K+1 rounds.
- Related practice: Network Delay has no edge budget, Course Schedule orders prerequisites, and Coin Change counts transitions in another state space.
