# Redundant Connection: execution traces

[Notebook](redundant_connection.ipynb) | [Walkthrough](redundant_connection.html)

Snapshots below record the state before each named state-changing Python line. Unchanged loop guards and failed neighbor probes are omitted. Every push, pop, enqueue, visited update, and output update is retained. The final row records the return value.

Disjoint sets remember connectivity rather than a path. Equal roots before union mean the new edge is redundant. A directed graph needs different reasoning.

## Search before adding each edge

Search the accepted graph for a path between the next edge's endpoints. A path means this edge closes a cycle.

```python
def redundant_search(edges: list[list[int]]) -> list[int]:
    graph = [[] for _ in range(len(edges) + 1)]
    for u, v in edges:
        stack = [u]
        seen = {u}
        while stack:
            node = stack.pop()
            if node == v:
                return [u, v]  # This edge closes an existing path into a cycle.
            for neighbor in graph[node]:
                if neighbor not in seen:
                    seen.add(neighbor)
                    stack.append(neighbor)
        graph[u].append(v)
        graph[v].append(u)
    return []
```

| Line / code | What it does |
|---|---|
| 1: `def redundant_search(edges: list[list[int]]) -> list[int]:` | Update the named runtime state; its values appear in the trace below. |
| 2: `graph = [[] for _ in range(len(edges) + 1)]` | Update the named runtime state; its values appear in the trace below. |
| 3: `for u, v in edges:` | Check the next traversal condition. |
| 4: `stack = [u]` | Update the named runtime state; its values appear in the trace below. |
| 5: `seen = {u}` | Update the named runtime state; its values appear in the trace below. |
| 6: `while stack:` | Check the next traversal condition. |
| 7: `node = stack.pop()` | Update the named runtime state; its values appear in the trace below. |
| 8: `if node == v:` | Check the next traversal condition. |
| 9: `return [u, v]  # This edge closes an existing path into a cycle.` | Return the result for this component or traversal. |
| 10: `for neighbor in graph[node]:` | Check the next traversal condition. |
| 11: `if neighbor not in seen:` | Check the next traversal condition. |
| 12: `seen.add(neighbor)` | Update the named runtime state; its values appear in the trace below. |
| 13: `stack.append(neighbor)` | Update the named runtime state; its values appear in the trace below. |
| 14: `graph[u].append(v)` | Update the named runtime state; its values appear in the trace below. |
| 15: `graph[v].append(u)` | Update the named runtime state; its values appear in the trace below. |
| 16: `return []` | Return the result for this component or traversal. |

### Arguments `[[[1, 2], [1, 3], [2, 3]]]`

