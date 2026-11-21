# Best Time to Buy/Sell Stock with Cooldown: execution traces

[Notebook](best_time_to_buy_and_sell_stock_with_cooldown.ipynb) | [Walkthrough](best_time_to_buy_and_sell_stock_with_cooldown.html)

Snapshots record state immediately before the named Python line executes. Return rows record the value returned by that call. Call depth distinguishes nested calls.

```text
prices: [1,2,3,0,2]
buy 1, sell 2, cooldown on 3, buy 0, sell 2
profit: 1 + 2 = 3 (no cooldown would allow 4)
```

## Memoize day and holding decisions

On each day either wait or act: sell (then skip a day) when holding, buy when not.

```python
def max_profit_memo(prices: list[int]) -> int:
    from functools import lru_cache
    @lru_cache(None)
    def best(day: int, holding: bool) -> int:
        if day >= len(prices):
            return 0
        wait = best(day + 1, holding)
        if holding:
            return max(wait, prices[day] + best(day + 2, False))
        return max(wait, best(day + 1, True) - prices[day])
    return best(0, False)
```

| Line / code | What it does |
|---|---|
| 1: `def max_profit_memo(prices: list[int]) -> int:` | Define the function or nested helper with its named inputs. |
| 2: `from functools import lru_cache` | Load the standard-library structure used by this method. |
| 3: `@lru_cache(None)` | Cache helper results by their argument values. |
| 4: `def best(day: int, holding: bool) -> int:` | Define the function or nested helper with its named inputs. |
| 5: `if day >= len(prices):` | Choose the branch using the displayed condition. |
| 6: `return 0` | Return the computed value to this call's caller. |
| 7: `wait = best(day + 1, holding)` | Update wait as shown. The trace records the values before this update. |
| 8: `if holding:` | Choose the branch using the displayed condition. |
| 9: `return max(wait, prices[day] + best(day + 2, False))` | Return the computed value to this call's caller. |
| 10: `return max(wait, best(day + 1, True) - prices[day])` | Return the computed value to this call's caller. |
| 11: `return best(0, False)` | Return the computed value to this call's caller. |

### Cooldown costs a trade

Arguments: `[[1, 2, 3, 0, 2]]`.

