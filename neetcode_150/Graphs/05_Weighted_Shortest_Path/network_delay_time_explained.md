# Network Delay Time: execution traces

[Notebook](network_delay_time.ipynb) | [Interactive walkthrough](network_delay_time.html)

Each row records state before the named line executes. A final return row records the output. These are the same snapshots used by the interactive player.

## Relax every edge in layers

Each round allows one more edge. Read from the old layer and write improved arrivals to a copy.

```python
def network_delay_bellman(times: list[list[int]], n: int, k: int) -> int:
    distance = [float("inf")] * (n + 1)
    distance[k] = 0
    for _ in range(n - 1):
        updated = distance.copy()
        for u, v, weight in times:
            updated[v] = min(updated[v], distance[u] + weight)
        distance = updated
    latest = max(distance[1:])
    return -1 if latest == float("inf") else latest
```

| Line / code | What it does |
|---|---|
| 1: `def network_delay_bellman(times: list[list[int]], n: int, k: int) -> int:` | Perform the named operation with the state shown in the next trace. |
| 2: `distance = [float("inf")] * (n + 1)` | Perform the named operation with the state shown in the next trace. |
| 3: `distance[k] = 0` | Perform the named operation with the state shown in the next trace. |
| 4: `for _ in range(n - 1):` | Perform the named operation with the state shown in the next trace. |
| 5: `updated = distance.copy()` | Perform the named operation with the state shown in the next trace. |
| 6: `for u, v, weight in times:` | Perform the named operation with the state shown in the next trace. |
| 7: `updated[v] = min(updated[v], distance[u] + weight)` | Perform the named operation with the state shown in the next trace. |
| 8: `distance = updated` | Perform the named operation with the state shown in the next trace. |
| 9: `latest = max(distance[1:])` | Perform the named operation with the state shown in the next trace. |
| 10: `return -1 if latest == float("inf") else latest` | Return the current result. |

### Arguments `[[[1, 2, 5], [1, 3, 1], [3, 2, 1]], 3, 1]`

```text
Input: [[[1, 2, 5], [1, 3, 1], [3, 2, 1]], 3, 1]
Expected output: 2
```

