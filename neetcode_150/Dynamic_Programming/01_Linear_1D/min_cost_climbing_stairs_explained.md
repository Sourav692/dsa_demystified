# Min Cost Climbing Stairs: execution traces

[Notebook](min_cost_climbing_stairs.ipynb) | [Walkthrough](min_cost_climbing_stairs.html)

Snapshots record state immediately before the named Python line executes. Return rows record the value returned by that call. Call depth distinguishes nested calls.

```text
cost: [10,15,20]
start at stair 1, pay 15, jump to top
minimum cost: 15
```

## Store the full cost table

Compute the cheapest cost to every position, including the virtual top.

```python
def min_cost_stairs_table(cost: list[int]) -> int:
    n = len(cost)
    dp = [0] * (n + 1)
    for i in range(2, n + 1):
        dp[i] = min(dp[i - 1] + cost[i - 1], dp[i - 2] + cost[i - 2])
    return dp[n]
```

| Line / code | What it does |
|---|---|
| 1: `def min_cost_stairs_table(cost: list[int]) -> int:` | Define the function or nested helper with its named inputs. |
| 2: `n = len(cost)` | Update n as shown. The trace records the values before this update. |
| 3: `dp = [0] * (n + 1)` | Update dp as shown. The trace records the values before this update. |
| 4: `for i in range(2, n + 1):` | Advance through the states selected by this loop. |
| 5: `dp[i] = min(dp[i - 1] + cost[i - 1], dp[i - 2] + cost[i - 2])` | Update dp[i] as shown. The trace records the values before this update. |
| 6: `return dp[n]` | Return the computed value to this call's caller. |

### Start on stair one

Arguments: `[[10, 15, 20]]`.

| Step | Next operation or return | `cost` | `call_depth` | `n` | `dp` | `i` | Output |
|---|---|---|---|---|---|---|---|
| 0 | Before line 2: n = len(cost) | `[10, 15, 20]` | `0` | `'-'` | `'-'` | `'-'` | - |
| 1 | Before line 3: dp = [0] * (n + 1) | `[10, 15, 20]` | `0` | `3` | `'-'` | `'-'` | - |
| 2 | Before line 4: for i in range(2, n + 1): | `[10, 15, 20]` | `0` | `3` | `[0, 0, 0, 0]` | `'-'` | - |
| 3 | Before line 5: dp[i] = min(dp[i - 1] + cost[i - 1], dp[i - 2] + cost[i - 2]) | `[10, 15, 20]` | `0` | `3` | `[0, 0, 0, 0]` | `2` | - |
| 4 | Before line 4: for i in range(2, n + 1): | `[10, 15, 20]` | `0` | `3` | `[0, 0, 10, 0]` | `2` | - |
| 5 | Before line 5: dp[i] = min(dp[i - 1] + cost[i - 1], dp[i - 2] + cost[i - 2]) | `[10, 15, 20]` | `0` | `3` | `[0, 0, 10, 0]` | `3` | - |
| 6 | Before line 4: for i in range(2, n + 1): | `[10, 15, 20]` | `0` | `3` | `[0, 0, 10, 15]` | `3` | - |
| 7 | Before line 6: return dp[n] | `[10, 15, 20]` | `0` | `3` | `[0, 0, 10, 15]` | `3` | - |
| 8 | Return 15. | `[10, 15, 20]` | `0` | `3` | `[0, 0, 10, 15]` | `3` | `15` |

The outer call returns `15`, matching the notebook case. Time O(n); auxiliary space O(n).

### Only two stairs

Arguments: `[[5, 2]]`.

| Step | Next operation or return | `cost` | `call_depth` | `n` | `dp` | `i` | Output |
|---|---|---|---|---|---|---|---|
| 0 | Before line 2: n = len(cost) | `[5, 2]` | `0` | `'-'` | `'-'` | `'-'` | - |
| 1 | Before line 3: dp = [0] * (n + 1) | `[5, 2]` | `0` | `2` | `'-'` | `'-'` | - |
| 2 | Before line 4: for i in range(2, n + 1): | `[5, 2]` | `0` | `2` | `[0, 0, 0]` | `'-'` | - |
| 3 | Before line 5: dp[i] = min(dp[i - 1] + cost[i - 1], dp[i - 2] + cost[i - 2]) | `[5, 2]` | `0` | `2` | `[0, 0, 0]` | `2` | - |
| 4 | Before line 4: for i in range(2, n + 1): | `[5, 2]` | `0` | `2` | `[0, 0, 2]` | `2` | - |
| 5 | Before line 6: return dp[n] | `[5, 2]` | `0` | `2` | `[0, 0, 2]` | `2` | - |
| 6 | Return 2. | `[5, 2]` | `0` | `2` | `[0, 0, 2]` | `2` | `2` |

The outer call returns `2`, matching the notebook case. Time O(n); auxiliary space O(n).

### Mental model

