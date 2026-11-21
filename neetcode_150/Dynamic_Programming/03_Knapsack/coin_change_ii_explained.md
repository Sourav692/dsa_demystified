# Coin Change II: execution traces

[Notebook](coin_change_ii.ipynb) | [Walkthrough](coin_change_ii.html)

Snapshots record state immediately before the named Python line executes. Return rows record the value returned by that call. Call depth distinguishes nested calls.

```text
amount=5, coins=[1,2,5]
combinations: 5; 2+2+1; 2+1+1+1; 1+1+1+1+1
answer: 4
```

## Store coin and amount layers

Each row counts combinations using only its prefix of denominations.

```python
def coin_change_table(amount: int, coins: list[int]) -> int:
    dp = [[0] * (amount + 1) for _ in range(len(coins) + 1)]
    for row in dp:
        row[0] = 1
    for i, coin in enumerate(coins, 1):
        for value in range(1, amount + 1):
            dp[i][value] = dp[i - 1][value]
            if value >= coin:
                dp[i][value] += dp[i][value - coin]
    return dp[-1][amount]
```

| Line / code | What it does |
|---|---|
| 1: `def coin_change_table(amount: int, coins: list[int]) -> int:` | Define the function or nested helper with its named inputs. |
| 2: `dp = [[0] * (amount + 1) for _ in range(len(coins) + 1)]` | Update dp as shown. The trace records the values before this update. |
| 3: `for row in dp:` | Advance through the states selected by this loop. |
| 4: `row[0] = 1` | Update row[0] as shown. The trace records the values before this update. |
| 5: `for i, coin in enumerate(coins, 1):` | Advance through the states selected by this loop. |
| 6: `for value in range(1, amount + 1):` | Advance through the states selected by this loop. |
| 7: `dp[i][value] = dp[i - 1][value]` | Update dp[i][value] as shown. The trace records the values before this update. |
| 8: `if value >= coin:` | Choose the branch using the displayed condition. |
| 9: `dp[i][value] += dp[i][value - coin]` | Update dp[i][value]  as shown. The trace records the values before this update. |
| 10: `return dp[-1][amount]` | Return the computed value to this call's caller. |

### Four combinations

Arguments: `[5, [1, 2, 5]]`.

