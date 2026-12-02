# Union Find

Each node follows parent pointers to a representative root. Different roots can be merged. Equal roots mean the two endpoints were already connected before adding the edge, so the edge closes a cycle.

**Type:** Graphs  
**Problems:** 3  
[Interactive lesson](04_union_find_lesson.html)

## The tell

- Edges arrive one at a time and the question is connectivity.
- A new edge is redundant when its endpoints already share a component.
- The actual connecting route is unnecessary. Only component identity is needed.

## The idea

Initialize parent[node] to node and each component size to one. Reading an edge requires two root searches. Path halving shortens parent chains, and union by size attaches the smaller root under the larger root.

```text
find(u) != find(v) -> merge roots
find(u) == find(v) -> edge closes a cycle
```

## Template

This tested implementation applies the pattern to Redundant Connection. Shared constants are included so the code can run on its own.

```python
from collections import deque

DIRECTIONS = ((1, 0), (-1, 0), (0, 1), (0, -1))
INF = 2**31 - 1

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

## Problems

| # | Problem | Difficulty | Twist on the template | Time | Space | Notebook | Interactive |
|---|---|---|---|---|---|---|---|
| 1 | [Redundant Connection](https://leetcode.com/problems/redundant-connection/) | Medium | Union-Find detect cycle | O(E α(V)) amortized time and O(V) auxiliary space. α is the inverse Ackermann function. | As stated with the implementation | [notebook](redundant_connection.ipynb) | [walkthrough](redundant_connection.html) · [step by step](redundant_connection_optimal_explained.html) |
| 2 | [Number of Connected Components in Undirected Graph](https://leetcode.com/problems/number-of-connected-components-in-an-undirected-graph/) | Medium | Shared Blind 75 study version. Union-Find count roots | See the linked study version for its implementation bounds. | Existing shared version | [notebook](../../../blind_75/Graph/Group%201%20-%20Grid%20Flood%20Field%20&%20Connectivity/3.%20number_of_connected_components.ipynb) | Not available |
| 3 | [Graph Valid Tree](https://leetcode.com/problems/graph-valid-tree/) | Medium | Shared Blind 75 study version. Union-Find no cycle + n-1 edges | See the linked study version for its implementation bounds. | Existing shared version | [notebook](../../../blind_75/Graph/Group%201%20-%20Grid%20Flood%20Field%20&%20Connectivity/4.%20graph_valid_tree.ipynb) | Not available |

No additional native copies of the existing Blind 75 problems are required by this batch. The shared links retain their original source and canonical website identity.

## Traps and look-alikes

- Compare representative roots, not the immediate parent entries.
- Update the size of the surviving root after a merge.
- The returned redundant edge depends on input order.
- This undirected connectivity rule does not solve arbitrary directed-cycle detection.

## Say it in the interview

I only need to know whether endpoints are already connected, so I will maintain disjoint sets. Equal roots identify the redundant edge. Union by size and path halving keep repeated connectivity work nearly linear in total.
