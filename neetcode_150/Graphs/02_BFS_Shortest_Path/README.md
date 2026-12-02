# BFS Shortest Path

A first-in-first-out queue expands one distance layer at a time. Every new vertex is marked when scheduled. A vertex reached first therefore has a shortest unweighted route from the initial frontier.

**Type:** Graphs  
**Problems:** 3  
[Interactive lesson](02_bfs_shortest_path_lesson.html)

## The tell

- Unit-cost moves and the shortest number of steps suggest BFS.
- Several equivalent starting points can all enter the queue at distance zero.
- Words can be graph vertices even when no explicit edge list is supplied.

## The idea

For orange and room grids, each usable cell is a vertex with at most four neighbors. Rotten oranges or gates supply all sources. For Word Ladder, changing one letter generates candidate neighbors without storing every pairwise edge.

```text
all distance-0 sources -> queue front -> unvisited neighbors at distance 1
next layer -> neighbors at distance 2 -> continue
```

## Template

This tested implementation applies the pattern to Rotting Oranges. Shared constants are included so the code can run on its own.

```python
from collections import deque

DIRECTIONS = ((1, 0), (-1, 0), (0, 1), (0, -1))
INF = 2**31 - 1

def rotting_bfs(grid: list[list[int]]) -> int:
    grid = [row.copy() for row in grid]
    rows, cols = len(grid), len(grid[0])
    queue = deque()
    fresh = 0
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == 2:
                queue.append((r, c))
            fresh += grid[r][c] == 1
    minutes = 0
    while queue and fresh:
        for _ in range(len(queue)):  # Only oranges present at this minute's start spread now.
            r, c = queue.popleft()
            for dx, dy in DIRECTIONS:
                nx, ny = r + dx, c + dy
                if 0 <= nx < rows and 0 <= ny < cols and grid[nx][ny] == 1:
                    grid[nx][ny] = 2
                    fresh -= 1
                    queue.append((nx, ny))
        minutes += 1
    return minutes if fresh == 0 else -1
```

## Problems

| # | Problem | Difficulty | Twist on the template | Time | Space | Notebook | Interactive |
|---|---|---|---|---|---|---|---|
| 1 | [Rotting Oranges](https://leetcode.com/problems/rotting-oranges/) | Medium | Multi-source BFS | O(V) time and O(V) auxiliary space, including a grid copy. | As stated with the implementation | [notebook](rotting_oranges.ipynb) | [walkthrough](rotting_oranges.html) · [step by step](rotting_oranges_optimal_explained.html) |
| 2 | [Walls and Gates](https://leetcode.com/problems/walls-and-gates/) | Medium | Multi-source BFS from gates | O(V) time and O(V) auxiliary queue storage. | As stated with the implementation | [notebook](walls_and_gates.ipynb) | [walkthrough](walls_and_gates.html) · [step by step](walls_and_gates_optimal_explained.html) |
| 3 | [Word Ladder](https://leetcode.com/problems/word-ladder/) | Hard | BFS with wildcard patterns | O(26 NL²) time in Python, including length-L string creation and hashing. Auxiliary storage is O(NL). | As stated with the implementation | [notebook](word_ladder.ipynb) | [walkthrough](word_ladder.html) · [step by step](word_ladder_optimal_explained.html) |

No additional native copies of the existing Blind 75 problems are required by this batch. The shared links retain their original source and canonical website identity.

## Traps and look-alikes

- Rotting Oranges needs a fixed queue-length boundary for each minute.
- An unreachable fresh orange means -1, while no fresh oranges means zero.
- A gate distance is counted in edges. A Word Ladder answer is counted in words.
- For Word Ladder in Python, constructing and hashing a candidate costs O(L), not O(1).

## Say it in the interview

Every move has equal cost, so I can expand a queue by distance layers. I will seed all equivalent sources together and mark neighbors when enqueued. First arrival establishes the nearest source or shortest path.