| Step | Action | Runtime state before operation | Output |
|---|---|---|---|
| 0 | Before: distance = [float("inf")] * (n + 1) | `{"times": [[1, 2, 5], [1, 3, 1], [3, 2, 1]], "n": 3, "k": 1}` | - |
| 1 | Before: distance[k] = 0 | `{"times": [[1, 2, 5], [1, 3, 1], [3, 2, 1]], "n": 3, "k": 1, "distance": ["inf", "inf", "inf", "inf"]}` | - |
| 2 | Before: for _ in range(n - 1): | `{"times": [[1, 2, 5], [1, 3, 1], [3, 2, 1]], "n": 3, "k": 1, "distance": ["inf", 0, "inf", "inf"]}` | - |
| 3 | Before: updated = distance.copy() | `{"times": [[1, 2, 5], [1, 3, 1], [3, 2, 1]], "n": 3, "k": 1, "distance": ["inf", 0, "inf", "inf"]}` | - |
| 4 | Before: for u, v, weight in times: | `{"times": [[1, 2, 5], [1, 3, 1], [3, 2, 1]], "n": 3, "k": 1, "distance": ["inf", 0, "inf", "inf"], "updated": ["inf", 0, "inf", "inf"]}` | - |
| 5 | Before: updated[v] = min(updated[v], distance[u] + weight) | `{"times": [[1, 2, 5], [1, 3, 1], [3, 2, 1]], "n": 3, "k": 1, "distance": ["inf", 0, "inf", "inf"], "updated": ["inf", 0, "inf", "inf"], "u": 1, "v": 2, "weight": 5}` | - |
| 6 | Before: for u, v, weight in times: | `{"times": [[1, 2, 5], [1, 3, 1], [3, 2, 1]], "n": 3, "k": 1, "distance": ["inf", 0, "inf", "inf"], "updated": ["inf", 0, 5, "inf"], "u": 1, "v": 2, "weight": 5}` | - |
| 7 | Before: updated[v] = min(updated[v], distance[u] + weight) | `{"times": [[1, 2, 5], [1, 3, 1], [3, 2, 1]], "n": 3, "k": 1, "distance": ["inf", 0, "inf", "inf"], "updated": ["inf", 0, 5, "inf"], "u": 1, "v": 3, "weight": 1}` | - |
| 8 | Before: for u, v, weight in times: | `{"times": [[1, 2, 5], [1, 3, 1], [3, 2, 1]], "n": 3, "k": 1, "distance": ["inf", 0, "inf", "inf"], "updated": ["inf", 0, 5, 1], "u": 1, "v": 3, "weight": 1}` | - |
| 9 | Before: updated[v] = min(updated[v], distance[u] + weight) | `{"times": [[1, 2, 5], [1, 3, 1], [3, 2, 1]], "n": 3, "k": 1, "distance": ["inf", 0, "inf", "inf"], "updated": ["inf", 0, 5, 1], "u": 3, "v": 2, "weight": 1}` | - |
| 10 | Before: for u, v, weight in times: | `{"times": [[1, 2, 5], [1, 3, 1], [3, 2, 1]], "n": 3, "k": 1, "distance": ["inf", 0, "inf", "inf"], "updated": ["inf", 0, 5, 1], "u": 3, "v": 2, "weight": 1}` | - |
| 11 | Before: distance = updated | `{"times": [[1, 2, 5], [1, 3, 1], [3, 2, 1]], "n": 3, "k": 1, "distance": ["inf", 0, "inf", "inf"], "updated": ["inf", 0, 5, 1], "u": 3, "v": 2, "weight": 1}` | - |
| 12 | Before: for _ in range(n - 1): | `{"times": [[1, 2, 5], [1, 3, 1], [3, 2, 1]], "n": 3, "k": 1, "distance": ["inf", 0, 5, 1], "updated": ["inf", 0, 5, 1], "u": 3, "v": 2, "weight": 1}` | - |
| 13 | Before: updated = distance.copy() | `{"times": [[1, 2, 5], [1, 3, 1], [3, 2, 1]], "n": 3, "k": 1, "distance": ["inf", 0, 5, 1], "updated": ["inf", 0, 5, 1], "u": 3, "v": 2, "weight": 1}` | - |
| 14 | Before: for u, v, weight in times: | `{"times": [[1, 2, 5], [1, 3, 1], [3, 2, 1]], "n": 3, "k": 1, "distance": ["inf", 0, 5, 1], "updated": ["inf", 0, 5, 1], "u": 3, "v": 2, "weight": 1}` | - |
| 15 | Before: updated[v] = min(updated[v], distance[u] + weight) | `{"times": [[1, 2, 5], [1, 3, 1], [3, 2, 1]], "n": 3, "k": 1, "distance": ["inf", 0, 5, 1], "updated": ["inf", 0, 5, 1], "u": 1, "v": 2, "weight": 5}` | - |
| 16 | Before: for u, v, weight in times: | `{"times": [[1, 2, 5], [1, 3, 1], [3, 2, 1]], "n": 3, "k": 1, "distance": ["inf", 0, 5, 1], "updated": ["inf", 0, 5, 1], "u": 1, "v": 2, "weight": 5}` | - |
| 17 | Before: updated[v] = min(updated[v], distance[u] + weight) | `{"times": [[1, 2, 5], [1, 3, 1], [3, 2, 1]], "n": 3, "k": 1, "distance": ["inf", 0, 5, 1], "updated": ["inf", 0, 5, 1], "u": 1, "v": 3, "weight": 1}` | - |
| 18 | Before: for u, v, weight in times: | `{"times": [[1, 2, 5], [1, 3, 1], [3, 2, 1]], "n": 3, "k": 1, "distance": ["inf", 0, 5, 1], "updated": ["inf", 0, 5, 1], "u": 1, "v": 3, "weight": 1}` | - |
| 19 | Before: updated[v] = min(updated[v], distance[u] + weight) | `{"times": [[1, 2, 5], [1, 3, 1], [3, 2, 1]], "n": 3, "k": 1, "distance": ["inf", 0, 5, 1], "updated": ["inf", 0, 5, 1], "u": 3, "v": 2, "weight": 1}` | - |
| 20 | Before: for u, v, weight in times: | `{"times": [[1, 2, 5], [1, 3, 1], [3, 2, 1]], "n": 3, "k": 1, "distance": ["inf", 0, 5, 1], "updated": ["inf", 0, 2, 1], "u": 3, "v": 2, "weight": 1}` | - |
| 21 | Before: distance = updated | `{"times": [[1, 2, 5], [1, 3, 1], [3, 2, 1]], "n": 3, "k": 1, "distance": ["inf", 0, 5, 1], "updated": ["inf", 0, 2, 1], "u": 3, "v": 2, "weight": 1}` | - |
| 22 | Before: for _ in range(n - 1): | `{"times": [[1, 2, 5], [1, 3, 1], [3, 2, 1]], "n": 3, "k": 1, "distance": ["inf", 0, 2, 1], "updated": ["inf", 0, 2, 1], "u": 3, "v": 2, "weight": 1}` | - |
| 23 | Before: latest = max(distance[1:]) | `{"times": [[1, 2, 5], [1, 3, 1], [3, 2, 1]], "n": 3, "k": 1, "distance": ["inf", 0, 2, 1], "updated": ["inf", 0, 2, 1], "u": 3, "v": 2, "weight": 1}` | - |
| 24 | Before: return -1 if latest == float("inf") else latest | `{"times": [[1, 2, 5], [1, 3, 1], [3, 2, 1]], "n": 3, "k": 1, "distance": ["inf", 0, 2, 1], "updated": ["inf", 0, 2, 1], "u": 3, "v": 2, "weight": 1, "latest": 2}` | - |
| 25 | Return 2. | `{"times": [[1, 2, 5], [1, 3, 1], [3, 2, 1]], "n": 3, "k": 1, "distance": ["inf", 0, 2, 1], "updated": ["inf", 0, 2, 1], "u": 3, "v": 2, "weight": 1, "latest": 2}` | `2` |

Returned `2`, matching the notebook assertions. O(V(V+E)) time; O(V) extra distance storage, excluding input.