| Step | Next operation or return | `prices` | `call_depth` | `day` | `holding` | `wait` | Output |
|---|---|---|---|---|---|---|---|
| 0 | Before line 2: from functools import lru_cache | `[1, 2, 3, 0, 2]` | `0` | `'-'` | `'-'` | `'-'` | - |
| 1 | Before line 3: @lru_cache(None) | `[1, 2, 3, 0, 2]` | `0` | `'-'` | `'-'` | `'-'` | - |
| 2 | Before line 4: def best(day: int, holding: bool) -> int: | `[1, 2, 3, 0, 2]` | `0` | `'-'` | `'-'` | `'-'` | - |
| 3 | Before line 11: return best(0, False) | `[1, 2, 3, 0, 2]` | `0` | `'-'` | `'-'` | `'-'` | - |
| 4 | Before line 5: if day >= len(prices): | `[1, 2, 3, 0, 2]` | `1` | `0` | `False` | `'-'` | - |
| 5 | Before line 7: wait = best(day + 1, holding) | `[1, 2, 3, 0, 2]` | `1` | `0` | `False` | `'-'` | - |
| 6 | Before line 5: if day >= len(prices): | `[1, 2, 3, 0, 2]` | `2` | `1` | `False` | `'-'` | - |
| 7 | Before line 7: wait = best(day + 1, holding) | `[1, 2, 3, 0, 2]` | `2` | `1` | `False` | `'-'` | - |
| 8 | Before line 5: if day >= len(prices): | `[1, 2, 3, 0, 2]` | `3` | `2` | `False` | `'-'` | - |
| 9 | Before line 7: wait = best(day + 1, holding) | `[1, 2, 3, 0, 2]` | `3` | `2` | `False` | `'-'` | - |
| 10 | Before line 5: if day >= len(prices): | `[1, 2, 3, 0, 2]` | `4` | `3` | `False` | `'-'` | - |
| 11 | Before line 7: wait = best(day + 1, holding) | `[1, 2, 3, 0, 2]` | `4` | `3` | `False` | `'-'` | - |
| 12 | Before line 5: if day >= len(prices): | `[1, 2, 3, 0, 2]` | `5` | `4` | `False` | `'-'` | - |
| 13 | Before line 7: wait = best(day + 1, holding) | `[1, 2, 3, 0, 2]` | `5` | `4` | `False` | `'-'` | - |
| 14 | Before line 5: if day >= len(prices): | `[1, 2, 3, 0, 2]` | `6` | `5` | `False` | `'-'` | - |
| 15 | Before line 6: return 0 | `[1, 2, 3, 0, 2]` | `6` | `5` | `False` | `'-'` | - |
| 16 | Return 0. | `[1, 2, 3, 0, 2]` | `6` | `5` | `False` | `'-'` | - |
| 17 | Before line 8: if holding: | `[1, 2, 3, 0, 2]` | `5` | `4` | `False` | `0` | - |
| 18 | Before line 10: return max(wait, best(day + 1, True) - prices[day]) | `[1, 2, 3, 0, 2]` | `5` | `4` | `False` | `0` | - |
| 19 | Before line 5: if day >= len(prices): | `[1, 2, 3, 0, 2]` | `6` | `5` | `True` | `'-'` | - |
| 20 | Before line 6: return 0 | `[1, 2, 3, 0, 2]` | `6` | `5` | `True` | `'-'` | - |
| 21 | Return 0. | `[1, 2, 3, 0, 2]` | `6` | `5` | `True` | `'-'` | - |
| 22 | Return 0. | `[1, 2, 3, 0, 2]` | `5` | `4` | `False` | `0` | - |
| 23 | Before line 8: if holding: | `[1, 2, 3, 0, 2]` | `4` | `3` | `False` | `0` | - |
| 24 | Before line 10: return max(wait, best(day + 1, True) - prices[day]) | `[1, 2, 3, 0, 2]` | `4` | `3` | `False` | `0` | - |
| 25 | Before line 5: if day >= len(prices): | `[1, 2, 3, 0, 2]` | `5` | `4` | `True` | `'-'` | - |
| 26 | Before line 7: wait = best(day + 1, holding) | `[1, 2, 3, 0, 2]` | `5` | `4` | `True` | `'-'` | - |
| 27 | Before line 8: if holding: | `[1, 2, 3, 0, 2]` | `5` | `4` | `True` | `0` | - |
| 28 | Before line 9: return max(wait, prices[day] + best(day + 2, False)) | `[1, 2, 3, 0, 2]` | `5` | `4` | `True` | `0` | - |
| 29 | Before line 5: if day >= len(prices): | `[1, 2, 3, 0, 2]` | `6` | `6` | `False` | `'-'` | - |
| 30 | Before line 6: return 0 | `[1, 2, 3, 0, 2]` | `6` | `6` | `False` | `'-'` | - |
| 31 | Return 0. | `[1, 2, 3, 0, 2]` | `6` | `6` | `False` | `'-'` | - |
| 32 | Return 2. | `[1, 2, 3, 0, 2]` | `5` | `4` | `True` | `0` | - |
| 33 | Return 2. | `[1, 2, 3, 0, 2]` | `4` | `3` | `False` | `0` | - |
| 34 | Before line 8: if holding: | `[1, 2, 3, 0, 2]` | `3` | `2` | `False` | `2` | - |
| 35 | Before line 10: return max(wait, best(day + 1, True) - prices[day]) | `[1, 2, 3, 0, 2]` | `3` | `2` | `False` | `2` | - |
| 36 | Before line 5: if day >= len(prices): | `[1, 2, 3, 0, 2]` | `4` | `3` | `True` | `'-'` | - |
| 37 | Before line 7: wait = best(day + 1, holding) | `[1, 2, 3, 0, 2]` | `4` | `3` | `True` | `'-'` | - |
| 38 | Before line 8: if holding: | `[1, 2, 3, 0, 2]` | `4` | `3` | `True` | `2` | - |
| 39 | Before line 9: return max(wait, prices[day] + best(day + 2, False)) | `[1, 2, 3, 0, 2]` | `4` | `3` | `True` | `2` | - |
| 40 | Return 2. | `[1, 2, 3, 0, 2]` | `4` | `3` | `True` | `2` | - |
| 41 | Return 2. | `[1, 2, 3, 0, 2]` | `3` | `2` | `False` | `2` | - |
| 42 | Before line 8: if holding: | `[1, 2, 3, 0, 2]` | `2` | `1` | `False` | `2` | - |
| 43 | Before line 10: return max(wait, best(day + 1, True) - prices[day]) | `[1, 2, 3, 0, 2]` | `2` | `1` | `False` | `2` | - |
| 44 | Before line 5: if day >= len(prices): | `[1, 2, 3, 0, 2]` | `3` | `2` | `True` | `'-'` | - |
| 45 | Before line 7: wait = best(day + 1, holding) | `[1, 2, 3, 0, 2]` | `3` | `2` | `True` | `'-'` | - |
| 46 | Before line 8: if holding: | `[1, 2, 3, 0, 2]` | `3` | `2` | `True` | `2` | - |
| 47 | Before line 9: return max(wait, prices[day] + best(day + 2, False)) | `[1, 2, 3, 0, 2]` | `3` | `2` | `True` | `2` | - |
| 48 | Return 3. | `[1, 2, 3, 0, 2]` | `3` | `2` | `True` | `2` | - |
| 49 | Return 2. | `[1, 2, 3, 0, 2]` | `2` | `1` | `False` | `2` | - |
| 50 | Before line 8: if holding: | `[1, 2, 3, 0, 2]` | `1` | `0` | `False` | `2` | - |
| 51 | Before line 10: return max(wait, best(day + 1, True) - prices[day]) | `[1, 2, 3, 0, 2]` | `1` | `0` | `False` | `2` | - |
| 52 | Before line 5: if day >= len(prices): | `[1, 2, 3, 0, 2]` | `2` | `1` | `True` | `'-'` | - |
| 53 | Before line 7: wait = best(day + 1, holding) | `[1, 2, 3, 0, 2]` | `2` | `1` | `True` | `'-'` | - |
| 54 | Before line 8: if holding: | `[1, 2, 3, 0, 2]` | `2` | `1` | `True` | `3` | - |
| 55 | Before line 9: return max(wait, prices[day] + best(day + 2, False)) | `[1, 2, 3, 0, 2]` | `2` | `1` | `True` | `3` | - |
| 56 | Return 4. | `[1, 2, 3, 0, 2]` | `2` | `1` | `True` | `3` | - |
| 57 | Return 3. | `[1, 2, 3, 0, 2]` | `1` | `0` | `False` | `2` | - |
| 58 | Return 3. | `[1, 2, 3, 0, 2]` | `0` | `'-'` | `'-'` | `'-'` | `3` |

