# Edit Distance: execution traces

[Notebook](edit_distance.ipynb) | [Walkthrough](edit_distance.html)

Snapshots record state immediately before the named Python line executes. Return rows record the value returned by that call. Call depth distinguishes nested calls.

```text
word1="horse", word2="ros"
horse -> rorse   replace h with r
rorse -> rose    delete r
rose  -> ros     delete e
answer: 3
```

## Fill the full prefix table

Fill a table where each cell holds the distance between two prefixes.

```python
def edit_distance_table(word1: str, word2: str) -> int:
    m, n = len(word1), len(word2)
    dp = [[0] * (n + 1) for _ in range(m + 1)]
    for r in range(m + 1):
        dp[r][0] = r  # delete every character of word1[:r]
    for c in range(n + 1):
        dp[0][c] = c  # insert every character of word2[:c]
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if word1[i - 1] == word2[j - 1]:
                dp[i][j] = dp[i - 1][j - 1]  # last letters agree: no edit
            else:
                # delete word1[i-1], insert word2[j-1], or replace one with the other
                dp[i][j] = 1 + min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1])
    return dp[m][n]
```

| Line / code | What it does |
|---|---|
| 1: `def edit_distance_table(word1: str, word2: str) -> int:` | Define the function. It takes the source word and the target word. |
| 2: `m, n = len(word1), len(word2)` | Store both lengths. The table has m + 1 rows and n + 1 columns because prefixes can be empty. |
| 3: `dp = [[0] * (n + 1) for _ in range(m + 1)]` | Create the table filled with zeros. Each row is a separate list. |
| 4: `for r in range(m + 1):` | Visit every row, including row 0. |
| 5: `dp[r][0] = r  # delete every character of word1[:r]` | Turning `word1[:r]` into the empty string takes `r` deletes. |
| 6: `for c in range(n + 1):` | Visit every column, including column 0. |
| 7: `dp[0][c] = c  # insert every character of word2[:c]` | Turning the empty string into `word2[:c]` takes `c` inserts. |
| 8: `for i in range(1, m + 1):` | Visit the prefixes of `word1` that end at a real letter. |
| 9: `for j in range(1, n + 1):` | Visit the prefixes of `word2` that end at a real letter, left to right. |
| 10: `if word1[i - 1] == word2[j - 1]:` | Compare the last letter of each prefix. |
| 11: `dp[i][j] = dp[i - 1][j - 1]  # last letters agree: no edit` | They agree, so this cell costs the same as the diagonal cell before both letters. |
| 12: `else:` | They differ, so one edit is required. |
| 13: `# delete word1[i-1], insert word2[j-1], or replace one with the other` | Comment line: names the three edits the next line compares. |
| 14: `dp[i][j] = 1 + min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1])` | Take the cheapest of delete (top), insert (left) and replace (diagonal), plus one. |
| 15: `return dp[m][n]` | Return the bottom-right cell: the whole of `word1` against the whole of `word2`. |

### Replace then delete twice

Arguments: `['horse', 'ros']`.

