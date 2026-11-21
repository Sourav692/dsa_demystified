# Target Sum: execution traces

[Notebook](target_sum.ipynb) | [Walkthrough](target_sum.html)

Snapshots record state immediately before the named Python line executes. Return rows record the value returned by that call. Call depth distinguishes nested calls.

```text
nums=[1,1,1], target=1
++-, +-+, -++ each give 1
answer: 3
```

## Enumerate all sign assignments

Choose plus and minus at every position, counting successful leaves.

```python
def target_sum_brute(nums: list[int], target: int) -> int:
    def search(i: int, total: int) -> int:
        if i == len(nums):
            return int(total == target)
        return search(i + 1, total + nums[i]) + search(i + 1, total - nums[i])
    return search(0, 0)
```

| Line / code | What it does |
|---|---|
| 1: `def target_sum_brute(nums: list[int], target: int) -> int:` | Define the function or nested helper with its named inputs. |
| 2: `def search(i: int, total: int) -> int:` | Define the function or nested helper with its named inputs. |
| 3: `if i == len(nums):` | Choose the branch using the displayed condition. |
| 4: `return int(total == target)` | Return the computed value to this call's caller. |
| 5: `return search(i + 1, total + nums[i]) + search(i + 1, total - nums[i])` | Return the computed value to this call's caller. |
| 6: `return search(0, 0)` | Return the computed value to this call's caller. |

### Three sign choices

Arguments: `[[1, 1, 1], 1]`.