The outer call returns `3`, matching the notebook case. Time O(n); auxiliary space O(n) for 2(n+1) memo entries plus O(n) call stack.

### Back-to-back trade blocked

Arguments: `[[1, 3, 1, 3]]`.

| Step | Next operation or return | `prices` | `call_depth` | `day` | `holding` | `wait` | Output |
|---|---|---|---|---|---|---|---|
| 0 | Before line 2: from functools import lru_cache | `[1, 3, 1, 3]` | `0` | `'-'` | `'-'` | `'-'` | - |
| 1 | Before line 3: @lru_cache(None) | `[1, 3, 1, 3]` | `0` | `'-'` | `'-'` | `'-'` | - |
| 2 | Before line 4: def best(day: int, holding: bool) -> int: | `[1, 3, 1, 3]` | `0` | `'-'` | `'-'` | `'-'` | - |
| 3 | Before line 11: return best(0, False) | `[1, 3, 1, 3]` | `0` | `'-'` | `'-'` | `'-'` | - |
| 4 | Before line 5: if day >= len(prices): | `[1, 3, 1, 3]` | `1` | `0` | `False` | `'-'` | - |
| 5 | Before line 7: wait = best(day + 1, holding) | `[1, 3, 1, 3]` | `1` | `0` | `False` | `'-'` | - |
| 6 | Before line 5: if day >= len(prices): | `[1, 3, 1, 3]` | `2` | `1` | `False` | `'-'` | - |
| 7 | Before line 7: wait = best(day + 1, holding) | `[1, 3, 1, 3]` | `2` | `1` | `False` | `'-'` | - |
| 8 | Before line 5: if day >= len(prices): | `[1, 3, 1, 3]` | `3` | `2` | `False` | `'-'` | - |
| 9 | Before line 7: wait = best(day + 1, holding) | `[1, 3, 1, 3]` | `3` | `2` | `False` | `'-'` | - |
| 10 | Before line 5: if day >= len(prices): | `[1, 3, 1, 3]` | `4` | `3` | `False` | `'-'` | - |
| 11 | Before line 7: wait = best(day + 1, holding) | `[1, 3, 1, 3]` | `4` | `3` | `False` | `'-'` | - |
| 12 | Before line 5: if day >= len(prices): | `[1, 3, 1, 3]` | `5` | `4` | `False` | `'-'` | - |
| 13 | Before line 6: return 0 | `[1, 3, 1, 3]` | `5` | `4` | `False` | `'-'` | - |
| 14 | Return 0. | `[1, 3, 1, 3]` | `5` | `4` | `False` | `'-'` | - |
| 15 | Before line 8: if holding: | `[1, 3, 1, 3]` | `4` | `3` | `False` | `0` | - |
| 16 | Before line 10: return max(wait, best(day + 1, True) - prices[day]) | `[1, 3, 1, 3]` | `4` | `3` | `False` | `0` | - |
| 17 | Before line 5: if day >= len(prices): | `[1, 3, 1, 3]` | `5` | `4` | `True` | `'-'` | - |
| 18 | Before line 6: return 0 | `[1, 3, 1, 3]` | `5` | `4` | `True` | `'-'` | - |
| 19 | Return 0. | `[1, 3, 1, 3]` | `5` | `4` | `True` | `'-'` | - |
| 20 | Return 0. | `[1, 3, 1, 3]` | `4` | `3` | `False` | `0` | - |
| 21 | Before line 8: if holding: | `[1, 3, 1, 3]` | `3` | `2` | `False` | `0` | - |
| 22 | Before line 10: return max(wait, best(day + 1, True) - prices[day]) | `[1, 3, 1, 3]` | `3` | `2` | `False` | `0` | - |
| 23 | Before line 5: if day >= len(prices): | `[1, 3, 1, 3]` | `4` | `3` | `True` | `'-'` | - |
| 24 | Before line 7: wait = best(day + 1, holding) | `[1, 3, 1, 3]` | `4` | `3` | `True` | `'-'` | - |
| 25 | Before line 8: if holding: | `[1, 3, 1, 3]` | `4` | `3` | `True` | `0` | - |
| 26 | Before line 9: return max(wait, prices[day] + best(day + 2, False)) | `[1, 3, 1, 3]` | `4` | `3` | `True` | `0` | - |
| 27 | Before line 5: if day >= len(prices): | `[1, 3, 1, 3]` | `5` | `5` | `False` | `'-'` | - |
| 28 | Before line 6: return 0 | `[1, 3, 1, 3]` | `5` | `5` | `False` | `'-'` | - |
| 29 | Return 0. | `[1, 3, 1, 3]` | `5` | `5` | `False` | `'-'` | - |
| 30 | Return 3. | `[1, 3, 1, 3]` | `4` | `3` | `True` | `0` | - |
| 31 | Return 2. | `[1, 3, 1, 3]` | `3` | `2` | `False` | `0` | - |
| 32 | Before line 8: if holding: | `[1, 3, 1, 3]` | `2` | `1` | `False` | `2` | - |
| 33 | Before line 10: return max(wait, best(day + 1, True) - prices[day]) | `[1, 3, 1, 3]` | `2` | `1` | `False` | `2` | - |
| 34 | Before line 5: if day >= len(prices): | `[1, 3, 1, 3]` | `3` | `2` | `True` | `'-'` | - |
| 35 | Before line 7: wait = best(day + 1, holding) | `[1, 3, 1, 3]` | `3` | `2` | `True` | `'-'` | - |
| 36 | Before line 8: if holding: | `[1, 3, 1, 3]` | `3` | `2` | `True` | `3` | - |
| 37 | Before line 9: return max(wait, prices[day] + best(day + 2, False)) | `[1, 3, 1, 3]` | `3` | `2` | `True` | `3` | - |
| 38 | Return 3. | `[1, 3, 1, 3]` | `3` | `2` | `True` | `3` | - |
| 39 | Return 2. | `[1, 3, 1, 3]` | `2` | `1` | `False` | `2` | - |
| 40 | Before line 8: if holding: | `[1, 3, 1, 3]` | `1` | `0` | `False` | `2` | - |
| 41 | Before line 10: return max(wait, best(day + 1, True) - prices[day]) | `[1, 3, 1, 3]` | `1` | `0` | `False` | `2` | - |
| 42 | Before line 5: if day >= len(prices): | `[1, 3, 1, 3]` | `2` | `1` | `True` | `'-'` | - |
| 43 | Before line 7: wait = best(day + 1, holding) | `[1, 3, 1, 3]` | `2` | `1` | `True` | `'-'` | - |
| 44 | Before line 8: if holding: | `[1, 3, 1, 3]` | `2` | `1` | `True` | `3` | - |
| 45 | Before line 9: return max(wait, prices[day] + best(day + 2, False)) | `[1, 3, 1, 3]` | `2` | `1` | `True` | `3` | - |
| 46 | Return 3. | `[1, 3, 1, 3]` | `2` | `1` | `True` | `3` | - |
| 47 | Return 2. | `[1, 3, 1, 3]` | `1` | `0` | `False` | `2` | - |
| 48 | Return 2. | `[1, 3, 1, 3]` | `0` | `'-'` | `'-'` | `'-'` | `2` |

