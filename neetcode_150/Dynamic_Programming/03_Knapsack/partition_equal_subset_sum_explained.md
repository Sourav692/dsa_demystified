# Partition Equal Subset Sum: execution traces

[Notebook](partition_equal_subset_sum.ipynb) | [Walkthrough](partition_equal_subset_sum.html)

Snapshots record state immediately before the named Python line executes. Return rows record the value returned by that call. Call depth distinguishes nested calls.

```text
nums: [1,5,11,5], total=22, target=11
subset [11] and subset [1,5,5]
```

## Memoize take-or-skip states

Solve each index/remainder pair once.

```python
def partition_equal_memo(nums: list[int]) -> bool:
    from functools import lru_cache
    total = sum(nums)
    if total % 2:
        return False
    @lru_cache(None)
    def solve(i: int, remaining: int) -> bool:
        if remaining == 0:
            return True
        if i == len(nums) or remaining < 0:
            return False
        return solve(i + 1, remaining - nums[i]) or solve(i + 1, remaining)
    return solve(0, total // 2)
```

| Line / code | What it does |
|---|---|
| 1: `def partition_equal_memo(nums: list[int]) -> bool:` | Define the function or nested helper with its named inputs. |
| 2: `from functools import lru_cache` | Load the standard-library structure used by this method. |
| 3: `total = sum(nums)` | Update total as shown. The trace records the values before this update. |
| 4: `if total % 2:` | Choose the branch using the displayed condition. |
| 5: `return False` | Return the computed value to this call's caller. |
| 6: `@lru_cache(None)` | Cache helper results by their argument values. |
| 7: `def solve(i: int, remaining: int) -> bool:` | Define the function or nested helper with its named inputs. |
| 8: `if remaining == 0:` | Choose the branch using the displayed condition. |
| 9: `return True` | Return the computed value to this call's caller. |
| 10: `if i == len(nums) or remaining < 0:` | Choose the branch using the displayed condition. |
| 11: `return False` | Return the computed value to this call's caller. |
| 12: `return solve(i + 1, remaining - nums[i]) or solve(i + 1, remaining)` | Return the computed value to this call's caller. |
| 13: `return solve(0, total // 2)` | Return the computed value to this call's caller. |

### Equal halves

Arguments: `[[1, 5, 11, 5]]`.

