# Eulerian Path

Use every directed ticket once and reverse the finished-vertex order.

**Type:** Graphs  
**Problems:** 1  
[Interactive lesson](07_eulerian_path_lesson.html)

## The tell

- Every edge or ticket must be consumed exactly once.
- Vertices may repeat and duplicate edges retain their multiplicity.
- The required output is an edge-covering route with a lexical tie-break.

## The idea

Follow unused edges on a stack. When an airport has no outgoing edge left, append it to the reverse route. Reverse the completed route. Choosing destinations lexically while delaying final placement handles temporary dead ends.

```text
JFK -> KUL
JFK -> NRT -> JFK
Final itinerary: JFK, NRT, JFK, KUL
KUL is finished early and placed last after reversal.
```

## Template

The canonical notebook uses this tested implementation.

```python
def itinerary_hierholzer(tickets: list[list[str]]) -> list[str]:
    graph = {}
    for start, end in sorted(tickets, reverse=True):
        graph.setdefault(start, []).append(end)
    stack = ["JFK"]
    reverse_route = []
    while stack:
        airport = stack[-1]
        if graph.get(airport):
            stack.append(graph[airport].pop())  # Smallest remaining destination.
        else:
            reverse_route.append(stack.pop())  # Finish a vertex only after its edges.
    return reverse_route[::-1]
```

## Problems

| # | Problem | Difficulty | Twist on the template | Time | Space | Notebook | Interactive |
|---|---|---|---|---|---|---|---|
| 1 | [Reconstruct Itinerary](https://leetcode.com/problems/reconstruct-itinerary/) | Hard | Consume every ticket and build the route when a vertex runs out of edges. | O(E log E) | O(E) | [notebook](reconstruct_itinerary.ipynb) | [interactive](reconstruct_itinerary.html) · [step by step](reconstruct_itinerary_optimal_explained.html) |

## Traps and look-alikes

- Marking airports visited instead of consuming ticket occurrences.
- Deduplicating equal tickets and losing required edges.
- Returning the greedy walk before a temporary dead end is spliced into the final route.
- Forgetting the final reversal or ignoring the valid-itinerary guarantee.

## Say it in the interview

This is an edge-covering path, so visiting an airport multiple times is allowed. I will consume outgoing tickets in lexical order and append airports only when they have no tickets left. Reversing that completion order gives the complete route.
