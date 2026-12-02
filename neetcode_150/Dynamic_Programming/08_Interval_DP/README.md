# Interval DP

Solve every contiguous range by choosing a split point inside it, using answers for shorter ranges.

**Type:** Dynamic Programming  
**Problems:** 1  
[Interactive lesson](08_interval_dp_lesson.html)

## The tell

- The input is a sequence and an action merges or removes elements, changing who is adjacent.
- The best answer for a range depends on the best answers for its sub-ranges.

## The idea

Define dp[left][right] for a range and pick one element k as the split. In Burst Balloons, k is the last balloon to burst between left and right, so its neighbors are fixed as the range boundaries and the two sides are independent. Fill ranges in order of length.

```text
nums: [3,1,5,8] -> padded [1,3,1,5,8,1]
burst 1, 5, 3, 8: 15 + 120 + 24 + 8
answer: 167
```

## Template

The traced implementation is the companion notebook's tested fill intervals by increasing gap approach.

```python
def burst_balloons_table(nums: list[int]) -> int:
    padded = [1] + nums + [1]
    n = len(padded)
    dp = [[0] * n for _ in range(n)]
    for gap in range(2, n):
        for left in range(n - gap):
            right = left + gap
            for last in range(left + 1, right):
                gain = padded[left] * padded[last] * padded[right]
                dp[left][right] = max(dp[left][right], dp[left][last] + gain + dp[last][right])
    return dp[0][n - 1]
```

## Problems

Existing shared versions remain linked. Auxiliary space excludes returned output unless stated otherwise.

| # | Problem | Difficulty | Twist on the template | Time / space | Notebook | Interactive |
|---|---|---|---|---|---|---|
| 1 | Burst Balloons | Hard | Interval DP dp[l][r] last balloon | O(n^3) time, O(n^2) auxiliary space | [notebook](burst_balloons.ipynb) | [walkthrough](burst_balloons.html) · [step by step](burst_balloons_optimal_explained.html) |

## Traps and look-alikes

- Choosing the first balloon to burst leaves the two sides sharing neighbors.
- Forgetting the padding forces special cases at both ends.
- Filling the table row by row reads intervals that are not finished yet; fill by gap.

## Say it in the interview

Picking the first balloon breaks the subproblems, because neighbors change. If I pick the last balloon k in an open interval, its neighbors at that moment are the interval ends, and the left and right parts are independent. That gives dp[l][r] = max over k of dp[l][k] + padded[l]*padded[k]*padded[r] + dp[k][r], filled by gap.