| Step | Next operation | Runtime state | Output |
|---|---|---|---|
| 0 | `Before: graph = [[] for _ in range(len(edges) + 1)]` | `{"edges": [[1, 2], [1, 3], [2, 3]]}` | - |
| 1 | `Before: stack = [u]` | `{"edges": [[1, 2], [1, 3], [2, 3]], "graph": [[], [], [], []], "u": 1, "v": 2}` | - |
| 2 | `Before: seen = {u}` | `{"edges": [[1, 2], [1, 3], [2, 3]], "graph": [[], [], [], []], "u": 1, "v": 2, "stack": [1]}` | - |
| 3 | `Before: node = stack.pop()` | `{"edges": [[1, 2], [1, 3], [2, 3]], "graph": [[], [], [], []], "u": 1, "v": 2, "stack": [1], "seen": [1]}` | - |
| 4 | `Before: graph[u].append(v)` | `{"edges": [[1, 2], [1, 3], [2, 3]], "graph": [[], [], [], []], "u": 1, "v": 2, "stack": [], "seen": [1], "node": 1}` | - |
| 5 | `Before: graph[v].append(u)` | `{"edges": [[1, 2], [1, 3], [2, 3]], "graph": [[], [2], [], []], "u": 1, "v": 2, "stack": [], "seen": [1], "node": 1}` | - |
| 6 | `Before: stack = [u]` | `{"edges": [[1, 2], [1, 3], [2, 3]], "graph": [[], [2], [1], []], "u": 1, "v": 3, "stack": [], "seen": [1], "node": 1}` | - |
| 7 | `Before: seen = {u}` | `{"edges": [[1, 2], [1, 3], [2, 3]], "graph": [[], [2], [1], []], "u": 1, "v": 3, "stack": [1], "seen": [1], "node": 1}` | - |
| 8 | `Before: node = stack.pop()` | `{"edges": [[1, 2], [1, 3], [2, 3]], "graph": [[], [2], [1], []], "u": 1, "v": 3, "stack": [1], "seen": [1], "node": 1}` | - |
| 9 | `Before: seen.add(neighbor)` | `{"edges": [[1, 2], [1, 3], [2, 3]], "graph": [[], [2], [1], []], "u": 1, "v": 3, "stack": [], "seen": [1], "node": 1, "neighbor": 2}` | - |
| 10 | `Before: stack.append(neighbor)` | `{"edges": [[1, 2], [1, 3], [2, 3]], "graph": [[], [2], [1], []], "u": 1, "v": 3, "stack": [], "seen": [1, 2], "node": 1, "neighbor": 2}` | - |
| 11 | `Before: node = stack.pop()` | `{"edges": [[1, 2], [1, 3], [2, 3]], "graph": [[], [2], [1], []], "u": 1, "v": 3, "stack": [2], "seen": [1, 2], "node": 1, "neighbor": 2}` | - |
| 12 | `Before: graph[u].append(v)` | `{"edges": [[1, 2], [1, 3], [2, 3]], "graph": [[], [2], [1], []], "u": 1, "v": 3, "stack": [], "seen": [1, 2], "node": 2, "neighbor": 1}` | - |
| 13 | `Before: graph[v].append(u)` | `{"edges": [[1, 2], [1, 3], [2, 3]], "graph": [[], [2, 3], [1], []], "u": 1, "v": 3, "stack": [], "seen": [1, 2], "node": 2, "neighbor": 1}` | - |
| 14 | `Before: stack = [u]` | `{"edges": [[1, 2], [1, 3], [2, 3]], "graph": [[], [2, 3], [1], [1]], "u": 2, "v": 3, "stack": [], "seen": [1, 2], "node": 2, "neighbor": 1}` | - |
| 15 | `Before: seen = {u}` | `{"edges": [[1, 2], [1, 3], [2, 3]], "graph": [[], [2, 3], [1], [1]], "u": 2, "v": 3, "stack": [2], "seen": [1, 2], "node": 2, "neighbor": 1}` | - |
| 16 | `Before: node = stack.pop()` | `{"edges": [[1, 2], [1, 3], [2, 3]], "graph": [[], [2, 3], [1], [1]], "u": 2, "v": 3, "stack": [2], "seen": [2], "node": 2, "neighbor": 1}` | - |
| 17 | `Before: seen.add(neighbor)` | `{"edges": [[1, 2], [1, 3], [2, 3]], "graph": [[], [2, 3], [1], [1]], "u": 2, "v": 3, "stack": [], "seen": [2], "node": 2, "neighbor": 1}` | - |
| 18 | `Before: stack.append(neighbor)` | `{"edges": [[1, 2], [1, 3], [2, 3]], "graph": [[], [2, 3], [1], [1]], "u": 2, "v": 3, "stack": [], "seen": [1, 2], "node": 2, "neighbor": 1}` | - |
| 19 | `Before: node = stack.pop()` | `{"edges": [[1, 2], [1, 3], [2, 3]], "graph": [[], [2, 3], [1], [1]], "u": 2, "v": 3, "stack": [1], "seen": [1, 2], "node": 2, "neighbor": 1}` | - |
| 20 | `Before: seen.add(neighbor)` | `{"edges": [[1, 2], [1, 3], [2, 3]], "graph": [[], [2, 3], [1], [1]], "u": 2, "v": 3, "stack": [], "seen": [1, 2], "node": 1, "neighbor": 3}` | - |
| 21 | `Before: stack.append(neighbor)` | `{"edges": [[1, 2], [1, 3], [2, 3]], "graph": [[], [2, 3], [1], [1]], "u": 2, "v": 3, "stack": [], "seen": [1, 2, 3], "node": 1, "neighbor": 3}` | - |
| 22 | `Before: node = stack.pop()` | `{"edges": [[1, 2], [1, 3], [2, 3]], "graph": [[], [2, 3], [1], [1]], "u": 2, "v": 3, "stack": [3], "seen": [1, 2, 3], "node": 1, "neighbor": 3}` | - |
| 23 | `Before: return [u, v]` | `{"edges": [[1, 2], [1, 3], [2, 3]], "graph": [[], [2, 3], [1], [1]], "u": 2, "v": 3, "stack": [], "seen": [1, 2, 3], "node": 3, "neighbor": 3}` | - |
| 24 | `Return [2, 3].` | `{"edges": [[1, 2], [1, 3], [2, 3]], "graph": [[], [2, 3], [1], [1]], "u": 2, "v": 3, "stack": [], "seen": [1, 2, 3], "node": 3, "neighbor": 3}` | `[2, 3]` |