The outer call returns `2`, matching the notebook case. Time O(n); auxiliary space O(n) for 2(n+1) memo entries plus O(n) call stack.

### Mental model

- best(day, holding) is the largest profit obtainable from day onward in that holding state.
- Name each end-of-day state before writing a transition.
- Update all states from the previous day's values in one tuple assignment.

## Roll hold, sold, and rest

Keep the best profit for each end-of-day state and update all three together from yesterday's values.

```python
def max_profit_states(prices: list[int]) -> int:
    if not prices:
        return 0
    hold, sold, rest = -prices[0], 0, 0
    for i in range(1, len(prices)):
        hold, sold, rest = max(hold, rest - prices[i]), hold + prices[i], max(rest, sold)
    return max(sold, rest)
```

| Line / code | What it does |
|---|---|
| 1: `def max_profit_states(prices: list[int]) -> int:` | Define the function or nested helper with its named inputs. |
| 2: `if not prices:` | Choose the branch using the displayed condition. |
| 3: `return 0` | Return the computed value to this call's caller. |
| 4: `hold, sold, rest = -prices[0], 0, 0` | Update hold, sold, rest as shown. The trace records the values before this update. |
| 5: `for i in range(1, len(prices)):` | Advance through the states selected by this loop. |
| 6: `hold, sold, rest = max(hold, rest - prices[i]), hold + prices[i], max(rest, sold)` | Update hold, sold, rest as shown. The trace records the values before this update. |
| 7: `return max(sold, rest)` | Return the computed value to this call's caller. |

