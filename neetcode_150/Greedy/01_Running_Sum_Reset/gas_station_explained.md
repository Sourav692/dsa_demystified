# Gas Station: execution traces

[Notebook](gas_station.ipynb) | [Walkthrough](gas_station.html)

Snapshots record state immediately before the named Python line executes. Return rows record the value returned by that call. Call depth distinguishes nested calls.

```text
gas:  [1, 2, 3, 4, 5]
cost: [3, 4, 5, 1, 2]
net:  [-2,-2,-2, 3, 3]
start 3 completes the circle
```

## Try every starting station

Simulate a full trip from each candidate, stopping that trip when fuel becomes negative.

```python
def gas_station_brute(gas: list[int], cost: list[int]) -> int:
    n = len(gas)
    for start in range(n):
        fuel = 0
        for offset in range(n):
            i = (start + offset) % n
            fuel += gas[i] - cost[i]
            if fuel < 0:
                break
        else:
            return start
    return -1
```

| Line / code | What it does |
|---|---|
| 1: `def gas_station_brute(gas: list[int], cost: list[int]) -> int:` | Define the function or nested helper with its named inputs. |
| 2: `n = len(gas)` | Update n as shown. The trace records the values before this update. |
| 3: `for start in range(n):` | Advance through the states selected by this loop. |
| 4: `fuel = 0` | Update fuel as shown. The trace records the values before this update. |
| 5: `for offset in range(n):` | Advance through the states selected by this loop. |
| 6: `i = (start + offset) % n` | Update i as shown. The trace records the values before this update. |
| 7: `fuel += gas[i] - cost[i]` | Update fuel  as shown. The trace records the values before this update. |
| 8: `if fuel < 0:` | Choose the branch using the displayed condition. |
| 9: `break` | Update break as shown. The trace records the values before this update. |
| 10: `else:` | Choose the branch using the displayed condition. |
| 11: `return start` | Return the computed value to this call's caller. |
| 12: `return -1` | Return the computed value to this call's caller. |

### One valid start

Arguments: `[[1, 2, 3, 4, 5], [3, 4, 5, 1, 2]]`.

