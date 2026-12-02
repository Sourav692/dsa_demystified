# Weighted Shortest Path

Choose a state and a cost-combination rule before selecting a frontier algorithm.

**Type:** Graphs  
**Problems:** 3  
[Interactive lesson](05_weighted_shortest_path_lesson.html)

## The tell

- Edges carry travel times, prices, or elevations.
- The answer asks for a smallest path cost, arrival time, or path maximum.
- A stop limit introduces an additional edge-budget state.

## The idea

For additive nonnegative weights, relax with old cost + edge weight. For a minimax grid, relax with max(old cost, elevation). With a flight budget, save a separate distance layer for each allowed edge count.

```text
source -- cost 1 --> A -- cost 1 --> B
source -- cost 5 -----------------> B
B improves from 5 to 2. The old heap entry at 5 becomes stale.
```

## Template

The canonical notebook uses this tested implementation.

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

The other variants change the saved state or its extension rule. `swim_minimax` uses `max(level, elevation)`. `cheapest_flights_layered` reads from the previous distance layer for each of K+1 rounds. Their notebooks include the full tested code.

## Problems

| # | Problem | Difficulty | Twist on the template | Time | Space | Notebook | Interactive |
|---|---|---|---|---|---|---|---|
| 1 | [Network Delay Time](https://leetcode.com/problems/network-delay-time/) | Medium | Settle the next cheapest arrival and ignore obsolete heap entries. | O((V+E) log(V+E)) | O(V+E) | [notebook](network_delay_time.ipynb) | [interactive](network_delay_time.html) · [step by step](network_delay_time_optimal_explained.html) |
| 2 | [Swim in Rising Water](https://leetcode.com/problems/swim-in-rising-water/) | Hard | Minimize the highest elevation encountered along a grid path. | O(N log N), N=n*n | O(N) | [notebook](swim_in_rising_water.ipynb) | [interactive](swim_in_rising_water.html) · [step by step](swim_in_rising_water_optimal_explained.html) |
| 3 | [Cheapest Flights Within K Stops](https://leetcode.com/problems/cheapest-flights-within-k-stops/) | Medium | Keep an old distance layer so one round uses exactly one more flight. | O((K+1)(V+E)) | O(V) | [notebook](cheapest_flights_within_k_stops.ipynb) | [interactive](cheapest_flights_within_k_stops.html) · [step by step](cheapest_flights_within_k_stops_optimal_explained.html) |

## Traps and look-alikes

- Using Dijkstra on negative additive edges without further conditions.
- Skipping the stale-entry guard after a distance improves.
- Relaxing flight prices in place and exceeding the stop budget.
- Adding grid elevations instead of taking their maximum.

## Say it in the interview

I will define the path cost before choosing the algorithm. Additive nonnegative weights permit a min-heap frontier. A flight limit requires an edge-count layer, while the water problem uses max to extend a path.
