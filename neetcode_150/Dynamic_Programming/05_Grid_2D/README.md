# Grid 2D

Store one answer per grid cell and compute it only after the neighbouring cells it depends on are solved.

**Type:** Dynamic Programming  
**Problems:** 2  
[Interactive lesson](05_grid_2d_lesson.html)

## The tell

- The input is a grid, and each cell's answer is built from its neighbours' answers.
- The allowed moves cannot loop back (only right and down, or only strictly uphill), so the dependencies form no cycle.

## The idea

Unique Paths fixes the dependency order through its moves. A robot moves only right or down, so a row-major fill has already solved the top and left cells. Longest Increasing Path in a Matrix has no fixed direction. A cell depends on whichever neighbours are larger, so DFS with a per-cell cache solves each cell right after the cells it needs.

```text
matrix        cache: longest path starting at each cell
9 9 4         1 1 2
6 6 8         2 2 1
2 1 1         3 4 2
best path: 1 -> 2 -> 6 -> 9, length 4
```

## Template

The traced implementation is the companion notebook's tested dfs with a per-cell cache approach.

```python
def longest_increasing_path_memo(matrix: list[list[int]]) -> int:
    rows, cols = len(matrix), len(matrix[0])
    cache = [[0] * cols for _ in range(rows)]  # 0 means not solved yet
    def dfs(r: int, c: int) -> int:
        if cache[r][c]:
            return cache[r][c]
        best = 1  # the path that stops here
        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            nr, nc = r + dr, c + dc
            if 0 <= nr < rows and 0 <= nc < cols and matrix[nr][nc] > matrix[r][c]:
                best = max(best, 1 + dfs(nr, nc))
        cache[r][c] = best
        return best
    answer = 0
    for r in range(rows):
        for c in range(cols):
            answer = max(answer, dfs(r, c))
    return answer
```

## Problems

Existing shared versions remain linked. Auxiliary space excludes returned output unless stated otherwise.

| # | Problem | Difficulty | Twist on the template | Time / space | Notebook | Interactive |
|---|---|---|---|---|---|---|
| 1 | Unique Paths | Medium | dp[i][j]=dp[i-1][j]+dp[i][j-1] | O(mn) time, O(n) auxiliary space (rolling row) | [notebook](../../../blind_75/Dynamic%20Programming/unique_paths.ipynb) | [walkthrough](../../../blind_75/Dynamic%20Programming/unique_paths.html) |
| 2 | Longest Increasing Path in a Matrix | Hard | DFS + memo | O(mn) time, O(mn) auxiliary space | [notebook](longest_increasing_path_in_a_matrix.ipynb) | [walkthrough](longest_increasing_path_in_a_matrix.html) · [step by step](longest_increasing_path_in_a_matrix_optimal_explained.html) |

## Traps and look-alikes

- Using >= instead of > lets two equal neighbours call each other forever.
- Adding a visited set and clearing it on return is unnecessary here, because strict increase already rules out revisits.
- Caching by path instead of by cell loses the reuse. The answer from a cell does not depend on how you reached it.
- Recursion depth can reach m*n on a snake-shaped grid. Python needs a raised recursion limit or an iterative value-ordered fill.

## Say it in the interview

I will define dfs(r, c) as the longest increasing path that starts at (r, c). It reads only strictly larger neighbours, so the dependencies have no cycle and the answer for a cell does not depend on how I reached it. I cache it per cell. Each cell is solved once with four neighbour checks, so time and space are O(mn). For Unique Paths the moves fix the order, so a rolling row is enough.