| Step | Next operation or return | `gas` | `cost` | `call_depth` | `n` | `start` | `fuel` | `offset` | `i` | Output |
|---|---|---|---|---|---|---|---|---|---|---|
| 0 | Before line 2: n = len(gas) | `[1, 2, 3, 4, 5]` | `[3, 4, 5, 1, 2]` | `0` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 1 | Before line 3: for start in range(n): | `[1, 2, 3, 4, 5]` | `[3, 4, 5, 1, 2]` | `0` | `5` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 2 | Before line 4: fuel = 0 | `[1, 2, 3, 4, 5]` | `[3, 4, 5, 1, 2]` | `0` | `5` | `0` | `'-'` | `'-'` | `'-'` | - |
| 3 | Before line 5: for offset in range(n): | `[1, 2, 3, 4, 5]` | `[3, 4, 5, 1, 2]` | `0` | `5` | `0` | `0` | `'-'` | `'-'` | - |
| 4 | Before line 6: i = (start + offset) % n | `[1, 2, 3, 4, 5]` | `[3, 4, 5, 1, 2]` | `0` | `5` | `0` | `0` | `0` | `'-'` | - |
| 5 | Before line 7: fuel += gas[i] - cost[i] | `[1, 2, 3, 4, 5]` | `[3, 4, 5, 1, 2]` | `0` | `5` | `0` | `0` | `0` | `0` | - |
| 6 | Before line 8: if fuel < 0: | `[1, 2, 3, 4, 5]` | `[3, 4, 5, 1, 2]` | `0` | `5` | `0` | `-2` | `0` | `0` | - |
| 7 | Before line 9: break | `[1, 2, 3, 4, 5]` | `[3, 4, 5, 1, 2]` | `0` | `5` | `0` | `-2` | `0` | `0` | - |
| 8 | Before line 3: for start in range(n): | `[1, 2, 3, 4, 5]` | `[3, 4, 5, 1, 2]` | `0` | `5` | `0` | `-2` | `0` | `0` | - |
| 9 | Before line 4: fuel = 0 | `[1, 2, 3, 4, 5]` | `[3, 4, 5, 1, 2]` | `0` | `5` | `1` | `-2` | `0` | `0` | - |
| 10 | Before line 5: for offset in range(n): | `[1, 2, 3, 4, 5]` | `[3, 4, 5, 1, 2]` | `0` | `5` | `1` | `0` | `0` | `0` | - |
| 11 | Before line 6: i = (start + offset) % n | `[1, 2, 3, 4, 5]` | `[3, 4, 5, 1, 2]` | `0` | `5` | `1` | `0` | `0` | `0` | - |
| 12 | Before line 7: fuel += gas[i] - cost[i] | `[1, 2, 3, 4, 5]` | `[3, 4, 5, 1, 2]` | `0` | `5` | `1` | `0` | `0` | `1` | - |
| 13 | Before line 8: if fuel < 0: | `[1, 2, 3, 4, 5]` | `[3, 4, 5, 1, 2]` | `0` | `5` | `1` | `-2` | `0` | `1` | - |
| 14 | Before line 9: break | `[1, 2, 3, 4, 5]` | `[3, 4, 5, 1, 2]` | `0` | `5` | `1` | `-2` | `0` | `1` | - |
| 15 | Before line 3: for start in range(n): | `[1, 2, 3, 4, 5]` | `[3, 4, 5, 1, 2]` | `0` | `5` | `1` | `-2` | `0` | `1` | - |
| 16 | Before line 4: fuel = 0 | `[1, 2, 3, 4, 5]` | `[3, 4, 5, 1, 2]` | `0` | `5` | `2` | `-2` | `0` | `1` | - |
| 17 | Before line 5: for offset in range(n): | `[1, 2, 3, 4, 5]` | `[3, 4, 5, 1, 2]` | `0` | `5` | `2` | `0` | `0` | `1` | - |
| 18 | Before line 6: i = (start + offset) % n | `[1, 2, 3, 4, 5]` | `[3, 4, 5, 1, 2]` | `0` | `5` | `2` | `0` | `0` | `1` | - |
| 19 | Before line 7: fuel += gas[i] - cost[i] | `[1, 2, 3, 4, 5]` | `[3, 4, 5, 1, 2]` | `0` | `5` | `2` | `0` | `0` | `2` | - |
| 20 | Before line 8: if fuel < 0: | `[1, 2, 3, 4, 5]` | `[3, 4, 5, 1, 2]` | `0` | `5` | `2` | `-2` | `0` | `2` | - |
| 21 | Before line 9: break | `[1, 2, 3, 4, 5]` | `[3, 4, 5, 1, 2]` | `0` | `5` | `2` | `-2` | `0` | `2` | - |
| 22 | Before line 3: for start in range(n): | `[1, 2, 3, 4, 5]` | `[3, 4, 5, 1, 2]` | `0` | `5` | `2` | `-2` | `0` | `2` | - |
| 23 | Before line 4: fuel = 0 | `[1, 2, 3, 4, 5]` | `[3, 4, 5, 1, 2]` | `0` | `5` | `3` | `-2` | `0` | `2` | - |
| 24 | Before line 5: for offset in range(n): | `[1, 2, 3, 4, 5]` | `[3, 4, 5, 1, 2]` | `0` | `5` | `3` | `0` | `0` | `2` | - |
| 25 | Before line 6: i = (start + offset) % n | `[1, 2, 3, 4, 5]` | `[3, 4, 5, 1, 2]` | `0` | `5` | `3` | `0` | `0` | `2` | - |
| 26 | Before line 7: fuel += gas[i] - cost[i] | `[1, 2, 3, 4, 5]` | `[3, 4, 5, 1, 2]` | `0` | `5` | `3` | `0` | `0` | `3` | - |
| 27 | Before line 8: if fuel < 0: | `[1, 2, 3, 4, 5]` | `[3, 4, 5, 1, 2]` | `0` | `5` | `3` | `3` | `0` | `3` | - |
| 28 | Before line 5: for offset in range(n): | `[1, 2, 3, 4, 5]` | `[3, 4, 5, 1, 2]` | `0` | `5` | `3` | `3` | `0` | `3` | - |
| 29 | Before line 6: i = (start + offset) % n | `[1, 2, 3, 4, 5]` | `[3, 4, 5, 1, 2]` | `0` | `5` | `3` | `3` | `1` | `3` | - |
| 30 | Before line 7: fuel += gas[i] - cost[i] | `[1, 2, 3, 4, 5]` | `[3, 4, 5, 1, 2]` | `0` | `5` | `3` | `3` | `1` | `4` | - |
| 31 | Before line 8: if fuel < 0: | `[1, 2, 3, 4, 5]` | `[3, 4, 5, 1, 2]` | `0` | `5` | `3` | `6` | `1` | `4` | - |
| 32 | Before line 5: for offset in range(n): | `[1, 2, 3, 4, 5]` | `[3, 4, 5, 1, 2]` | `0` | `5` | `3` | `6` | `1` | `4` | - |
| 33 | Before line 6: i = (start + offset) % n | `[1, 2, 3, 4, 5]` | `[3, 4, 5, 1, 2]` | `0` | `5` | `3` | `6` | `2` | `4` | - |
| 34 | Before line 7: fuel += gas[i] - cost[i] | `[1, 2, 3, 4, 5]` | `[3, 4, 5, 1, 2]` | `0` | `5` | `3` | `6` | `2` | `0` | - |
| 35 | Before line 8: if fuel < 0: | `[1, 2, 3, 4, 5]` | `[3, 4, 5, 1, 2]` | `0` | `5` | `3` | `4` | `2` | `0` | - |
| 36 | Before line 5: for offset in range(n): | `[1, 2, 3, 4, 5]` | `[3, 4, 5, 1, 2]` | `0` | `5` | `3` | `4` | `2` | `0` | - |
| 37 | Before line 6: i = (start + offset) % n | `[1, 2, 3, 4, 5]` | `[3, 4, 5, 1, 2]` | `0` | `5` | `3` | `4` | `3` | `0` | - |
| 38 | Before line 7: fuel += gas[i] - cost[i] | `[1, 2, 3, 4, 5]` | `[3, 4, 5, 1, 2]` | `0` | `5` | `3` | `4` | `3` | `1` | - |
| 39 | Before line 8: if fuel < 0: | `[1, 2, 3, 4, 5]` | `[3, 4, 5, 1, 2]` | `0` | `5` | `3` | `2` | `3` | `1` | - |
| 40 | Before line 5: for offset in range(n): | `[1, 2, 3, 4, 5]` | `[3, 4, 5, 1, 2]` | `0` | `5` | `3` | `2` | `3` | `1` | - |
| 41 | Before line 6: i = (start + offset) % n | `[1, 2, 3, 4, 5]` | `[3, 4, 5, 1, 2]` | `0` | `5` | `3` | `2` | `4` | `1` | - |
| 42 | Before line 7: fuel += gas[i] - cost[i] | `[1, 2, 3, 4, 5]` | `[3, 4, 5, 1, 2]` | `0` | `5` | `3` | `2` | `4` | `2` | - |
| 43 | Before line 8: if fuel < 0: | `[1, 2, 3, 4, 5]` | `[3, 4, 5, 1, 2]` | `0` | `5` | `3` | `0` | `4` | `2` | - |
| 44 | Before line 5: for offset in range(n): | `[1, 2, 3, 4, 5]` | `[3, 4, 5, 1, 2]` | `0` | `5` | `3` | `0` | `4` | `2` | - |
| 45 | Before line 11: return start | `[1, 2, 3, 4, 5]` | `[3, 4, 5, 1, 2]` | `0` | `5` | `3` | `0` | `4` | `2` | - |
| 46 | Return 3. | `[1, 2, 3, 4, 5]` | `[3, 4, 5, 1, 2]` | `0` | `5` | `3` | `0` | `4` | `2` | `3` |