| Step | Next operation or return | `nums` | `call_depth` | `total` | `i` | `remaining` | Output |
|---|---|---|---|---|---|---|---|
| 0 | Before line 2: from functools import lru_cache | `[1, 5, 11, 5]` | `0` | `'-'` | `'-'` | `'-'` | - |
| 1 | Before line 3: total = sum(nums) | `[1, 5, 11, 5]` | `0` | `'-'` | `'-'` | `'-'` | - |
| 2 | Before line 4: if total % 2: | `[1, 5, 11, 5]` | `0` | `22` | `'-'` | `'-'` | - |
| 3 | Before line 6: @lru_cache(None) | `[1, 5, 11, 5]` | `0` | `22` | `'-'` | `'-'` | - |
| 4 | Before line 7: def solve(i: int, remaining: int) -> bool: | `[1, 5, 11, 5]` | `0` | `22` | `'-'` | `'-'` | - |
| 5 | Before line 13: return solve(0, total // 2) | `[1, 5, 11, 5]` | `0` | `22` | `'-'` | `'-'` | - |
| 6 | Before line 8: if remaining == 0: | `[1, 5, 11, 5]` | `1` | `'-'` | `0` | `11` | - |
| 7 | Before line 10: if i == len(nums) or remaining < 0: | `[1, 5, 11, 5]` | `1` | `'-'` | `0` | `11` | - |
| 8 | Before line 12: return solve(i + 1, remaining - nums[i]) or solve(i + 1, remaining) | `[1, 5, 11, 5]` | `1` | `'-'` | `0` | `11` | - |
| 9 | Before line 8: if remaining == 0: | `[1, 5, 11, 5]` | `2` | `'-'` | `1` | `10` | - |
| 10 | Before line 10: if i == len(nums) or remaining < 0: | `[1, 5, 11, 5]` | `2` | `'-'` | `1` | `10` | - |
| 11 | Before line 12: return solve(i + 1, remaining - nums[i]) or solve(i + 1, remaining) | `[1, 5, 11, 5]` | `2` | `'-'` | `1` | `10` | - |
| 12 | Before line 8: if remaining == 0: | `[1, 5, 11, 5]` | `3` | `'-'` | `2` | `5` | - |
| 13 | Before line 10: if i == len(nums) or remaining < 0: | `[1, 5, 11, 5]` | `3` | `'-'` | `2` | `5` | - |
| 14 | Before line 12: return solve(i + 1, remaining - nums[i]) or solve(i + 1, remaining) | `[1, 5, 11, 5]` | `3` | `'-'` | `2` | `5` | - |
| 15 | Before line 8: if remaining == 0: | `[1, 5, 11, 5]` | `4` | `'-'` | `3` | `-6` | - |
| 16 | Before line 10: if i == len(nums) or remaining < 0: | `[1, 5, 11, 5]` | `4` | `'-'` | `3` | `-6` | - |
| 17 | Before line 11: return False | `[1, 5, 11, 5]` | `4` | `'-'` | `3` | `-6` | - |
| 18 | Return False. | `[1, 5, 11, 5]` | `4` | `'-'` | `3` | `-6` | - |
| 19 | Before line 8: if remaining == 0: | `[1, 5, 11, 5]` | `4` | `'-'` | `3` | `5` | - |
| 20 | Before line 10: if i == len(nums) or remaining < 0: | `[1, 5, 11, 5]` | `4` | `'-'` | `3` | `5` | - |
| 21 | Before line 12: return solve(i + 1, remaining - nums[i]) or solve(i + 1, remaining) | `[1, 5, 11, 5]` | `4` | `'-'` | `3` | `5` | - |
| 22 | Before line 8: if remaining == 0: | `[1, 5, 11, 5]` | `5` | `'-'` | `4` | `0` | - |
| 23 | Before line 9: return True | `[1, 5, 11, 5]` | `5` | `'-'` | `4` | `0` | - |
| 24 | Return True. | `[1, 5, 11, 5]` | `5` | `'-'` | `4` | `0` | - |
| 25 | Return True. | `[1, 5, 11, 5]` | `4` | `'-'` | `3` | `5` | - |
| 26 | Return True. | `[1, 5, 11, 5]` | `3` | `'-'` | `2` | `5` | - |
| 27 | Return True. | `[1, 5, 11, 5]` | `2` | `'-'` | `1` | `10` | - |
| 28 | Return True. | `[1, 5, 11, 5]` | `1` | `'-'` | `0` | `11` | - |
| 29 | Return True. | `[1, 5, 11, 5]` | `0` | `22` | `'-'` | `'-'` | `True` |

The outer call returns `True`, matching the notebook case. Time O(nT); auxiliary space O(nT) for memo entries plus O(n) call stack.

### Odd total

Arguments: `[[1, 2, 4]]`.

| Step | Next operation or return | `nums` | `call_depth` | `total` | Output |
|---|---|---|---|---|---|
| 0 | Before line 2: from functools import lru_cache | `[1, 2, 4]` | `0` | `'-'` | - |
| 1 | Before line 3: total = sum(nums) | `[1, 2, 4]` | `0` | `'-'` | - |
| 2 | Before line 4: if total % 2: | `[1, 2, 4]` | `0` | `7` | - |
| 3 | Before line 5: return False | `[1, 2, 4]` | `0` | `7` | - |
| 4 | Return False. | `[1, 2, 4]` | `0` | `7` | `False` |

The outer call returns `False`, matching the notebook case. Time O(nT); auxiliary space O(nT) for memo entries plus O(n) call stack.

### Mental model

- solve(i, remaining) asks whether the suffix beginning at i can make exactly remaining.
- Reduce equal partition to making one half of the total.
- Even total is necessary but not sufficient.

## Update descending capacities

Roll the item dimension into one Boolean list.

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

| Line / code | What it does |
|---|---|
| 1: `def partition_equal_capacity(nums: list[int]) -> bool:` | Define the function or nested helper with its named inputs. |
| 2: `total = sum(nums)` | Update total as shown. The trace records the values before this update. |
| 3: `if total % 2:` | Choose the branch using the displayed condition. |
| 4: `return False` | Return the computed value to this call's caller. |
| 5: `target = total // 2` | Update target as shown. The trace records the values before this update. |
| 6: `reachable = [False] * (target + 1)` | Update reachable as shown. The trace records the values before this update. |
| 7: `reachable[0] = True` | Update reachable[0] as shown. The trace records the values before this update. |
| 8: `for value in nums:` | Advance through the states selected by this loop. |
| 9: `for capacity in range(target, value - 1, -1):` | Advance through the states selected by this loop. |
| 10: `reachable[capacity] = reachable[capacity] or reachable[capacity - value]` | Update reachable[capacity] as shown. The trace records the values before this update. |
| 11: `return reachable[target]` | Return the computed value to this call's caller. |

### Equal halves

Arguments: `[[1, 5, 11, 5]]`.

| Step | Next operation or return | `nums` | `call_depth` | `total` | `target` | `reachable` | `value` | `capacity` | Output |
|---|---|---|---|---|---|---|---|---|---|
| 0 | Before line 2: total = sum(nums) | `[1, 5, 11, 5]` | `0` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 1 | Before line 3: if total % 2: | `[1, 5, 11, 5]` | `0` | `22` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 2 | Before line 5: target = total // 2 | `[1, 5, 11, 5]` | `0` | `22` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 3 | Before line 6: reachable = [False] * (target + 1) | `[1, 5, 11, 5]` | `0` | `22` | `11` | `'-'` | `'-'` | `'-'` | - |
| 4 | Before line 7: reachable[0] = True | `[1, 5, 11, 5]` | `0` | `22` | `11` | `[False, False, False, False, False, False, False, False, False, False, False, False]` | `'-'` | `'-'` | - |
| 5 | Before line 8: for value in nums: | `[1, 5, 11, 5]` | `0` | `22` | `11` | `[True, False, False, False, False, False, False, False, False, False, False, False]` | `'-'` | `'-'` | - |
| 6 | Before line 9: for capacity in range(target, value - 1, -1): | `[1, 5, 11, 5]` | `0` | `22` | `11` | `[True, False, False, False, False, False, False, False, False, False, False, False]` | `1` | `'-'` | - |
| 7 | Before line 10: reachable[capacity] = reachable[capacity] or reachable[capacity - value] | `[1, 5, 11, 5]` | `0` | `22` | `11` | `[True, False, False, False, False, False, False, False, False, False, False, False]` | `1` | `11` | - |
| 8 | Before line 9: for capacity in range(target, value - 1, -1): | `[1, 5, 11, 5]` | `0` | `22` | `11` | `[True, False, False, False, False, False, False, False, False, False, False, False]` | `1` | `11` | - |
| 9 | Before line 10: reachable[capacity] = reachable[capacity] or reachable[capacity - value] | `[1, 5, 11, 5]` | `0` | `22` | `11` | `[True, False, False, False, False, False, False, False, False, False, False, False]` | `1` | `10` | - |
| 10 | Before line 9: for capacity in range(target, value - 1, -1): | `[1, 5, 11, 5]` | `0` | `22` | `11` | `[True, False, False, False, False, False, False, False, False, False, False, False]` | `1` | `10` | - |
| 11 | Before line 10: reachable[capacity] = reachable[capacity] or reachable[capacity - value] | `[1, 5, 11, 5]` | `0` | `22` | `11` | `[True, False, False, False, False, False, False, False, False, False, False, False]` | `1` | `9` | - |
| 12 | Before line 9: for capacity in range(target, value - 1, -1): | `[1, 5, 11, 5]` | `0` | `22` | `11` | `[True, False, False, False, False, False, False, False, False, False, False, False]` | `1` | `9` | - |
| 13 | Before line 10: reachable[capacity] = reachable[capacity] or reachable[capacity - value] | `[1, 5, 11, 5]` | `0` | `22` | `11` | `[True, False, False, False, False, False, False, False, False, False, False, False]` | `1` | `8` | - |
| 14 | Before line 9: for capacity in range(target, value - 1, -1): | `[1, 5, 11, 5]` | `0` | `22` | `11` | `[True, False, False, False, False, False, False, False, False, False, False, False]` | `1` | `8` | - |
| 15 | Before line 10: reachable[capacity] = reachable[capacity] or reachable[capacity - value] | `[1, 5, 11, 5]` | `0` | `22` | `11` | `[True, False, False, False, False, False, False, False, False, False, False, False]` | `1` | `7` | - |
| 16 | Before line 9: for capacity in range(target, value - 1, -1): | `[1, 5, 11, 5]` | `0` | `22` | `11` | `[True, False, False, False, False, False, False, False, False, False, False, False]` | `1` | `7` | - |
| 17 | Before line 10: reachable[capacity] = reachable[capacity] or reachable[capacity - value] | `[1, 5, 11, 5]` | `0` | `22` | `11` | `[True, False, False, False, False, False, False, False, False, False, False, False]` | `1` | `6` | - |
| 18 | Before line 9: for capacity in range(target, value - 1, -1): | `[1, 5, 11, 5]` | `0` | `22` | `11` | `[True, False, False, False, False, False, False, False, False, False, False, False]` | `1` | `6` | - |
| 19 | Before line 10: reachable[capacity] = reachable[capacity] or reachable[capacity - value] | `[1, 5, 11, 5]` | `0` | `22` | `11` | `[True, False, False, False, False, False, False, False, False, False, False, False]` | `1` | `5` | - |
| 20 | Before line 9: for capacity in range(target, value - 1, -1): | `[1, 5, 11, 5]` | `0` | `22` | `11` | `[True, False, False, False, False, False, False, False, False, False, False, False]` | `1` | `5` | - |
| 21 | Before line 10: reachable[capacity] = reachable[capacity] or reachable[capacity - value] | `[1, 5, 11, 5]` | `0` | `22` | `11` | `[True, False, False, False, False, False, False, False, False, False, False, False]` | `1` | `4` | - |
| 22 | Before line 9: for capacity in range(target, value - 1, -1): | `[1, 5, 11, 5]` | `0` | `22` | `11` | `[True, False, False, False, False, False, False, False, False, False, False, False]` | `1` | `4` | - |
| 23 | Before line 10: reachable[capacity] = reachable[capacity] or reachable[capacity - value] | `[1, 5, 11, 5]` | `0` | `22` | `11` | `[True, False, False, False, False, False, False, False, False, False, False, False]` | `1` | `3` | - |
| 24 | Before line 9: for capacity in range(target, value - 1, -1): | `[1, 5, 11, 5]` | `0` | `22` | `11` | `[True, False, False, False, False, False, False, False, False, False, False, False]` | `1` | `3` | - |
| 25 | Before line 10: reachable[capacity] = reachable[capacity] or reachable[capacity - value] | `[1, 5, 11, 5]` | `0` | `22` | `11` | `[True, False, False, False, False, False, False, False, False, False, False, False]` | `1` | `2` | - |
| 26 | Before line 9: for capacity in range(target, value - 1, -1): | `[1, 5, 11, 5]` | `0` | `22` | `11` | `[True, False, False, False, False, False, False, False, False, False, False, False]` | `1` | `2` | - |
| 27 | Before line 10: reachable[capacity] = reachable[capacity] or reachable[capacity - value] | `[1, 5, 11, 5]` | `0` | `22` | `11` | `[True, False, False, False, False, False, False, False, False, False, False, False]` | `1` | `1` | - |
| 28 | Before line 9: for capacity in range(target, value - 1, -1): | `[1, 5, 11, 5]` | `0` | `22` | `11` | `[True, True, False, False, False, False, False, False, False, False, False, False]` | `1` | `1` | - |
| 29 | Before line 8: for value in nums: | `[1, 5, 11, 5]` | `0` | `22` | `11` | `[True, True, False, False, False, False, False, False, False, False, False, False]` | `1` | `1` | - |
| 30 | Before line 9: for capacity in range(target, value - 1, -1): | `[1, 5, 11, 5]` | `0` | `22` | `11` | `[True, True, False, False, False, False, False, False, False, False, False, False]` | `5` | `1` | - |
| 31 | Before line 10: reachable[capacity] = reachable[capacity] or reachable[capacity - value] | `[1, 5, 11, 5]` | `0` | `22` | `11` | `[True, True, False, False, False, False, False, False, False, False, False, False]` | `5` | `11` | - |
| 32 | Before line 9: for capacity in range(target, value - 1, -1): | `[1, 5, 11, 5]` | `0` | `22` | `11` | `[True, True, False, False, False, False, False, False, False, False, False, False]` | `5` | `11` | - |
| 33 | Before line 10: reachable[capacity] = reachable[capacity] or reachable[capacity - value] | `[1, 5, 11, 5]` | `0` | `22` | `11` | `[True, True, False, False, False, False, False, False, False, False, False, False]` | `5` | `10` | - |
| 34 | Before line 9: for capacity in range(target, value - 1, -1): | `[1, 5, 11, 5]` | `0` | `22` | `11` | `[True, True, False, False, False, False, False, False, False, False, False, False]` | `5` | `10` | - |
| 35 | Before line 10: reachable[capacity] = reachable[capacity] or reachable[capacity - value] | `[1, 5, 11, 5]` | `0` | `22` | `11` | `[True, True, False, False, False, False, False, False, False, False, False, False]` | `5` | `9` | - |
| 36 | Before line 9: for capacity in range(target, value - 1, -1): | `[1, 5, 11, 5]` | `0` | `22` | `11` | `[True, True, False, False, False, False, False, False, False, False, False, False]` | `5` | `9` | - |
| 37 | Before line 10: reachable[capacity] = reachable[capacity] or reachable[capacity - value] | `[1, 5, 11, 5]` | `0` | `22` | `11` | `[True, True, False, False, False, False, False, False, False, False, False, False]` | `5` | `8` | - |
| 38 | Before line 9: for capacity in range(target, value - 1, -1): | `[1, 5, 11, 5]` | `0` | `22` | `11` | `[True, True, False, False, False, False, False, False, False, False, False, False]` | `5` | `8` | - |
| 39 | Before line 10: reachable[capacity] = reachable[capacity] or reachable[capacity - value] | `[1, 5, 11, 5]` | `0` | `22` | `11` | `[True, True, False, False, False, False, False, False, False, False, False, False]` | `5` | `7` | - |
| 40 | Before line 9: for capacity in range(target, value - 1, -1): | `[1, 5, 11, 5]` | `0` | `22` | `11` | `[True, True, False, False, False, False, False, False, False, False, False, False]` | `5` | `7` | - |
| 41 | Before line 10: reachable[capacity] = reachable[capacity] or reachable[capacity - value] | `[1, 5, 11, 5]` | `0` | `22` | `11` | `[True, True, False, False, False, False, False, False, False, False, False, False]` | `5` | `6` | - |
| 42 | Before line 9: for capacity in range(target, value - 1, -1): | `[1, 5, 11, 5]` | `0` | `22` | `11` | `[True, True, False, False, False, False, True, False, False, False, False, False]` | `5` | `6` | - |
| 43 | Before line 10: reachable[capacity] = reachable[capacity] or reachable[capacity - value] | `[1, 5, 11, 5]` | `0` | `22` | `11` | `[True, True, False, False, False, False, True, False, False, False, False, False]` | `5` | `5` | - |
| 44 | Before line 9: for capacity in range(target, value - 1, -1): | `[1, 5, 11, 5]` | `0` | `22` | `11` | `[True, True, False, False, False, True, True, False, False, False, False, False]` | `5` | `5` | - |
| 45 | Before line 8: for value in nums: | `[1, 5, 11, 5]` | `0` | `22` | `11` | `[True, True, False, False, False, True, True, False, False, False, False, False]` | `5` | `5` | - |
| 46 | Before line 9: for capacity in range(target, value - 1, -1): | `[1, 5, 11, 5]` | `0` | `22` | `11` | `[True, True, False, False, False, True, True, False, False, False, False, False]` | `11` | `5` | - |
| 47 | Before line 10: reachable[capacity] = reachable[capacity] or reachable[capacity - value] | `[1, 5, 11, 5]` | `0` | `22` | `11` | `[True, True, False, False, False, True, True, False, False, False, False, False]` | `11` | `11` | - |
| 48 | Before line 9: for capacity in range(target, value - 1, -1): | `[1, 5, 11, 5]` | `0` | `22` | `11` | `[True, True, False, False, False, True, True, False, False, False, False, True]` | `11` | `11` | - |
| 49 | Before line 8: for value in nums: | `[1, 5, 11, 5]` | `0` | `22` | `11` | `[True, True, False, False, False, True, True, False, False, False, False, True]` | `11` | `11` | - |
| 50 | Before line 9: for capacity in range(target, value - 1, -1): | `[1, 5, 11, 5]` | `0` | `22` | `11` | `[True, True, False, False, False, True, True, False, False, False, False, True]` | `5` | `11` | - |
| 51 | Before line 10: reachable[capacity] = reachable[capacity] or reachable[capacity - value] | `[1, 5, 11, 5]` | `0` | `22` | `11` | `[True, True, False, False, False, True, True, False, False, False, False, True]` | `5` | `11` | - |
| 52 | Before line 9: for capacity in range(target, value - 1, -1): | `[1, 5, 11, 5]` | `0` | `22` | `11` | `[True, True, False, False, False, True, True, False, False, False, False, True]` | `5` | `11` | - |
| 53 | Before line 10: reachable[capacity] = reachable[capacity] or reachable[capacity - value] | `[1, 5, 11, 5]` | `0` | `22` | `11` | `[True, True, False, False, False, True, True, False, False, False, False, True]` | `5` | `10` | - |
| 54 | Before line 9: for capacity in range(target, value - 1, -1): | `[1, 5, 11, 5]` | `0` | `22` | `11` | `[True, True, False, False, False, True, True, False, False, False, True, True]` | `5` | `10` | - |
| 55 | Before line 10: reachable[capacity] = reachable[capacity] or reachable[capacity - value] | `[1, 5, 11, 5]` | `0` | `22` | `11` | `[True, True, False, False, False, True, True, False, False, False, True, True]` | `5` | `9` | - |
| 56 | Before line 9: for capacity in range(target, value - 1, -1): | `[1, 5, 11, 5]` | `0` | `22` | `11` | `[True, True, False, False, False, True, True, False, False, False, True, True]` | `5` | `9` | - |
| 57 | Before line 10: reachable[capacity] = reachable[capacity] or reachable[capacity - value] | `[1, 5, 11, 5]` | `0` | `22` | `11` | `[True, True, False, False, False, True, True, False, False, False, True, True]` | `5` | `8` | - |
| 58 | Before line 9: for capacity in range(target, value - 1, -1): | `[1, 5, 11, 5]` | `0` | `22` | `11` | `[True, True, False, False, False, True, True, False, False, False, True, True]` | `5` | `8` | - |
| 59 | Before line 10: reachable[capacity] = reachable[capacity] or reachable[capacity - value] | `[1, 5, 11, 5]` | `0` | `22` | `11` | `[True, True, False, False, False, True, True, False, False, False, True, True]` | `5` | `7` | - |
| 60 | Before line 9: for capacity in range(target, value - 1, -1): | `[1, 5, 11, 5]` | `0` | `22` | `11` | `[True, True, False, False, False, True, True, False, False, False, True, True]` | `5` | `7` | - |
| 61 | Before line 10: reachable[capacity] = reachable[capacity] or reachable[capacity - value] | `[1, 5, 11, 5]` | `0` | `22` | `11` | `[True, True, False, False, False, True, True, False, False, False, True, True]` | `5` | `6` | - |
| 62 | Before line 9: for capacity in range(target, value - 1, -1): | `[1, 5, 11, 5]` | `0` | `22` | `11` | `[True, True, False, False, False, True, True, False, False, False, True, True]` | `5` | `6` | - |
| 63 | Before line 10: reachable[capacity] = reachable[capacity] or reachable[capacity - value] | `[1, 5, 11, 5]` | `0` | `22` | `11` | `[True, True, False, False, False, True, True, False, False, False, True, True]` | `5` | `5` | - |
| 64 | Before line 9: for capacity in range(target, value - 1, -1): | `[1, 5, 11, 5]` | `0` | `22` | `11` | `[True, True, False, False, False, True, True, False, False, False, True, True]` | `5` | `5` | - |
| 65 | Before line 8: for value in nums: | `[1, 5, 11, 5]` | `0` | `22` | `11` | `[True, True, False, False, False, True, True, False, False, False, True, True]` | `5` | `5` | - |
| 66 | Before line 11: return reachable[target] | `[1, 5, 11, 5]` | `0` | `22` | `11` | `[True, True, False, False, False, True, True, False, False, False, True, True]` | `5` | `5` | - |
| 67 | Return True. | `[1, 5, 11, 5]` | `0` | `22` | `11` | `[True, True, False, False, False, True, True, False, False, False, True, True]` | `5` | `5` | `True` |

The outer call returns `True`, matching the notebook case. Time O(nT); auxiliary space O(T).

### Odd total

Arguments: `[[1, 2, 4]]`.

| Step | Next operation or return | `nums` | `call_depth` | `total` | Output |
|---|---|---|---|---|---|
| 0 | Before line 2: total = sum(nums) | `[1, 2, 4]` | `0` | `'-'` | - |
| 1 | Before line 3: if total % 2: | `[1, 2, 4]` | `0` | `7` | - |
| 2 | Before line 4: return False | `[1, 2, 4]` | `0` | `7` | - |
| 3 | Return False. | `[1, 2, 4]` | `0` | `7` | `False` |

The outer call returns `False`, matching the notebook case. Time O(nT); auxiliary space O(T).

### Mental model

- After processing an item, reachable[s] means some subset of processed items makes s.
- Reduce equal partition to making one half of the total.
- Even total is necessary but not sufficient.
