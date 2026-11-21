# Jump Game II: execution traces

[Notebook](jump_game_ii.ipynb) | [Walkthrough](jump_game_ii.html)

Snapshots record state immediately before the named Python line executes. Return rows record the value returned by that call. Call depth distinguishes nested calls.

```text
nums: [2, 3, 1, 1, 4]
first range ends at 2
next range reaches 4
minimum jumps: 2
```

## Store the best jump count

Relax every position reachable from each index.

```python
def jump_game_dp(nums: list[int]) -> int:
    n = len(nums)
    dp = [n + 1] * n
    dp[0] = 0
    for i in range(n):
        for j in range(i + 1, min(n, i + nums[i] + 1)):
            dp[j] = min(dp[j], dp[i] + 1)
    return dp[-1]
```

| Line / code | What it does |
|---|---|
| 1: `def jump_game_dp(nums: list[int]) -> int:` | Define the function or nested helper with its named inputs. |
| 2: `n = len(nums)` | Update n as shown. The trace records the values before this update. |
| 3: `dp = [n + 1] * n` | Update dp as shown. The trace records the values before this update. |
| 4: `dp[0] = 0` | Update dp[0] as shown. The trace records the values before this update. |
| 5: `for i in range(n):` | Advance through the states selected by this loop. |
| 6: `for j in range(i + 1, min(n, i + nums[i] + 1)):` | Advance through the states selected by this loop. |
| 7: `dp[j] = min(dp[j], dp[i] + 1)` | Update dp[j] as shown. The trace records the values before this update. |
| 8: `return dp[-1]` | Return the computed value to this call's caller. |

### Two jumps

Arguments: `[[2, 3, 1, 1, 4]]`.