| Step | Next operation or return | `coins` | `amount` | `call_depth` | `_` | `dp` | `row` | `i` | `coin` | `value` | Output |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 0 | Before line 2: dp = [[0] * (amount + 1) for _ in range(len(coins) + 1)] | `[1, 2, 5]` | `5` | `0` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 1 | Before line 2: dp = [[0] * (amount + 1) for _ in range(len(coins) + 1)] | `'-'` | `5` | `1` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 2 | Before line 2: dp = [[0] * (amount + 1) for _ in range(len(coins) + 1)] | `'-'` | `5` | `1` | `0` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 3 | Before line 2: dp = [[0] * (amount + 1) for _ in range(len(coins) + 1)] | `'-'` | `5` | `1` | `1` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 4 | Before line 2: dp = [[0] * (amount + 1) for _ in range(len(coins) + 1)] | `'-'` | `5` | `1` | `2` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 5 | Before line 2: dp = [[0] * (amount + 1) for _ in range(len(coins) + 1)] | `'-'` | `5` | `1` | `3` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 6 | Return [[0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0]]. | `'-'` | `5` | `1` | `3` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 7 | Before line 3: for row in dp: | `[1, 2, 5]` | `5` | `0` | `'-'` | `[[0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0]]` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 8 | Before line 4: row[0] = 1 | `[1, 2, 5]` | `5` | `0` | `'-'` | `[[0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0]]` | `[0, 0, 0, 0, 0, 0]` | `'-'` | `'-'` | `'-'` | - |
| 9 | Before line 3: for row in dp: | `[1, 2, 5]` | `5` | `0` | `'-'` | `[[1, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0]]` | `[1, 0, 0, 0, 0, 0]` | `'-'` | `'-'` | `'-'` | - |
| 10 | Before line 4: row[0] = 1 | `[1, 2, 5]` | `5` | `0` | `'-'` | `[[1, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0]]` | `[0, 0, 0, 0, 0, 0]` | `'-'` | `'-'` | `'-'` | - |
| 11 | Before line 3: for row in dp: | `[1, 2, 5]` | `5` | `0` | `'-'` | `[[1, 0, 0, 0, 0, 0], [1, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0]]` | `[1, 0, 0, 0, 0, 0]` | `'-'` | `'-'` | `'-'` | - |
| 12 | Before line 4: row[0] = 1 | `[1, 2, 5]` | `5` | `0` | `'-'` | `[[1, 0, 0, 0, 0, 0], [1, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0]]` | `[0, 0, 0, 0, 0, 0]` | `'-'` | `'-'` | `'-'` | - |
| 13 | Before line 3: for row in dp: | `[1, 2, 5]` | `5` | `0` | `'-'` | `[[1, 0, 0, 0, 0, 0], [1, 0, 0, 0, 0, 0], [1, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0]]` | `[1, 0, 0, 0, 0, 0]` | `'-'` | `'-'` | `'-'` | - |
| 14 | Before line 4: row[0] = 1 | `[1, 2, 5]` | `5` | `0` | `'-'` | `[[1, 0, 0, 0, 0, 0], [1, 0, 0, 0, 0, 0], [1, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0]]` | `[0, 0, 0, 0, 0, 0]` | `'-'` | `'-'` | `'-'` | - |
| 15 | Before line 3: for row in dp: | `[1, 2, 5]` | `5` | `0` | `'-'` | `[[1, 0, 0, 0, 0, 0], [1, 0, 0, 0, 0, 0], [1, 0, 0, 0, 0, 0], [1, 0, 0, 0, 0, 0]]` | `[1, 0, 0, 0, 0, 0]` | `'-'` | `'-'` | `'-'` | - |
| 16 | Before line 5: for i, coin in enumerate(coins, 1): | `[1, 2, 5]` | `5` | `0` | `'-'` | `[[1, 0, 0, 0, 0, 0], [1, 0, 0, 0, 0, 0], [1, 0, 0, 0, 0, 0], [1, 0, 0, 0, 0, 0]]` | `[1, 0, 0, 0, 0, 0]` | `'-'` | `'-'` | `'-'` | - |
| 17 | Before line 6: for value in range(1, amount + 1): | `[1, 2, 5]` | `5` | `0` | `'-'` | `[[1, 0, 0, 0, 0, 0], [1, 0, 0, 0, 0, 0], [1, 0, 0, 0, 0, 0], [1, 0, 0, 0, 0, 0]]` | `[1, 0, 0, 0, 0, 0]` | `1` | `1` | `'-'` | - |
| 18 | Before line 7: dp[i][value] = dp[i - 1][value] | `[1, 2, 5]` | `5` | `0` | `'-'` | `[[1, 0, 0, 0, 0, 0], [1, 0, 0, 0, 0, 0], [1, 0, 0, 0, 0, 0], [1, 0, 0, 0, 0, 0]]` | `[1, 0, 0, 0, 0, 0]` | `1` | `1` | `1` | - |
| 19 | Before line 8: if value >= coin: | `[1, 2, 5]` | `5` | `0` | `'-'` | `[[1, 0, 0, 0, 0, 0], [1, 0, 0, 0, 0, 0], [1, 0, 0, 0, 0, 0], [1, 0, 0, 0, 0, 0]]` | `[1, 0, 0, 0, 0, 0]` | `1` | `1` | `1` | - |
| 20 | Before line 9: dp[i][value] += dp[i][value - coin] | `[1, 2, 5]` | `5` | `0` | `'-'` | `[[1, 0, 0, 0, 0, 0], [1, 0, 0, 0, 0, 0], [1, 0, 0, 0, 0, 0], [1, 0, 0, 0, 0, 0]]` | `[1, 0, 0, 0, 0, 0]` | `1` | `1` | `1` | - |
| 21 | Before line 6: for value in range(1, amount + 1): | `[1, 2, 5]` | `5` | `0` | `'-'` | `[[1, 0, 0, 0, 0, 0], [1, 1, 0, 0, 0, 0], [1, 0, 0, 0, 0, 0], [1, 0, 0, 0, 0, 0]]` | `[1, 0, 0, 0, 0, 0]` | `1` | `1` | `1` | - |
| 22 | Before line 7: dp[i][value] = dp[i - 1][value] | `[1, 2, 5]` | `5` | `0` | `'-'` | `[[1, 0, 0, 0, 0, 0], [1, 1, 0, 0, 0, 0], [1, 0, 0, 0, 0, 0], [1, 0, 0, 0, 0, 0]]` | `[1, 0, 0, 0, 0, 0]` | `1` | `1` | `2` | - |
| 23 | Before line 8: if value >= coin: | `[1, 2, 5]` | `5` | `0` | `'-'` | `[[1, 0, 0, 0, 0, 0], [1, 1, 0, 0, 0, 0], [1, 0, 0, 0, 0, 0], [1, 0, 0, 0, 0, 0]]` | `[1, 0, 0, 0, 0, 0]` | `1` | `1` | `2` | - |
| 24 | Before line 9: dp[i][value] += dp[i][value - coin] | `[1, 2, 5]` | `5` | `0` | `'-'` | `[[1, 0, 0, 0, 0, 0], [1, 1, 0, 0, 0, 0], [1, 0, 0, 0, 0, 0], [1, 0, 0, 0, 0, 0]]` | `[1, 0, 0, 0, 0, 0]` | `1` | `1` | `2` | - |
| 25 | Before line 6: for value in range(1, amount + 1): | `[1, 2, 5]` | `5` | `0` | `'-'` | `[[1, 0, 0, 0, 0, 0], [1, 1, 1, 0, 0, 0], [1, 0, 0, 0, 0, 0], [1, 0, 0, 0, 0, 0]]` | `[1, 0, 0, 0, 0, 0]` | `1` | `1` | `2` | - |
| 26 | Before line 7: dp[i][value] = dp[i - 1][value] | `[1, 2, 5]` | `5` | `0` | `'-'` | `[[1, 0, 0, 0, 0, 0], [1, 1, 1, 0, 0, 0], [1, 0, 0, 0, 0, 0], [1, 0, 0, 0, 0, 0]]` | `[1, 0, 0, 0, 0, 0]` | `1` | `1` | `3` | - |
| 27 | Before line 8: if value >= coin: | `[1, 2, 5]` | `5` | `0` | `'-'` | `[[1, 0, 0, 0, 0, 0], [1, 1, 1, 0, 0, 0], [1, 0, 0, 0, 0, 0], [1, 0, 0, 0, 0, 0]]` | `[1, 0, 0, 0, 0, 0]` | `1` | `1` | `3` | - |
| 28 | Before line 9: dp[i][value] += dp[i][value - coin] | `[1, 2, 5]` | `5` | `0` | `'-'` | `[[1, 0, 0, 0, 0, 0], [1, 1, 1, 0, 0, 0], [1, 0, 0, 0, 0, 0], [1, 0, 0, 0, 0, 0]]` | `[1, 0, 0, 0, 0, 0]` | `1` | `1` | `3` | - |
| 29 | Before line 6: for value in range(1, amount + 1): | `[1, 2, 5]` | `5` | `0` | `'-'` | `[[1, 0, 0, 0, 0, 0], [1, 1, 1, 1, 0, 0], [1, 0, 0, 0, 0, 0], [1, 0, 0, 0, 0, 0]]` | `[1, 0, 0, 0, 0, 0]` | `1` | `1` | `3` | - |
| 30 | Before line 7: dp[i][value] = dp[i - 1][value] | `[1, 2, 5]` | `5` | `0` | `'-'` | `[[1, 0, 0, 0, 0, 0], [1, 1, 1, 1, 0, 0], [1, 0, 0, 0, 0, 0], [1, 0, 0, 0, 0, 0]]` | `[1, 0, 0, 0, 0, 0]` | `1` | `1` | `4` | - |
| 31 | Before line 8: if value >= coin: | `[1, 2, 5]` | `5` | `0` | `'-'` | `[[1, 0, 0, 0, 0, 0], [1, 1, 1, 1, 0, 0], [1, 0, 0, 0, 0, 0], [1, 0, 0, 0, 0, 0]]` | `[1, 0, 0, 0, 0, 0]` | `1` | `1` | `4` | - |
| 32 | Before line 9: dp[i][value] += dp[i][value - coin] | `[1, 2, 5]` | `5` | `0` | `'-'` | `[[1, 0, 0, 0, 0, 0], [1, 1, 1, 1, 0, 0], [1, 0, 0, 0, 0, 0], [1, 0, 0, 0, 0, 0]]` | `[1, 0, 0, 0, 0, 0]` | `1` | `1` | `4` | - |
| 33 | Before line 6: for value in range(1, amount + 1): | `[1, 2, 5]` | `5` | `0` | `'-'` | `[[1, 0, 0, 0, 0, 0], [1, 1, 1, 1, 1, 0], [1, 0, 0, 0, 0, 0], [1, 0, 0, 0, 0, 0]]` | `[1, 0, 0, 0, 0, 0]` | `1` | `1` | `4` | - |
| 34 | Before line 7: dp[i][value] = dp[i - 1][value] | `[1, 2, 5]` | `5` | `0` | `'-'` | `[[1, 0, 0, 0, 0, 0], [1, 1, 1, 1, 1, 0], [1, 0, 0, 0, 0, 0], [1, 0, 0, 0, 0, 0]]` | `[1, 0, 0, 0, 0, 0]` | `1` | `1` | `5` | - |
| 35 | Before line 8: if value >= coin: | `[1, 2, 5]` | `5` | `0` | `'-'` | `[[1, 0, 0, 0, 0, 0], [1, 1, 1, 1, 1, 0], [1, 0, 0, 0, 0, 0], [1, 0, 0, 0, 0, 0]]` | `[1, 0, 0, 0, 0, 0]` | `1` | `1` | `5` | - |
| 36 | Before line 9: dp[i][value] += dp[i][value - coin] | `[1, 2, 5]` | `5` | `0` | `'-'` | `[[1, 0, 0, 0, 0, 0], [1, 1, 1, 1, 1, 0], [1, 0, 0, 0, 0, 0], [1, 0, 0, 0, 0, 0]]` | `[1, 0, 0, 0, 0, 0]` | `1` | `1` | `5` | - |
| 37 | Before line 6: for value in range(1, amount + 1): | `[1, 2, 5]` | `5` | `0` | `'-'` | `[[1, 0, 0, 0, 0, 0], [1, 1, 1, 1, 1, 1], [1, 0, 0, 0, 0, 0], [1, 0, 0, 0, 0, 0]]` | `[1, 0, 0, 0, 0, 0]` | `1` | `1` | `5` | - |
| 38 | Before line 5: for i, coin in enumerate(coins, 1): | `[1, 2, 5]` | `5` | `0` | `'-'` | `[[1, 0, 0, 0, 0, 0], [1, 1, 1, 1, 1, 1], [1, 0, 0, 0, 0, 0], [1, 0, 0, 0, 0, 0]]` | `[1, 0, 0, 0, 0, 0]` | `1` | `1` | `5` | - |
| 39 | Before line 6: for value in range(1, amount + 1): | `[1, 2, 5]` | `5` | `0` | `'-'` | `[[1, 0, 0, 0, 0, 0], [1, 1, 1, 1, 1, 1], [1, 0, 0, 0, 0, 0], [1, 0, 0, 0, 0, 0]]` | `[1, 0, 0, 0, 0, 0]` | `2` | `2` | `5` | - |
| 40 | Before line 7: dp[i][value] = dp[i - 1][value] | `[1, 2, 5]` | `5` | `0` | `'-'` | `[[1, 0, 0, 0, 0, 0], [1, 1, 1, 1, 1, 1], [1, 0, 0, 0, 0, 0], [1, 0, 0, 0, 0, 0]]` | `[1, 0, 0, 0, 0, 0]` | `2` | `2` | `1` | - |
| 41 | Before line 8: if value >= coin: | `[1, 2, 5]` | `5` | `0` | `'-'` | `[[1, 0, 0, 0, 0, 0], [1, 1, 1, 1, 1, 1], [1, 1, 0, 0, 0, 0], [1, 0, 0, 0, 0, 0]]` | `[1, 0, 0, 0, 0, 0]` | `2` | `2` | `1` | - |
| 42 | Before line 6: for value in range(1, amount + 1): | `[1, 2, 5]` | `5` | `0` | `'-'` | `[[1, 0, 0, 0, 0, 0], [1, 1, 1, 1, 1, 1], [1, 1, 0, 0, 0, 0], [1, 0, 0, 0, 0, 0]]` | `[1, 0, 0, 0, 0, 0]` | `2` | `2` | `1` | - |
| 43 | Before line 7: dp[i][value] = dp[i - 1][value] | `[1, 2, 5]` | `5` | `0` | `'-'` | `[[1, 0, 0, 0, 0, 0], [1, 1, 1, 1, 1, 1], [1, 1, 0, 0, 0, 0], [1, 0, 0, 0, 0, 0]]` | `[1, 0, 0, 0, 0, 0]` | `2` | `2` | `2` | - |
| 44 | Before line 8: if value >= coin: | `[1, 2, 5]` | `5` | `0` | `'-'` | `[[1, 0, 0, 0, 0, 0], [1, 1, 1, 1, 1, 1], [1, 1, 1, 0, 0, 0], [1, 0, 0, 0, 0, 0]]` | `[1, 0, 0, 0, 0, 0]` | `2` | `2` | `2` | - |
| 45 | Before line 9: dp[i][value] += dp[i][value - coin] | `[1, 2, 5]` | `5` | `0` | `'-'` | `[[1, 0, 0, 0, 0, 0], [1, 1, 1, 1, 1, 1], [1, 1, 1, 0, 0, 0], [1, 0, 0, 0, 0, 0]]` | `[1, 0, 0, 0, 0, 0]` | `2` | `2` | `2` | - |
| 46 | Before line 6: for value in range(1, amount + 1): | `[1, 2, 5]` | `5` | `0` | `'-'` | `[[1, 0, 0, 0, 0, 0], [1, 1, 1, 1, 1, 1], [1, 1, 2, 0, 0, 0], [1, 0, 0, 0, 0, 0]]` | `[1, 0, 0, 0, 0, 0]` | `2` | `2` | `2` | - |
| 47 | Before line 7: dp[i][value] = dp[i - 1][value] | `[1, 2, 5]` | `5` | `0` | `'-'` | `[[1, 0, 0, 0, 0, 0], [1, 1, 1, 1, 1, 1], [1, 1, 2, 0, 0, 0], [1, 0, 0, 0, 0, 0]]` | `[1, 0, 0, 0, 0, 0]` | `2` | `2` | `3` | - |
| 48 | Before line 8: if value >= coin: | `[1, 2, 5]` | `5` | `0` | `'-'` | `[[1, 0, 0, 0, 0, 0], [1, 1, 1, 1, 1, 1], [1, 1, 2, 1, 0, 0], [1, 0, 0, 0, 0, 0]]` | `[1, 0, 0, 0, 0, 0]` | `2` | `2` | `3` | - |
| 49 | Before line 9: dp[i][value] += dp[i][value - coin] | `[1, 2, 5]` | `5` | `0` | `'-'` | `[[1, 0, 0, 0, 0, 0], [1, 1, 1, 1, 1, 1], [1, 1, 2, 1, 0, 0], [1, 0, 0, 0, 0, 0]]` | `[1, 0, 0, 0, 0, 0]` | `2` | `2` | `3` | - |
| 50 | Before line 6: for value in range(1, amount + 1): | `[1, 2, 5]` | `5` | `0` | `'-'` | `[[1, 0, 0, 0, 0, 0], [1, 1, 1, 1, 1, 1], [1, 1, 2, 2, 0, 0], [1, 0, 0, 0, 0, 0]]` | `[1, 0, 0, 0, 0, 0]` | `2` | `2` | `3` | - |
| 51 | Before line 7: dp[i][value] = dp[i - 1][value] | `[1, 2, 5]` | `5` | `0` | `'-'` | `[[1, 0, 0, 0, 0, 0], [1, 1, 1, 1, 1, 1], [1, 1, 2, 2, 0, 0], [1, 0, 0, 0, 0, 0]]` | `[1, 0, 0, 0, 0, 0]` | `2` | `2` | `4` | - |
| 52 | Before line 8: if value >= coin: | `[1, 2, 5]` | `5` | `0` | `'-'` | `[[1, 0, 0, 0, 0, 0], [1, 1, 1, 1, 1, 1], [1, 1, 2, 2, 1, 0], [1, 0, 0, 0, 0, 0]]` | `[1, 0, 0, 0, 0, 0]` | `2` | `2` | `4` | - |
| 53 | Before line 9: dp[i][value] += dp[i][value - coin] | `[1, 2, 5]` | `5` | `0` | `'-'` | `[[1, 0, 0, 0, 0, 0], [1, 1, 1, 1, 1, 1], [1, 1, 2, 2, 1, 0], [1, 0, 0, 0, 0, 0]]` | `[1, 0, 0, 0, 0, 0]` | `2` | `2` | `4` | - |
| 54 | Before line 6: for value in range(1, amount + 1): | `[1, 2, 5]` | `5` | `0` | `'-'` | `[[1, 0, 0, 0, 0, 0], [1, 1, 1, 1, 1, 1], [1, 1, 2, 2, 3, 0], [1, 0, 0, 0, 0, 0]]` | `[1, 0, 0, 0, 0, 0]` | `2` | `2` | `4` | - |
| 55 | Before line 7: dp[i][value] = dp[i - 1][value] | `[1, 2, 5]` | `5` | `0` | `'-'` | `[[1, 0, 0, 0, 0, 0], [1, 1, 1, 1, 1, 1], [1, 1, 2, 2, 3, 0], [1, 0, 0, 0, 0, 0]]` | `[1, 0, 0, 0, 0, 0]` | `2` | `2` | `5` | - |
| 56 | Before line 8: if value >= coin: | `[1, 2, 5]` | `5` | `0` | `'-'` | `[[1, 0, 0, 0, 0, 0], [1, 1, 1, 1, 1, 1], [1, 1, 2, 2, 3, 1], [1, 0, 0, 0, 0, 0]]` | `[1, 0, 0, 0, 0, 0]` | `2` | `2` | `5` | - |
| 57 | Before line 9: dp[i][value] += dp[i][value - coin] | `[1, 2, 5]` | `5` | `0` | `'-'` | `[[1, 0, 0, 0, 0, 0], [1, 1, 1, 1, 1, 1], [1, 1, 2, 2, 3, 1], [1, 0, 0, 0, 0, 0]]` | `[1, 0, 0, 0, 0, 0]` | `2` | `2` | `5` | - |
| 58 | Before line 6: for value in range(1, amount + 1): | `[1, 2, 5]` | `5` | `0` | `'-'` | `[[1, 0, 0, 0, 0, 0], [1, 1, 1, 1, 1, 1], [1, 1, 2, 2, 3, 3], [1, 0, 0, 0, 0, 0]]` | `[1, 0, 0, 0, 0, 0]` | `2` | `2` | `5` | - |
| 59 | Before line 5: for i, coin in enumerate(coins, 1): | `[1, 2, 5]` | `5` | `0` | `'-'` | `[[1, 0, 0, 0, 0, 0], [1, 1, 1, 1, 1, 1], [1, 1, 2, 2, 3, 3], [1, 0, 0, 0, 0, 0]]` | `[1, 0, 0, 0, 0, 0]` | `2` | `2` | `5` | - |
| 60 | Before line 6: for value in range(1, amount + 1): | `[1, 2, 5]` | `5` | `0` | `'-'` | `[[1, 0, 0, 0, 0, 0], [1, 1, 1, 1, 1, 1], [1, 1, 2, 2, 3, 3], [1, 0, 0, 0, 0, 0]]` | `[1, 0, 0, 0, 0, 0]` | `3` | `5` | `5` | - |
| 61 | Before line 7: dp[i][value] = dp[i - 1][value] | `[1, 2, 5]` | `5` | `0` | `'-'` | `[[1, 0, 0, 0, 0, 0], [1, 1, 1, 1, 1, 1], [1, 1, 2, 2, 3, 3], [1, 0, 0, 0, 0, 0]]` | `[1, 0, 0, 0, 0, 0]` | `3` | `5` | `1` | - |
| 62 | Before line 8: if value >= coin: | `[1, 2, 5]` | `5` | `0` | `'-'` | `[[1, 0, 0, 0, 0, 0], [1, 1, 1, 1, 1, 1], [1, 1, 2, 2, 3, 3], [1, 1, 0, 0, 0, 0]]` | `[1, 1, 0, 0, 0, 0]` | `3` | `5` | `1` | - |
| 63 | Before line 6: for value in range(1, amount + 1): | `[1, 2, 5]` | `5` | `0` | `'-'` | `[[1, 0, 0, 0, 0, 0], [1, 1, 1, 1, 1, 1], [1, 1, 2, 2, 3, 3], [1, 1, 0, 0, 0, 0]]` | `[1, 1, 0, 0, 0, 0]` | `3` | `5` | `1` | - |
| 64 | Before line 7: dp[i][value] = dp[i - 1][value] | `[1, 2, 5]` | `5` | `0` | `'-'` | `[[1, 0, 0, 0, 0, 0], [1, 1, 1, 1, 1, 1], [1, 1, 2, 2, 3, 3], [1, 1, 0, 0, 0, 0]]` | `[1, 1, 0, 0, 0, 0]` | `3` | `5` | `2` | - |
| 65 | Before line 8: if value >= coin: | `[1, 2, 5]` | `5` | `0` | `'-'` | `[[1, 0, 0, 0, 0, 0], [1, 1, 1, 1, 1, 1], [1, 1, 2, 2, 3, 3], [1, 1, 2, 0, 0, 0]]` | `[1, 1, 2, 0, 0, 0]` | `3` | `5` | `2` | - |
| 66 | Before line 6: for value in range(1, amount + 1): | `[1, 2, 5]` | `5` | `0` | `'-'` | `[[1, 0, 0, 0, 0, 0], [1, 1, 1, 1, 1, 1], [1, 1, 2, 2, 3, 3], [1, 1, 2, 0, 0, 0]]` | `[1, 1, 2, 0, 0, 0]` | `3` | `5` | `2` | - |
| 67 | Before line 7: dp[i][value] = dp[i - 1][value] | `[1, 2, 5]` | `5` | `0` | `'-'` | `[[1, 0, 0, 0, 0, 0], [1, 1, 1, 1, 1, 1], [1, 1, 2, 2, 3, 3], [1, 1, 2, 0, 0, 0]]` | `[1, 1, 2, 0, 0, 0]` | `3` | `5` | `3` | - |
| 68 | Before line 8: if value >= coin: | `[1, 2, 5]` | `5` | `0` | `'-'` | `[[1, 0, 0, 0, 0, 0], [1, 1, 1, 1, 1, 1], [1, 1, 2, 2, 3, 3], [1, 1, 2, 2, 0, 0]]` | `[1, 1, 2, 2, 0, 0]` | `3` | `5` | `3` | - |
| 69 | Before line 6: for value in range(1, amount + 1): | `[1, 2, 5]` | `5` | `0` | `'-'` | `[[1, 0, 0, 0, 0, 0], [1, 1, 1, 1, 1, 1], [1, 1, 2, 2, 3, 3], [1, 1, 2, 2, 0, 0]]` | `[1, 1, 2, 2, 0, 0]` | `3` | `5` | `3` | - |
| 70 | Before line 7: dp[i][value] = dp[i - 1][value] | `[1, 2, 5]` | `5` | `0` | `'-'` | `[[1, 0, 0, 0, 0, 0], [1, 1, 1, 1, 1, 1], [1, 1, 2, 2, 3, 3], [1, 1, 2, 2, 0, 0]]` | `[1, 1, 2, 2, 0, 0]` | `3` | `5` | `4` | - |
| 71 | Before line 8: if value >= coin: | `[1, 2, 5]` | `5` | `0` | `'-'` | `[[1, 0, 0, 0, 0, 0], [1, 1, 1, 1, 1, 1], [1, 1, 2, 2, 3, 3], [1, 1, 2, 2, 3, 0]]` | `[1, 1, 2, 2, 3, 0]` | `3` | `5` | `4` | - |
| 72 | Before line 6: for value in range(1, amount + 1): | `[1, 2, 5]` | `5` | `0` | `'-'` | `[[1, 0, 0, 0, 0, 0], [1, 1, 1, 1, 1, 1], [1, 1, 2, 2, 3, 3], [1, 1, 2, 2, 3, 0]]` | `[1, 1, 2, 2, 3, 0]` | `3` | `5` | `4` | - |
| 73 | Before line 7: dp[i][value] = dp[i - 1][value] | `[1, 2, 5]` | `5` | `0` | `'-'` | `[[1, 0, 0, 0, 0, 0], [1, 1, 1, 1, 1, 1], [1, 1, 2, 2, 3, 3], [1, 1, 2, 2, 3, 0]]` | `[1, 1, 2, 2, 3, 0]` | `3` | `5` | `5` | - |
| 74 | Before line 8: if value >= coin: | `[1, 2, 5]` | `5` | `0` | `'-'` | `[[1, 0, 0, 0, 0, 0], [1, 1, 1, 1, 1, 1], [1, 1, 2, 2, 3, 3], [1, 1, 2, 2, 3, 3]]` | `[1, 1, 2, 2, 3, 3]` | `3` | `5` | `5` | - |
| 75 | Before line 9: dp[i][value] += dp[i][value - coin] | `[1, 2, 5]` | `5` | `0` | `'-'` | `[[1, 0, 0, 0, 0, 0], [1, 1, 1, 1, 1, 1], [1, 1, 2, 2, 3, 3], [1, 1, 2, 2, 3, 3]]` | `[1, 1, 2, 2, 3, 3]` | `3` | `5` | `5` | - |
| 76 | Before line 6: for value in range(1, amount + 1): | `[1, 2, 5]` | `5` | `0` | `'-'` | `[[1, 0, 0, 0, 0, 0], [1, 1, 1, 1, 1, 1], [1, 1, 2, 2, 3, 3], [1, 1, 2, 2, 3, 4]]` | `[1, 1, 2, 2, 3, 4]` | `3` | `5` | `5` | - |
| 77 | Before line 5: for i, coin in enumerate(coins, 1): | `[1, 2, 5]` | `5` | `0` | `'-'` | `[[1, 0, 0, 0, 0, 0], [1, 1, 1, 1, 1, 1], [1, 1, 2, 2, 3, 3], [1, 1, 2, 2, 3, 4]]` | `[1, 1, 2, 2, 3, 4]` | `3` | `5` | `5` | - |
| 78 | Before line 10: return dp[-1][amount] | `[1, 2, 5]` | `5` | `0` | `'-'` | `[[1, 0, 0, 0, 0, 0], [1, 1, 1, 1, 1, 1], [1, 1, 2, 2, 3, 3], [1, 1, 2, 2, 3, 4]]` | `[1, 1, 2, 2, 3, 4]` | `3` | `5` | `5` | - |
| 79 | Return 4. | `[1, 2, 5]` | `5` | `0` | `'-'` | `[[1, 0, 0, 0, 0, 0], [1, 1, 1, 1, 1, 1], [1, 1, 2, 2, 3, 3], [1, 1, 2, 2, 3, 4]]` | `[1, 1, 2, 2, 3, 4]` | `3` | `5` | `5` | `4` |