The outer call returns `3`, matching the notebook case. Time O(n²) worst case; auxiliary space O(1).

### Impossible total

Arguments: `[[2, 3, 4], [3, 4, 3]]`.

| Step | Next operation or return | `gas` | `cost` | `call_depth` | `n` | `start` | `fuel` | `offset` | `i` | Output |
|---|---|---|---|---|---|---|---|---|---|---|
| 0 | Before line 2: n = len(gas) | `[2, 3, 4]` | `[3, 4, 3]` | `0` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 1 | Before line 3: for start in range(n): | `[2, 3, 4]` | `[3, 4, 3]` | `0` | `3` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 2 | Before line 4: fuel = 0 | `[2, 3, 4]` | `[3, 4, 3]` | `0` | `3` | `0` | `'-'` | `'-'` | `'-'` | - |
| 3 | Before line 5: for offset in range(n): | `[2, 3, 4]` | `[3, 4, 3]` | `0` | `3` | `0` | `0` | `'-'` | `'-'` | - |
| 4 | Before line 6: i = (start + offset) % n | `[2, 3, 4]` | `[3, 4, 3]` | `0` | `3` | `0` | `0` | `0` | `'-'` | - |
| 5 | Before line 7: fuel += gas[i] - cost[i] | `[2, 3, 4]` | `[3, 4, 3]` | `0` | `3` | `0` | `0` | `0` | `0` | - |
| 6 | Before line 8: if fuel < 0: | `[2, 3, 4]` | `[3, 4, 3]` | `0` | `3` | `0` | `-1` | `0` | `0` | - |
| 7 | Before line 9: break | `[2, 3, 4]` | `[3, 4, 3]` | `0` | `3` | `0` | `-1` | `0` | `0` | - |
| 8 | Before line 3: for start in range(n): | `[2, 3, 4]` | `[3, 4, 3]` | `0` | `3` | `0` | `-1` | `0` | `0` | - |
| 9 | Before line 4: fuel = 0 | `[2, 3, 4]` | `[3, 4, 3]` | `0` | `3` | `1` | `-1` | `0` | `0` | - |
| 10 | Before line 5: for offset in range(n): | `[2, 3, 4]` | `[3, 4, 3]` | `0` | `3` | `1` | `0` | `0` | `0` | - |
| 11 | Before line 6: i = (start + offset) % n | `[2, 3, 4]` | `[3, 4, 3]` | `0` | `3` | `1` | `0` | `0` | `0` | - |
| 12 | Before line 7: fuel += gas[i] - cost[i] | `[2, 3, 4]` | `[3, 4, 3]` | `0` | `3` | `1` | `0` | `0` | `1` | - |
| 13 | Before line 8: if fuel < 0: | `[2, 3, 4]` | `[3, 4, 3]` | `0` | `3` | `1` | `-1` | `0` | `1` | - |
| 14 | Before line 9: break | `[2, 3, 4]` | `[3, 4, 3]` | `0` | `3` | `1` | `-1` | `0` | `1` | - |
| 15 | Before line 3: for start in range(n): | `[2, 3, 4]` | `[3, 4, 3]` | `0` | `3` | `1` | `-1` | `0` | `1` | - |
| 16 | Before line 4: fuel = 0 | `[2, 3, 4]` | `[3, 4, 3]` | `0` | `3` | `2` | `-1` | `0` | `1` | - |
| 17 | Before line 5: for offset in range(n): | `[2, 3, 4]` | `[3, 4, 3]` | `0` | `3` | `2` | `0` | `0` | `1` | - |
| 18 | Before line 6: i = (start + offset) % n | `[2, 3, 4]` | `[3, 4, 3]` | `0` | `3` | `2` | `0` | `0` | `1` | - |
| 19 | Before line 7: fuel += gas[i] - cost[i] | `[2, 3, 4]` | `[3, 4, 3]` | `0` | `3` | `2` | `0` | `0` | `2` | - |
| 20 | Before line 8: if fuel < 0: | `[2, 3, 4]` | `[3, 4, 3]` | `0` | `3` | `2` | `1` | `0` | `2` | - |
| 21 | Before line 5: for offset in range(n): | `[2, 3, 4]` | `[3, 4, 3]` | `0` | `3` | `2` | `1` | `0` | `2` | - |
| 22 | Before line 6: i = (start + offset) % n | `[2, 3, 4]` | `[3, 4, 3]` | `0` | `3` | `2` | `1` | `1` | `2` | - |
| 23 | Before line 7: fuel += gas[i] - cost[i] | `[2, 3, 4]` | `[3, 4, 3]` | `0` | `3` | `2` | `1` | `1` | `0` | - |
| 24 | Before line 8: if fuel < 0: | `[2, 3, 4]` | `[3, 4, 3]` | `0` | `3` | `2` | `0` | `1` | `0` | - |
| 25 | Before line 5: for offset in range(n): | `[2, 3, 4]` | `[3, 4, 3]` | `0` | `3` | `2` | `0` | `1` | `0` | - |
| 26 | Before line 6: i = (start + offset) % n | `[2, 3, 4]` | `[3, 4, 3]` | `0` | `3` | `2` | `0` | `2` | `0` | - |
| 27 | Before line 7: fuel += gas[i] - cost[i] | `[2, 3, 4]` | `[3, 4, 3]` | `0` | `3` | `2` | `0` | `2` | `1` | - |
| 28 | Before line 8: if fuel < 0: | `[2, 3, 4]` | `[3, 4, 3]` | `0` | `3` | `2` | `-1` | `2` | `1` | - |
| 29 | Before line 9: break | `[2, 3, 4]` | `[3, 4, 3]` | `0` | `3` | `2` | `-1` | `2` | `1` | - |
| 30 | Before line 3: for start in range(n): | `[2, 3, 4]` | `[3, 4, 3]` | `0` | `3` | `2` | `-1` | `2` | `1` | - |
| 31 | Before line 12: return -1 | `[2, 3, 4]` | `[3, 4, 3]` | `0` | `3` | `2` | `-1` | `2` | `1` | - |
| 32 | Return -1. | `[2, 3, 4]` | `[3, 4, 3]` | `0` | `3` | `2` | `-1` | `2` | `1` | `-1` |