| Step | Next operation or return | `nums` | `call_depth` | `n` | `dp` | `i` | `j` | Output |
|---|---|---|---|---|---|---|---|---|
| 0 | Before line 2: n = len(nums) | `[2, 3, 1, 1, 4]` | `0` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 1 | Before line 3: dp = [n + 1] * n | `[2, 3, 1, 1, 4]` | `0` | `5` | `'-'` | `'-'` | `'-'` | - |
| 2 | Before line 4: dp[0] = 0 | `[2, 3, 1, 1, 4]` | `0` | `5` | `[6, 6, 6, 6, 6]` | `'-'` | `'-'` | - |
| 3 | Before line 5: for i in range(n): | `[2, 3, 1, 1, 4]` | `0` | `5` | `[0, 6, 6, 6, 6]` | `'-'` | `'-'` | - |
| 4 | Before line 6: for j in range(i + 1, min(n, i + nums[i] + 1)): | `[2, 3, 1, 1, 4]` | `0` | `5` | `[0, 6, 6, 6, 6]` | `0` | `'-'` | - |
| 5 | Before line 7: dp[j] = min(dp[j], dp[i] + 1) | `[2, 3, 1, 1, 4]` | `0` | `5` | `[0, 6, 6, 6, 6]` | `0` | `1` | - |
| 6 | Before line 6: for j in range(i + 1, min(n, i + nums[i] + 1)): | `[2, 3, 1, 1, 4]` | `0` | `5` | `[0, 1, 6, 6, 6]` | `0` | `1` | - |
| 7 | Before line 7: dp[j] = min(dp[j], dp[i] + 1) | `[2, 3, 1, 1, 4]` | `0` | `5` | `[0, 1, 6, 6, 6]` | `0` | `2` | - |
| 8 | Before line 6: for j in range(i + 1, min(n, i + nums[i] + 1)): | `[2, 3, 1, 1, 4]` | `0` | `5` | `[0, 1, 1, 6, 6]` | `0` | `2` | - |
| 9 | Before line 5: for i in range(n): | `[2, 3, 1, 1, 4]` | `0` | `5` | `[0, 1, 1, 6, 6]` | `0` | `2` | - |
| 10 | Before line 6: for j in range(i + 1, min(n, i + nums[i] + 1)): | `[2, 3, 1, 1, 4]` | `0` | `5` | `[0, 1, 1, 6, 6]` | `1` | `2` | - |
| 11 | Before line 7: dp[j] = min(dp[j], dp[i] + 1) | `[2, 3, 1, 1, 4]` | `0` | `5` | `[0, 1, 1, 6, 6]` | `1` | `2` | - |
| 12 | Before line 6: for j in range(i + 1, min(n, i + nums[i] + 1)): | `[2, 3, 1, 1, 4]` | `0` | `5` | `[0, 1, 1, 6, 6]` | `1` | `2` | - |
| 13 | Before line 7: dp[j] = min(dp[j], dp[i] + 1) | `[2, 3, 1, 1, 4]` | `0` | `5` | `[0, 1, 1, 6, 6]` | `1` | `3` | - |
| 14 | Before line 6: for j in range(i + 1, min(n, i + nums[i] + 1)): | `[2, 3, 1, 1, 4]` | `0` | `5` | `[0, 1, 1, 2, 6]` | `1` | `3` | - |
| 15 | Before line 7: dp[j] = min(dp[j], dp[i] + 1) | `[2, 3, 1, 1, 4]` | `0` | `5` | `[0, 1, 1, 2, 6]` | `1` | `4` | - |
| 16 | Before line 6: for j in range(i + 1, min(n, i + nums[i] + 1)): | `[2, 3, 1, 1, 4]` | `0` | `5` | `[0, 1, 1, 2, 2]` | `1` | `4` | - |
| 17 | Before line 5: for i in range(n): | `[2, 3, 1, 1, 4]` | `0` | `5` | `[0, 1, 1, 2, 2]` | `1` | `4` | - |
| 18 | Before line 6: for j in range(i + 1, min(n, i + nums[i] + 1)): | `[2, 3, 1, 1, 4]` | `0` | `5` | `[0, 1, 1, 2, 2]` | `2` | `4` | - |
| 19 | Before line 7: dp[j] = min(dp[j], dp[i] + 1) | `[2, 3, 1, 1, 4]` | `0` | `5` | `[0, 1, 1, 2, 2]` | `2` | `3` | - |
| 20 | Before line 6: for j in range(i + 1, min(n, i + nums[i] + 1)): | `[2, 3, 1, 1, 4]` | `0` | `5` | `[0, 1, 1, 2, 2]` | `2` | `3` | - |
| 21 | Before line 5: for i in range(n): | `[2, 3, 1, 1, 4]` | `0` | `5` | `[0, 1, 1, 2, 2]` | `2` | `3` | - |
| 22 | Before line 6: for j in range(i + 1, min(n, i + nums[i] + 1)): | `[2, 3, 1, 1, 4]` | `0` | `5` | `[0, 1, 1, 2, 2]` | `3` | `3` | - |
| 23 | Before line 7: dp[j] = min(dp[j], dp[i] + 1) | `[2, 3, 1, 1, 4]` | `0` | `5` | `[0, 1, 1, 2, 2]` | `3` | `4` | - |
| 24 | Before line 6: for j in range(i + 1, min(n, i + nums[i] + 1)): | `[2, 3, 1, 1, 4]` | `0` | `5` | `[0, 1, 1, 2, 2]` | `3` | `4` | - |
| 25 | Before line 5: for i in range(n): | `[2, 3, 1, 1, 4]` | `0` | `5` | `[0, 1, 1, 2, 2]` | `3` | `4` | - |
| 26 | Before line 6: for j in range(i + 1, min(n, i + nums[i] + 1)): | `[2, 3, 1, 1, 4]` | `0` | `5` | `[0, 1, 1, 2, 2]` | `4` | `4` | - |
| 27 | Before line 5: for i in range(n): | `[2, 3, 1, 1, 4]` | `0` | `5` | `[0, 1, 1, 2, 2]` | `4` | `4` | - |
| 28 | Before line 8: return dp[-1] | `[2, 3, 1, 1, 4]` | `0` | `5` | `[0, 1, 1, 2, 2]` | `4` | `4` | - |
| 29 | Return 2. | `[2, 3, 1, 1, 4]` | `0` | `5` | `[0, 1, 1, 2, 2]` | `4` | `4` | `2` |

