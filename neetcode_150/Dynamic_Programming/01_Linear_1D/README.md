# Linear 1D

Define one answer per position and reduce retained state when the next transition needs only a fixed number of earlier answers.

**Type:** Dynamic Programming  
**Problems:** 5  
[Interactive lesson](01_linear_1d_lesson.html)

## The tell

- A sequence asks for counts or minimum cost at a position.
- Each transition depends on a small neighborhood of earlier positions.

## The idea

The full DP table makes the recurrence visible. For Min Cost Climbing Stairs only the previous two costs are needed, so rolling variables preserve the same transition with constant auxiliary space.

```text
cost: [10,15,20]
start at stair 1, pay 15, jump to top
minimum cost: 15
```

## Template

The traced implementation is the companion notebook's tested roll the previous two costs approach.

```python
def min_cost_stairs_rolling(cost: list[int]) -> int:
    previous_two = 0
    previous_one = 0
    for i in range(2, len(cost) + 1):
        current = min(previous_one + cost[i - 1], previous_two + cost[i - 2])
        previous_two, previous_one = previous_one, current
    return previous_one
```

## Problems

Existing shared versions remain linked. Auxiliary space excludes returned output unless stated otherwise.

| # | Problem | Difficulty | Twist on the template | Time / space | Notebook | Interactive |
|---|---|---|---|---|---|---|
| 1 | Climbing Stairs | Easy | Fib: dp[i]=dp[i-1]+dp[i-2] | See the tested notebook for the variant and its bounds. | [notebook](../../../blind_75/Dynamic%20Programming/climbing_stairs.ipynb) | [walkthrough](../../../blind_75/Dynamic%20Programming/climbing_stairs.html) |
| 2 | Min Cost Climbing Stairs | Easy | dp[i]=cost+min(dp[i-1],dp[i-2]) | O(n) time, O(1) auxiliary space | [notebook](min_cost_climbing_stairs.ipynb) | [walkthrough](min_cost_climbing_stairs.html) · [step by step](min_cost_climbing_stairs_optimal_explained.html) |
| 3 | House Robber | Medium | dp[i]=max(dp[i-1],dp[i-2]+n) | See the tested notebook for the variant and its bounds. | [notebook](../../../blind_75/Dynamic%20Programming/house_robber.ipynb) | [walkthrough](../../../blind_75/Dynamic%20Programming/house_robber.html) |
| 4 | House Robber II | Medium | Rob [0..n-2] or [1..n-1] | See the tested notebook for the variant and its bounds. | [notebook](../../../blind_75/Dynamic%20Programming/house_robber_ii.ipynb) | [walkthrough](../../../blind_75/Dynamic%20Programming/house_robber_ii.html) |
| 5 | Decode Ways | Medium | dp[i] from 1 or 2 digit valid | See the tested notebook for the variant and its bounds. | [notebook](../../../blind_75/Dynamic%20Programming/decode_ways.ipynb) | [walkthrough](../../../blind_75/Dynamic%20Programming/decode_ways.html) |

## Traps and look-alikes

- Paying the destination stair in one formula and the source stair in another changes state meaning.
- Updating one rolling variable before computing the transition can lose an old dependency.
- A rolling optimization from one recurrence is not automatically valid for every linear DP.

## Say it in the interview

I will define dp[i] as the cost already paid to reach position i. The next position has two predecessor choices. Once that recurrence is correct, I can replace the table with the two previous costs because no older entry is read.