| Step | Next operation or return | `nums` | `target` | `call_depth` | `i` | `total` | Output |
|---|---|---|---|---|---|---|---|
| 0 | Before line 2: def search(i: int, total: int) -> int: | `[1, 1, 1]` | `1` | `0` | `'-'` | `'-'` | - |
| 1 | Before line 6: return search(0, 0) | `[1, 1, 1]` | `1` | `0` | `'-'` | `'-'` | - |
| 2 | Before line 3: if i == len(nums): | `[1, 1, 1]` | `1` | `1` | `0` | `0` | - |
| 3 | Before line 5: return search(i + 1, total + nums[i]) + search(i + 1, total - nums[i]) | `[1, 1, 1]` | `1` | `1` | `0` | `0` | - |
| 4 | Before line 3: if i == len(nums): | `[1, 1, 1]` | `1` | `2` | `1` | `1` | - |
| 5 | Before line 5: return search(i + 1, total + nums[i]) + search(i + 1, total - nums[i]) | `[1, 1, 1]` | `1` | `2` | `1` | `1` | - |
| 6 | Before line 3: if i == len(nums): | `[1, 1, 1]` | `1` | `3` | `2` | `2` | - |
| 7 | Before line 5: return search(i + 1, total + nums[i]) + search(i + 1, total - nums[i]) | `[1, 1, 1]` | `1` | `3` | `2` | `2` | - |
| 8 | Before line 3: if i == len(nums): | `[1, 1, 1]` | `1` | `4` | `3` | `3` | - |
| 9 | Before line 4: return int(total == target) | `[1, 1, 1]` | `1` | `4` | `3` | `3` | - |
| 10 | Return 0. | `[1, 1, 1]` | `1` | `4` | `3` | `3` | - |
| 11 | Before line 3: if i == len(nums): | `[1, 1, 1]` | `1` | `4` | `3` | `1` | - |
| 12 | Before line 4: return int(total == target) | `[1, 1, 1]` | `1` | `4` | `3` | `1` | - |
| 13 | Return 1. | `[1, 1, 1]` | `1` | `4` | `3` | `1` | - |
| 14 | Return 1. | `[1, 1, 1]` | `1` | `3` | `2` | `2` | - |
| 15 | Before line 3: if i == len(nums): | `[1, 1, 1]` | `1` | `3` | `2` | `0` | - |
| 16 | Before line 5: return search(i + 1, total + nums[i]) + search(i + 1, total - nums[i]) | `[1, 1, 1]` | `1` | `3` | `2` | `0` | - |
| 17 | Before line 3: if i == len(nums): | `[1, 1, 1]` | `1` | `4` | `3` | `1` | - |
| 18 | Before line 4: return int(total == target) | `[1, 1, 1]` | `1` | `4` | `3` | `1` | - |
| 19 | Return 1. | `[1, 1, 1]` | `1` | `4` | `3` | `1` | - |
| 20 | Before line 3: if i == len(nums): | `[1, 1, 1]` | `1` | `4` | `3` | `-1` | - |
| 21 | Before line 4: return int(total == target) | `[1, 1, 1]` | `1` | `4` | `3` | `-1` | - |
| 22 | Return 0. | `[1, 1, 1]` | `1` | `4` | `3` | `-1` | - |
| 23 | Return 1. | `[1, 1, 1]` | `1` | `3` | `2` | `0` | - |
| 24 | Return 2. | `[1, 1, 1]` | `1` | `2` | `1` | `1` | - |
| 25 | Before line 3: if i == len(nums): | `[1, 1, 1]` | `1` | `2` | `1` | `-1` | - |
| 26 | Before line 5: return search(i + 1, total + nums[i]) + search(i + 1, total - nums[i]) | `[1, 1, 1]` | `1` | `2` | `1` | `-1` | - |
| 27 | Before line 3: if i == len(nums): | `[1, 1, 1]` | `1` | `3` | `2` | `0` | - |
| 28 | Before line 5: return search(i + 1, total + nums[i]) + search(i + 1, total - nums[i]) | `[1, 1, 1]` | `1` | `3` | `2` | `0` | - |
| 29 | Before line 3: if i == len(nums): | `[1, 1, 1]` | `1` | `4` | `3` | `1` | - |
| 30 | Before line 4: return int(total == target) | `[1, 1, 1]` | `1` | `4` | `3` | `1` | - |
| 31 | Return 1. | `[1, 1, 1]` | `1` | `4` | `3` | `1` | - |
| 32 | Before line 3: if i == len(nums): | `[1, 1, 1]` | `1` | `4` | `3` | `-1` | - |
| 33 | Before line 4: return int(total == target) | `[1, 1, 1]` | `1` | `4` | `3` | `-1` | - |
| 34 | Return 0. | `[1, 1, 1]` | `1` | `4` | `3` | `-1` | - |
| 35 | Return 1. | `[1, 1, 1]` | `1` | `3` | `2` | `0` | - |
| 36 | Before line 3: if i == len(nums): | `[1, 1, 1]` | `1` | `3` | `2` | `-2` | - |
| 37 | Before line 5: return search(i + 1, total + nums[i]) + search(i + 1, total - nums[i]) | `[1, 1, 1]` | `1` | `3` | `2` | `-2` | - |
| 38 | Before line 3: if i == len(nums): | `[1, 1, 1]` | `1` | `4` | `3` | `-1` | - |
| 39 | Before line 4: return int(total == target) | `[1, 1, 1]` | `1` | `4` | `3` | `-1` | - |
| 40 | Return 0. | `[1, 1, 1]` | `1` | `4` | `3` | `-1` | - |
| 41 | Before line 3: if i == len(nums): | `[1, 1, 1]` | `1` | `4` | `3` | `-3` | - |
| 42 | Before line 4: return int(total == target) | `[1, 1, 1]` | `1` | `4` | `3` | `-3` | - |
| 43 | Return 0. | `[1, 1, 1]` | `1` | `4` | `3` | `-3` | - |
| 44 | Return 0. | `[1, 1, 1]` | `1` | `3` | `2` | `-2` | - |
| 45 | Return 1. | `[1, 1, 1]` | `1` | `2` | `1` | `-1` | - |
| 46 | Return 3. | `[1, 1, 1]` | `1` | `1` | `0` | `0` | - |
| 47 | Return 3. | `[1, 1, 1]` | `1` | `0` | `'-'` | `'-'` | `3` |

The outer call returns `3`, matching the notebook case. Time O(2**n); auxiliary space O(n) call stack.

### Zero doubles choices

Arguments: `[[0, 0, 1], 1]`.