Returned `[2, 3]`, matching the notebook example. O(E(V + E)) worst-case time and O(V + E) auxiliary space.

### Arguments `[[[1, 2], [2, 3], [3, 4], [1, 4], [1, 5]]]`

| Step | Next operation | Runtime state | Output |
|---|---|---|---|
| 0 | `Before: graph = [[] for _ in range(len(edges) + 1)]` | `{"edges": [[1, 2], [2, 3], [3, 4], [1, 4], [1, 5]]}` | - |
| 1 | `Before: stack = [u]` | `{"edges": [[1, 2], [2, 3], [3, 4], [1, 4], [1, 5]], "graph": [[], [], [], [], [], []], "u": 1, "v": 2}` | - |
| 2 | `Before: seen = {u}` | `{"edges": [[1, 2], [2, 3], [3, 4], [1, 4], [1, 5]], "graph": [[], [], [], [], [], []], "u": 1, "v": 2, "stack": [1]}` | - |
| 3 | `Before: node = stack.pop()` | `{"edges": [[1, 2], [2, 3], [3, 4], [1, 4], [1, 5]], "graph": [[], [], [], [], [], []], "u": 1, "v": 2, "stack": [1], "seen": [1]}` | - |
| 4 | `Before: graph[u].append(v)` | `{"edges": [[1, 2], [2, 3], [3, 4], [1, 4], [1, 5]], "graph": [[], [], [], [], [], []], "u": 1, "v": 2, "stack": [], "seen": [1], "node": 1}` | - |
| 5 | `Before: graph[v].append(u)` | `{"edges": [[1, 2], [2, 3], [3, 4], [1, 4], [1, 5]], "graph": [[], [2], [], [], [], []], "u": 1, "v": 2, "stack": [], "seen": [1], "node": 1}` | - |
| 6 | `Before: stack = [u]` | `{"edges": [[1, 2], [2, 3], [3, 4], [1, 4], [1, 5]], "graph": [[], [2], [1], [], [], []], "u": 2, "v": 3, "stack": [], "seen": [1], "node": 1}` | - |
| 7 | `Before: seen = {u}` | `{"edges": [[1, 2], [2, 3], [3, 4], [1, 4], [1, 5]], "graph": [[], [2], [1], [], [], []], "u": 2, "v": 3, "stack": [2], "seen": [1], "node": 1}` | - |
| 8 | `Before: node = stack.pop()` | `{"edges": [[1, 2], [2, 3], [3, 4], [1, 4], [1, 5]], "graph": [[], [2], [1], [], [], []], "u": 2, "v": 3, "stack": [2], "seen": [2], "node": 1}` | - |
| 9 | `Before: seen.add(neighbor)` | `{"edges": [[1, 2], [2, 3], [3, 4], [1, 4], [1, 5]], "graph": [[], [2], [1], [], [], []], "u": 2, "v": 3, "stack": [], "seen": [2], "node": 2, "neighbor": 1}` | - |
| 10 | `Before: stack.append(neighbor)` | `{"edges": [[1, 2], [2, 3], [3, 4], [1, 4], [1, 5]], "graph": [[], [2], [1], [], [], []], "u": 2, "v": 3, "stack": [], "seen": [1, 2], "node": 2, "neighbor": 1}` | - |
| 11 | `Before: node = stack.pop()` | `{"edges": [[1, 2], [2, 3], [3, 4], [1, 4], [1, 5]], "graph": [[], [2], [1], [], [], []], "u": 2, "v": 3, "stack": [1], "seen": [1, 2], "node": 2, "neighbor": 1}` | - |
| 12 | `Before: graph[u].append(v)` | `{"edges": [[1, 2], [2, 3], [3, 4], [1, 4], [1, 5]], "graph": [[], [2], [1], [], [], []], "u": 2, "v": 3, "stack": [], "seen": [1, 2], "node": 1, "neighbor": 2}` | - |
| 13 | `Before: graph[v].append(u)` | `{"edges": [[1, 2], [2, 3], [3, 4], [1, 4], [1, 5]], "graph": [[], [2], [1, 3], [], [], []], "u": 2, "v": 3, "stack": [], "seen": [1, 2], "node": 1, "neighbor": 2}` | - |
| 14 | `Before: stack = [u]` | `{"edges": [[1, 2], [2, 3], [3, 4], [1, 4], [1, 5]], "graph": [[], [2], [1, 3], [2], [], []], "u": 3, "v": 4, "stack": [], "seen": [1, 2], "node": 1, "neighbor": 2}` | - |
| 15 | `Before: seen = {u}` | `{"edges": [[1, 2], [2, 3], [3, 4], [1, 4], [1, 5]], "graph": [[], [2], [1, 3], [2], [], []], "u": 3, "v": 4, "stack": [3], "seen": [1, 2], "node": 1, "neighbor": 2}` | - |
| 16 | `Before: node = stack.pop()` | `{"edges": [[1, 2], [2, 3], [3, 4], [1, 4], [1, 5]], "graph": [[], [2], [1, 3], [2], [], []], "u": 3, "v": 4, "stack": [3], "seen": [3], "node": 1, "neighbor": 2}` | - |
| 17 | `Before: seen.add(neighbor)` | `{"edges": [[1, 2], [2, 3], [3, 4], [1, 4], [1, 5]], "graph": [[], [2], [1, 3], [2], [], []], "u": 3, "v": 4, "stack": [], "seen": [3], "node": 3, "neighbor": 2}` | - |
| 18 | `Before: stack.append(neighbor)` | `{"edges": [[1, 2], [2, 3], [3, 4], [1, 4], [1, 5]], "graph": [[], [2], [1, 3], [2], [], []], "u": 3, "v": 4, "stack": [], "seen": [2, 3], "node": 3, "neighbor": 2}` | - |
| 19 | `Before: node = stack.pop()` | `{"edges": [[1, 2], [2, 3], [3, 4], [1, 4], [1, 5]], "graph": [[], [2], [1, 3], [2], [], []], "u": 3, "v": 4, "stack": [2], "seen": [2, 3], "node": 3, "neighbor": 2}` | - |
| 20 | `Before: seen.add(neighbor)` | `{"edges": [[1, 2], [2, 3], [3, 4], [1, 4], [1, 5]], "graph": [[], [2], [1, 3], [2], [], []], "u": 3, "v": 4, "stack": [], "seen": [2, 3], "node": 2, "neighbor": 1}` | - |
| 21 | `Before: stack.append(neighbor)` | `{"edges": [[1, 2], [2, 3], [3, 4], [1, 4], [1, 5]], "graph": [[], [2], [1, 3], [2], [], []], "u": 3, "v": 4, "stack": [], "seen": [1, 2, 3], "node": 2, "neighbor": 1}` | - |
| 22 | `Before: node = stack.pop()` | `{"edges": [[1, 2], [2, 3], [3, 4], [1, 4], [1, 5]], "graph": [[], [2], [1, 3], [2], [], []], "u": 3, "v": 4, "stack": [1], "seen": [1, 2, 3], "node": 2, "neighbor": 3}` | - |
| 23 | `Before: graph[u].append(v)` | `{"edges": [[1, 2], [2, 3], [3, 4], [1, 4], [1, 5]], "graph": [[], [2], [1, 3], [2], [], []], "u": 3, "v": 4, "stack": [], "seen": [1, 2, 3], "node": 1, "neighbor": 2}` | - |
| 24 | `Before: graph[v].append(u)` | `{"edges": [[1, 2], [2, 3], [3, 4], [1, 4], [1, 5]], "graph": [[], [2], [1, 3], [2, 4], [], []], "u": 3, "v": 4, "stack": [], "seen": [1, 2, 3], "node": 1, "neighbor": 2}` | - |
| 25 | `Before: stack = [u]` | `{"edges": [[1, 2], [2, 3], [3, 4], [1, 4], [1, 5]], "graph": [[], [2], [1, 3], [2, 4], [3], []], "u": 1, "v": 4, "stack": [], "seen": [1, 2, 3], "node": 1, "neighbor": 2}` | - |
| 26 | `Before: seen = {u}` | `{"edges": [[1, 2], [2, 3], [3, 4], [1, 4], [1, 5]], "graph": [[], [2], [1, 3], [2, 4], [3], []], "u": 1, "v": 4, "stack": [1], "seen": [1, 2, 3], "node": 1, "neighbor": 2}` | - |
| 27 | `Before: node = stack.pop()` | `{"edges": [[1, 2], [2, 3], [3, 4], [1, 4], [1, 5]], "graph": [[], [2], [1, 3], [2, 4], [3], []], "u": 1, "v": 4, "stack": [1], "seen": [1], "node": 1, "neighbor": 2}` | - |
| 28 | `Before: seen.add(neighbor)` | `{"edges": [[1, 2], [2, 3], [3, 4], [1, 4], [1, 5]], "graph": [[], [2], [1, 3], [2, 4], [3], []], "u": 1, "v": 4, "stack": [], "seen": [1], "node": 1, "neighbor": 2}` | - |
| 29 | `Before: stack.append(neighbor)` | `{"edges": [[1, 2], [2, 3], [3, 4], [1, 4], [1, 5]], "graph": [[], [2], [1, 3], [2, 4], [3], []], "u": 1, "v": 4, "stack": [], "seen": [1, 2], "node": 1, "neighbor": 2}` | - |
| 30 | `Before: node = stack.pop()` | `{"edges": [[1, 2], [2, 3], [3, 4], [1, 4], [1, 5]], "graph": [[], [2], [1, 3], [2, 4], [3], []], "u": 1, "v": 4, "stack": [2], "seen": [1, 2], "node": 1, "neighbor": 2}` | - |
| 31 | `Before: seen.add(neighbor)` | `{"edges": [[1, 2], [2, 3], [3, 4], [1, 4], [1, 5]], "graph": [[], [2], [1, 3], [2, 4], [3], []], "u": 1, "v": 4, "stack": [], "seen": [1, 2], "node": 2, "neighbor": 3}` | - |
| 32 | `Before: stack.append(neighbor)` | `{"edges": [[1, 2], [2, 3], [3, 4], [1, 4], [1, 5]], "graph": [[], [2], [1, 3], [2, 4], [3], []], "u": 1, "v": 4, "stack": [], "seen": [1, 2, 3], "node": 2, "neighbor": 3}` | - |
| 33 | `Before: node = stack.pop()` | `{"edges": [[1, 2], [2, 3], [3, 4], [1, 4], [1, 5]], "graph": [[], [2], [1, 3], [2, 4], [3], []], "u": 1, "v": 4, "stack": [3], "seen": [1, 2, 3], "node": 2, "neighbor": 3}` | - |
| 34 | `Before: seen.add(neighbor)` | `{"edges": [[1, 2], [2, 3], [3, 4], [1, 4], [1, 5]], "graph": [[], [2], [1, 3], [2, 4], [3], []], "u": 1, "v": 4, "stack": [], "seen": [1, 2, 3], "node": 3, "neighbor": 4}` | - |
| 35 | `Before: stack.append(neighbor)` | `{"edges": [[1, 2], [2, 3], [3, 4], [1, 4], [1, 5]], "graph": [[], [2], [1, 3], [2, 4], [3], []], "u": 1, "v": 4, "stack": [], "seen": [1, 2, 3, 4], "node": 3, "neighbor": 4}` | - |
| 36 | `Before: node = stack.pop()` | `{"edges": [[1, 2], [2, 3], [3, 4], [1, 4], [1, 5]], "graph": [[], [2], [1, 3], [2, 4], [3], []], "u": 1, "v": 4, "stack": [4], "seen": [1, 2, 3, 4], "node": 3, "neighbor": 4}` | - |
| 37 | `Before: return [u, v]` | `{"edges": [[1, 2], [2, 3], [3, 4], [1, 4], [1, 5]], "graph": [[], [2], [1, 3], [2, 4], [3], []], "u": 1, "v": 4, "stack": [], "seen": [1, 2, 3, 4], "node": 4, "neighbor": 4}` | - |
| 38 | `Return [1, 4].` | `{"edges": [[1, 2], [2, 3], [3, 4], [1, 4], [1, 5]], "graph": [[], [2], [1, 3], [2, 4], [3], []], "u": 1, "v": 4, "stack": [], "seen": [1, 2, 3, 4], "node": 4, "neighbor": 4}` | `[1, 4]` |