### Arguments `[[[1, 2, 1]], 2, 2]`

```text
Input: [[[1, 2, 1]], 2, 2]
Expected output: -1
```

| Step | Action | Runtime state before operation | Output |
|---|---|---|---|
| 0 | Before: distance = [float("inf")] * (n + 1) | `{"times": [[1, 2, 1]], "n": 2, "k": 2}` | - |
| 1 | Before: distance[k] = 0 | `{"times": [[1, 2, 1]], "n": 2, "k": 2, "distance": ["inf", "inf", "inf"]}` | - |
| 2 | Before: for _ in range(n - 1): | `{"times": [[1, 2, 1]], "n": 2, "k": 2, "distance": ["inf", "inf", 0]}` | - |
| 3 | Before: updated = distance.copy() | `{"times": [[1, 2, 1]], "n": 2, "k": 2, "distance": ["inf", "inf", 0]}` | - |
| 4 | Before: for u, v, weight in times: | `{"times": [[1, 2, 1]], "n": 2, "k": 2, "distance": ["inf", "inf", 0], "updated": ["inf", "inf", 0]}` | - |
| 5 | Before: updated[v] = min(updated[v], distance[u] + weight) | `{"times": [[1, 2, 1]], "n": 2, "k": 2, "distance": ["inf", "inf", 0], "updated": ["inf", "inf", 0], "u": 1, "v": 2, "weight": 1}` | - |
| 6 | Before: for u, v, weight in times: | `{"times": [[1, 2, 1]], "n": 2, "k": 2, "distance": ["inf", "inf", 0], "updated": ["inf", "inf", 0], "u": 1, "v": 2, "weight": 1}` | - |
| 7 | Before: distance = updated | `{"times": [[1, 2, 1]], "n": 2, "k": 2, "distance": ["inf", "inf", 0], "updated": ["inf", "inf", 0], "u": 1, "v": 2, "weight": 1}` | - |
| 8 | Before: for _ in range(n - 1): | `{"times": [[1, 2, 1]], "n": 2, "k": 2, "distance": ["inf", "inf", 0], "updated": ["inf", "inf", 0], "u": 1, "v": 2, "weight": 1}` | - |
| 9 | Before: latest = max(distance[1:]) | `{"times": [[1, 2, 1]], "n": 2, "k": 2, "distance": ["inf", "inf", 0], "updated": ["inf", "inf", 0], "u": 1, "v": 2, "weight": 1}` | - |
| 10 | Before: return -1 if latest == float("inf") else latest | `{"times": [[1, 2, 1]], "n": 2, "k": 2, "distance": ["inf", "inf", 0], "updated": ["inf", "inf", 0], "u": 1, "v": 2, "weight": 1, "latest": "inf"}` | - |
| 11 | Return -1. | `{"times": [[1, 2, 1]], "n": 2, "k": 2, "distance": ["inf", "inf", 0], "updated": ["inf", "inf", 0], "u": 1, "v": 2, "weight": 1, "latest": "inf"}` | `-1` |

Returned `-1`, matching the notebook assertions. O(V(V+E)) time; O(V) extra distance storage, excluding input.

### Mental model

- A stale heap pop is a queued historical arrival, not a newly discovered route.
- Nonnegative weights permit Dijkstra's processing order.
- The signal answer is the maximum among shortest arrivals, not the sum of edge weights.
- Related practice: Cheapest Flights adds an edge budget, Swim uses minimax cost, and Min Cost to Connect All Points builds a spanning tree.

## Dijkstra with stale-entry checks

Pop the smallest pending arrival. Relax its outgoing edges only when the entry still matches the best known arrival.

```python
def network_delay_dijkstra(times: list[list[int]], n: int, k: int) -> int:
    import heapq
    graph = [[] for _ in range(n + 1)]
    for u, v, weight in times:
        graph[u].append((v, weight))
    distance = [float("inf")] * (n + 1)
    distance[k] = 0
    heap = [(0, k)]
    while heap:
        arrival, node = heapq.heappop(heap)
        if arrival != distance[node]:
            continue  # An improved entry has replaced this arrival.
        for neighbor, weight in graph[node]:
            candidate = arrival + weight
            if candidate < distance[neighbor]:
                distance[neighbor] = candidate
                heapq.heappush(heap, (candidate, neighbor))
    latest = max(distance[1:])
    return -1 if latest == float("inf") else latest
```