### Cooldown costs a trade

Arguments: `[[1, 2, 3, 0, 2]]`.

| Step | Next operation or return | `prices` | `call_depth` | `hold` | `sold` | `rest` | `i` | Output |
|---|---|---|---|---|---|---|---|---|
| 0 | Before line 2: if not prices: | `[1, 2, 3, 0, 2]` | `0` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 1 | Before line 4: hold, sold, rest = -prices[0], 0, 0 | `[1, 2, 3, 0, 2]` | `0` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 2 | Before line 5: for i in range(1, len(prices)): | `[1, 2, 3, 0, 2]` | `0` | `-1` | `0` | `0` | `'-'` | - |
| 3 | Before line 6: hold, sold, rest = max(hold, rest - prices[i]), hold + prices[i], max(rest, sold) | `[1, 2, 3, 0, 2]` | `0` | `-1` | `0` | `0` | `1` | - |
| 4 | Before line 5: for i in range(1, len(prices)): | `[1, 2, 3, 0, 2]` | `0` | `-1` | `1` | `0` | `1` | - |
| 5 | Before line 6: hold, sold, rest = max(hold, rest - prices[i]), hold + prices[i], max(rest, sold) | `[1, 2, 3, 0, 2]` | `0` | `-1` | `1` | `0` | `2` | - |
| 6 | Before line 5: for i in range(1, len(prices)): | `[1, 2, 3, 0, 2]` | `0` | `-1` | `2` | `1` | `2` | - |
| 7 | Before line 6: hold, sold, rest = max(hold, rest - prices[i]), hold + prices[i], max(rest, sold) | `[1, 2, 3, 0, 2]` | `0` | `-1` | `2` | `1` | `3` | - |
| 8 | Before line 5: for i in range(1, len(prices)): | `[1, 2, 3, 0, 2]` | `0` | `1` | `-1` | `2` | `3` | - |
| 9 | Before line 6: hold, sold, rest = max(hold, rest - prices[i]), hold + prices[i], max(rest, sold) | `[1, 2, 3, 0, 2]` | `0` | `1` | `-1` | `2` | `4` | - |
| 10 | Before line 5: for i in range(1, len(prices)): | `[1, 2, 3, 0, 2]` | `0` | `1` | `3` | `2` | `4` | - |
| 11 | Before line 7: return max(sold, rest) | `[1, 2, 3, 0, 2]` | `0` | `1` | `3` | `2` | `4` | - |
| 12 | Return 3. | `[1, 2, 3, 0, 2]` | `0` | `1` | `3` | `2` | `4` | `3` |