Returned `[1, 4]`, matching the notebook example. O(E(V + E)) worst-case time and O(V + E) auxiliary space.

### Mental model

- Disjoint sets remember connectivity rather than a path. Equal roots before union mean the new edge is redundant. A directed graph needs different reasoning.
- Search the accepted graph for a path between the next edge's endpoints. A path means this edge closes a cycle.
- O(E(V + E)) worst-case time and O(V + E) auxiliary space.

## Disjoint-set union

Track a component root for every node. Find roots with path halving, then merge smaller components into larger ones. Equal roots identify the redundant edge.

```python
def redundant_dsu(edges: list[list[int]]) -> list[int]:
    parent = list(range(len(edges) + 1))
    size = [1] * len(parent)
    for u, v in edges:
        a, b = u, v
        while a != parent[a]:
            parent[a] = parent[parent[a]]  # Path halving shortens future root searches.
            a = parent[a]
        while b != parent[b]:
            parent[b] = parent[parent[b]]
            b = parent[b]
        if a == b:
            return [u, v]
        if size[a] < size[b]:
            a, b = b, a
        parent[b] = a  # Attach the smaller component under the larger root.
        size[a] += size[b]
    return []
```

| Line / code | What it does |
|---|---|
| 1: `def redundant_dsu(edges: list[list[int]]) -> list[int]:` | Update the named runtime state; its values appear in the trace below. |
| 2: `parent = list(range(len(edges) + 1))` | Update the named runtime state; its values appear in the trace below. |
| 3: `size = [1] * len(parent)` | Update the named runtime state; its values appear in the trace below. |
| 4: `for u, v in edges:` | Check the next traversal condition. |
| 5: `a, b = u, v` | Update the named runtime state; its values appear in the trace below. |
| 6: `while a != parent[a]:` | Check the next traversal condition. |
| 7: `parent[a] = parent[parent[a]]  # Path halving shortens future root searches.` | Update the named runtime state; its values appear in the trace below. |
| 8: `a = parent[a]` | Update the named runtime state; its values appear in the trace below. |
| 9: `while b != parent[b]:` | Check the next traversal condition. |
| 10: `parent[b] = parent[parent[b]]` | Update the named runtime state; its values appear in the trace below. |
| 11: `b = parent[b]` | Update the named runtime state; its values appear in the trace below. |
| 12: `if a == b:` | Check the next traversal condition. |
| 13: `return [u, v]` | Return the result for this component or traversal. |
| 14: `if size[a] < size[b]:` | Check the next traversal condition. |
| 15: `a, b = b, a` | Update the named runtime state; its values appear in the trace below. |
| 16: `parent[b] = a  # Attach the smaller component under the larger root.` | Update the named runtime state; its values appear in the trace below. |
| 17: `size[a] += size[b]` | Update the named runtime state; its values appear in the trace below. |
| 18: `return []` | Return the result for this component or traversal. |