The outer call returns `4`, matching the notebook case. Time O(cA); auxiliary space O(cA), for c denominations and amount A.

### Amount zero

Arguments: `[0, [2, 3]]`.

| Step | Next operation or return | `coins` | `amount` | `call_depth` | `_` | `dp` | `row` | `i` | `coin` | Output |
|---|---|---|---|---|---|---|---|---|---|---|
| 0 | Before line 2: dp = [[0] * (amount + 1) for _ in range(len(coins) + 1)] | `[2, 3]` | `0` | `0` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 1 | Before line 2: dp = [[0] * (amount + 1) for _ in range(len(coins) + 1)] | `'-'` | `0` | `1` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 2 | Before line 2: dp = [[0] * (amount + 1) for _ in range(len(coins) + 1)] | `'-'` | `0` | `1` | `0` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 3 | Before line 2: dp = [[0] * (amount + 1) for _ in range(len(coins) + 1)] | `'-'` | `0` | `1` | `1` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 4 | Before line 2: dp = [[0] * (amount + 1) for _ in range(len(coins) + 1)] | `'-'` | `0` | `1` | `2` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 5 | Return [[0], [0], [0]]. | `'-'` | `0` | `1` | `2` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 6 | Before line 3: for row in dp: | `[2, 3]` | `0` | `0` | `'-'` | `[[0], [0], [0]]` | `'-'` | `'-'` | `'-'` | - |
| 7 | Before line 4: row[0] = 1 | `[2, 3]` | `0` | `0` | `'-'` | `[[0], [0], [0]]` | `[0]` | `'-'` | `'-'` | - |
| 8 | Before line 3: for row in dp: | `[2, 3]` | `0` | `0` | `'-'` | `[[1], [0], [0]]` | `[1]` | `'-'` | `'-'` | - |
| 9 | Before line 4: row[0] = 1 | `[2, 3]` | `0` | `0` | `'-'` | `[[1], [0], [0]]` | `[0]` | `'-'` | `'-'` | - |
| 10 | Before line 3: for row in dp: | `[2, 3]` | `0` | `0` | `'-'` | `[[1], [1], [0]]` | `[1]` | `'-'` | `'-'` | - |
| 11 | Before line 4: row[0] = 1 | `[2, 3]` | `0` | `0` | `'-'` | `[[1], [1], [0]]` | `[0]` | `'-'` | `'-'` | - |
| 12 | Before line 3: for row in dp: | `[2, 3]` | `0` | `0` | `'-'` | `[[1], [1], [1]]` | `[1]` | `'-'` | `'-'` | - |
| 13 | Before line 5: for i, coin in enumerate(coins, 1): | `[2, 3]` | `0` | `0` | `'-'` | `[[1], [1], [1]]` | `[1]` | `'-'` | `'-'` | - |
| 14 | Before line 6: for value in range(1, amount + 1): | `[2, 3]` | `0` | `0` | `'-'` | `[[1], [1], [1]]` | `[1]` | `1` | `2` | - |
| 15 | Before line 5: for i, coin in enumerate(coins, 1): | `[2, 3]` | `0` | `0` | `'-'` | `[[1], [1], [1]]` | `[1]` | `1` | `2` | - |
| 16 | Before line 6: for value in range(1, amount + 1): | `[2, 3]` | `0` | `0` | `'-'` | `[[1], [1], [1]]` | `[1]` | `2` | `3` | - |
| 17 | Before line 5: for i, coin in enumerate(coins, 1): | `[2, 3]` | `0` | `0` | `'-'` | `[[1], [1], [1]]` | `[1]` | `2` | `3` | - |
| 18 | Before line 10: return dp[-1][amount] | `[2, 3]` | `0` | `0` | `'-'` | `[[1], [1], [1]]` | `[1]` | `2` | `3` | - |
| 19 | Return 1. | `[2, 3]` | `0` | `0` | `'-'` | `[[1], [1], [1]]` | `[1]` | `2` | `3` | `1` |