| Step | Next operation or return | `nums` | `target` | `call_depth` | `i` | `total` | Output |
|---|---|---|---|---|---|---|---|
| 0 | Before line 2: def search(i: int, total: int) -> int: | `[0, 0, 1]` | `1` | `0` | `'-'` | `'-'` | - |
| 1 | Before line 6: return search(0, 0) | `[0, 0, 1]` | `1` | `0` | `'-'` | `'-'` | - |
| 2 | Before line 3: if i == len(nums): | `[0, 0, 1]` | `1` | `1` | `0` | `0` | - |
| 3 | Before line 5: return search(i + 1, total + nums[i]) + search(i + 1, total - nums[i]) | `[0, 0, 1]` | `1` | `1` | `0` | `0` | - |
| 4 | Before line 3: if i == len(nums): | `[0, 0, 1]` | `1` | `2` | `1` | `0` | - |
| 5 | Before line 5: return search(i + 1, total + nums[i]) + search(i + 1, total - nums[i]) | `[0, 0, 1]` | `1` | `2` | `1` | `0` | - |
| 6 | Before line 3: if i == len(nums): | `[0, 0, 1]` | `1` | `3` | `2` | `0` | - |
| 7 | Before line 5: return search(i + 1, total + nums[i]) + search(i + 1, total - nums[i]) | `[0, 0, 1]` | `1` | `3` | `2` | `0` | - |
| 8 | Before line 3: if i == len(nums): | `[0, 0, 1]` | `1` | `4` | `3` | `1` | - |
| 9 | Before line 4: return int(total == target) | `[0, 0, 1]` | `1` | `4` | `3` | `1` | - |
| 10 | Return 1. | `[0, 0, 1]` | `1` | `4` | `3` | `1` | - |
| 11 | Before line 3: if i == len(nums): | `[0, 0, 1]` | `1` | `4` | `3` | `-1` | - |
| 12 | Before line 4: return int(total == target) | `[0, 0, 1]` | `1` | `4` | `3` | `-1` | - |
| 13 | Return 0. | `[0, 0, 1]` | `1` | `4` | `3` | `-1` | - |
| 14 | Return 1. | `[0, 0, 1]` | `1` | `3` | `2` | `0` | - |
| 15 | Before line 3: if i == len(nums): | `[0, 0, 1]` | `1` | `3` | `2` | `0` | - |
| 16 | Before line 5: return search(i + 1, total + nums[i]) + search(i + 1, total - nums[i]) | `[0, 0, 1]` | `1` | `3` | `2` | `0` | - |
| 17 | Before line 3: if i == len(nums): | `[0, 0, 1]` | `1` | `4` | `3` | `1` | - |
| 18 | Before line 4: return int(total == target) | `[0, 0, 1]` | `1` | `4` | `3` | `1` | - |
| 19 | Return 1. | `[0, 0, 1]` | `1` | `4` | `3` | `1` | - |
| 20 | Before line 3: if i == len(nums): | `[0, 0, 1]` | `1` | `4` | `3` | `-1` | - |
| 21 | Before line 4: return int(total == target) | `[0, 0, 1]` | `1` | `4` | `3` | `-1` | - |
| 22 | Return 0. | `[0, 0, 1]` | `1` | `4` | `3` | `-1` | - |
| 23 | Return 1. | `[0, 0, 1]` | `1` | `3` | `2` | `0` | - |
| 24 | Return 2. | `[0, 0, 1]` | `1` | `2` | `1` | `0` | - |
| 25 | Before line 3: if i == len(nums): | `[0, 0, 1]` | `1` | `2` | `1` | `0` | - |
| 26 | Before line 5: return search(i + 1, total + nums[i]) + search(i + 1, total - nums[i]) | `[0, 0, 1]` | `1` | `2` | `1` | `0` | - |
| 27 | Before line 3: if i == len(nums): | `[0, 0, 1]` | `1` | `3` | `2` | `0` | - |
| 28 | Before line 5: return search(i + 1, total + nums[i]) + search(i + 1, total - nums[i]) | `[0, 0, 1]` | `1` | `3` | `2` | `0` | - |
| 29 | Before line 3: if i == len(nums): | `[0, 0, 1]` | `1` | `4` | `3` | `1` | - |
| 30 | Before line 4: return int(total == target) | `[0, 0, 1]` | `1` | `4` | `3` | `1` | - |
| 31 | Return 1. | `[0, 0, 1]` | `1` | `4` | `3` | `1` | - |
| 32 | Before line 3: if i == len(nums): | `[0, 0, 1]` | `1` | `4` | `3` | `-1` | - |
| 33 | Before line 4: return int(total == target) | `[0, 0, 1]` | `1` | `4` | `3` | `-1` | - |
| 34 | Return 0. | `[0, 0, 1]` | `1` | `4` | `3` | `-1` | - |
| 35 | Return 1. | `[0, 0, 1]` | `1` | `3` | `2` | `0` | - |
| 36 | Before line 3: if i == len(nums): | `[0, 0, 1]` | `1` | `3` | `2` | `0` | - |
| 37 | Before line 5: return search(i + 1, total + nums[i]) + search(i + 1, total - nums[i]) | `[0, 0, 1]` | `1` | `3` | `2` | `0` | - |
| 38 | Before line 3: if i == len(nums): | `[0, 0, 1]` | `1` | `4` | `3` | `1` | - |
| 39 | Before line 4: return int(total == target) | `[0, 0, 1]` | `1` | `4` | `3` | `1` | - |
| 40 | Return 1. | `[0, 0, 1]` | `1` | `4` | `3` | `1` | - |
| 41 | Before line 3: if i == len(nums): | `[0, 0, 1]` | `1` | `4` | `3` | `-1` | - |
| 42 | Before line 4: return int(total == target) | `[0, 0, 1]` | `1` | `4` | `3` | `-1` | - |
| 43 | Return 0. | `[0, 0, 1]` | `1` | `4` | `3` | `-1` | - |
| 44 | Return 1. | `[0, 0, 1]` | `1` | `3` | `2` | `0` | - |
| 45 | Return 2. | `[0, 0, 1]` | `1` | `2` | `1` | `0` | - |
| 46 | Return 4. | `[0, 0, 1]` | `1` | `1` | `0` | `0` | - |
| 47 | Return 4. | `[0, 0, 1]` | `1` | `0` | `'-'` | `'-'` | `4` |