The outer call returns `3`, matching the notebook case. Time O(n); auxiliary space O(1).

### Back-to-back trade blocked

Arguments: `[[1, 3, 1, 3]]`.

| Step | Next operation or return | `prices` | `call_depth` | `hold` | `sold` | `rest` | `i` | Output |
|---|---|---|---|---|---|---|---|---|
| 0 | Before line 2: if not prices: | `[1, 3, 1, 3]` | `0` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 1 | Before line 4: hold, sold, rest = -prices[0], 0, 0 | `[1, 3, 1, 3]` | `0` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 2 | Before line 5: for i in range(1, len(prices)): | `[1, 3, 1, 3]` | `0` | `-1` | `0` | `0` | `'-'` | - |
| 3 | Before line 6: hold, sold, rest = max(hold, rest - prices[i]), hold + prices[i], max(rest, sold) | `[1, 3, 1, 3]` | `0` | `-1` | `0` | `0` | `1` | - |
| 4 | Before line 5: for i in range(1, len(prices)): | `[1, 3, 1, 3]` | `0` | `-1` | `2` | `0` | `1` | - |
| 5 | Before line 6: hold, sold, rest = max(hold, rest - prices[i]), hold + prices[i], max(rest, sold) | `[1, 3, 1, 3]` | `0` | `-1` | `2` | `0` | `2` | - |
| 6 | Before line 5: for i in range(1, len(prices)): | `[1, 3, 1, 3]` | `0` | `-1` | `0` | `2` | `2` | - |
| 7 | Before line 6: hold, sold, rest = max(hold, rest - prices[i]), hold + prices[i], max(rest, sold) | `[1, 3, 1, 3]` | `0` | `-1` | `0` | `2` | `3` | - |
| 8 | Before line 5: for i in range(1, len(prices)): | `[1, 3, 1, 3]` | `0` | `-1` | `2` | `2` | `3` | - |
| 9 | Before line 7: return max(sold, rest) | `[1, 3, 1, 3]` | `0` | `-1` | `2` | `2` | `3` | - |
| 10 | Return 2. | `[1, 3, 1, 3]` | `0` | `-1` | `2` | `2` | `3` | `2` |

The outer call returns `2`, matching the notebook case. Time O(n); auxiliary space O(1).

### Mental model

- After day i, hold, sold, and rest are the best profits ending day i holding a share, having sold that day, or free to buy.
- Name each end-of-day state before writing a transition.
- Update all states from the previous day's values in one tuple assignment.