### Arguments `[[[1, 2], [1, 3], [2, 3]]]`

| Step | Next operation | Runtime state | Output |
|---|---|---|---|
| 0 | `Before: parent = list(range(len(edges) + 1))` | `{"edges": [[1, 2], [1, 3], [2, 3]]}` | - |
| 1 | `Before: size = [1] * len(parent)` | `{"edges": [[1, 2], [1, 3], [2, 3]], "parent": [0, 1, 2, 3]}` | - |
| 2 | `Before: a, b = u, v` | `{"edges": [[1, 2], [1, 3], [2, 3]], "parent": [0, 1, 2, 3], "size": [1, 1, 1, 1], "u": 1, "v": 2}` | - |
| 3 | `Before: parent[b] = a` | `{"edges": [[1, 2], [1, 3], [2, 3]], "parent": [0, 1, 2, 3], "size": [1, 1, 1, 1], "u": 1, "v": 2, "a": 1, "b": 2}` | - |
| 4 | `Before: size[a] += size[b]` | `{"edges": [[1, 2], [1, 3], [2, 3]], "parent": [0, 1, 1, 3], "size": [1, 1, 1, 1], "u": 1, "v": 2, "a": 1, "b": 2}` | - |
| 5 | `Before: a, b = u, v` | `{"edges": [[1, 2], [1, 3], [2, 3]], "parent": [0, 1, 1, 3], "size": [1, 2, 1, 1], "u": 1, "v": 3, "a": 1, "b": 2}` | - |
| 6 | `Before: parent[b] = a` | `{"edges": [[1, 2], [1, 3], [2, 3]], "parent": [0, 1, 1, 3], "size": [1, 2, 1, 1], "u": 1, "v": 3, "a": 1, "b": 3}` | - |
| 7 | `Before: size[a] += size[b]` | `{"edges": [[1, 2], [1, 3], [2, 3]], "parent": [0, 1, 1, 1], "size": [1, 2, 1, 1], "u": 1, "v": 3, "a": 1, "b": 3}` | - |
| 8 | `Before: a, b = u, v` | `{"edges": [[1, 2], [1, 3], [2, 3]], "parent": [0, 1, 1, 1], "size": [1, 3, 1, 1], "u": 2, "v": 3, "a": 1, "b": 3}` | - |
| 9 | `Before: parent[a] = parent[parent[a]]` | `{"edges": [[1, 2], [1, 3], [2, 3]], "parent": [0, 1, 1, 1], "size": [1, 3, 1, 1], "u": 2, "v": 3, "a": 2, "b": 3}` | - |
| 10 | `Before: a = parent[a]` | `{"edges": [[1, 2], [1, 3], [2, 3]], "parent": [0, 1, 1, 1], "size": [1, 3, 1, 1], "u": 2, "v": 3, "a": 2, "b": 3}` | - |
| 11 | `Before: parent[b] = parent[parent[b]]` | `{"edges": [[1, 2], [1, 3], [2, 3]], "parent": [0, 1, 1, 1], "size": [1, 3, 1, 1], "u": 2, "v": 3, "a": 1, "b": 3}` | - |
| 12 | `Before: b = parent[b]` | `{"edges": [[1, 2], [1, 3], [2, 3]], "parent": [0, 1, 1, 1], "size": [1, 3, 1, 1], "u": 2, "v": 3, "a": 1, "b": 3}` | - |
| 13 | `Before: return [u, v]` | `{"edges": [[1, 2], [1, 3], [2, 3]], "parent": [0, 1, 1, 1], "size": [1, 3, 1, 1], "u": 2, "v": 3, "a": 1, "b": 1}` | - |
| 14 | `Return [2, 3].` | `{"edges": [[1, 2], [1, 3], [2, 3]], "parent": [0, 1, 1, 1], "size": [1, 3, 1, 1], "u": 2, "v": 3, "a": 1, "b": 1}` | `[2, 3]` |