The outer call returns `2`, matching the notebook case. Time O(n²) worst case; auxiliary space O(n).

### One element

Arguments: `[[0]]`.

| Step | Next operation or return | `nums` | `call_depth` | `n` | `dp` | `i` | Output |
|---|---|---|---|---|---|---|---|
| 0 | Before line 2: n = len(nums) | `[0]` | `0` | `'-'` | `'-'` | `'-'` | - |
| 1 | Before line 3: dp = [n + 1] * n | `[0]` | `0` | `1` | `'-'` | `'-'` | - |
| 2 | Before line 4: dp[0] = 0 | `[0]` | `0` | `1` | `[2]` | `'-'` | - |
| 3 | Before line 5: for i in range(n): | `[0]` | `0` | `1` | `[0]` | `'-'` | - |
| 4 | Before line 6: for j in range(i + 1, min(n, i + nums[i] + 1)): | `[0]` | `0` | `1` | `[0]` | `0` | - |
| 5 | Before line 5: for i in range(n): | `[0]` | `0` | `1` | `[0]` | `0` | - |
| 6 | Before line 8: return dp[-1] | `[0]` | `0` | `1` | `[0]` | `0` | - |
| 7 | Return 0. | `[0]` | `0` | `1` | `[0]` | `0` | `0` |

The outer call returns `0`, matching the notebook case. Time O(n²) worst case; auxiliary space O(n).

### Mental model

- dp[j] is the smallest jump count discovered for index j.
- Count ranges of reachable positions, rather than choosing the locally largest nums[i].
- The implementation relies on the stated reachability guarantee.

## Expand one jump range

Commit a jump only after scanning every index in the current reachable range.

```python
def jump_game_greedy(nums: list[int]) -> int:
    jumps = 0
    end = 0
    farthest = 0
    for i in range(len(nums) - 1):
        farthest = max(farthest, i + nums[i])
        if i == end:
            jumps += 1
            end = farthest  # All next-jump candidates were considered.
    return jumps
```

| Line / code | What it does |
|---|---|
| 1: `def jump_game_greedy(nums: list[int]) -> int:` | Define the function or nested helper with its named inputs. |
| 2: `jumps = 0` | Update jumps as shown. The trace records the values before this update. |
| 3: `end = 0` | Update end as shown. The trace records the values before this update. |
| 4: `farthest = 0` | Update farthest as shown. The trace records the values before this update. |
| 5: `for i in range(len(nums) - 1):` | Advance through the states selected by this loop. |
| 6: `farthest = max(farthest, i + nums[i])` | Update farthest as shown. The trace records the values before this update. |
| 7: `if i == end:` | Choose the branch using the displayed condition. |
| 8: `jumps += 1` | Update jumps  as shown. The trace records the values before this update. |
| 9: `end = farthest  # All next-jump candidates were considered.` | All next-jump candidates were considered. |
| 10: `return jumps` | Return the computed value to this call's caller. |

### Two jumps

Arguments: `[[2, 3, 1, 1, 4]]`.