| Line / code | What it does |
|---|---|
| 1: `def network_delay_dijkstra(times: list[list[int]], n: int, k: int) -> int:` | Perform the named operation with the state shown in the next trace. |
| 2: `import heapq` | Perform the named operation with the state shown in the next trace. |
| 3: `graph = [[] for _ in range(n + 1)]` | Perform the named operation with the state shown in the next trace. |
| 4: `for u, v, weight in times:` | Perform the named operation with the state shown in the next trace. |
| 5: `graph[u].append((v, weight))` | Perform the named operation with the state shown in the next trace. |
| 6: `distance = [float("inf")] * (n + 1)` | Perform the named operation with the state shown in the next trace. |
| 7: `distance[k] = 0` | Perform the named operation with the state shown in the next trace. |
| 8: `heap = [(0, k)]` | Perform the named operation with the state shown in the next trace. |
| 9: `while heap:` | Perform the named operation with the state shown in the next trace. |
| 10: `arrival, node = heapq.heappop(heap)` | Perform the named operation with the state shown in the next trace. |
| 11: `if arrival != distance[node]:` | Perform the named operation with the state shown in the next trace. |
| 12: `continue  # An improved entry has replaced this arrival.` | Perform the named operation with the state shown in the next trace. |
| 13: `for neighbor, weight in graph[node]:` | Perform the named operation with the state shown in the next trace. |
| 14: `candidate = arrival + weight` | Perform the named operation with the state shown in the next trace. |
| 15: `if candidate < distance[neighbor]:` | Perform the named operation with the state shown in the next trace. |
| 16: `distance[neighbor] = candidate` | Perform the named operation with the state shown in the next trace. |
| 17: `heapq.heappush(heap, (candidate, neighbor))` | Perform the named operation with the state shown in the next trace. |
| 18: `latest = max(distance[1:])` | Perform the named operation with the state shown in the next trace. |
| 19: `return -1 if latest == float("inf") else latest` | Return the current result. |

### Arguments `[[[1, 2, 5], [1, 3, 1], [3, 2, 1]], 3, 1]`

```text
Input: [[[1, 2, 5], [1, 3, 1], [3, 2, 1]], 3, 1]
Expected output: 2
```