The outer call returns `1`, matching the notebook case. Time O(cA); auxiliary space O(cA), for c denominations and amount A.

### Mental model

- dp[i][value] counts combinations of value using the first i coins.
- Coin-first iteration avoids counting permutations as different combinations.
- dp[0]=1 records the empty combination and seeds every exact coin construction.

## Roll the denomination layer

Process each coin once, allowing repeated uses through upward amount updates.

```python
def coin_change_rolling(amount: int, coins: list[int]) -> int:
    dp = [0] * (amount + 1)
    dp[0] = 1
    for coin in coins:
        for value in range(coin, amount + 1):
            dp[value] += dp[value - coin]
    return dp[amount]
```

| Line / code | What it does |
|---|---|
| 1: `def coin_change_rolling(amount: int, coins: list[int]) -> int:` | Define the function or nested helper with its named inputs. |
| 2: `dp = [0] * (amount + 1)` | Update dp as shown. The trace records the values before this update. |
| 3: `dp[0] = 1` | Update dp[0] as shown. The trace records the values before this update. |
| 4: `for coin in coins:` | Advance through the states selected by this loop. |
| 5: `for value in range(coin, amount + 1):` | Advance through the states selected by this loop. |
| 6: `dp[value] += dp[value - coin]` | Update dp[value]  as shown. The trace records the values before this update. |
| 7: `return dp[amount]` | Return the computed value to this call's caller. |

