# Sweep with Heap

Sort query events, add eligible intervals, and use a min-heap to select the shortest interval still covering the current point.

**Type:** Intervals  
**Problems:** 2  
[Interactive lesson](03_sweep_with_heap_lesson.html)

## The tell

- Many point queries ask for the best covering interval.
- Intervals become eligible by one endpoint and expire by the other.

## The idea

Sort left endpoints and query/index pairs. The sweep adds each eligible interval once. A heap ordered by length exposes the shortest candidate, while expired top entries are removed lazily.

```text
intervals: [1,4], [2,4], [3,6], [4,4]
queries:   2, 3, 4, 5
answers:   3, 3, 1, 4
```

## Template

The traced implementation is the companion notebook's tested sweep sorted queries approach.

```python
def minimum_interval_heap(intervals: list[list[int]], queries: list[int]) -> list[int]:
    import heapq
    ordered = sorted(intervals)
    indexed_queries = sorted((query, i) for i, query in enumerate(queries))
    answer = [-1] * len(queries)
    heap = []
    j = 0
    for query, index in indexed_queries:
        while j < len(ordered) and ordered[j][0] <= query:
            left, right = ordered[j]
            heapq.heappush(heap, (right - left + 1, right))
            j += 1
        while heap and heap[0][1] < query:
            heapq.heappop(heap)
        if heap:
            answer[index] = heap[0][0]
    return answer
```

## Problems

Existing shared versions remain linked. Auxiliary space excludes returned output unless stated otherwise.

| # | Problem | Difficulty | Twist on the template | Time / space | Notebook | Interactive |
|---|---|---|---|---|---|---|
| 1 | Meeting Rooms II | Medium | Two heaps or min-heap of ends | See the tested notebook for the variant and its bounds. | [notebook](../../../blind_75/Interval/meeting_rooms_ii.ipynb) | [walkthrough](../../../blind_75/Interval/meeting_rooms_ii.html) |
| 2 | Minimum Interval to Include Each Query | Hard | Sort + min-heap by size | O((n+q) log(n+q)) time, O(n+q) auxiliary space | [notebook](minimum_interval_to_include_each_query.ipynb) | [walkthrough](minimum_interval_to_include_each_query.html) · [step by step](minimum_interval_to_include_each_query_optimal_explained.html) |

## Traps and look-alikes

- Using right-left forgets the inclusive length.
- Returning answers in sorted query order violates the interface.
- Removing every expired heap item eagerly is unnecessary.

## Say it in the interview

I will process query points in sorted order so interval eligibility only moves forward. A min-heap orders candidates by length. After adding started intervals and removing expired tops, the first valid entry gives the answer for that query.