| Step | Next operation or return | `word1` | `word2` | `call_depth` | `m` | `n` | `_` | `dp` | `r` | `c` | `i` | `j` | Output |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 0 | Before line 2: m, n = len(word1), len(word2) | `'horse'` | `'ros'` | `0` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 1 | Before line 3: dp = [[0] * (n + 1) for _ in range(m + 1)] | `'horse'` | `'ros'` | `0` | `5` | `3` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 2 | Before line 3: dp = [[0] * (n + 1) for _ in range(m + 1)] | `'horse'` | `'ros'` | `0` | `5` | `3` | `0` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 3 | Before line 3: dp = [[0] * (n + 1) for _ in range(m + 1)] | `'horse'` | `'ros'` | `0` | `5` | `3` | `1` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 4 | Before line 3: dp = [[0] * (n + 1) for _ in range(m + 1)] | `'horse'` | `'ros'` | `0` | `5` | `3` | `2` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 5 | Before line 3: dp = [[0] * (n + 1) for _ in range(m + 1)] | `'horse'` | `'ros'` | `0` | `5` | `3` | `3` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 6 | Before line 3: dp = [[0] * (n + 1) for _ in range(m + 1)] | `'horse'` | `'ros'` | `0` | `5` | `3` | `4` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 7 | Before line 3: dp = [[0] * (n + 1) for _ in range(m + 1)] | `'horse'` | `'ros'` | `0` | `5` | `3` | `5` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 8 | Before line 4: for r in range(m + 1): | `'horse'` | `'ros'` | `0` | `5` | `3` | `'-'` | `[[0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]]` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 9 | Before line 5: dp[r][0] = r | `'horse'` | `'ros'` | `0` | `5` | `3` | `'-'` | `[[0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]]` | `0` | `'-'` | `'-'` | `'-'` | - |
| 10 | Before line 4: for r in range(m + 1): | `'horse'` | `'ros'` | `0` | `5` | `3` | `'-'` | `[[0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]]` | `0` | `'-'` | `'-'` | `'-'` | - |
| 11 | Before line 5: dp[r][0] = r | `'horse'` | `'ros'` | `0` | `5` | `3` | `'-'` | `[[0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]]` | `1` | `'-'` | `'-'` | `'-'` | - |
| 12 | Before line 4: for r in range(m + 1): | `'horse'` | `'ros'` | `0` | `5` | `3` | `'-'` | `[[0, 0, 0, 0], [1, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]]` | `1` | `'-'` | `'-'` | `'-'` | - |
| 13 | Before line 5: dp[r][0] = r | `'horse'` | `'ros'` | `0` | `5` | `3` | `'-'` | `[[0, 0, 0, 0], [1, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]]` | `2` | `'-'` | `'-'` | `'-'` | - |
| 14 | Before line 4: for r in range(m + 1): | `'horse'` | `'ros'` | `0` | `5` | `3` | `'-'` | `[[0, 0, 0, 0], [1, 0, 0, 0], [2, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]]` | `2` | `'-'` | `'-'` | `'-'` | - |
| 15 | Before line 5: dp[r][0] = r | `'horse'` | `'ros'` | `0` | `5` | `3` | `'-'` | `[[0, 0, 0, 0], [1, 0, 0, 0], [2, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]]` | `3` | `'-'` | `'-'` | `'-'` | - |
| 16 | Before line 4: for r in range(m + 1): | `'horse'` | `'ros'` | `0` | `5` | `3` | `'-'` | `[[0, 0, 0, 0], [1, 0, 0, 0], [2, 0, 0, 0], [3, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]]` | `3` | `'-'` | `'-'` | `'-'` | - |
| 17 | Before line 5: dp[r][0] = r | `'horse'` | `'ros'` | `0` | `5` | `3` | `'-'` | `[[0, 0, 0, 0], [1, 0, 0, 0], [2, 0, 0, 0], [3, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]]` | `4` | `'-'` | `'-'` | `'-'` | - |
| 18 | Before line 4: for r in range(m + 1): | `'horse'` | `'ros'` | `0` | `5` | `3` | `'-'` | `[[0, 0, 0, 0], [1, 0, 0, 0], [2, 0, 0, 0], [3, 0, 0, 0], [4, 0, 0, 0], [0, 0, 0, 0]]` | `4` | `'-'` | `'-'` | `'-'` | - |
| 19 | Before line 5: dp[r][0] = r | `'horse'` | `'ros'` | `0` | `5` | `3` | `'-'` | `[[0, 0, 0, 0], [1, 0, 0, 0], [2, 0, 0, 0], [3, 0, 0, 0], [4, 0, 0, 0], [0, 0, 0, 0]]` | `5` | `'-'` | `'-'` | `'-'` | - |
| 20 | Before line 4: for r in range(m + 1): | `'horse'` | `'ros'` | `0` | `5` | `3` | `'-'` | `[[0, 0, 0, 0], [1, 0, 0, 0], [2, 0, 0, 0], [3, 0, 0, 0], [4, 0, 0, 0], [5, 0, 0, 0]]` | `5` | `'-'` | `'-'` | `'-'` | - |
| 21 | Before line 6: for c in range(n + 1): | `'horse'` | `'ros'` | `0` | `5` | `3` | `'-'` | `[[0, 0, 0, 0], [1, 0, 0, 0], [2, 0, 0, 0], [3, 0, 0, 0], [4, 0, 0, 0], [5, 0, 0, 0]]` | `5` | `'-'` | `'-'` | `'-'` | - |
| 22 | Before line 7: dp[0][c] = c | `'horse'` | `'ros'` | `0` | `5` | `3` | `'-'` | `[[0, 0, 0, 0], [1, 0, 0, 0], [2, 0, 0, 0], [3, 0, 0, 0], [4, 0, 0, 0], [5, 0, 0, 0]]` | `5` | `0` | `'-'` | `'-'` | - |
| 23 | Before line 6: for c in range(n + 1): | `'horse'` | `'ros'` | `0` | `5` | `3` | `'-'` | `[[0, 0, 0, 0], [1, 0, 0, 0], [2, 0, 0, 0], [3, 0, 0, 0], [4, 0, 0, 0], [5, 0, 0, 0]]` | `5` | `0` | `'-'` | `'-'` | - |
| 24 | Before line 7: dp[0][c] = c | `'horse'` | `'ros'` | `0` | `5` | `3` | `'-'` | `[[0, 0, 0, 0], [1, 0, 0, 0], [2, 0, 0, 0], [3, 0, 0, 0], [4, 0, 0, 0], [5, 0, 0, 0]]` | `5` | `1` | `'-'` | `'-'` | - |
| 25 | Before line 6: for c in range(n + 1): | `'horse'` | `'ros'` | `0` | `5` | `3` | `'-'` | `[[0, 1, 0, 0], [1, 0, 0, 0], [2, 0, 0, 0], [3, 0, 0, 0], [4, 0, 0, 0], [5, 0, 0, 0]]` | `5` | `1` | `'-'` | `'-'` | - |
| 26 | Before line 7: dp[0][c] = c | `'horse'` | `'ros'` | `0` | `5` | `3` | `'-'` | `[[0, 1, 0, 0], [1, 0, 0, 0], [2, 0, 0, 0], [3, 0, 0, 0], [4, 0, 0, 0], [5, 0, 0, 0]]` | `5` | `2` | `'-'` | `'-'` | - |
| 27 | Before line 6: for c in range(n + 1): | `'horse'` | `'ros'` | `0` | `5` | `3` | `'-'` | `[[0, 1, 2, 0], [1, 0, 0, 0], [2, 0, 0, 0], [3, 0, 0, 0], [4, 0, 0, 0], [5, 0, 0, 0]]` | `5` | `2` | `'-'` | `'-'` | - |
| 28 | Before line 7: dp[0][c] = c | `'horse'` | `'ros'` | `0` | `5` | `3` | `'-'` | `[[0, 1, 2, 0], [1, 0, 0, 0], [2, 0, 0, 0], [3, 0, 0, 0], [4, 0, 0, 0], [5, 0, 0, 0]]` | `5` | `3` | `'-'` | `'-'` | - |
| 29 | Before line 6: for c in range(n + 1): | `'horse'` | `'ros'` | `0` | `5` | `3` | `'-'` | `[[0, 1, 2, 3], [1, 0, 0, 0], [2, 0, 0, 0], [3, 0, 0, 0], [4, 0, 0, 0], [5, 0, 0, 0]]` | `5` | `3` | `'-'` | `'-'` | - |
| 30 | Before line 8: for i in range(1, m + 1): | `'horse'` | `'ros'` | `0` | `5` | `3` | `'-'` | `[[0, 1, 2, 3], [1, 0, 0, 0], [2, 0, 0, 0], [3, 0, 0, 0], [4, 0, 0, 0], [5, 0, 0, 0]]` | `5` | `3` | `'-'` | `'-'` | - |
| 31 | Before line 9: for j in range(1, n + 1): | `'horse'` | `'ros'` | `0` | `5` | `3` | `'-'` | `[[0, 1, 2, 3], [1, 0, 0, 0], [2, 0, 0, 0], [3, 0, 0, 0], [4, 0, 0, 0], [5, 0, 0, 0]]` | `5` | `3` | `1` | `'-'` | - |
| 32 | Before line 10: if word1[i - 1] == word2[j - 1]: | `'horse'` | `'ros'` | `0` | `5` | `3` | `'-'` | `[[0, 1, 2, 3], [1, 0, 0, 0], [2, 0, 0, 0], [3, 0, 0, 0], [4, 0, 0, 0], [5, 0, 0, 0]]` | `5` | `3` | `1` | `1` | - |
| 33 | Before line 14: dp[i][j] = 1 + min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]) | `'horse'` | `'ros'` | `0` | `5` | `3` | `'-'` | `[[0, 1, 2, 3], [1, 0, 0, 0], [2, 0, 0, 0], [3, 0, 0, 0], [4, 0, 0, 0], [5, 0, 0, 0]]` | `5` | `3` | `1` | `1` | - |
| 34 | Before line 9: for j in range(1, n + 1): | `'horse'` | `'ros'` | `0` | `5` | `3` | `'-'` | `[[0, 1, 2, 3], [1, 1, 0, 0], [2, 0, 0, 0], [3, 0, 0, 0], [4, 0, 0, 0], [5, 0, 0, 0]]` | `5` | `3` | `1` | `1` | - |
| 35 | Before line 10: if word1[i - 1] == word2[j - 1]: | `'horse'` | `'ros'` | `0` | `5` | `3` | `'-'` | `[[0, 1, 2, 3], [1, 1, 0, 0], [2, 0, 0, 0], [3, 0, 0, 0], [4, 0, 0, 0], [5, 0, 0, 0]]` | `5` | `3` | `1` | `2` | - |
| 36 | Before line 14: dp[i][j] = 1 + min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]) | `'horse'` | `'ros'` | `0` | `5` | `3` | `'-'` | `[[0, 1, 2, 3], [1, 1, 0, 0], [2, 0, 0, 0], [3, 0, 0, 0], [4, 0, 0, 0], [5, 0, 0, 0]]` | `5` | `3` | `1` | `2` | - |
| 37 | Before line 9: for j in range(1, n + 1): | `'horse'` | `'ros'` | `0` | `5` | `3` | `'-'` | `[[0, 1, 2, 3], [1, 1, 2, 0], [2, 0, 0, 0], [3, 0, 0, 0], [4, 0, 0, 0], [5, 0, 0, 0]]` | `5` | `3` | `1` | `2` | - |
| 38 | Before line 10: if word1[i - 1] == word2[j - 1]: | `'horse'` | `'ros'` | `0` | `5` | `3` | `'-'` | `[[0, 1, 2, 3], [1, 1, 2, 0], [2, 0, 0, 0], [3, 0, 0, 0], [4, 0, 0, 0], [5, 0, 0, 0]]` | `5` | `3` | `1` | `3` | - |
| 39 | Before line 14: dp[i][j] = 1 + min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]) | `'horse'` | `'ros'` | `0` | `5` | `3` | `'-'` | `[[0, 1, 2, 3], [1, 1, 2, 0], [2, 0, 0, 0], [3, 0, 0, 0], [4, 0, 0, 0], [5, 0, 0, 0]]` | `5` | `3` | `1` | `3` | - |
| 40 | Before line 9: for j in range(1, n + 1): | `'horse'` | `'ros'` | `0` | `5` | `3` | `'-'` | `[[0, 1, 2, 3], [1, 1, 2, 3], [2, 0, 0, 0], [3, 0, 0, 0], [4, 0, 0, 0], [5, 0, 0, 0]]` | `5` | `3` | `1` | `3` | - |
| 41 | Before line 8: for i in range(1, m + 1): | `'horse'` | `'ros'` | `0` | `5` | `3` | `'-'` | `[[0, 1, 2, 3], [1, 1, 2, 3], [2, 0, 0, 0], [3, 0, 0, 0], [4, 0, 0, 0], [5, 0, 0, 0]]` | `5` | `3` | `1` | `3` | - |
| 42 | Before line 9: for j in range(1, n + 1): | `'horse'` | `'ros'` | `0` | `5` | `3` | `'-'` | `[[0, 1, 2, 3], [1, 1, 2, 3], [2, 0, 0, 0], [3, 0, 0, 0], [4, 0, 0, 0], [5, 0, 0, 0]]` | `5` | `3` | `2` | `3` | - |
| 43 | Before line 10: if word1[i - 1] == word2[j - 1]: | `'horse'` | `'ros'` | `0` | `5` | `3` | `'-'` | `[[0, 1, 2, 3], [1, 1, 2, 3], [2, 0, 0, 0], [3, 0, 0, 0], [4, 0, 0, 0], [5, 0, 0, 0]]` | `5` | `3` | `2` | `1` | - |
| 44 | Before line 14: dp[i][j] = 1 + min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]) | `'horse'` | `'ros'` | `0` | `5` | `3` | `'-'` | `[[0, 1, 2, 3], [1, 1, 2, 3], [2, 0, 0, 0], [3, 0, 0, 0], [4, 0, 0, 0], [5, 0, 0, 0]]` | `5` | `3` | `2` | `1` | - |
| 45 | Before line 9: for j in range(1, n + 1): | `'horse'` | `'ros'` | `0` | `5` | `3` | `'-'` | `[[0, 1, 2, 3], [1, 1, 2, 3], [2, 2, 0, 0], [3, 0, 0, 0], [4, 0, 0, 0], [5, 0, 0, 0]]` | `5` | `3` | `2` | `1` | - |
| 46 | Before line 10: if word1[i - 1] == word2[j - 1]: | `'horse'` | `'ros'` | `0` | `5` | `3` | `'-'` | `[[0, 1, 2, 3], [1, 1, 2, 3], [2, 2, 0, 0], [3, 0, 0, 0], [4, 0, 0, 0], [5, 0, 0, 0]]` | `5` | `3` | `2` | `2` | - |
| 47 | Before line 11: dp[i][j] = dp[i - 1][j - 1] | `'horse'` | `'ros'` | `0` | `5` | `3` | `'-'` | `[[0, 1, 2, 3], [1, 1, 2, 3], [2, 2, 0, 0], [3, 0, 0, 0], [4, 0, 0, 0], [5, 0, 0, 0]]` | `5` | `3` | `2` | `2` | - |
| 48 | Before line 9: for j in range(1, n + 1): | `'horse'` | `'ros'` | `0` | `5` | `3` | `'-'` | `[[0, 1, 2, 3], [1, 1, 2, 3], [2, 2, 1, 0], [3, 0, 0, 0], [4, 0, 0, 0], [5, 0, 0, 0]]` | `5` | `3` | `2` | `2` | - |
| 49 | Before line 10: if word1[i - 1] == word2[j - 1]: | `'horse'` | `'ros'` | `0` | `5` | `3` | `'-'` | `[[0, 1, 2, 3], [1, 1, 2, 3], [2, 2, 1, 0], [3, 0, 0, 0], [4, 0, 0, 0], [5, 0, 0, 0]]` | `5` | `3` | `2` | `3` | - |
| 50 | Before line 14: dp[i][j] = 1 + min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]) | `'horse'` | `'ros'` | `0` | `5` | `3` | `'-'` | `[[0, 1, 2, 3], [1, 1, 2, 3], [2, 2, 1, 0], [3, 0, 0, 0], [4, 0, 0, 0], [5, 0, 0, 0]]` | `5` | `3` | `2` | `3` | - |
| 51 | Before line 9: for j in range(1, n + 1): | `'horse'` | `'ros'` | `0` | `5` | `3` | `'-'` | `[[0, 1, 2, 3], [1, 1, 2, 3], [2, 2, 1, 2], [3, 0, 0, 0], [4, 0, 0, 0], [5, 0, 0, 0]]` | `5` | `3` | `2` | `3` | - |
| 52 | Before line 8: for i in range(1, m + 1): | `'horse'` | `'ros'` | `0` | `5` | `3` | `'-'` | `[[0, 1, 2, 3], [1, 1, 2, 3], [2, 2, 1, 2], [3, 0, 0, 0], [4, 0, 0, 0], [5, 0, 0, 0]]` | `5` | `3` | `2` | `3` | - |
| 53 | Before line 9: for j in range(1, n + 1): | `'horse'` | `'ros'` | `0` | `5` | `3` | `'-'` | `[[0, 1, 2, 3], [1, 1, 2, 3], [2, 2, 1, 2], [3, 0, 0, 0], [4, 0, 0, 0], [5, 0, 0, 0]]` | `5` | `3` | `3` | `3` | - |
| 54 | Before line 10: if word1[i - 1] == word2[j - 1]: | `'horse'` | `'ros'` | `0` | `5` | `3` | `'-'` | `[[0, 1, 2, 3], [1, 1, 2, 3], [2, 2, 1, 2], [3, 0, 0, 0], [4, 0, 0, 0], [5, 0, 0, 0]]` | `5` | `3` | `3` | `1` | - |
| 55 | Before line 11: dp[i][j] = dp[i - 1][j - 1] | `'horse'` | `'ros'` | `0` | `5` | `3` | `'-'` | `[[0, 1, 2, 3], [1, 1, 2, 3], [2, 2, 1, 2], [3, 0, 0, 0], [4, 0, 0, 0], [5, 0, 0, 0]]` | `5` | `3` | `3` | `1` | - |
| 56 | Before line 9: for j in range(1, n + 1): | `'horse'` | `'ros'` | `0` | `5` | `3` | `'-'` | `[[0, 1, 2, 3], [1, 1, 2, 3], [2, 2, 1, 2], [3, 2, 0, 0], [4, 0, 0, 0], [5, 0, 0, 0]]` | `5` | `3` | `3` | `1` | - |
| 57 | Before line 10: if word1[i - 1] == word2[j - 1]: | `'horse'` | `'ros'` | `0` | `5` | `3` | `'-'` | `[[0, 1, 2, 3], [1, 1, 2, 3], [2, 2, 1, 2], [3, 2, 0, 0], [4, 0, 0, 0], [5, 0, 0, 0]]` | `5` | `3` | `3` | `2` | - |
| 58 | Before line 14: dp[i][j] = 1 + min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]) | `'horse'` | `'ros'` | `0` | `5` | `3` | `'-'` | `[[0, 1, 2, 3], [1, 1, 2, 3], [2, 2, 1, 2], [3, 2, 0, 0], [4, 0, 0, 0], [5, 0, 0, 0]]` | `5` | `3` | `3` | `2` | - |
| 59 | Before line 9: for j in range(1, n + 1): | `'horse'` | `'ros'` | `0` | `5` | `3` | `'-'` | `[[0, 1, 2, 3], [1, 1, 2, 3], [2, 2, 1, 2], [3, 2, 2, 0], [4, 0, 0, 0], [5, 0, 0, 0]]` | `5` | `3` | `3` | `2` | - |
| 60 | Before line 10: if word1[i - 1] == word2[j - 1]: | `'horse'` | `'ros'` | `0` | `5` | `3` | `'-'` | `[[0, 1, 2, 3], [1, 1, 2, 3], [2, 2, 1, 2], [3, 2, 2, 0], [4, 0, 0, 0], [5, 0, 0, 0]]` | `5` | `3` | `3` | `3` | - |
| 61 | Before line 14: dp[i][j] = 1 + min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]) | `'horse'` | `'ros'` | `0` | `5` | `3` | `'-'` | `[[0, 1, 2, 3], [1, 1, 2, 3], [2, 2, 1, 2], [3, 2, 2, 0], [4, 0, 0, 0], [5, 0, 0, 0]]` | `5` | `3` | `3` | `3` | - |
| 62 | Before line 9: for j in range(1, n + 1): | `'horse'` | `'ros'` | `0` | `5` | `3` | `'-'` | `[[0, 1, 2, 3], [1, 1, 2, 3], [2, 2, 1, 2], [3, 2, 2, 2], [4, 0, 0, 0], [5, 0, 0, 0]]` | `5` | `3` | `3` | `3` | - |
| 63 | Before line 8: for i in range(1, m + 1): | `'horse'` | `'ros'` | `0` | `5` | `3` | `'-'` | `[[0, 1, 2, 3], [1, 1, 2, 3], [2, 2, 1, 2], [3, 2, 2, 2], [4, 0, 0, 0], [5, 0, 0, 0]]` | `5` | `3` | `3` | `3` | - |
| 64 | Before line 9: for j in range(1, n + 1): | `'horse'` | `'ros'` | `0` | `5` | `3` | `'-'` | `[[0, 1, 2, 3], [1, 1, 2, 3], [2, 2, 1, 2], [3, 2, 2, 2], [4, 0, 0, 0], [5, 0, 0, 0]]` | `5` | `3` | `4` | `3` | - |
| 65 | Before line 10: if word1[i - 1] == word2[j - 1]: | `'horse'` | `'ros'` | `0` | `5` | `3` | `'-'` | `[[0, 1, 2, 3], [1, 1, 2, 3], [2, 2, 1, 2], [3, 2, 2, 2], [4, 0, 0, 0], [5, 0, 0, 0]]` | `5` | `3` | `4` | `1` | - |
| 66 | Before line 14: dp[i][j] = 1 + min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]) | `'horse'` | `'ros'` | `0` | `5` | `3` | `'-'` | `[[0, 1, 2, 3], [1, 1, 2, 3], [2, 2, 1, 2], [3, 2, 2, 2], [4, 0, 0, 0], [5, 0, 0, 0]]` | `5` | `3` | `4` | `1` | - |
| 67 | Before line 9: for j in range(1, n + 1): | `'horse'` | `'ros'` | `0` | `5` | `3` | `'-'` | `[[0, 1, 2, 3], [1, 1, 2, 3], [2, 2, 1, 2], [3, 2, 2, 2], [4, 3, 0, 0], [5, 0, 0, 0]]` | `5` | `3` | `4` | `1` | - |
| 68 | Before line 10: if word1[i - 1] == word2[j - 1]: | `'horse'` | `'ros'` | `0` | `5` | `3` | `'-'` | `[[0, 1, 2, 3], [1, 1, 2, 3], [2, 2, 1, 2], [3, 2, 2, 2], [4, 3, 0, 0], [5, 0, 0, 0]]` | `5` | `3` | `4` | `2` | - |
| 69 | Before line 14: dp[i][j] = 1 + min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]) | `'horse'` | `'ros'` | `0` | `5` | `3` | `'-'` | `[[0, 1, 2, 3], [1, 1, 2, 3], [2, 2, 1, 2], [3, 2, 2, 2], [4, 3, 0, 0], [5, 0, 0, 0]]` | `5` | `3` | `4` | `2` | - |
| 70 | Before line 9: for j in range(1, n + 1): | `'horse'` | `'ros'` | `0` | `5` | `3` | `'-'` | `[[0, 1, 2, 3], [1, 1, 2, 3], [2, 2, 1, 2], [3, 2, 2, 2], [4, 3, 3, 0], [5, 0, 0, 0]]` | `5` | `3` | `4` | `2` | - |
| 71 | Before line 10: if word1[i - 1] == word2[j - 1]: | `'horse'` | `'ros'` | `0` | `5` | `3` | `'-'` | `[[0, 1, 2, 3], [1, 1, 2, 3], [2, 2, 1, 2], [3, 2, 2, 2], [4, 3, 3, 0], [5, 0, 0, 0]]` | `5` | `3` | `4` | `3` | - |
| 72 | Before line 11: dp[i][j] = dp[i - 1][j - 1] | `'horse'` | `'ros'` | `0` | `5` | `3` | `'-'` | `[[0, 1, 2, 3], [1, 1, 2, 3], [2, 2, 1, 2], [3, 2, 2, 2], [4, 3, 3, 0], [5, 0, 0, 0]]` | `5` | `3` | `4` | `3` | - |
| 73 | Before line 9: for j in range(1, n + 1): | `'horse'` | `'ros'` | `0` | `5` | `3` | `'-'` | `[[0, 1, 2, 3], [1, 1, 2, 3], [2, 2, 1, 2], [3, 2, 2, 2], [4, 3, 3, 2], [5, 0, 0, 0]]` | `5` | `3` | `4` | `3` | - |
| 74 | Before line 8: for i in range(1, m + 1): | `'horse'` | `'ros'` | `0` | `5` | `3` | `'-'` | `[[0, 1, 2, 3], [1, 1, 2, 3], [2, 2, 1, 2], [3, 2, 2, 2], [4, 3, 3, 2], [5, 0, 0, 0]]` | `5` | `3` | `4` | `3` | - |
| 75 | Before line 9: for j in range(1, n + 1): | `'horse'` | `'ros'` | `0` | `5` | `3` | `'-'` | `[[0, 1, 2, 3], [1, 1, 2, 3], [2, 2, 1, 2], [3, 2, 2, 2], [4, 3, 3, 2], [5, 0, 0, 0]]` | `5` | `3` | `5` | `3` | - |
| 76 | Before line 10: if word1[i - 1] == word2[j - 1]: | `'horse'` | `'ros'` | `0` | `5` | `3` | `'-'` | `[[0, 1, 2, 3], [1, 1, 2, 3], [2, 2, 1, 2], [3, 2, 2, 2], [4, 3, 3, 2], [5, 0, 0, 0]]` | `5` | `3` | `5` | `1` | - |
| 77 | Before line 14: dp[i][j] = 1 + min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]) | `'horse'` | `'ros'` | `0` | `5` | `3` | `'-'` | `[[0, 1, 2, 3], [1, 1, 2, 3], [2, 2, 1, 2], [3, 2, 2, 2], [4, 3, 3, 2], [5, 0, 0, 0]]` | `5` | `3` | `5` | `1` | - |
| 78 | Before line 9: for j in range(1, n + 1): | `'horse'` | `'ros'` | `0` | `5` | `3` | `'-'` | `[[0, 1, 2, 3], [1, 1, 2, 3], [2, 2, 1, 2], [3, 2, 2, 2], [4, 3, 3, 2], [5, 4, 0, 0]]` | `5` | `3` | `5` | `1` | - |
| 79 | Before line 10: if word1[i - 1] == word2[j - 1]: | `'horse'` | `'ros'` | `0` | `5` | `3` | `'-'` | `[[0, 1, 2, 3], [1, 1, 2, 3], [2, 2, 1, 2], [3, 2, 2, 2], [4, 3, 3, 2], [5, 4, 0, 0]]` | `5` | `3` | `5` | `2` | - |
| 80 | Before line 14: dp[i][j] = 1 + min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]) | `'horse'` | `'ros'` | `0` | `5` | `3` | `'-'` | `[[0, 1, 2, 3], [1, 1, 2, 3], [2, 2, 1, 2], [3, 2, 2, 2], [4, 3, 3, 2], [5, 4, 0, 0]]` | `5` | `3` | `5` | `2` | - |
| 81 | Before line 9: for j in range(1, n + 1): | `'horse'` | `'ros'` | `0` | `5` | `3` | `'-'` | `[[0, 1, 2, 3], [1, 1, 2, 3], [2, 2, 1, 2], [3, 2, 2, 2], [4, 3, 3, 2], [5, 4, 4, 0]]` | `5` | `3` | `5` | `2` | - |
| 82 | Before line 10: if word1[i - 1] == word2[j - 1]: | `'horse'` | `'ros'` | `0` | `5` | `3` | `'-'` | `[[0, 1, 2, 3], [1, 1, 2, 3], [2, 2, 1, 2], [3, 2, 2, 2], [4, 3, 3, 2], [5, 4, 4, 0]]` | `5` | `3` | `5` | `3` | - |
| 83 | Before line 14: dp[i][j] = 1 + min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]) | `'horse'` | `'ros'` | `0` | `5` | `3` | `'-'` | `[[0, 1, 2, 3], [1, 1, 2, 3], [2, 2, 1, 2], [3, 2, 2, 2], [4, 3, 3, 2], [5, 4, 4, 0]]` | `5` | `3` | `5` | `3` | - |
| 84 | Before line 9: for j in range(1, n + 1): | `'horse'` | `'ros'` | `0` | `5` | `3` | `'-'` | `[[0, 1, 2, 3], [1, 1, 2, 3], [2, 2, 1, 2], [3, 2, 2, 2], [4, 3, 3, 2], [5, 4, 4, 3]]` | `5` | `3` | `5` | `3` | - |
| 85 | Before line 8: for i in range(1, m + 1): | `'horse'` | `'ros'` | `0` | `5` | `3` | `'-'` | `[[0, 1, 2, 3], [1, 1, 2, 3], [2, 2, 1, 2], [3, 2, 2, 2], [4, 3, 3, 2], [5, 4, 4, 3]]` | `5` | `3` | `5` | `3` | - |
| 86 | Before line 15: return dp[m][n] | `'horse'` | `'ros'` | `0` | `5` | `3` | `'-'` | `[[0, 1, 2, 3], [1, 1, 2, 3], [2, 2, 1, 2], [3, 2, 2, 2], [4, 3, 3, 2], [5, 4, 4, 3]]` | `5` | `3` | `5` | `3` | - |
| 87 | Return 3. | `'horse'` | `'ros'` | `0` | `5` | `3` | `'-'` | `[[0, 1, 2, 3], [1, 1, 2, 3], [2, 2, 1, 2], [3, 2, 2, 2], [4, 3, 3, 2], [5, 4, 4, 3]]` | `5` | `3` | `5` | `3` | `3` |