The outer call returns `-1`, matching the notebook case. Time O(n²) worst case; auxiliary space O(1).

### Mental model

- A candidate survives only if its fuel never goes negative during n steps.
- A negative segment eliminates all its possible starting positions.
- Validate a returned start by a complete tour rather than assuming every test input has a unique solution.

## Reset a failed segment

Scan once. A negative segment eliminates every start inside it.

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

| Line / code | What it does |
|---|---|
| 1: `def gas_station_greedy(gas: list[int], cost: list[int]) -> int:` | Define the function or nested helper with its named inputs. |
| 2: `total = 0` | Update total as shown. The trace records the values before this update. |
| 3: `balance = 0` | Update balance as shown. The trace records the values before this update. |
| 4: `start = 0` | Update start as shown. The trace records the values before this update. |
| 5: `for i in range(len(gas)):` | Advance through the states selected by this loop. |
| 6: `difference = gas[i] - cost[i]` | Update difference as shown. The trace records the values before this update. |
| 7: `total += difference` | Update total  as shown. The trace records the values before this update. |
| 8: `balance += difference` | Update balance  as shown. The trace records the values before this update. |
| 9: `if balance < 0:` | Choose the branch using the displayed condition. |
| 10: `start = i + 1  # Every start in this segment fails by i.` | Every start in this segment fails by i. |
| 11: `balance = 0` | Update balance as shown. The trace records the values before this update. |
| 12: `return start if total >= 0 else -1` | Return the computed value to this call's caller. |

