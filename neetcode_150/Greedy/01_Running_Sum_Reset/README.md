# Running Sum Reset

Discard an entire failed candidate segment after its running balance becomes negative.

**Type:** Greedy  
**Problems:** 2  
[Interactive lesson](01_running_sum_reset_lesson.html)

## The tell

- A circular resource balance must remain nonnegative.
- A failed segment can eliminate several candidates at once.

## The idea

If a candidate fails at i, starting later within that same failed segment cannot repair the deficit by i. Resume beyond the segment and separately check the total balance.

```text
gas:  [1, 2, 3, 4, 5]
cost: [3, 4, 5, 1, 2]
net:  [-2,-2,-2, 3, 3]
start 3 completes the circle
```

## Template

The traced implementation is the companion notebook's tested reset a failed segment approach.

```python
def gas_station_greedy(gas: list[int], cost: list[int]) -> int:
    total = 0
    balance = 0
    start = 0
    for i in range(len(gas)):
        difference = gas[i] - cost[i]
        total += difference
        balance += difference
        if balance < 0:
            start = i + 1  # Every start in this segment fails by i.
            balance = 0
    return start if total >= 0 else -1
```

## Problems

Existing shared versions remain linked. Auxiliary space excludes returned output unless stated otherwise.

| # | Problem | Difficulty | Twist on the template | Time / space | Notebook | Interactive |
|---|---|---|---|---|---|---|
| 1 | Maximum Subarray | Medium | Kadane's: max(n, cur+n) | See the tested notebook for the variant and its bounds. | [notebook](../../../blind_75/Array/Group%203_kadane-running-aggregates/maximum_subarray.ipynb) | [walkthrough](../../../blind_75/Array/Group%203_kadane-running-aggregates/maximum_subarray.html) |
| 2 | Gas Station | Medium | Total gas >= cost, reset on negative | O(n) time, O(1) auxiliary space | [notebook](gas_station.ipynb) | [walkthrough](gas_station.html) · [step by step](gas_station_optimal_explained.html) |

## Traps and look-alikes

- Resetting after zero rather than a negative balance discards feasible candidates without proof.
- Using only the final local balance misses the global feasibility condition.
- Random tests can have multiple valid starts, so test returned-tour validity.

## Say it in the interview

I will track the total net fuel and the balance from a candidate start. When that local balance is negative, every start in the failed segment is impossible, so I move beyond it. A nonnegative global total guarantees the remaining candidate can complete the tour.