The outer call returns `3`, matching the notebook case. Time O(mn); auxiliary space O(mn), for word lengths m and n.

### Empty source

Arguments: `['', 'ab']`.

| Step | Next operation or return | `word1` | `word2` | `call_depth` | `m` | `n` | `_` | `dp` | `r` | `c` | Output |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 0 | Before line 2: m, n = len(word1), len(word2) | `''` | `'ab'` | `0` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 1 | Before line 3: dp = [[0] * (n + 1) for _ in range(m + 1)] | `''` | `'ab'` | `0` | `0` | `2` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 2 | Before line 3: dp = [[0] * (n + 1) for _ in range(m + 1)] | `''` | `'ab'` | `0` | `0` | `2` | `0` | `'-'` | `'-'` | `'-'` | - |
| 3 | Before line 4: for r in range(m + 1): | `''` | `'ab'` | `0` | `0` | `2` | `'-'` | `[[0, 0, 0]]` | `'-'` | `'-'` | - |
| 4 | Before line 5: dp[r][0] = r | `''` | `'ab'` | `0` | `0` | `2` | `'-'` | `[[0, 0, 0]]` | `0` | `'-'` | - |
| 5 | Before line 4: for r in range(m + 1): | `''` | `'ab'` | `0` | `0` | `2` | `'-'` | `[[0, 0, 0]]` | `0` | `'-'` | - |
| 6 | Before line 6: for c in range(n + 1): | `''` | `'ab'` | `0` | `0` | `2` | `'-'` | `[[0, 0, 0]]` | `0` | `'-'` | - |
| 7 | Before line 7: dp[0][c] = c | `''` | `'ab'` | `0` | `0` | `2` | `'-'` | `[[0, 0, 0]]` | `0` | `0` | - |
| 8 | Before line 6: for c in range(n + 1): | `''` | `'ab'` | `0` | `0` | `2` | `'-'` | `[[0, 0, 0]]` | `0` | `0` | - |
| 9 | Before line 7: dp[0][c] = c | `''` | `'ab'` | `0` | `0` | `2` | `'-'` | `[[0, 0, 0]]` | `0` | `1` | - |
| 10 | Before line 6: for c in range(n + 1): | `''` | `'ab'` | `0` | `0` | `2` | `'-'` | `[[0, 1, 0]]` | `0` | `1` | - |
| 11 | Before line 7: dp[0][c] = c | `''` | `'ab'` | `0` | `0` | `2` | `'-'` | `[[0, 1, 0]]` | `0` | `2` | - |
| 12 | Before line 6: for c in range(n + 1): | `''` | `'ab'` | `0` | `0` | `2` | `'-'` | `[[0, 1, 2]]` | `0` | `2` | - |
| 13 | Before line 8: for i in range(1, m + 1): | `''` | `'ab'` | `0` | `0` | `2` | `'-'` | `[[0, 1, 2]]` | `0` | `2` | - |
| 14 | Before line 15: return dp[m][n] | `''` | `'ab'` | `0` | `0` | `2` | `'-'` | `[[0, 1, 2]]` | `0` | `2` | - |
| 15 | Return 2. | `''` | `'ab'` | `0` | `0` | `2` | `'-'` | `[[0, 1, 2]]` | `0` | `2` | `2` |