The outer call returns `4`, matching the notebook case. Time O(2**n); auxiliary space O(n) call stack.

### Mental model

- search(i,total) counts all completions of the first i chosen signs.
- Check magnitude and parity before allocating the subset table.
- A zero has two sign choices, so its DP update must double counts.

## Count a transformed subset target

Count subsets whose sum equals (total+target)/2 after feasibility checks.

```python
def target_sum_subsets(nums: list[int], target: int) -> int:
    total = sum(nums)
    if abs(target) > total or (total + target) % 2:
        return 0
    goal = (total + target) // 2
    dp = [0] * (goal + 1)
    dp[0] = 1
    for value in nums:
        for subtotal in range(goal, value - 1, -1):
            dp[subtotal] += dp[subtotal - value]
    return dp[goal]
```

| Line / code | What it does |
|---|---|
| 1: `def target_sum_subsets(nums: list[int], target: int) -> int:` | Define the function or nested helper with its named inputs. |
| 2: `total = sum(nums)` | Update total as shown. The trace records the values before this update. |
| 3: `if abs(target) > total or (total + target) % 2:` | Choose the branch using the displayed condition. |
| 4: `return 0` | Return the computed value to this call's caller. |
| 5: `goal = (total + target) // 2` | Update goal as shown. The trace records the values before this update. |
| 6: `dp = [0] * (goal + 1)` | Update dp as shown. The trace records the values before this update. |
| 7: `dp[0] = 1` | Update dp[0] as shown. The trace records the values before this update. |
| 8: `for value in nums:` | Advance through the states selected by this loop. |
| 9: `for subtotal in range(goal, value - 1, -1):` | Advance through the states selected by this loop. |
| 10: `dp[subtotal] += dp[subtotal - value]` | Update dp[subtotal]  as shown. The trace records the values before this update. |
| 11: `return dp[goal]` | Return the computed value to this call's caller. |

### Three sign choices

Arguments: `[[1, 1, 1], 1]`.