### One valid start

Arguments: `[[1, 2, 3, 4, 5], [3, 4, 5, 1, 2]]`.

| Step | Next operation or return | `gas` | `cost` | `call_depth` | `total` | `balance` | `start` | `i` | `difference` | Output |
|---|---|---|---|---|---|---|---|---|---|---|
| 0 | Before line 2: total = 0 | `[1, 2, 3, 4, 5]` | `[3, 4, 5, 1, 2]` | `0` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 1 | Before line 3: balance = 0 | `[1, 2, 3, 4, 5]` | `[3, 4, 5, 1, 2]` | `0` | `0` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 2 | Before line 4: start = 0 | `[1, 2, 3, 4, 5]` | `[3, 4, 5, 1, 2]` | `0` | `0` | `0` | `'-'` | `'-'` | `'-'` | - |
| 3 | Before line 5: for i in range(len(gas)): | `[1, 2, 3, 4, 5]` | `[3, 4, 5, 1, 2]` | `0` | `0` | `0` | `0` | `'-'` | `'-'` | - |
| 4 | Before line 6: difference = gas[i] - cost[i] | `[1, 2, 3, 4, 5]` | `[3, 4, 5, 1, 2]` | `0` | `0` | `0` | `0` | `0` | `'-'` | - |
| 5 | Before line 7: total += difference | `[1, 2, 3, 4, 5]` | `[3, 4, 5, 1, 2]` | `0` | `0` | `0` | `0` | `0` | `-2` | - |
| 6 | Before line 8: balance += difference | `[1, 2, 3, 4, 5]` | `[3, 4, 5, 1, 2]` | `0` | `-2` | `0` | `0` | `0` | `-2` | - |
| 7 | Before line 9: if balance < 0: | `[1, 2, 3, 4, 5]` | `[3, 4, 5, 1, 2]` | `0` | `-2` | `-2` | `0` | `0` | `-2` | - |
| 8 | Before line 10: start = i + 1 | `[1, 2, 3, 4, 5]` | `[3, 4, 5, 1, 2]` | `0` | `-2` | `-2` | `0` | `0` | `-2` | - |
| 9 | Before line 11: balance = 0 | `[1, 2, 3, 4, 5]` | `[3, 4, 5, 1, 2]` | `0` | `-2` | `-2` | `1` | `0` | `-2` | - |
| 10 | Before line 5: for i in range(len(gas)): | `[1, 2, 3, 4, 5]` | `[3, 4, 5, 1, 2]` | `0` | `-2` | `0` | `1` | `0` | `-2` | - |
| 11 | Before line 6: difference = gas[i] - cost[i] | `[1, 2, 3, 4, 5]` | `[3, 4, 5, 1, 2]` | `0` | `-2` | `0` | `1` | `1` | `-2` | - |
| 12 | Before line 7: total += difference | `[1, 2, 3, 4, 5]` | `[3, 4, 5, 1, 2]` | `0` | `-2` | `0` | `1` | `1` | `-2` | - |
| 13 | Before line 8: balance += difference | `[1, 2, 3, 4, 5]` | `[3, 4, 5, 1, 2]` | `0` | `-4` | `0` | `1` | `1` | `-2` | - |
| 14 | Before line 9: if balance < 0: | `[1, 2, 3, 4, 5]` | `[3, 4, 5, 1, 2]` | `0` | `-4` | `-2` | `1` | `1` | `-2` | - |
| 15 | Before line 10: start = i + 1 | `[1, 2, 3, 4, 5]` | `[3, 4, 5, 1, 2]` | `0` | `-4` | `-2` | `1` | `1` | `-2` | - |
| 16 | Before line 11: balance = 0 | `[1, 2, 3, 4, 5]` | `[3, 4, 5, 1, 2]` | `0` | `-4` | `-2` | `2` | `1` | `-2` | - |
| 17 | Before line 5: for i in range(len(gas)): | `[1, 2, 3, 4, 5]` | `[3, 4, 5, 1, 2]` | `0` | `-4` | `0` | `2` | `1` | `-2` | - |
| 18 | Before line 6: difference = gas[i] - cost[i] | `[1, 2, 3, 4, 5]` | `[3, 4, 5, 1, 2]` | `0` | `-4` | `0` | `2` | `2` | `-2` | - |
| 19 | Before line 7: total += difference | `[1, 2, 3, 4, 5]` | `[3, 4, 5, 1, 2]` | `0` | `-4` | `0` | `2` | `2` | `-2` | - |
| 20 | Before line 8: balance += difference | `[1, 2, 3, 4, 5]` | `[3, 4, 5, 1, 2]` | `0` | `-6` | `0` | `2` | `2` | `-2` | - |
| 21 | Before line 9: if balance < 0: | `[1, 2, 3, 4, 5]` | `[3, 4, 5, 1, 2]` | `0` | `-6` | `-2` | `2` | `2` | `-2` | - |
| 22 | Before line 10: start = i + 1 | `[1, 2, 3, 4, 5]` | `[3, 4, 5, 1, 2]` | `0` | `-6` | `-2` | `2` | `2` | `-2` | - |
| 23 | Before line 11: balance = 0 | `[1, 2, 3, 4, 5]` | `[3, 4, 5, 1, 2]` | `0` | `-6` | `-2` | `3` | `2` | `-2` | - |
| 24 | Before line 5: for i in range(len(gas)): | `[1, 2, 3, 4, 5]` | `[3, 4, 5, 1, 2]` | `0` | `-6` | `0` | `3` | `2` | `-2` | - |
| 25 | Before line 6: difference = gas[i] - cost[i] | `[1, 2, 3, 4, 5]` | `[3, 4, 5, 1, 2]` | `0` | `-6` | `0` | `3` | `3` | `-2` | - |
| 26 | Before line 7: total += difference | `[1, 2, 3, 4, 5]` | `[3, 4, 5, 1, 2]` | `0` | `-6` | `0` | `3` | `3` | `3` | - |
| 27 | Before line 8: balance += difference | `[1, 2, 3, 4, 5]` | `[3, 4, 5, 1, 2]` | `0` | `-3` | `0` | `3` | `3` | `3` | - |
| 28 | Before line 9: if balance < 0: | `[1, 2, 3, 4, 5]` | `[3, 4, 5, 1, 2]` | `0` | `-3` | `3` | `3` | `3` | `3` | - |
| 29 | Before line 5: for i in range(len(gas)): | `[1, 2, 3, 4, 5]` | `[3, 4, 5, 1, 2]` | `0` | `-3` | `3` | `3` | `3` | `3` | - |
| 30 | Before line 6: difference = gas[i] - cost[i] | `[1, 2, 3, 4, 5]` | `[3, 4, 5, 1, 2]` | `0` | `-3` | `3` | `3` | `4` | `3` | - |
| 31 | Before line 7: total += difference | `[1, 2, 3, 4, 5]` | `[3, 4, 5, 1, 2]` | `0` | `-3` | `3` | `3` | `4` | `3` | - |
| 32 | Before line 8: balance += difference | `[1, 2, 3, 4, 5]` | `[3, 4, 5, 1, 2]` | `0` | `0` | `3` | `3` | `4` | `3` | - |
| 33 | Before line 9: if balance < 0: | `[1, 2, 3, 4, 5]` | `[3, 4, 5, 1, 2]` | `0` | `0` | `6` | `3` | `4` | `3` | - |
| 34 | Before line 5: for i in range(len(gas)): | `[1, 2, 3, 4, 5]` | `[3, 4, 5, 1, 2]` | `0` | `0` | `6` | `3` | `4` | `3` | - |
| 35 | Before line 12: return start if total >= 0 else -1 | `[1, 2, 3, 4, 5]` | `[3, 4, 5, 1, 2]` | `0` | `0` | `6` | `3` | `4` | `3` | - |
| 36 | Return 3. | `[1, 2, 3, 4, 5]` | `[3, 4, 5, 1, 2]` | `0` | `0` | `6` | `3` | `4` | `3` | `3` |

