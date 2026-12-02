# Knapsack

Track which capacities are reachable or how many constructions make them, with loop direction determined by whether each item may be reused.

**Type:** Dynamic Programming  
**Problems:** 4  
[Interactive lesson](03_knapsack_lesson.html)

## The tell

- A subset or combination must meet a target sum.
- The same target can be approached through many overlapping item choices.

## The idea

Equal Partition uses 0/1 items and Boolean reachability. Target Sum counts subsets after a sign transformation. Coin Change II counts unordered combinations with unlimited copies, requiring ascending capacities and coin-first iteration.

```text
nums: [1,5,11,5], total=22, target=11
subset [11] and subset [1,5,5]
```

## Template

The traced implementation is the companion notebook's tested update descending capacities approach.

```python
def partition_equal_capacity(nums: list[int]) -> bool:
    total = sum(nums)
    if total % 2:
        return False
    target = total // 2
    reachable = [False] * (target + 1)
    reachable[0] = True
    for value in nums:
        for capacity in range(target, value - 1, -1):
            reachable[capacity] = reachable[capacity] or reachable[capacity - value]
    return reachable[target]
```

## Problems

Existing shared versions remain linked. Auxiliary space excludes returned output unless stated otherwise.

| # | Problem | Difficulty | Twist on the template | Time / space | Notebook | Interactive |
|---|---|---|---|---|---|---|
| 1 | Coin Change | Medium | dp[amt]=min(dp[amt-c]+1) | See the tested notebook for the variant and its bounds. | [notebook](../../../blind_75/Dynamic%20Programming/coin_change.ipynb) | [walkthrough](../../../blind_75/Dynamic%20Programming/coin_change.html) |
| 2 | Coin Change II | Medium | dp[amt] iterate coins outer | O(cA) time, O(A) auxiliary space | [notebook](coin_change_ii.ipynb) | [walkthrough](coin_change_ii.html) · [step by step](coin_change_ii_optimal_explained.html) |
| 3 | Partition Equal Subset Sum | Medium | 0/1 knapsack target=sum/2 | O(nT) time, O(T) auxiliary space | [notebook](partition_equal_subset_sum.ipynb) | [walkthrough](partition_equal_subset_sum.html) · [step by step](partition_equal_subset_sum_optimal_explained.html) |
| 4 | Target Sum | Medium | Subset sum transform | O(nP) time, O(P) auxiliary space | [notebook](target_sum.ipynb) | [walkthrough](target_sum.html) · [step by step](target_sum_optimal_explained.html) |

## Traps and look-alikes

- Using ascending capacity for 0/1 items changes the problem into unlimited reuse.
- Using amount-first coin loops counts orderings instead of combinations.
- Forgetting dp[0] loses the empty construction that seeds later transitions.
- Target Sum requires magnitude and parity checks before allocation.

## Say it in the interview

I will name the state as feasibility or count, then decide whether an item can be reused. That determines the update direction. For Equal Partition I scan capacities downward so each entry reads the previous item layer, while Coin Change II scans upward within a coin layer.