The outer call returns `2`, matching the notebook case. Time O(mn); auxiliary space O(mn), for word lengths m and n.

### Mental model

- dp[i][j] is the edit distance from word1[:i] to word2[:j].
- Two-string DP: `dp[i][j]` answers the question for `word1[:i]` and `word2[:j]`.
- Trap: a matching letter copies the diagonal without adding one.

## Keep two rows

Each row needs only the row above, so keep the previous row and build the current one.

```python
def edit_distance_rolling(word1: str, word2: str) -> int:
    prev = list(range(len(word2) + 1))  # row 0: build word2[:j] by j inserts
    for i in range(1, len(word1) + 1):
        cur = [i] + [0] * len(word2)  # column 0: delete i characters
        for j in range(1, len(word2) + 1):
            if word1[i - 1] == word2[j - 1]:
                cur[j] = prev[j - 1]
            else:
                cur[j] = 1 + min(prev[j], cur[j - 1], prev[j - 1])
        prev = cur
    return prev[-1]
```

| Line / code | What it does |
|---|---|
| 1: `def edit_distance_rolling(word1: str, word2: str) -> int:` | Define the function with the same inputs as the table version. |
| 2: `prev = list(range(len(word2) + 1))  # row 0: build word2[:j] by j inserts` | Row 0 of the table: building `word2[:j]` from nothing takes `j` inserts. |
| 3: `for i in range(1, len(word1) + 1):` | Build rows 1 to m, one prefix of `word1` at a time. |
| 4: `cur = [i] + [0] * len(word2)  # column 0: delete i characters` | Start the new row. Its first cell is `i` deletes. |
| 5: `for j in range(1, len(word2) + 1):` | Fill the rest of the row left to right. |
| 6: `if word1[i - 1] == word2[j - 1]:` | Compare the last letters of the two prefixes. |
| 7: `cur[j] = prev[j - 1]` | Match: copy the diagonal value from the previous row. |
| 8: `else:` | No match: an edit is needed. |
| 9: `cur[j] = 1 + min(prev[j], cur[j - 1], prev[j - 1])` | Delete reads `prev[j]`, insert reads `cur[j - 1]`, replace reads `prev[j - 1]`. |
| 10: `prev = cur` | The finished row becomes the previous row for the next letter of `word1`. |
| 11: `return prev[-1]` | The last cell of the last row is the answer. |

