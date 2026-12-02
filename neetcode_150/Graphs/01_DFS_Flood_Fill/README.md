# DFS Flood Fill

A stack holds discovered cells whose neighbors still need examination. Mark a cell when it enters the stack. Each cell then contributes to at most one component. For enclosed regions, start the flood at the boundary instead of inside.

**Type:** Graphs  
**Problems:** 5  
[Interactive lesson](01_dfs_flood_fill_lesson.html)

## The tell

- Connected cells, regions, islands, and side-neighbor rules suggest a flood fill.
- When the answer describes each component, share a visited set across starting cells.
- When the question asks whether a region is enclosed, first discover what connects to the boundary.

## The idea

A grid is already an implicit graph. Compute neighbors from coordinates instead of allocating an adjacency list. Land or O cells are allowed vertices. The four direction offsets are the edges.

```text
land start -> mark and push -> pop -> inspect four sides -> push unseen land
component exhausted -> update area -> choose next unseen start
```

## Template

This tested implementation applies the pattern to Max Area of Island. Shared constants are included so the code can run on its own.

```python
from collections import deque

DIRECTIONS = ((1, 0), (-1, 0), (0, 1), (0, -1))
INF = 2**31 - 1

def max_area_dfs(grid: list[list[int]]) -> int:
    rows, cols = len(grid), len(grid[0])
    seen = set()
    best = 0
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] != 1 or (r, c) in seen:
                continue
            seen.add((r, c))  # Mark on push so a cell enters the stack only once.
            stack = [(r, c)]
            area = 0
            while stack:
                x, y = stack.pop()
                area += 1
                for dx, dy in DIRECTIONS:
                    nx, ny = x + dx, y + dy
                    if 0 <= nx < rows and 0 <= ny < cols and grid[nx][ny] == 1 and (nx, ny) not in seen:
                        seen.add((nx, ny))
                        stack.append((nx, ny))
            best = max(best, area)
    return best
```

## Problems

| # | Problem | Difficulty | Twist on the template | Time | Space | Notebook | Interactive |
|---|---|---|---|---|---|---|---|
| 1 | [Number of Islands](https://leetcode.com/problems/number-of-islands/) | Medium | Shared Blind 75 study version. DFS/BFS flood fill | See the linked study version for its implementation bounds. | Existing shared version | [notebook](../../../blind_75/Graph/Group%201%20-%20Grid%20Flood%20Field%20&%20Connectivity/1.%20number_of_islands.ipynb) | Not available |
| 2 | [Max Area of Island](https://leetcode.com/problems/max-area-of-island/) | Medium | DFS count cells | O(V) time and O(V) auxiliary space. The input is unchanged. | As stated with the implementation | [notebook](max_area_of_island.ipynb) | [walkthrough](max_area_of_island.html) · [step by step](max_area_of_island_optimal_explained.html) |
| 3 | [Clone Graph](https://leetcode.com/problems/clone-graph/) | Medium | Shared Blind 75 study version. DFS + HashMap old→new | See the linked study version for its implementation bounds. | Existing shared version | [notebook](../../../blind_75/Graph/Group%203%20-%20Clone%20Graph%20&%20Longest%20Consecutive%20Sequence/clone_graph.ipynb) | [walkthrough](../../../blind_75/Graph/Group%203%20-%20Clone%20Graph%20&%20Longest%20Consecutive%20Sequence/clone_graph.html) |
| 4 | [Pacific Atlantic Water Flow](https://leetcode.com/problems/pacific-atlantic-water-flow/) | Medium | Shared Blind 75 study version. DFS from each ocean edge | See the linked study version for its implementation bounds. | Existing shared version | [notebook](../../../blind_75/Graph/Group%201%20-%20Grid%20Flood%20Field%20&%20Connectivity/2.%20pacific_atlantic_water_flow.ipynb) | Not available |
| 5 | [Surrounded Regions](https://leetcode.com/problems/surrounded-regions/) | Medium | DFS from border O's mark safe | O(V) time and O(V) auxiliary space. The board is mutated. | As stated with the implementation | [notebook](surrounded_regions.ipynb) | [walkthrough](surrounded_regions.html) · [step by step](surrounded_regions_optimal_explained.html) |

No additional native copies of the existing Blind 75 problems are required by this batch. The shared links retain their original source and canonical website identity.

## Traps and look-alikes

- Diagonal contact is not a shared side.
- Marking on pop can schedule one cell repeatedly.
- Recursive DFS can exceed Python depth on a large region. Use the explicit stack shown here.
- For Surrounded Regions, an O connected to any boundary O must survive.

## Say it in the interview

I will explore each connected region with an explicit stack and mark cells when scheduled. A shared visited set prevents counting the same region twice. The grid has constant-degree adjacency, so one full flood pass costs linear time in its cells.