The outer call returns `3`, matching the notebook case. Time O(n); auxiliary space O(1).

### Impossible total

Arguments: `[[2, 3, 4], [3, 4, 3]]`.

| Step | Next operation or return | `gas` | `cost` | `call_depth` | `total` | `balance` | `start` | `i` | `difference` | Output |
|---|---|---|---|---|---|---|---|---|---|---|
| 0 | Before line 2: total = 0 | `[2, 3, 4]` | `[3, 4, 3]` | `0` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 1 | Before line 3: balance = 0 | `[2, 3, 4]` | `[3, 4, 3]` | `0` | `0` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 2 | Before line 4: start = 0 | `[2, 3, 4]` | `[3, 4, 3]` | `0` | `0` | `0` | `'-'` | `'-'` | `'-'` | - |
| 3 | Before line 5: for i in range(len(gas)): | `[2, 3, 4]` | `[3, 4, 3]` | `0` | `0` | `0` | `0` | `'-'` | `'-'` | - |
| 4 | Before line 6: difference = gas[i] - cost[i] | `[2, 3, 4]` | `[3, 4, 3]` | `0` | `0` | `0` | `0` | `0` | `'-'` | - |
| 5 | Before line 7: total += difference | `[2, 3, 4]` | `[3, 4, 3]` | `0` | `0` | `0` | `0` | `0` | `-1` | - |
| 6 | Before line 8: balance += difference | `[2, 3, 4]` | `[3, 4, 3]` | `0` | `-1` | `0` | `0` | `0` | `-1` | - |
| 7 | Before line 9: if balance < 0: | `[2, 3, 4]` | `[3, 4, 3]` | `0` | `-1` | `-1` | `0` | `0` | `-1` | - |
| 8 | Before line 10: start = i + 1 | `[2, 3, 4]` | `[3, 4, 3]` | `0` | `-1` | `-1` | `0` | `0` | `-1` | - |
| 9 | Before line 11: balance = 0 | `[2, 3, 4]` | `[3, 4, 3]` | `0` | `-1` | `-1` | `1` | `0` | `-1` | - |
| 10 | Before line 5: for i in range(len(gas)): | `[2, 3, 4]` | `[3, 4, 3]` | `0` | `-1` | `0` | `1` | `0` | `-1` | - |
| 11 | Before line 6: difference = gas[i] - cost[i] | `[2, 3, 4]` | `[3, 4, 3]` | `0` | `-1` | `0` | `1` | `1` | `-1` | - |
| 12 | Before line 7: total += difference | `[2, 3, 4]` | `[3, 4, 3]` | `0` | `-1` | `0` | `1` | `1` | `-1` | - |
| 13 | Before line 8: balance += difference | `[2, 3, 4]` | `[3, 4, 3]` | `0` | `-2` | `0` | `1` | `1` | `-1` | - |
| 14 | Before line 9: if balance < 0: | `[2, 3, 4]` | `[3, 4, 3]` | `0` | `-2` | `-1` | `1` | `1` | `-1` | - |
| 15 | Before line 10: start = i + 1 | `[2, 3, 4]` | `[3, 4, 3]` | `0` | `-2` | `-1` | `1` | `1` | `-1` | - |
| 16 | Before line 11: balance = 0 | `[2, 3, 4]` | `[3, 4, 3]` | `0` | `-2` | `-1` | `2` | `1` | `-1` | - |
| 17 | Before line 5: for i in range(len(gas)): | `[2, 3, 4]` | `[3, 4, 3]` | `0` | `-2` | `0` | `2` | `1` | `-1` | - |
| 18 | Before line 6: difference = gas[i] - cost[i] | `[2, 3, 4]` | `[3, 4, 3]` | `0` | `-2` | `0` | `2` | `2` | `-1` | - |
| 19 | Before line 7: total += difference | `[2, 3, 4]` | `[3, 4, 3]` | `0` | `-2` | `0` | `2` | `2` | `1` | - |
| 20 | Before line 8: balance += difference | `[2, 3, 4]` | `[3, 4, 3]` | `0` | `-1` | `0` | `2` | `2` | `1` | - |
| 21 | Before line 9: if balance < 0: | `[2, 3, 4]` | `[3, 4, 3]` | `0` | `-1` | `1` | `2` | `2` | `1` | - |
| 22 | Before line 5: for i in range(len(gas)): | `[2, 3, 4]` | `[3, 4, 3]` | `0` | `-1` | `1` | `2` | `2` | `1` | - |
| 23 | Before line 12: return start if total >= 0 else -1 | `[2, 3, 4]` | `[3, 4, 3]` | `0` | `-1` | `1` | `2` | `2` | `1` | - |
| 24 | Return -1. | `[2, 3, 4]` | `[3, 4, 3]` | `0` | `-1` | `1` | `2` | `2` | `1` | `-1` |

The outer call returns `-1`, matching the notebook case. Time O(n); auxiliary space O(1).

### Mental model

- After a reset, the candidate is beyond every station eliminated by the last failed segment.
- A negative segment eliminates all its possible starting positions.
- Validate a returned start by a complete tour rather than assuming every test input has a unique solution.