Returned `[2, 3]`, matching the notebook example. O(E α(V)) amortized time and O(V) auxiliary space. α is the inverse Ackermann function.

### Arguments `[[[1, 2], [2, 3], [3, 4], [1, 4], [1, 5]]]`

| Step | Next operation | Runtime state | Output |
|---|---|---|---|
| 0 | `Before: parent = list(range(len(edges) + 1))` | `{"edges": [[1, 2], [2, 3], [3, 4], [1, 4], [1, 5]]}` | - |
| 1 | `Before: size = [1] * len(parent)` | `{"edges": [[1, 2], [2, 3], [3, 4], [1, 4], [1, 5]], "parent": [0, 1, 2, 3, 4, 5]}` | - |
| 2 | `Before: a, b = u, v` | `{"edges": [[1, 2], [2, 3], [3, 4], [1, 4], [1, 5]], "parent": [0, 1, 2, 3, 4, 5], "size": [1, 1, 1, 1, 1, 1], "u": 1, "v": 2}` | - |
| 3 | `Before: parent[b] = a` | `{"edges": [[1, 2], [2, 3], [3, 4], [1, 4], [1, 5]], "parent": [0, 1, 2, 3, 4, 5], "size": [1, 1, 1, 1, 1, 1], "u": 1, "v": 2, "a": 1, "b": 2}` | - |
| 4 | `Before: size[a] += size[b]` | `{"edges": [[1, 2], [2, 3], [3, 4], [1, 4], [1, 5]], "parent": [0, 1, 1, 3, 4, 5], "size": [1, 1, 1, 1, 1, 1], "u": 1, "v": 2, "a": 1, "b": 2}` | - |
| 5 | `Before: a, b = u, v` | `{"edges": [[1, 2], [2, 3], [3, 4], [1, 4], [1, 5]], "parent": [0, 1, 1, 3, 4, 5], "size": [1, 2, 1, 1, 1, 1], "u": 2, "v": 3, "a": 1, "b": 2}` | - |
| 6 | `Before: parent[a] = parent[parent[a]]` | `{"edges": [[1, 2], [2, 3], [3, 4], [1, 4], [1, 5]], "parent": [0, 1, 1, 3, 4, 5], "size": [1, 2, 1, 1, 1, 1], "u": 2, "v": 3, "a": 2, "b": 3}` | - |
| 7 | `Before: a = parent[a]` | `{"edges": [[1, 2], [2, 3], [3, 4], [1, 4], [1, 5]], "parent": [0, 1, 1, 3, 4, 5], "size": [1, 2, 1, 1, 1, 1], "u": 2, "v": 3, "a": 2, "b": 3}` | - |
| 8 | `Before: parent[b] = a` | `{"edges": [[1, 2], [2, 3], [3, 4], [1, 4], [1, 5]], "parent": [0, 1, 1, 3, 4, 5], "size": [1, 2, 1, 1, 1, 1], "u": 2, "v": 3, "a": 1, "b": 3}` | - |
| 9 | `Before: size[a] += size[b]` | `{"edges": [[1, 2], [2, 3], [3, 4], [1, 4], [1, 5]], "parent": [0, 1, 1, 1, 4, 5], "size": [1, 2, 1, 1, 1, 1], "u": 2, "v": 3, "a": 1, "b": 3}` | - |
| 10 | `Before: a, b = u, v` | `{"edges": [[1, 2], [2, 3], [3, 4], [1, 4], [1, 5]], "parent": [0, 1, 1, 1, 4, 5], "size": [1, 3, 1, 1, 1, 1], "u": 3, "v": 4, "a": 1, "b": 3}` | - |
| 11 | `Before: parent[a] = parent[parent[a]]` | `{"edges": [[1, 2], [2, 3], [3, 4], [1, 4], [1, 5]], "parent": [0, 1, 1, 1, 4, 5], "size": [1, 3, 1, 1, 1, 1], "u": 3, "v": 4, "a": 3, "b": 4}` | - |
| 12 | `Before: a = parent[a]` | `{"edges": [[1, 2], [2, 3], [3, 4], [1, 4], [1, 5]], "parent": [0, 1, 1, 1, 4, 5], "size": [1, 3, 1, 1, 1, 1], "u": 3, "v": 4, "a": 3, "b": 4}` | - |
| 13 | `Before: parent[b] = a` | `{"edges": [[1, 2], [2, 3], [3, 4], [1, 4], [1, 5]], "parent": [0, 1, 1, 1, 4, 5], "size": [1, 3, 1, 1, 1, 1], "u": 3, "v": 4, "a": 1, "b": 4}` | - |
| 14 | `Before: size[a] += size[b]` | `{"edges": [[1, 2], [2, 3], [3, 4], [1, 4], [1, 5]], "parent": [0, 1, 1, 1, 1, 5], "size": [1, 3, 1, 1, 1, 1], "u": 3, "v": 4, "a": 1, "b": 4}` | - |
| 15 | `Before: a, b = u, v` | `{"edges": [[1, 2], [2, 3], [3, 4], [1, 4], [1, 5]], "parent": [0, 1, 1, 1, 1, 5], "size": [1, 4, 1, 1, 1, 1], "u": 1, "v": 4, "a": 1, "b": 4}` | - |
| 16 | `Before: parent[b] = parent[parent[b]]` | `{"edges": [[1, 2], [2, 3], [3, 4], [1, 4], [1, 5]], "parent": [0, 1, 1, 1, 1, 5], "size": [1, 4, 1, 1, 1, 1], "u": 1, "v": 4, "a": 1, "b": 4}` | - |
| 17 | `Before: b = parent[b]` | `{"edges": [[1, 2], [2, 3], [3, 4], [1, 4], [1, 5]], "parent": [0, 1, 1, 1, 1, 5], "size": [1, 4, 1, 1, 1, 1], "u": 1, "v": 4, "a": 1, "b": 4}` | - |
| 18 | `Before: return [u, v]` | `{"edges": [[1, 2], [2, 3], [3, 4], [1, 4], [1, 5]], "parent": [0, 1, 1, 1, 1, 5], "size": [1, 4, 1, 1, 1, 1], "u": 1, "v": 4, "a": 1, "b": 1}` | - |
| 19 | `Return [1, 4].` | `{"edges": [[1, 2], [2, 3], [3, 4], [1, 4], [1, 5]], "parent": [0, 1, 1, 1, 1, 5], "size": [1, 4, 1, 1, 1, 1], "u": 1, "v": 4, "a": 1, "b": 1}` | `[1, 4]` |

Returned `[1, 4]`, matching the notebook example. O(E α(V)) amortized time and O(V) auxiliary space. α is the inverse Ackermann function.

### Mental model

- Disjoint sets remember connectivity rather than a path. Equal roots before union mean the new edge is redundant. A directed graph needs different reasoning.
- Track a component root for every node. Find roots with path halving, then merge smaller components into larger ones. Equal roots identify the redundant edge.
- O(E α(V)) amortized time and O(V) auxiliary space. α is the inverse Ackermann function.