| Step | Next operation or return | `nums` | `target` | `call_depth` | `total` | `goal` | `dp` | `value` | `subtotal` | Output |
|---|---|---|---|---|---|---|---|---|---|---|
| 0 | Before line 2: total = sum(nums) | `[1, 1, 1]` | `1` | `0` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 1 | Before line 3: if abs(target) > total or (total + target) % 2: | `[1, 1, 1]` | `1` | `0` | `3` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 2 | Before line 5: goal = (total + target) // 2 | `[1, 1, 1]` | `1` | `0` | `3` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 3 | Before line 6: dp = [0] * (goal + 1) | `[1, 1, 1]` | `1` | `0` | `3` | `2` | `'-'` | `'-'` | `'-'` | - |
| 4 | Before line 7: dp[0] = 1 | `[1, 1, 1]` | `1` | `0` | `3` | `2` | `[0, 0, 0]` | `'-'` | `'-'` | - |
| 5 | Before line 8: for value in nums: | `[1, 1, 1]` | `1` | `0` | `3` | `2` | `[1, 0, 0]` | `'-'` | `'-'` | - |
| 6 | Before line 9: for subtotal in range(goal, value - 1, -1): | `[1, 1, 1]` | `1` | `0` | `3` | `2` | `[1, 0, 0]` | `1` | `'-'` | - |
| 7 | Before line 10: dp[subtotal] += dp[subtotal - value] | `[1, 1, 1]` | `1` | `0` | `3` | `2` | `[1, 0, 0]` | `1` | `2` | - |
| 8 | Before line 9: for subtotal in range(goal, value - 1, -1): | `[1, 1, 1]` | `1` | `0` | `3` | `2` | `[1, 0, 0]` | `1` | `2` | - |
| 9 | Before line 10: dp[subtotal] += dp[subtotal - value] | `[1, 1, 1]` | `1` | `0` | `3` | `2` | `[1, 0, 0]` | `1` | `1` | - |
| 10 | Before line 9: for subtotal in range(goal, value - 1, -1): | `[1, 1, 1]` | `1` | `0` | `3` | `2` | `[1, 1, 0]` | `1` | `1` | - |
| 11 | Before line 8: for value in nums: | `[1, 1, 1]` | `1` | `0` | `3` | `2` | `[1, 1, 0]` | `1` | `1` | - |
| 12 | Before line 9: for subtotal in range(goal, value - 1, -1): | `[1, 1, 1]` | `1` | `0` | `3` | `2` | `[1, 1, 0]` | `1` | `1` | - |
| 13 | Before line 10: dp[subtotal] += dp[subtotal - value] | `[1, 1, 1]` | `1` | `0` | `3` | `2` | `[1, 1, 0]` | `1` | `2` | - |
| 14 | Before line 9: for subtotal in range(goal, value - 1, -1): | `[1, 1, 1]` | `1` | `0` | `3` | `2` | `[1, 1, 1]` | `1` | `2` | - |
| 15 | Before line 10: dp[subtotal] += dp[subtotal - value] | `[1, 1, 1]` | `1` | `0` | `3` | `2` | `[1, 1, 1]` | `1` | `1` | - |
| 16 | Before line 9: for subtotal in range(goal, value - 1, -1): | `[1, 1, 1]` | `1` | `0` | `3` | `2` | `[1, 2, 1]` | `1` | `1` | - |
| 17 | Before line 8: for value in nums: | `[1, 1, 1]` | `1` | `0` | `3` | `2` | `[1, 2, 1]` | `1` | `1` | - |
| 18 | Before line 9: for subtotal in range(goal, value - 1, -1): | `[1, 1, 1]` | `1` | `0` | `3` | `2` | `[1, 2, 1]` | `1` | `1` | - |
| 19 | Before line 10: dp[subtotal] += dp[subtotal - value] | `[1, 1, 1]` | `1` | `0` | `3` | `2` | `[1, 2, 1]` | `1` | `2` | - |
| 20 | Before line 9: for subtotal in range(goal, value - 1, -1): | `[1, 1, 1]` | `1` | `0` | `3` | `2` | `[1, 2, 3]` | `1` | `2` | - |
| 21 | Before line 10: dp[subtotal] += dp[subtotal - value] | `[1, 1, 1]` | `1` | `0` | `3` | `2` | `[1, 2, 3]` | `1` | `1` | - |
| 22 | Before line 9: for subtotal in range(goal, value - 1, -1): | `[1, 1, 1]` | `1` | `0` | `3` | `2` | `[1, 3, 3]` | `1` | `1` | - |
| 23 | Before line 8: for value in nums: | `[1, 1, 1]` | `1` | `0` | `3` | `2` | `[1, 3, 3]` | `1` | `1` | - |
| 24 | Before line 11: return dp[goal] | `[1, 1, 1]` | `1` | `0` | `3` | `2` | `[1, 3, 3]` | `1` | `1` | - |
| 25 | Return 3. | `[1, 1, 1]` | `1` | `0` | `3` | `2` | `[1, 3, 3]` | `1` | `1` | `3` |

The outer call returns `3`, matching the notebook case. Time O(n(P+1)); auxiliary space O(P+1), where P=(sum(nums)+target)//2 after checks.

### Zero doubles choices

Arguments: `[[0, 0, 1], 1]`.