| Step | Next operation or return | `nums` | `call_depth` | `jumps` | `end` | `farthest` | `i` | Output |
|---|---|---|---|---|---|---|---|---|
| 0 | Before line 2: jumps = 0 | `[2, 3, 1, 1, 4]` | `0` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 1 | Before line 3: end = 0 | `[2, 3, 1, 1, 4]` | `0` | `0` | `'-'` | `'-'` | `'-'` | - |
| 2 | Before line 4: farthest = 0 | `[2, 3, 1, 1, 4]` | `0` | `0` | `0` | `'-'` | `'-'` | - |
| 3 | Before line 5: for i in range(len(nums) - 1): | `[2, 3, 1, 1, 4]` | `0` | `0` | `0` | `0` | `'-'` | - |
| 4 | Before line 6: farthest = max(farthest, i + nums[i]) | `[2, 3, 1, 1, 4]` | `0` | `0` | `0` | `0` | `0` | - |
| 5 | Before line 7: if i == end: | `[2, 3, 1, 1, 4]` | `0` | `0` | `0` | `2` | `0` | - |
| 6 | Before line 8: jumps += 1 | `[2, 3, 1, 1, 4]` | `0` | `0` | `0` | `2` | `0` | - |
| 7 | Before line 9: end = farthest | `[2, 3, 1, 1, 4]` | `0` | `1` | `0` | `2` | `0` | - |
| 8 | Before line 5: for i in range(len(nums) - 1): | `[2, 3, 1, 1, 4]` | `0` | `1` | `2` | `2` | `0` | - |
| 9 | Before line 6: farthest = max(farthest, i + nums[i]) | `[2, 3, 1, 1, 4]` | `0` | `1` | `2` | `2` | `1` | - |
| 10 | Before line 7: if i == end: | `[2, 3, 1, 1, 4]` | `0` | `1` | `2` | `4` | `1` | - |
| 11 | Before line 5: for i in range(len(nums) - 1): | `[2, 3, 1, 1, 4]` | `0` | `1` | `2` | `4` | `1` | - |
| 12 | Before line 6: farthest = max(farthest, i + nums[i]) | `[2, 3, 1, 1, 4]` | `0` | `1` | `2` | `4` | `2` | - |
| 13 | Before line 7: if i == end: | `[2, 3, 1, 1, 4]` | `0` | `1` | `2` | `4` | `2` | - |
| 14 | Before line 8: jumps += 1 | `[2, 3, 1, 1, 4]` | `0` | `1` | `2` | `4` | `2` | - |
| 15 | Before line 9: end = farthest | `[2, 3, 1, 1, 4]` | `0` | `2` | `2` | `4` | `2` | - |
| 16 | Before line 5: for i in range(len(nums) - 1): | `[2, 3, 1, 1, 4]` | `0` | `2` | `4` | `4` | `2` | - |
| 17 | Before line 6: farthest = max(farthest, i + nums[i]) | `[2, 3, 1, 1, 4]` | `0` | `2` | `4` | `4` | `3` | - |
| 18 | Before line 7: if i == end: | `[2, 3, 1, 1, 4]` | `0` | `2` | `4` | `4` | `3` | - |
| 19 | Before line 5: for i in range(len(nums) - 1): | `[2, 3, 1, 1, 4]` | `0` | `2` | `4` | `4` | `3` | - |
| 20 | Before line 10: return jumps | `[2, 3, 1, 1, 4]` | `0` | `2` | `4` | `4` | `3` | - |
| 21 | Return 2. | `[2, 3, 1, 1, 4]` | `0` | `2` | `4` | `4` | `3` | `2` |

The outer call returns `2`, matching the notebook case. Time O(n); auxiliary space O(1).

### One element

Arguments: `[[0]]`.

| Step | Next operation or return | `nums` | `call_depth` | `jumps` | `end` | `farthest` | Output |
|---|---|---|---|---|---|---|---|
| 0 | Before line 2: jumps = 0 | `[0]` | `0` | `'-'` | `'-'` | `'-'` | - |
| 1 | Before line 3: end = 0 | `[0]` | `0` | `0` | `'-'` | `'-'` | - |
| 2 | Before line 4: farthest = 0 | `[0]` | `0` | `0` | `0` | `'-'` | - |
| 3 | Before line 5: for i in range(len(nums) - 1): | `[0]` | `0` | `0` | `0` | `0` | - |
| 4 | Before line 10: return jumps | `[0]` | `0` | `0` | `0` | `0` | - |
| 5 | Return 0. | `[0]` | `0` | `0` | `0` | `0` | `0` |

The outer call returns `0`, matching the notebook case. Time O(n); auxiliary space O(1).

### Mental model

- Before crossing end, farthest includes the best next landing from the entire current range.
- Count ranges of reachable positions, rather than choosing the locally largest nums[i].
- The implementation relies on the stated reachability guarantee.