### Four combinations

Arguments: `[5, [1, 2, 5]]`.

| Step | Next operation or return | `amount` | `coins` | `call_depth` | `dp` | `coin` | `value` | Output |
|---|---|---|---|---|---|---|---|---|
| 0 | Before line 2: dp = [0] * (amount + 1) | `5` | `[1, 2, 5]` | `0` | `'-'` | `'-'` | `'-'` | - |
| 1 | Before line 3: dp[0] = 1 | `5` | `[1, 2, 5]` | `0` | `[0, 0, 0, 0, 0, 0]` | `'-'` | `'-'` | - |
| 2 | Before line 4: for coin in coins: | `5` | `[1, 2, 5]` | `0` | `[1, 0, 0, 0, 0, 0]` | `'-'` | `'-'` | - |
| 3 | Before line 5: for value in range(coin, amount + 1): | `5` | `[1, 2, 5]` | `0` | `[1, 0, 0, 0, 0, 0]` | `1` | `'-'` | - |
| 4 | Before line 6: dp[value] += dp[value - coin] | `5` | `[1, 2, 5]` | `0` | `[1, 0, 0, 0, 0, 0]` | `1` | `1` | - |
| 5 | Before line 5: for value in range(coin, amount + 1): | `5` | `[1, 2, 5]` | `0` | `[1, 1, 0, 0, 0, 0]` | `1` | `1` | - |
| 6 | Before line 6: dp[value] += dp[value - coin] | `5` | `[1, 2, 5]` | `0` | `[1, 1, 0, 0, 0, 0]` | `1` | `2` | - |
| 7 | Before line 5: for value in range(coin, amount + 1): | `5` | `[1, 2, 5]` | `0` | `[1, 1, 1, 0, 0, 0]` | `1` | `2` | - |
| 8 | Before line 6: dp[value] += dp[value - coin] | `5` | `[1, 2, 5]` | `0` | `[1, 1, 1, 0, 0, 0]` | `1` | `3` | - |
| 9 | Before line 5: for value in range(coin, amount + 1): | `5` | `[1, 2, 5]` | `0` | `[1, 1, 1, 1, 0, 0]` | `1` | `3` | - |
| 10 | Before line 6: dp[value] += dp[value - coin] | `5` | `[1, 2, 5]` | `0` | `[1, 1, 1, 1, 0, 0]` | `1` | `4` | - |
| 11 | Before line 5: for value in range(coin, amount + 1): | `5` | `[1, 2, 5]` | `0` | `[1, 1, 1, 1, 1, 0]` | `1` | `4` | - |
| 12 | Before line 6: dp[value] += dp[value - coin] | `5` | `[1, 2, 5]` | `0` | `[1, 1, 1, 1, 1, 0]` | `1` | `5` | - |
| 13 | Before line 5: for value in range(coin, amount + 1): | `5` | `[1, 2, 5]` | `0` | `[1, 1, 1, 1, 1, 1]` | `1` | `5` | - |
| 14 | Before line 4: for coin in coins: | `5` | `[1, 2, 5]` | `0` | `[1, 1, 1, 1, 1, 1]` | `1` | `5` | - |
| 15 | Before line 5: for value in range(coin, amount + 1): | `5` | `[1, 2, 5]` | `0` | `[1, 1, 1, 1, 1, 1]` | `2` | `5` | - |
| 16 | Before line 6: dp[value] += dp[value - coin] | `5` | `[1, 2, 5]` | `0` | `[1, 1, 1, 1, 1, 1]` | `2` | `2` | - |
| 17 | Before line 5: for value in range(coin, amount + 1): | `5` | `[1, 2, 5]` | `0` | `[1, 1, 2, 1, 1, 1]` | `2` | `2` | - |
| 18 | Before line 6: dp[value] += dp[value - coin] | `5` | `[1, 2, 5]` | `0` | `[1, 1, 2, 1, 1, 1]` | `2` | `3` | - |
| 19 | Before line 5: for value in range(coin, amount + 1): | `5` | `[1, 2, 5]` | `0` | `[1, 1, 2, 2, 1, 1]` | `2` | `3` | - |
| 20 | Before line 6: dp[value] += dp[value - coin] | `5` | `[1, 2, 5]` | `0` | `[1, 1, 2, 2, 1, 1]` | `2` | `4` | - |
| 21 | Before line 5: for value in range(coin, amount + 1): | `5` | `[1, 2, 5]` | `0` | `[1, 1, 2, 2, 3, 1]` | `2` | `4` | - |
| 22 | Before line 6: dp[value] += dp[value - coin] | `5` | `[1, 2, 5]` | `0` | `[1, 1, 2, 2, 3, 1]` | `2` | `5` | - |
| 23 | Before line 5: for value in range(coin, amount + 1): | `5` | `[1, 2, 5]` | `0` | `[1, 1, 2, 2, 3, 3]` | `2` | `5` | - |
| 24 | Before line 4: for coin in coins: | `5` | `[1, 2, 5]` | `0` | `[1, 1, 2, 2, 3, 3]` | `2` | `5` | - |
| 25 | Before line 5: for value in range(coin, amount + 1): | `5` | `[1, 2, 5]` | `0` | `[1, 1, 2, 2, 3, 3]` | `5` | `5` | - |
| 26 | Before line 6: dp[value] += dp[value - coin] | `5` | `[1, 2, 5]` | `0` | `[1, 1, 2, 2, 3, 3]` | `5` | `5` | - |
| 27 | Before line 5: for value in range(coin, amount + 1): | `5` | `[1, 2, 5]` | `0` | `[1, 1, 2, 2, 3, 4]` | `5` | `5` | - |
| 28 | Before line 4: for coin in coins: | `5` | `[1, 2, 5]` | `0` | `[1, 1, 2, 2, 3, 4]` | `5` | `5` | - |
| 29 | Before line 7: return dp[amount] | `5` | `[1, 2, 5]` | `0` | `[1, 1, 2, 2, 3, 4]` | `5` | `5` | - |
| 30 | Return 4. | `5` | `[1, 2, 5]` | `0` | `[1, 1, 2, 2, 3, 4]` | `5` | `5` | `4` |