- dp[i] is the minimum cost paid before reaching position i.
- Define whether a state means reaching a stair or paying for it before writing transitions.
- Space can be reduced only after checking which earlier entries the next transition needs.

## Roll the previous two costs

Retain only the two costs needed by the next position.

```python
def min_cost_stairs_rolling(cost: list[int]) -> int:
    previous_two = 0
    previous_one = 0
    for i in range(2, len(cost) + 1):
        current = min(previous_one + cost[i - 1], previous_two + cost[i - 2])
        previous_two, previous_one = previous_one, current
    return previous_one
```

| Line / code | What it does |
|---|---|
| 1: `def min_cost_stairs_rolling(cost: list[int]) -> int:` | Define the function or nested helper with its named inputs. |
| 2: `previous_two = 0` | Update previous_two as shown. The trace records the values before this update. |
| 3: `previous_one = 0` | Update previous_one as shown. The trace records the values before this update. |
| 4: `for i in range(2, len(cost) + 1):` | Advance through the states selected by this loop. |
| 5: `current = min(previous_one + cost[i - 1], previous_two + cost[i - 2])` | Update current as shown. The trace records the values before this update. |
| 6: `previous_two, previous_one = previous_one, current` | Update previous_two, previous_one as shown. The trace records the values before this update. |
| 7: `return previous_one` | Return the computed value to this call's caller. |

### Start on stair one

Arguments: `[[10, 15, 20]]`.

| Step | Next operation or return | `cost` | `call_depth` | `previous_two` | `previous_one` | `i` | `current` | Output |
|---|---|---|---|---|---|---|---|---|
| 0 | Before line 2: previous_two = 0 | `[10, 15, 20]` | `0` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 1 | Before line 3: previous_one = 0 | `[10, 15, 20]` | `0` | `0` | `'-'` | `'-'` | `'-'` | - |
| 2 | Before line 4: for i in range(2, len(cost) + 1): | `[10, 15, 20]` | `0` | `0` | `0` | `'-'` | `'-'` | - |
| 3 | Before line 5: current = min(previous_one + cost[i - 1], previous_two + cost[i - 2]) | `[10, 15, 20]` | `0` | `0` | `0` | `2` | `'-'` | - |
| 4 | Before line 6: previous_two, previous_one = previous_one, current | `[10, 15, 20]` | `0` | `0` | `0` | `2` | `10` | - |
| 5 | Before line 4: for i in range(2, len(cost) + 1): | `[10, 15, 20]` | `0` | `0` | `10` | `2` | `10` | - |
| 6 | Before line 5: current = min(previous_one + cost[i - 1], previous_two + cost[i - 2]) | `[10, 15, 20]` | `0` | `0` | `10` | `3` | `10` | - |
| 7 | Before line 6: previous_two, previous_one = previous_one, current | `[10, 15, 20]` | `0` | `0` | `10` | `3` | `15` | - |
| 8 | Before line 4: for i in range(2, len(cost) + 1): | `[10, 15, 20]` | `0` | `10` | `15` | `3` | `15` | - |
| 9 | Before line 7: return previous_one | `[10, 15, 20]` | `0` | `10` | `15` | `3` | `15` | - |
| 10 | Return 15. | `[10, 15, 20]` | `0` | `10` | `15` | `3` | `15` | `15` |

The outer call returns `15`, matching the notebook case. Time O(n); auxiliary space O(1).

### Only two stairs

Arguments: `[[5, 2]]`.

| Step | Next operation or return | `cost` | `call_depth` | `previous_two` | `previous_one` | `i` | `current` | Output |
|---|---|---|---|---|---|---|---|---|
| 0 | Before line 2: previous_two = 0 | `[5, 2]` | `0` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 1 | Before line 3: previous_one = 0 | `[5, 2]` | `0` | `0` | `'-'` | `'-'` | `'-'` | - |
| 2 | Before line 4: for i in range(2, len(cost) + 1): | `[5, 2]` | `0` | `0` | `0` | `'-'` | `'-'` | - |
| 3 | Before line 5: current = min(previous_one + cost[i - 1], previous_two + cost[i - 2]) | `[5, 2]` | `0` | `0` | `0` | `2` | `'-'` | - |
| 4 | Before line 6: previous_two, previous_one = previous_one, current | `[5, 2]` | `0` | `0` | `0` | `2` | `2` | - |
| 5 | Before line 4: for i in range(2, len(cost) + 1): | `[5, 2]` | `0` | `0` | `2` | `2` | `2` | - |
| 6 | Before line 7: return previous_one | `[5, 2]` | `0` | `0` | `2` | `2` | `2` | - |
| 7 | Return 2. | `[5, 2]` | `0` | `0` | `2` | `2` | `2` | `2` |

The outer call returns `2`, matching the notebook case. Time O(n); auxiliary space O(1).

### Mental model

- previous_two and previous_one are the completed costs for positions i-2 and i-1.
- Define whether a state means reaching a stair or paying for it before writing transitions.
- Space can be reduced only after checking which earlier entries the next transition needs.
