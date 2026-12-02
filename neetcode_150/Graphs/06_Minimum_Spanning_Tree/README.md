# Minimum Spanning Tree

Connect all vertices with the least total edge cost and no cycle.

**Type:** Graphs  
**Problems:** 1  
[Interactive lesson](06_minimum_spanning_tree_lesson.html)

## The tell

- Every vertex must belong to one connected network.
- The objective is the sum of chosen edge costs.
- A point-pair distance defines a complete graph whose edges can remain implicit.

## The idea

Maintain a connected set and the cheapest single edge joining each outside point. Adding the cheapest crossing edge is safe by the cut property. Kruskal expresses the same goal by accepting globally sorted edges between different components.

```text
point 0 --(cost 3)-- point 2 --(cost 3)-- point 1
Tree cost = 6. Each accepted edge joins another point to the network.
```

## Template

The canonical notebook uses this tested implementation.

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

## Problems

| # | Problem | Difficulty | Twist on the template | Time | Space | Notebook | Interactive |
|---|---|---|---|---|---|---|---|
| 1 | [Min Cost to Connect All Points](https://leetcode.com/problems/min-cost-to-connect-all-points/) | Medium | Grow a connected tree by adding its cheapest outside point. | O(V²) | O(V) | [notebook](min_cost_to_connect_all_points.ipynb) | [interactive](min_cost_to_connect_all_points.html) · [step by step](min_cost_to_connect_all_points_optimal_explained.html) |

## Traps and look-alikes

- Using source-to-node distance instead of a single crossing edge cost.
- Storing all point pairs when dense Prim can compute edges on demand.
- Accepting an edge inside one Kruskal component and creating a cycle.
- Assuming the chosen tree is unique when multiple equal-cost trees exist.

## Say it in the interview

The task is to minimize the total cost of connecting every point. Dense Prim avoids storing the complete graph. I will scan for the cheapest outside point and update only its possible joining edges.