The outer call returns `4`, matching the notebook case. Time O(cA); auxiliary space O(A).

### Amount zero

Arguments: `[0, [2, 3]]`.

| Step | Next operation or return | `amount` | `coins` | `call_depth` | `dp` | `coin` | Output |
|---|---|---|---|---|---|---|---|
| 0 | Before line 2: dp = [0] * (amount + 1) | `0` | `[2, 3]` | `0` | `'-'` | `'-'` | - |
| 1 | Before line 3: dp[0] = 1 | `0` | `[2, 3]` | `0` | `[0]` | `'-'` | - |
| 2 | Before line 4: for coin in coins: | `0` | `[2, 3]` | `0` | `[1]` | `'-'` | - |
| 3 | Before line 5: for value in range(coin, amount + 1): | `0` | `[2, 3]` | `0` | `[1]` | `2` | - |
| 4 | Before line 4: for coin in coins: | `0` | `[2, 3]` | `0` | `[1]` | `2` | - |
| 5 | Before line 5: for value in range(coin, amount + 1): | `0` | `[2, 3]` | `0` | `[1]` | `3` | - |
| 6 | Before line 4: for coin in coins: | `0` | `[2, 3]` | `0` | `[1]` | `3` | - |
| 7 | Before line 7: return dp[amount] | `0` | `[2, 3]` | `0` | `[1]` | `3` | - |
| 8 | Return 1. | `0` | `[2, 3]` | `0` | `[1]` | `3` | `1` |

The outer call returns `1`, matching the notebook case. Time O(cA); auxiliary space O(A).

### Mental model

- After one coin finishes, dp[value] counts combinations using only coins processed so far.
- Coin-first iteration avoids counting permutations as different combinations.
- dp[0]=1 records the empty combination and seeds every exact coin construction.