| Step | Next operation or return | `nums` | `target` | `call_depth` | `total` | `goal` | `dp` | `value` | `subtotal` | Output |
|---|---|---|---|---|---|---|---|---|---|---|
| 0 | Before line 2: total = sum(nums) | `[0, 0, 1]` | `1` | `0` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 1 | Before line 3: if abs(target) > total or (total + target) % 2: | `[0, 0, 1]` | `1` | `0` | `1` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 2 | Before line 5: goal = (total + target) // 2 | `[0, 0, 1]` | `1` | `0` | `1` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 3 | Before line 6: dp = [0] * (goal + 1) | `[0, 0, 1]` | `1` | `0` | `1` | `1` | `'-'` | `'-'` | `'-'` | - |
| 4 | Before line 7: dp[0] = 1 | `[0, 0, 1]` | `1` | `0` | `1` | `1` | `[0, 0]` | `'-'` | `'-'` | - |
| 5 | Before line 8: for value in nums: | `[0, 0, 1]` | `1` | `0` | `1` | `1` | `[1, 0]` | `'-'` | `'-'` | - |
| 6 | Before line 9: for subtotal in range(goal, value - 1, -1): | `[0, 0, 1]` | `1` | `0` | `1` | `1` | `[1, 0]` | `0` | `'-'` | - |
| 7 | Before line 10: dp[subtotal] += dp[subtotal - value] | `[0, 0, 1]` | `1` | `0` | `1` | `1` | `[1, 0]` | `0` | `1` | - |
| 8 | Before line 9: for subtotal in range(goal, value - 1, -1): | `[0, 0, 1]` | `1` | `0` | `1` | `1` | `[1, 0]` | `0` | `1` | - |
| 9 | Before line 10: dp[subtotal] += dp[subtotal - value] | `[0, 0, 1]` | `1` | `0` | `1` | `1` | `[1, 0]` | `0` | `0` | - |
| 10 | Before line 9: for subtotal in range(goal, value - 1, -1): | `[0, 0, 1]` | `1` | `0` | `1` | `1` | `[2, 0]` | `0` | `0` | - |
| 11 | Before line 8: for value in nums: | `[0, 0, 1]` | `1` | `0` | `1` | `1` | `[2, 0]` | `0` | `0` | - |
| 12 | Before line 9: for subtotal in range(goal, value - 1, -1): | `[0, 0, 1]` | `1` | `0` | `1` | `1` | `[2, 0]` | `0` | `0` | - |
| 13 | Before line 10: dp[subtotal] += dp[subtotal - value] | `[0, 0, 1]` | `1` | `0` | `1` | `1` | `[2, 0]` | `0` | `1` | - |
| 14 | Before line 9: for subtotal in range(goal, value - 1, -1): | `[0, 0, 1]` | `1` | `0` | `1` | `1` | `[2, 0]` | `0` | `1` | - |
| 15 | Before line 10: dp[subtotal] += dp[subtotal - value] | `[0, 0, 1]` | `1` | `0` | `1` | `1` | `[2, 0]` | `0` | `0` | - |
| 16 | Before line 9: for subtotal in range(goal, value - 1, -1): | `[0, 0, 1]` | `1` | `0` | `1` | `1` | `[4, 0]` | `0` | `0` | - |
| 17 | Before line 8: for value in nums: | `[0, 0, 1]` | `1` | `0` | `1` | `1` | `[4, 0]` | `0` | `0` | - |
| 18 | Before line 9: for subtotal in range(goal, value - 1, -1): | `[0, 0, 1]` | `1` | `0` | `1` | `1` | `[4, 0]` | `1` | `0` | - |
| 19 | Before line 10: dp[subtotal] += dp[subtotal - value] | `[0, 0, 1]` | `1` | `0` | `1` | `1` | `[4, 0]` | `1` | `1` | - |
| 20 | Before line 9: for subtotal in range(goal, value - 1, -1): | `[0, 0, 1]` | `1` | `0` | `1` | `1` | `[4, 4]` | `1` | `1` | - |
| 21 | Before line 8: for value in nums: | `[0, 0, 1]` | `1` | `0` | `1` | `1` | `[4, 4]` | `1` | `1` | - |
| 22 | Before line 11: return dp[goal] | `[0, 0, 1]` | `1` | `0` | `1` | `1` | `[4, 4]` | `1` | `1` | - |
| 23 | Return 4. | `[0, 0, 1]` | `1` | `0` | `1` | `1` | `[4, 4]` | `1` | `1` | `4` |

The outer call returns `4`, matching the notebook case. Time O(n(P+1)); auxiliary space O(P+1), where P=(sum(nums)+target)//2 after checks.

### Mental model

- After processing one value, dp[s] counts subsets of processed positions with sum s.
- Check magnitude and parity before allocating the subset table.
- A zero has two sign choices, so its DP update must double counts.