| Step | Action | Runtime state before operation | Output |
|---|---|---|---|
| 0 | Before: import heapq | `{"times": [[1, 2, 5], [1, 3, 1], [3, 2, 1]], "n": 3, "k": 1}` | - |
| 1 | Before: graph = [[] for _ in range(n + 1)] | `{"times": [[1, 2, 5], [1, 3, 1], [3, 2, 1]], "n": 3, "k": 1}` | - |
| 2 | Before: for u, v, weight in times: | `{"times": [[1, 2, 5], [1, 3, 1], [3, 2, 1]], "n": 3, "k": 1, "graph": [[], [], [], []]}` | - |
| 3 | Before: graph[u].append((v, weight)) | `{"times": [[1, 2, 5], [1, 3, 1], [3, 2, 1]], "n": 3, "k": 1, "graph": [[], [], [], []], "u": 1, "v": 2, "weight": 5}` | - |
| 4 | Before: for u, v, weight in times: | `{"times": [[1, 2, 5], [1, 3, 1], [3, 2, 1]], "n": 3, "k": 1, "graph": [[], [[2, 5]], [], []], "u": 1, "v": 2, "weight": 5}` | - |
| 5 | Before: graph[u].append((v, weight)) | `{"times": [[1, 2, 5], [1, 3, 1], [3, 2, 1]], "n": 3, "k": 1, "graph": [[], [[2, 5]], [], []], "u": 1, "v": 3, "weight": 1}` | - |
| 6 | Before: for u, v, weight in times: | `{"times": [[1, 2, 5], [1, 3, 1], [3, 2, 1]], "n": 3, "k": 1, "graph": [[], [[2, 5], [3, 1]], [], []], "u": 1, "v": 3, "weight": 1}` | - |
| 7 | Before: graph[u].append((v, weight)) | `{"times": [[1, 2, 5], [1, 3, 1], [3, 2, 1]], "n": 3, "k": 1, "graph": [[], [[2, 5], [3, 1]], [], []], "u": 3, "v": 2, "weight": 1}` | - |
| 8 | Before: for u, v, weight in times: | `{"times": [[1, 2, 5], [1, 3, 1], [3, 2, 1]], "n": 3, "k": 1, "graph": [[], [[2, 5], [3, 1]], [], [[2, 1]]], "u": 3, "v": 2, "weight": 1}` | - |
| 9 | Before: distance = [float("inf")] * (n + 1) | `{"times": [[1, 2, 5], [1, 3, 1], [3, 2, 1]], "n": 3, "k": 1, "graph": [[], [[2, 5], [3, 1]], [], [[2, 1]]], "u": 3, "v": 2, "weight": 1}` | - |
| 10 | Before: distance[k] = 0 | `{"times": [[1, 2, 5], [1, 3, 1], [3, 2, 1]], "n": 3, "k": 1, "graph": [[], [[2, 5], [3, 1]], [], [[2, 1]]], "u": 3, "v": 2, "weight": 1, "distance": ["inf", "inf", "inf", "inf"]}` | - |
| 11 | Before: heap = [(0, k)] | `{"times": [[1, 2, 5], [1, 3, 1], [3, 2, 1]], "n": 3, "k": 1, "graph": [[], [[2, 5], [3, 1]], [], [[2, 1]]], "u": 3, "v": 2, "weight": 1, "distance": ["inf", 0, "inf", "inf"]}` | - |
| 12 | Before: while heap: | `{"times": [[1, 2, 5], [1, 3, 1], [3, 2, 1]], "n": 3, "k": 1, "graph": [[], [[2, 5], [3, 1]], [], [[2, 1]]], "u": 3, "v": 2, "weight": 1, "distance": ["inf", 0, "inf", "inf"], "heap": [[0, 1]]}` | - |
| 13 | Before: arrival, node = heapq.heappop(heap) | `{"times": [[1, 2, 5], [1, 3, 1], [3, 2, 1]], "n": 3, "k": 1, "graph": [[], [[2, 5], [3, 1]], [], [[2, 1]]], "u": 3, "v": 2, "weight": 1, "distance": ["inf", 0, "inf", "inf"], "heap": [[0, 1]]}` | - |
| 14 | Before: if arrival != distance[node]: | `{"times": [[1, 2, 5], [1, 3, 1], [3, 2, 1]], "n": 3, "k": 1, "graph": [[], [[2, 5], [3, 1]], [], [[2, 1]]], "u": 3, "v": 2, "weight": 1, "distance": ["inf", 0, "inf", "inf"], "heap": [], "arrival": 0, "node": 1}` | - |
| 15 | Before: for neighbor, weight in graph[node]: | `{"times": [[1, 2, 5], [1, 3, 1], [3, 2, 1]], "n": 3, "k": 1, "graph": [[], [[2, 5], [3, 1]], [], [[2, 1]]], "u": 3, "v": 2, "weight": 1, "distance": ["inf", 0, "inf", "inf"], "heap": [], "arrival": 0, "node": 1}` | - |
| 16 | Before: candidate = arrival + weight | `{"times": [[1, 2, 5], [1, 3, 1], [3, 2, 1]], "n": 3, "k": 1, "graph": [[], [[2, 5], [3, 1]], [], [[2, 1]]], "u": 3, "v": 2, "weight": 5, "distance": ["inf", 0, "inf", "inf"], "heap": [], "arrival": 0, "node": 1, "neighbor": 2}` | - |
| 17 | Before: if candidate < distance[neighbor]: | `{"times": [[1, 2, 5], [1, 3, 1], [3, 2, 1]], "n": 3, "k": 1, "graph": [[], [[2, 5], [3, 1]], [], [[2, 1]]], "u": 3, "v": 2, "weight": 5, "distance": ["inf", 0, "inf", "inf"], "heap": [], "arrival": 0, "node": 1, "neighbor": 2, "candidate": 5}` | - |
| 18 | Before: distance[neighbor] = candidate | `{"times": [[1, 2, 5], [1, 3, 1], [3, 2, 1]], "n": 3, "k": 1, "graph": [[], [[2, 5], [3, 1]], [], [[2, 1]]], "u": 3, "v": 2, "weight": 5, "distance": ["inf", 0, "inf", "inf"], "heap": [], "arrival": 0, "node": 1, "neighbor": 2, "candidate": 5}` | - |
| 19 | Before: heapq.heappush(heap, (candidate, neighbor)) | `{"times": [[1, 2, 5], [1, 3, 1], [3, 2, 1]], "n": 3, "k": 1, "graph": [[], [[2, 5], [3, 1]], [], [[2, 1]]], "u": 3, "v": 2, "weight": 5, "distance": ["inf", 0, 5, "inf"], "heap": [], "arrival": 0, "node": 1, "neighbor": 2, "candidate": 5}` | - |
| 20 | Before: for neighbor, weight in graph[node]: | `{"times": [[1, 2, 5], [1, 3, 1], [3, 2, 1]], "n": 3, "k": 1, "graph": [[], [[2, 5], [3, 1]], [], [[2, 1]]], "u": 3, "v": 2, "weight": 5, "distance": ["inf", 0, 5, "inf"], "heap": [[5, 2]], "arrival": 0, "node": 1, "neighbor": 2, "candidate": 5}` | - |
| 21 | Before: candidate = arrival + weight | `{"times": [[1, 2, 5], [1, 3, 1], [3, 2, 1]], "n": 3, "k": 1, "graph": [[], [[2, 5], [3, 1]], [], [[2, 1]]], "u": 3, "v": 2, "weight": 1, "distance": ["inf", 0, 5, "inf"], "heap": [[5, 2]], "arrival": 0, "node": 1, "neighbor": 3, "candidate": 5}` | - |
| 22 | Before: if candidate < distance[neighbor]: | `{"times": [[1, 2, 5], [1, 3, 1], [3, 2, 1]], "n": 3, "k": 1, "graph": [[], [[2, 5], [3, 1]], [], [[2, 1]]], "u": 3, "v": 2, "weight": 1, "distance": ["inf", 0, 5, "inf"], "heap": [[5, 2]], "arrival": 0, "node": 1, "neighbor": 3, "candidate": 1}` | - |
| 23 | Before: distance[neighbor] = candidate | `{"times": [[1, 2, 5], [1, 3, 1], [3, 2, 1]], "n": 3, "k": 1, "graph": [[], [[2, 5], [3, 1]], [], [[2, 1]]], "u": 3, "v": 2, "weight": 1, "distance": ["inf", 0, 5, "inf"], "heap": [[5, 2]], "arrival": 0, "node": 1, "neighbor": 3, "candidate": 1}` | - |
| 24 | Before: heapq.heappush(heap, (candidate, neighbor)) | `{"times": [[1, 2, 5], [1, 3, 1], [3, 2, 1]], "n": 3, "k": 1, "graph": [[], [[2, 5], [3, 1]], [], [[2, 1]]], "u": 3, "v": 2, "weight": 1, "distance": ["inf", 0, 5, 1], "heap": [[5, 2]], "arrival": 0, "node": 1, "neighbor": 3, "candidate": 1}` | - |
| 25 | Before: for neighbor, weight in graph[node]: | `{"times": [[1, 2, 5], [1, 3, 1], [3, 2, 1]], "n": 3, "k": 1, "graph": [[], [[2, 5], [3, 1]], [], [[2, 1]]], "u": 3, "v": 2, "weight": 1, "distance": ["inf", 0, 5, 1], "heap": [[1, 3], [5, 2]], "arrival": 0, "node": 1, "neighbor": 3, "candidate": 1}` | - |
| 26 | Before: while heap: | `{"times": [[1, 2, 5], [1, 3, 1], [3, 2, 1]], "n": 3, "k": 1, "graph": [[], [[2, 5], [3, 1]], [], [[2, 1]]], "u": 3, "v": 2, "weight": 1, "distance": ["inf", 0, 5, 1], "heap": [[1, 3], [5, 2]], "arrival": 0, "node": 1, "neighbor": 3, "candidate": 1}` | - |
| 27 | Before: arrival, node = heapq.heappop(heap) | `{"times": [[1, 2, 5], [1, 3, 1], [3, 2, 1]], "n": 3, "k": 1, "graph": [[], [[2, 5], [3, 1]], [], [[2, 1]]], "u": 3, "v": 2, "weight": 1, "distance": ["inf", 0, 5, 1], "heap": [[1, 3], [5, 2]], "arrival": 0, "node": 1, "neighbor": 3, "candidate": 1}` | - |
| 28 | Before: if arrival != distance[node]: | `{"times": [[1, 2, 5], [1, 3, 1], [3, 2, 1]], "n": 3, "k": 1, "graph": [[], [[2, 5], [3, 1]], [], [[2, 1]]], "u": 3, "v": 2, "weight": 1, "distance": ["inf", 0, 5, 1], "heap": [[5, 2]], "arrival": 1, "node": 3, "neighbor": 3, "candidate": 1}` | - |
| 29 | Before: for neighbor, weight in graph[node]: | `{"times": [[1, 2, 5], [1, 3, 1], [3, 2, 1]], "n": 3, "k": 1, "graph": [[], [[2, 5], [3, 1]], [], [[2, 1]]], "u": 3, "v": 2, "weight": 1, "distance": ["inf", 0, 5, 1], "heap": [[5, 2]], "arrival": 1, "node": 3, "neighbor": 3, "candidate": 1}` | - |
| 30 | Before: candidate = arrival + weight | `{"times": [[1, 2, 5], [1, 3, 1], [3, 2, 1]], "n": 3, "k": 1, "graph": [[], [[2, 5], [3, 1]], [], [[2, 1]]], "u": 3, "v": 2, "weight": 1, "distance": ["inf", 0, 5, 1], "heap": [[5, 2]], "arrival": 1, "node": 3, "neighbor": 2, "candidate": 1}` | - |
| 31 | Before: if candidate < distance[neighbor]: | `{"times": [[1, 2, 5], [1, 3, 1], [3, 2, 1]], "n": 3, "k": 1, "graph": [[], [[2, 5], [3, 1]], [], [[2, 1]]], "u": 3, "v": 2, "weight": 1, "distance": ["inf", 0, 5, 1], "heap": [[5, 2]], "arrival": 1, "node": 3, "neighbor": 2, "candidate": 2}` | - |
| 32 | Before: distance[neighbor] = candidate | `{"times": [[1, 2, 5], [1, 3, 1], [3, 2, 1]], "n": 3, "k": 1, "graph": [[], [[2, 5], [3, 1]], [], [[2, 1]]], "u": 3, "v": 2, "weight": 1, "distance": ["inf", 0, 5, 1], "heap": [[5, 2]], "arrival": 1, "node": 3, "neighbor": 2, "candidate": 2}` | - |
| 33 | Before: heapq.heappush(heap, (candidate, neighbor)) | `{"times": [[1, 2, 5], [1, 3, 1], [3, 2, 1]], "n": 3, "k": 1, "graph": [[], [[2, 5], [3, 1]], [], [[2, 1]]], "u": 3, "v": 2, "weight": 1, "distance": ["inf", 0, 2, 1], "heap": [[5, 2]], "arrival": 1, "node": 3, "neighbor": 2, "candidate": 2}` | - |
| 34 | Before: for neighbor, weight in graph[node]: | `{"times": [[1, 2, 5], [1, 3, 1], [3, 2, 1]], "n": 3, "k": 1, "graph": [[], [[2, 5], [3, 1]], [], [[2, 1]]], "u": 3, "v": 2, "weight": 1, "distance": ["inf", 0, 2, 1], "heap": [[2, 2], [5, 2]], "arrival": 1, "node": 3, "neighbor": 2, "candidate": 2}` | - |
| 35 | Before: while heap: | `{"times": [[1, 2, 5], [1, 3, 1], [3, 2, 1]], "n": 3, "k": 1, "graph": [[], [[2, 5], [3, 1]], [], [[2, 1]]], "u": 3, "v": 2, "weight": 1, "distance": ["inf", 0, 2, 1], "heap": [[2, 2], [5, 2]], "arrival": 1, "node": 3, "neighbor": 2, "candidate": 2}` | - |
| 36 | Before: arrival, node = heapq.heappop(heap) | `{"times": [[1, 2, 5], [1, 3, 1], [3, 2, 1]], "n": 3, "k": 1, "graph": [[], [[2, 5], [3, 1]], [], [[2, 1]]], "u": 3, "v": 2, "weight": 1, "distance": ["inf", 0, 2, 1], "heap": [[2, 2], [5, 2]], "arrival": 1, "node": 3, "neighbor": 2, "candidate": 2}` | - |
| 37 | Before: if arrival != distance[node]: | `{"times": [[1, 2, 5], [1, 3, 1], [3, 2, 1]], "n": 3, "k": 1, "graph": [[], [[2, 5], [3, 1]], [], [[2, 1]]], "u": 3, "v": 2, "weight": 1, "distance": ["inf", 0, 2, 1], "heap": [[5, 2]], "arrival": 2, "node": 2, "neighbor": 2, "candidate": 2}` | - |
| 38 | Before: for neighbor, weight in graph[node]: | `{"times": [[1, 2, 5], [1, 3, 1], [3, 2, 1]], "n": 3, "k": 1, "graph": [[], [[2, 5], [3, 1]], [], [[2, 1]]], "u": 3, "v": 2, "weight": 1, "distance": ["inf", 0, 2, 1], "heap": [[5, 2]], "arrival": 2, "node": 2, "neighbor": 2, "candidate": 2}` | - |
| 39 | Before: while heap: | `{"times": [[1, 2, 5], [1, 3, 1], [3, 2, 1]], "n": 3, "k": 1, "graph": [[], [[2, 5], [3, 1]], [], [[2, 1]]], "u": 3, "v": 2, "weight": 1, "distance": ["inf", 0, 2, 1], "heap": [[5, 2]], "arrival": 2, "node": 2, "neighbor": 2, "candidate": 2}` | - |
| 40 | Before: arrival, node = heapq.heappop(heap) | `{"times": [[1, 2, 5], [1, 3, 1], [3, 2, 1]], "n": 3, "k": 1, "graph": [[], [[2, 5], [3, 1]], [], [[2, 1]]], "u": 3, "v": 2, "weight": 1, "distance": ["inf", 0, 2, 1], "heap": [[5, 2]], "arrival": 2, "node": 2, "neighbor": 2, "candidate": 2}` | - |
| 41 | Before: if arrival != distance[node]: | `{"times": [[1, 2, 5], [1, 3, 1], [3, 2, 1]], "n": 3, "k": 1, "graph": [[], [[2, 5], [3, 1]], [], [[2, 1]]], "u": 3, "v": 2, "weight": 1, "distance": ["inf", 0, 2, 1], "heap": [], "arrival": 5, "node": 2, "neighbor": 2, "candidate": 2}` | - |
| 42 | Before: continue  | `{"times": [[1, 2, 5], [1, 3, 1], [3, 2, 1]], "n": 3, "k": 1, "graph": [[], [[2, 5], [3, 1]], [], [[2, 1]]], "u": 3, "v": 2, "weight": 1, "distance": ["inf", 0, 2, 1], "heap": [], "arrival": 5, "node": 2, "neighbor": 2, "candidate": 2}` | - |
| 43 | Before: while heap: | `{"times": [[1, 2, 5], [1, 3, 1], [3, 2, 1]], "n": 3, "k": 1, "graph": [[], [[2, 5], [3, 1]], [], [[2, 1]]], "u": 3, "v": 2, "weight": 1, "distance": ["inf", 0, 2, 1], "heap": [], "arrival": 5, "node": 2, "neighbor": 2, "candidate": 2}` | - |
| 44 | Before: latest = max(distance[1:]) | `{"times": [[1, 2, 5], [1, 3, 1], [3, 2, 1]], "n": 3, "k": 1, "graph": [[], [[2, 5], [3, 1]], [], [[2, 1]]], "u": 3, "v": 2, "weight": 1, "distance": ["inf", 0, 2, 1], "heap": [], "arrival": 5, "node": 2, "neighbor": 2, "candidate": 2}` | - |
| 45 | Before: return -1 if latest == float("inf") else latest | `{"times": [[1, 2, 5], [1, 3, 1], [3, 2, 1]], "n": 3, "k": 1, "graph": [[], [[2, 5], [3, 1]], [], [[2, 1]]], "u": 3, "v": 2, "weight": 1, "distance": ["inf", 0, 2, 1], "heap": [], "arrival": 5, "node": 2, "neighbor": 2, "candidate": 2, "latest": 2}` | - |
| 46 | Return 2. | `{"times": [[1, 2, 5], [1, 3, 1], [3, 2, 1]], "n": 3, "k": 1, "graph": [[], [[2, 5], [3, 1]], [], [[2, 1]]], "u": 3, "v": 2, "weight": 1, "distance": ["inf", 0, 2, 1], "heap": [], "arrival": 5, "node": 2, "neighbor": 2, "candidate": 2, "latest": 2}` | `2` |