### Replace then delete twice

Arguments: `['horse', 'ros']`.

| Step | Next operation or return | `word1` | `word2` | `call_depth` | `prev` | `i` | `cur` | `j` | Output |
|---|---|---|---|---|---|---|---|---|---|
| 0 | Before line 2: prev = list(range(len(word2) + 1)) | `'horse'` | `'ros'` | `0` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 1 | Before line 3: for i in range(1, len(word1) + 1): | `'horse'` | `'ros'` | `0` | `[0, 1, 2, 3]` | `'-'` | `'-'` | `'-'` | - |
| 2 | Before line 4: cur = [i] + [0] * len(word2) | `'horse'` | `'ros'` | `0` | `[0, 1, 2, 3]` | `1` | `'-'` | `'-'` | - |
| 3 | Before line 5: for j in range(1, len(word2) + 1): | `'horse'` | `'ros'` | `0` | `[0, 1, 2, 3]` | `1` | `[1, 0, 0, 0]` | `'-'` | - |
| 4 | Before line 6: if word1[i - 1] == word2[j - 1]: | `'horse'` | `'ros'` | `0` | `[0, 1, 2, 3]` | `1` | `[1, 0, 0, 0]` | `1` | - |
| 5 | Before line 9: cur[j] = 1 + min(prev[j], cur[j - 1], prev[j - 1]) | `'horse'` | `'ros'` | `0` | `[0, 1, 2, 3]` | `1` | `[1, 0, 0, 0]` | `1` | - |
| 6 | Before line 5: for j in range(1, len(word2) + 1): | `'horse'` | `'ros'` | `0` | `[0, 1, 2, 3]` | `1` | `[1, 1, 0, 0]` | `1` | - |
| 7 | Before line 6: if word1[i - 1] == word2[j - 1]: | `'horse'` | `'ros'` | `0` | `[0, 1, 2, 3]` | `1` | `[1, 1, 0, 0]` | `2` | - |
| 8 | Before line 9: cur[j] = 1 + min(prev[j], cur[j - 1], prev[j - 1]) | `'horse'` | `'ros'` | `0` | `[0, 1, 2, 3]` | `1` | `[1, 1, 0, 0]` | `2` | - |
| 9 | Before line 5: for j in range(1, len(word2) + 1): | `'horse'` | `'ros'` | `0` | `[0, 1, 2, 3]` | `1` | `[1, 1, 2, 0]` | `2` | - |
| 10 | Before line 6: if word1[i - 1] == word2[j - 1]: | `'horse'` | `'ros'` | `0` | `[0, 1, 2, 3]` | `1` | `[1, 1, 2, 0]` | `3` | - |
| 11 | Before line 9: cur[j] = 1 + min(prev[j], cur[j - 1], prev[j - 1]) | `'horse'` | `'ros'` | `0` | `[0, 1, 2, 3]` | `1` | `[1, 1, 2, 0]` | `3` | - |
| 12 | Before line 5: for j in range(1, len(word2) + 1): | `'horse'` | `'ros'` | `0` | `[0, 1, 2, 3]` | `1` | `[1, 1, 2, 3]` | `3` | - |
| 13 | Before line 10: prev = cur | `'horse'` | `'ros'` | `0` | `[0, 1, 2, 3]` | `1` | `[1, 1, 2, 3]` | `3` | - |
| 14 | Before line 3: for i in range(1, len(word1) + 1): | `'horse'` | `'ros'` | `0` | `[1, 1, 2, 3]` | `1` | `[1, 1, 2, 3]` | `3` | - |
| 15 | Before line 4: cur = [i] + [0] * len(word2) | `'horse'` | `'ros'` | `0` | `[1, 1, 2, 3]` | `2` | `[1, 1, 2, 3]` | `3` | - |
| 16 | Before line 5: for j in range(1, len(word2) + 1): | `'horse'` | `'ros'` | `0` | `[1, 1, 2, 3]` | `2` | `[2, 0, 0, 0]` | `3` | - |
| 17 | Before line 6: if word1[i - 1] == word2[j - 1]: | `'horse'` | `'ros'` | `0` | `[1, 1, 2, 3]` | `2` | `[2, 0, 0, 0]` | `1` | - |
| 18 | Before line 9: cur[j] = 1 + min(prev[j], cur[j - 1], prev[j - 1]) | `'horse'` | `'ros'` | `0` | `[1, 1, 2, 3]` | `2` | `[2, 0, 0, 0]` | `1` | - |
| 19 | Before line 5: for j in range(1, len(word2) + 1): | `'horse'` | `'ros'` | `0` | `[1, 1, 2, 3]` | `2` | `[2, 2, 0, 0]` | `1` | - |
| 20 | Before line 6: if word1[i - 1] == word2[j - 1]: | `'horse'` | `'ros'` | `0` | `[1, 1, 2, 3]` | `2` | `[2, 2, 0, 0]` | `2` | - |
| 21 | Before line 7: cur[j] = prev[j - 1] | `'horse'` | `'ros'` | `0` | `[1, 1, 2, 3]` | `2` | `[2, 2, 0, 0]` | `2` | - |
| 22 | Before line 5: for j in range(1, len(word2) + 1): | `'horse'` | `'ros'` | `0` | `[1, 1, 2, 3]` | `2` | `[2, 2, 1, 0]` | `2` | - |
| 23 | Before line 6: if word1[i - 1] == word2[j - 1]: | `'horse'` | `'ros'` | `0` | `[1, 1, 2, 3]` | `2` | `[2, 2, 1, 0]` | `3` | - |
| 24 | Before line 9: cur[j] = 1 + min(prev[j], cur[j - 1], prev[j - 1]) | `'horse'` | `'ros'` | `0` | `[1, 1, 2, 3]` | `2` | `[2, 2, 1, 0]` | `3` | - |
| 25 | Before line 5: for j in range(1, len(word2) + 1): | `'horse'` | `'ros'` | `0` | `[1, 1, 2, 3]` | `2` | `[2, 2, 1, 2]` | `3` | - |
| 26 | Before line 10: prev = cur | `'horse'` | `'ros'` | `0` | `[1, 1, 2, 3]` | `2` | `[2, 2, 1, 2]` | `3` | - |
| 27 | Before line 3: for i in range(1, len(word1) + 1): | `'horse'` | `'ros'` | `0` | `[2, 2, 1, 2]` | `2` | `[2, 2, 1, 2]` | `3` | - |
| 28 | Before line 4: cur = [i] + [0] * len(word2) | `'horse'` | `'ros'` | `0` | `[2, 2, 1, 2]` | `3` | `[2, 2, 1, 2]` | `3` | - |
| 29 | Before line 5: for j in range(1, len(word2) + 1): | `'horse'` | `'ros'` | `0` | `[2, 2, 1, 2]` | `3` | `[3, 0, 0, 0]` | `3` | - |
| 30 | Before line 6: if word1[i - 1] == word2[j - 1]: | `'horse'` | `'ros'` | `0` | `[2, 2, 1, 2]` | `3` | `[3, 0, 0, 0]` | `1` | - |
| 31 | Before line 7: cur[j] = prev[j - 1] | `'horse'` | `'ros'` | `0` | `[2, 2, 1, 2]` | `3` | `[3, 0, 0, 0]` | `1` | - |
| 32 | Before line 5: for j in range(1, len(word2) + 1): | `'horse'` | `'ros'` | `0` | `[2, 2, 1, 2]` | `3` | `[3, 2, 0, 0]` | `1` | - |
| 33 | Before line 6: if word1[i - 1] == word2[j - 1]: | `'horse'` | `'ros'` | `0` | `[2, 2, 1, 2]` | `3` | `[3, 2, 0, 0]` | `2` | - |
| 34 | Before line 9: cur[j] = 1 + min(prev[j], cur[j - 1], prev[j - 1]) | `'horse'` | `'ros'` | `0` | `[2, 2, 1, 2]` | `3` | `[3, 2, 0, 0]` | `2` | - |
| 35 | Before line 5: for j in range(1, len(word2) + 1): | `'horse'` | `'ros'` | `0` | `[2, 2, 1, 2]` | `3` | `[3, 2, 2, 0]` | `2` | - |
| 36 | Before line 6: if word1[i - 1] == word2[j - 1]: | `'horse'` | `'ros'` | `0` | `[2, 2, 1, 2]` | `3` | `[3, 2, 2, 0]` | `3` | - |
| 37 | Before line 9: cur[j] = 1 + min(prev[j], cur[j - 1], prev[j - 1]) | `'horse'` | `'ros'` | `0` | `[2, 2, 1, 2]` | `3` | `[3, 2, 2, 0]` | `3` | - |
| 38 | Before line 5: for j in range(1, len(word2) + 1): | `'horse'` | `'ros'` | `0` | `[2, 2, 1, 2]` | `3` | `[3, 2, 2, 2]` | `3` | - |
| 39 | Before line 10: prev = cur | `'horse'` | `'ros'` | `0` | `[2, 2, 1, 2]` | `3` | `[3, 2, 2, 2]` | `3` | - |
| 40 | Before line 3: for i in range(1, len(word1) + 1): | `'horse'` | `'ros'` | `0` | `[3, 2, 2, 2]` | `3` | `[3, 2, 2, 2]` | `3` | - |
| 41 | Before line 4: cur = [i] + [0] * len(word2) | `'horse'` | `'ros'` | `0` | `[3, 2, 2, 2]` | `4` | `[3, 2, 2, 2]` | `3` | - |
| 42 | Before line 5: for j in range(1, len(word2) + 1): | `'horse'` | `'ros'` | `0` | `[3, 2, 2, 2]` | `4` | `[4, 0, 0, 0]` | `3` | - |
| 43 | Before line 6: if word1[i - 1] == word2[j - 1]: | `'horse'` | `'ros'` | `0` | `[3, 2, 2, 2]` | `4` | `[4, 0, 0, 0]` | `1` | - |
| 44 | Before line 9: cur[j] = 1 + min(prev[j], cur[j - 1], prev[j - 1]) | `'horse'` | `'ros'` | `0` | `[3, 2, 2, 2]` | `4` | `[4, 0, 0, 0]` | `1` | - |
| 45 | Before line 5: for j in range(1, len(word2) + 1): | `'horse'` | `'ros'` | `0` | `[3, 2, 2, 2]` | `4` | `[4, 3, 0, 0]` | `1` | - |
| 46 | Before line 6: if word1[i - 1] == word2[j - 1]: | `'horse'` | `'ros'` | `0` | `[3, 2, 2, 2]` | `4` | `[4, 3, 0, 0]` | `2` | - |
| 47 | Before line 9: cur[j] = 1 + min(prev[j], cur[j - 1], prev[j - 1]) | `'horse'` | `'ros'` | `0` | `[3, 2, 2, 2]` | `4` | `[4, 3, 0, 0]` | `2` | - |
| 48 | Before line 5: for j in range(1, len(word2) + 1): | `'horse'` | `'ros'` | `0` | `[3, 2, 2, 2]` | `4` | `[4, 3, 3, 0]` | `2` | - |
| 49 | Before line 6: if word1[i - 1] == word2[j - 1]: | `'horse'` | `'ros'` | `0` | `[3, 2, 2, 2]` | `4` | `[4, 3, 3, 0]` | `3` | - |
| 50 | Before line 7: cur[j] = prev[j - 1] | `'horse'` | `'ros'` | `0` | `[3, 2, 2, 2]` | `4` | `[4, 3, 3, 0]` | `3` | - |
| 51 | Before line 5: for j in range(1, len(word2) + 1): | `'horse'` | `'ros'` | `0` | `[3, 2, 2, 2]` | `4` | `[4, 3, 3, 2]` | `3` | - |
| 52 | Before line 10: prev = cur | `'horse'` | `'ros'` | `0` | `[3, 2, 2, 2]` | `4` | `[4, 3, 3, 2]` | `3` | - |
| 53 | Before line 3: for i in range(1, len(word1) + 1): | `'horse'` | `'ros'` | `0` | `[4, 3, 3, 2]` | `4` | `[4, 3, 3, 2]` | `3` | - |
| 54 | Before line 4: cur = [i] + [0] * len(word2) | `'horse'` | `'ros'` | `0` | `[4, 3, 3, 2]` | `5` | `[4, 3, 3, 2]` | `3` | - |
| 55 | Before line 5: for j in range(1, len(word2) + 1): | `'horse'` | `'ros'` | `0` | `[4, 3, 3, 2]` | `5` | `[5, 0, 0, 0]` | `3` | - |
| 56 | Before line 6: if word1[i - 1] == word2[j - 1]: | `'horse'` | `'ros'` | `0` | `[4, 3, 3, 2]` | `5` | `[5, 0, 0, 0]` | `1` | - |
| 57 | Before line 9: cur[j] = 1 + min(prev[j], cur[j - 1], prev[j - 1]) | `'horse'` | `'ros'` | `0` | `[4, 3, 3, 2]` | `5` | `[5, 0, 0, 0]` | `1` | - |
| 58 | Before line 5: for j in range(1, len(word2) + 1): | `'horse'` | `'ros'` | `0` | `[4, 3, 3, 2]` | `5` | `[5, 4, 0, 0]` | `1` | - |
| 59 | Before line 6: if word1[i - 1] == word2[j - 1]: | `'horse'` | `'ros'` | `0` | `[4, 3, 3, 2]` | `5` | `[5, 4, 0, 0]` | `2` | - |
| 60 | Before line 9: cur[j] = 1 + min(prev[j], cur[j - 1], prev[j - 1]) | `'horse'` | `'ros'` | `0` | `[4, 3, 3, 2]` | `5` | `[5, 4, 0, 0]` | `2` | - |
| 61 | Before line 5: for j in range(1, len(word2) + 1): | `'horse'` | `'ros'` | `0` | `[4, 3, 3, 2]` | `5` | `[5, 4, 4, 0]` | `2` | - |
| 62 | Before line 6: if word1[i - 1] == word2[j - 1]: | `'horse'` | `'ros'` | `0` | `[4, 3, 3, 2]` | `5` | `[5, 4, 4, 0]` | `3` | - |
| 63 | Before line 9: cur[j] = 1 + min(prev[j], cur[j - 1], prev[j - 1]) | `'horse'` | `'ros'` | `0` | `[4, 3, 3, 2]` | `5` | `[5, 4, 4, 0]` | `3` | - |
| 64 | Before line 5: for j in range(1, len(word2) + 1): | `'horse'` | `'ros'` | `0` | `[4, 3, 3, 2]` | `5` | `[5, 4, 4, 3]` | `3` | - |
| 65 | Before line 10: prev = cur | `'horse'` | `'ros'` | `0` | `[4, 3, 3, 2]` | `5` | `[5, 4, 4, 3]` | `3` | - |
| 66 | Before line 3: for i in range(1, len(word1) + 1): | `'horse'` | `'ros'` | `0` | `[5, 4, 4, 3]` | `5` | `[5, 4, 4, 3]` | `3` | - |
| 67 | Before line 11: return prev[-1] | `'horse'` | `'ros'` | `0` | `[5, 4, 4, 3]` | `5` | `[5, 4, 4, 3]` | `3` | - |
| 68 | Return 3. | `'horse'` | `'ros'` | `0` | `[5, 4, 4, 3]` | `5` | `[5, 4, 4, 3]` | `3` | `3` |

The outer call returns `3`, matching the notebook case. Time O(mn); auxiliary space O(n).

### Empty source

Arguments: `['', 'ab']`.

| Step | Next operation or return | `word1` | `word2` | `call_depth` | `prev` | Output |
|---|---|---|---|---|---|---|
| 0 | Before line 2: prev = list(range(len(word2) + 1)) | `''` | `'ab'` | `0` | `'-'` | - |
| 1 | Before line 3: for i in range(1, len(word1) + 1): | `''` | `'ab'` | `0` | `[0, 1, 2]` | - |
| 2 | Before line 11: return prev[-1] | `''` | `'ab'` | `0` | `[0, 1, 2]` | - |
| 3 | Return 2. | `''` | `'ab'` | `0` | `[0, 1, 2]` | `2` |

The outer call returns `2`, matching the notebook case. Time O(mn); auxiliary space O(n).

### Mental model

- After row i finishes, prev[j] is the edit distance from word1[:i] to word2[:j].
- Two-string DP: `dp[i][j]` answers the question for `word1[:i]` and `word2[:j]`.
- Trap: a matching letter copies the diagonal without adding one.