Returned `2`, matching the notebook assertions. O((V+E) log(V+E)) time; O(V+E) auxiliary graph, heap, and distance storage.

### Arguments `[[[1, 2, 1]], 2, 2]`

```text
Input: [[[1, 2, 1]], 2, 2]
Expected output: -1
```

| Step | Action | Runtime state before operation | Output |
|---|---|---|---|
| 0 | Before: import heapq | `{"times": [[1, 2, 1]], "n": 2, "k": 2}` | - |
| 1 | Before: graph = [[] for _ in range(n + 1)] | `{"times": [[1, 2, 1]], "n": 2, "k": 2}` | - |
| 2 | Before: for u, v, weight in times: | `{"times": [[1, 2, 1]], "n": 2, "k": 2, "graph": [[], [], []]}` | - |
| 3 | Before: graph[u].append((v, weight)) | `{"times": [[1, 2, 1]], "n": 2, "k": 2, "graph": [[], [], []], "u": 1, "v": 2, "weight": 1}` | - |
| 4 | Before: for u, v, weight in times: | `{"times": [[1, 2, 1]], "n": 2, "k": 2, "graph": [[], [[2, 1]], []], "u": 1, "v": 2, "weight": 1}` | - |
| 5 | Before: distance = [float("inf")] * (n + 1) | `{"times": [[1, 2, 1]], "n": 2, "k": 2, "graph": [[], [[2, 1]], []], "u": 1, "v": 2, "weight": 1}` | - |
| 6 | Before: distance[k] = 0 | `{"times": [[1, 2, 1]], "n": 2, "k": 2, "graph": [[], [[2, 1]], []], "u": 1, "v": 2, "weight": 1, "distance": ["inf", "inf", "inf"]}` | - |
| 7 | Before: heap = [(0, k)] | `{"times": [[1, 2, 1]], "n": 2, "k": 2, "graph": [[], [[2, 1]], []], "u": 1, "v": 2, "weight": 1, "distance": ["inf", "inf", 0]}` | - |
| 8 | Before: while heap: | `{"times": [[1, 2, 1]], "n": 2, "k": 2, "graph": [[], [[2, 1]], []], "u": 1, "v": 2, "weight": 1, "distance": ["inf", "inf", 0], "heap": [[0, 2]]}` | - |
| 9 | Before: arrival, node = heapq.heappop(heap) | `{"times": [[1, 2, 1]], "n": 2, "k": 2, "graph": [[], [[2, 1]], []], "u": 1, "v": 2, "weight": 1, "distance": ["inf", "inf", 0], "heap": [[0, 2]]}` | - |
| 10 | Before: if arrival != distance[node]: | `{"times": [[1, 2, 1]], "n": 2, "k": 2, "graph": [[], [[2, 1]], []], "u": 1, "v": 2, "weight": 1, "distance": ["inf", "inf", 0], "heap": [], "arrival": 0, "node": 2}` | - |
| 11 | Before: for neighbor, weight in graph[node]: | `{"times": [[1, 2, 1]], "n": 2, "k": 2, "graph": [[], [[2, 1]], []], "u": 1, "v": 2, "weight": 1, "distance": ["inf", "inf", 0], "heap": [], "arrival": 0, "node": 2}` | - |
| 12 | Before: while heap: | `{"times": [[1, 2, 1]], "n": 2, "k": 2, "graph": [[], [[2, 1]], []], "u": 1, "v": 2, "weight": 1, "distance": ["inf", "inf", 0], "heap": [], "arrival": 0, "node": 2}` | - |
| 13 | Before: latest = max(distance[1:]) | `{"times": [[1, 2, 1]], "n": 2, "k": 2, "graph": [[], [[2, 1]], []], "u": 1, "v": 2, "weight": 1, "distance": ["inf", "inf", 0], "heap": [], "arrival": 0, "node": 2}` | - |
| 14 | Before: return -1 if latest == float("inf") else latest | `{"times": [[1, 2, 1]], "n": 2, "k": 2, "graph": [[], [[2, 1]], []], "u": 1, "v": 2, "weight": 1, "distance": ["inf", "inf", 0], "heap": [], "arrival": 0, "node": 2, "latest": "inf"}` | - |
| 15 | Return -1. | `{"times": [[1, 2, 1]], "n": 2, "k": 2, "graph": [[], [[2, 1]], []], "u": 1, "v": 2, "weight": 1, "distance": ["inf", "inf", 0], "heap": [], "arrival": 0, "node": 2, "latest": "inf"}` | `-1` |

Returned `-1`, matching the notebook assertions. O((V+E) log(V+E)) time; O(V+E) auxiliary graph, heap, and distance storage.

### Mental model

- A stale heap pop is a queued historical arrival, not a newly discovered route.
- Nonnegative weights permit Dijkstra's processing order.
- The signal answer is the maximum among shortest arrivals, not the sum of edge weights.
- Related practice: Cheapest Flights adds an edge budget, Swim uses minimax cost, and Min Cost to Connect All Points builds a spanning tree.
