# Interleaving String: execution traces

[Notebook](interleaving_string.ipynb) | [Walkthrough](interleaving_string.html)

Snapshots record state immediately before the named Python line executes. Return rows record the value returned by that call. Call depth distinguishes nested calls.

```text
s1 = "aab"    s2 = "axy"    s3 = "aaxaby"
s3:  a  a  x  a  b  y
from s1 s2 s2 s1 s1 s2
The first "a" could come from either source.
```

## Memoize source indices

Try the next letter from s1, then from s2, and cache each (i, j) answer.

```python
def interleave_memo(s1: str, s2: str, s3: str) -> bool:
    from functools import lru_cache
    if len(s1) + len(s2) != len(s3):
        return False
    @lru_cache(None)
    def solve(i: int, j: int) -> bool:
        if i == len(s1) and j == len(s2):
            return True
        k = i + j
        if i < len(s1) and s1[i] == s3[k] and solve(i + 1, j):
            return True
        return j < len(s2) and s2[j] == s3[k] and solve(i, j + 1)
    return solve(0, 0)
```

| Line / code | What it does |
|---|---|
| 1: `def interleave_memo(s1: str, s2: str, s3: str) -> bool:` | Define the function or nested helper with its named inputs. |
| 2: `from functools import lru_cache` | Load the standard-library structure used by this method. |
| 3: `if len(s1) + len(s2) != len(s3):` | Choose the branch using the displayed condition. |
| 4: `return False` | Return the computed value to this call's caller. |
| 5: `@lru_cache(None)` | Cache helper results by their argument values. |
| 6: `def solve(i: int, j: int) -> bool:` | Define the function or nested helper with its named inputs. |
| 7: `if i == len(s1) and j == len(s2):` | Choose the branch using the displayed condition. |
| 8: `return True` | Return the computed value to this call's caller. |
| 9: `k = i + j` | Update k as shown. The trace records the values before this update. |
| 10: `if i < len(s1) and s1[i] == s3[k] and solve(i + 1, j):` | Choose the branch using the displayed condition. |
| 11: `return True` | Return the computed value to this call's caller. |
| 12: `return j < len(s2) and s2[j] == s3[k] and solve(i, j + 1)` | Return the computed value to this call's caller. |
| 13: `return solve(0, 0)` | Return the computed value to this call's caller. |

### Ambiguous first letters

Arguments: `['aab', 'axy', 'aaxaby']`.

| Step | Next operation or return | `s1` | `s2` | `s3` | `call_depth` | `i` | `j` | `k` | Output |
|---|---|---|---|---|---|---|---|---|---|
| 0 | Before line 2: from functools import lru_cache | `'aab'` | `'axy'` | `'aaxaby'` | `0` | `'-'` | `'-'` | `'-'` | - |
| 1 | Before line 3: if len(s1) + len(s2) != len(s3): | `'aab'` | `'axy'` | `'aaxaby'` | `0` | `'-'` | `'-'` | `'-'` | - |
| 2 | Before line 5: @lru_cache(None) | `'aab'` | `'axy'` | `'aaxaby'` | `0` | `'-'` | `'-'` | `'-'` | - |
| 3 | Before line 6: def solve(i: int, j: int) -> bool: | `'aab'` | `'axy'` | `'aaxaby'` | `0` | `'-'` | `'-'` | `'-'` | - |
| 4 | Before line 13: return solve(0, 0) | `'aab'` | `'axy'` | `'aaxaby'` | `0` | `'-'` | `'-'` | `'-'` | - |
| 5 | Before line 7: if i == len(s1) and j == len(s2): | `'aab'` | `'axy'` | `'aaxaby'` | `1` | `0` | `0` | `'-'` | - |
| 6 | Before line 9: k = i + j | `'aab'` | `'axy'` | `'aaxaby'` | `1` | `0` | `0` | `'-'` | - |
| 7 | Before line 10: if i < len(s1) and s1[i] == s3[k] and solve(i + 1, j): | `'aab'` | `'axy'` | `'aaxaby'` | `1` | `0` | `0` | `0` | - |
| 8 | Before line 7: if i == len(s1) and j == len(s2): | `'aab'` | `'axy'` | `'aaxaby'` | `2` | `1` | `0` | `'-'` | - |
| 9 | Before line 9: k = i + j | `'aab'` | `'axy'` | `'aaxaby'` | `2` | `1` | `0` | `'-'` | - |
| 10 | Before line 10: if i < len(s1) and s1[i] == s3[k] and solve(i + 1, j): | `'aab'` | `'axy'` | `'aaxaby'` | `2` | `1` | `0` | `1` | - |
| 11 | Before line 7: if i == len(s1) and j == len(s2): | `'aab'` | `'axy'` | `'aaxaby'` | `3` | `2` | `0` | `'-'` | - |
| 12 | Before line 9: k = i + j | `'aab'` | `'axy'` | `'aaxaby'` | `3` | `2` | `0` | `'-'` | - |
| 13 | Before line 10: if i < len(s1) and s1[i] == s3[k] and solve(i + 1, j): | `'aab'` | `'axy'` | `'aaxaby'` | `3` | `2` | `0` | `2` | - |
| 14 | Before line 12: return j < len(s2) and s2[j] == s3[k] and solve(i, j + 1) | `'aab'` | `'axy'` | `'aaxaby'` | `3` | `2` | `0` | `2` | - |
| 15 | Return False. | `'aab'` | `'axy'` | `'aaxaby'` | `3` | `2` | `0` | `2` | - |
| 16 | Before line 12: return j < len(s2) and s2[j] == s3[k] and solve(i, j + 1) | `'aab'` | `'axy'` | `'aaxaby'` | `2` | `1` | `0` | `1` | - |
| 17 | Before line 7: if i == len(s1) and j == len(s2): | `'aab'` | `'axy'` | `'aaxaby'` | `3` | `1` | `1` | `'-'` | - |
| 18 | Before line 9: k = i + j | `'aab'` | `'axy'` | `'aaxaby'` | `3` | `1` | `1` | `'-'` | - |
| 19 | Before line 10: if i < len(s1) and s1[i] == s3[k] and solve(i + 1, j): | `'aab'` | `'axy'` | `'aaxaby'` | `3` | `1` | `1` | `2` | - |
| 20 | Before line 12: return j < len(s2) and s2[j] == s3[k] and solve(i, j + 1) | `'aab'` | `'axy'` | `'aaxaby'` | `3` | `1` | `1` | `2` | - |
| 21 | Before line 7: if i == len(s1) and j == len(s2): | `'aab'` | `'axy'` | `'aaxaby'` | `4` | `1` | `2` | `'-'` | - |
| 22 | Before line 9: k = i + j | `'aab'` | `'axy'` | `'aaxaby'` | `4` | `1` | `2` | `'-'` | - |
| 23 | Before line 10: if i < len(s1) and s1[i] == s3[k] and solve(i + 1, j): | `'aab'` | `'axy'` | `'aaxaby'` | `4` | `1` | `2` | `3` | - |
| 24 | Before line 7: if i == len(s1) and j == len(s2): | `'aab'` | `'axy'` | `'aaxaby'` | `5` | `2` | `2` | `'-'` | - |
| 25 | Before line 9: k = i + j | `'aab'` | `'axy'` | `'aaxaby'` | `5` | `2` | `2` | `'-'` | - |
| 26 | Before line 10: if i < len(s1) and s1[i] == s3[k] and solve(i + 1, j): | `'aab'` | `'axy'` | `'aaxaby'` | `5` | `2` | `2` | `4` | - |
| 27 | Before line 7: if i == len(s1) and j == len(s2): | `'aab'` | `'axy'` | `'aaxaby'` | `6` | `3` | `2` | `'-'` | - |
| 28 | Before line 9: k = i + j | `'aab'` | `'axy'` | `'aaxaby'` | `6` | `3` | `2` | `'-'` | - |
| 29 | Before line 10: if i < len(s1) and s1[i] == s3[k] and solve(i + 1, j): | `'aab'` | `'axy'` | `'aaxaby'` | `6` | `3` | `2` | `5` | - |
| 30 | Before line 12: return j < len(s2) and s2[j] == s3[k] and solve(i, j + 1) | `'aab'` | `'axy'` | `'aaxaby'` | `6` | `3` | `2` | `5` | - |
| 31 | Before line 7: if i == len(s1) and j == len(s2): | `'aab'` | `'axy'` | `'aaxaby'` | `7` | `3` | `3` | `'-'` | - |
| 32 | Before line 8: return True | `'aab'` | `'axy'` | `'aaxaby'` | `7` | `3` | `3` | `'-'` | - |
| 33 | Return True. | `'aab'` | `'axy'` | `'aaxaby'` | `7` | `3` | `3` | `'-'` | - |
| 34 | Return True. | `'aab'` | `'axy'` | `'aaxaby'` | `6` | `3` | `2` | `5` | - |
| 35 | Before line 11: return True | `'aab'` | `'axy'` | `'aaxaby'` | `5` | `2` | `2` | `4` | - |
| 36 | Return True. | `'aab'` | `'axy'` | `'aaxaby'` | `5` | `2` | `2` | `4` | - |
| 37 | Before line 11: return True | `'aab'` | `'axy'` | `'aaxaby'` | `4` | `1` | `2` | `3` | - |
| 38 | Return True. | `'aab'` | `'axy'` | `'aaxaby'` | `4` | `1` | `2` | `3` | - |
| 39 | Return True. | `'aab'` | `'axy'` | `'aaxaby'` | `3` | `1` | `1` | `2` | - |
| 40 | Return True. | `'aab'` | `'axy'` | `'aaxaby'` | `2` | `1` | `0` | `1` | - |
| 41 | Before line 11: return True | `'aab'` | `'axy'` | `'aaxaby'` | `1` | `0` | `0` | `0` | - |
| 42 | Return True. | `'aab'` | `'axy'` | `'aaxaby'` | `1` | `0` | `0` | `0` | - |
| 43 | Return True. | `'aab'` | `'axy'` | `'aaxaby'` | `0` | `'-'` | `'-'` | `'-'` | `True` |

The outer call returns `True`, matching the notebook case. Time O(mn); auxiliary space O(mn) for the cache plus O(m + n) call stack.

### Repeated letters

Arguments: `['aa', 'aa', 'aaaa']`.

| Step | Next operation or return | `s1` | `s2` | `s3` | `call_depth` | `i` | `j` | `k` | Output |
|---|---|---|---|---|---|---|---|---|---|
| 0 | Before line 2: from functools import lru_cache | `'aa'` | `'aa'` | `'aaaa'` | `0` | `'-'` | `'-'` | `'-'` | - |
| 1 | Before line 3: if len(s1) + len(s2) != len(s3): | `'aa'` | `'aa'` | `'aaaa'` | `0` | `'-'` | `'-'` | `'-'` | - |
| 2 | Before line 5: @lru_cache(None) | `'aa'` | `'aa'` | `'aaaa'` | `0` | `'-'` | `'-'` | `'-'` | - |
| 3 | Before line 6: def solve(i: int, j: int) -> bool: | `'aa'` | `'aa'` | `'aaaa'` | `0` | `'-'` | `'-'` | `'-'` | - |
| 4 | Before line 13: return solve(0, 0) | `'aa'` | `'aa'` | `'aaaa'` | `0` | `'-'` | `'-'` | `'-'` | - |
| 5 | Before line 7: if i == len(s1) and j == len(s2): | `'aa'` | `'aa'` | `'aaaa'` | `1` | `0` | `0` | `'-'` | - |
| 6 | Before line 9: k = i + j | `'aa'` | `'aa'` | `'aaaa'` | `1` | `0` | `0` | `'-'` | - |
| 7 | Before line 10: if i < len(s1) and s1[i] == s3[k] and solve(i + 1, j): | `'aa'` | `'aa'` | `'aaaa'` | `1` | `0` | `0` | `0` | - |
| 8 | Before line 7: if i == len(s1) and j == len(s2): | `'aa'` | `'aa'` | `'aaaa'` | `2` | `1` | `0` | `'-'` | - |
| 9 | Before line 9: k = i + j | `'aa'` | `'aa'` | `'aaaa'` | `2` | `1` | `0` | `'-'` | - |
| 10 | Before line 10: if i < len(s1) and s1[i] == s3[k] and solve(i + 1, j): | `'aa'` | `'aa'` | `'aaaa'` | `2` | `1` | `0` | `1` | - |
| 11 | Before line 7: if i == len(s1) and j == len(s2): | `'aa'` | `'aa'` | `'aaaa'` | `3` | `2` | `0` | `'-'` | - |
| 12 | Before line 9: k = i + j | `'aa'` | `'aa'` | `'aaaa'` | `3` | `2` | `0` | `'-'` | - |
| 13 | Before line 10: if i < len(s1) and s1[i] == s3[k] and solve(i + 1, j): | `'aa'` | `'aa'` | `'aaaa'` | `3` | `2` | `0` | `2` | - |
| 14 | Before line 12: return j < len(s2) and s2[j] == s3[k] and solve(i, j + 1) | `'aa'` | `'aa'` | `'aaaa'` | `3` | `2` | `0` | `2` | - |
| 15 | Before line 7: if i == len(s1) and j == len(s2): | `'aa'` | `'aa'` | `'aaaa'` | `4` | `2` | `1` | `'-'` | - |
| 16 | Before line 9: k = i + j | `'aa'` | `'aa'` | `'aaaa'` | `4` | `2` | `1` | `'-'` | - |
| 17 | Before line 10: if i < len(s1) and s1[i] == s3[k] and solve(i + 1, j): | `'aa'` | `'aa'` | `'aaaa'` | `4` | `2` | `1` | `3` | - |
| 18 | Before line 12: return j < len(s2) and s2[j] == s3[k] and solve(i, j + 1) | `'aa'` | `'aa'` | `'aaaa'` | `4` | `2` | `1` | `3` | - |
| 19 | Before line 7: if i == len(s1) and j == len(s2): | `'aa'` | `'aa'` | `'aaaa'` | `5` | `2` | `2` | `'-'` | - |
| 20 | Before line 8: return True | `'aa'` | `'aa'` | `'aaaa'` | `5` | `2` | `2` | `'-'` | - |
| 21 | Return True. | `'aa'` | `'aa'` | `'aaaa'` | `5` | `2` | `2` | `'-'` | - |
| 22 | Return True. | `'aa'` | `'aa'` | `'aaaa'` | `4` | `2` | `1` | `3` | - |
| 23 | Return True. | `'aa'` | `'aa'` | `'aaaa'` | `3` | `2` | `0` | `2` | - |
| 24 | Before line 11: return True | `'aa'` | `'aa'` | `'aaaa'` | `2` | `1` | `0` | `1` | - |
| 25 | Return True. | `'aa'` | `'aa'` | `'aaaa'` | `2` | `1` | `0` | `1` | - |
| 26 | Before line 11: return True | `'aa'` | `'aa'` | `'aaaa'` | `1` | `0` | `0` | `0` | - |
| 27 | Return True. | `'aa'` | `'aa'` | `'aaaa'` | `1` | `0` | `0` | `0` | - |
| 28 | Return True. | `'aa'` | `'aa'` | `'aaaa'` | `0` | `'-'` | `'-'` | `'-'` | `True` |

The outer call returns `True`, matching the notebook case. Time O(mn); auxiliary space O(mn) for the cache plus O(m + n) call stack.

### Mental model

- solve(i, j) is True exactly when s1[i:] and s2[j:] can interleave into s3[i + j:].
- Two strings consumed in order give a state (i, j). The target index is i + j, so it does not add a dimension.
- Related problems: Longest Common Subsequence, Edit Distance, Distinct Subsequences, Regular Expression Matching.

## Fill the prefix table

Build dp[i][j] for every prefix pair, reading the cell above and the cell to the left.

```python
def interleave_table(s1: str, s2: str, s3: str) -> bool:
    m, n = len(s1), len(s2)
    if m + n != len(s3):
        return False
    dp = [[False] * (n + 1) for _ in range(m + 1)]
    dp[0][0] = True
    for i in range(m + 1):
        for j in range(n + 1):
            k = i + j - 1
            if i > 0 and s1[i - 1] == s3[k] and dp[i - 1][j]:
                dp[i][j] = True
            if j > 0 and s2[j - 1] == s3[k] and dp[i][j - 1]:
                dp[i][j] = True
    return dp[m][n]
```

| Line / code | What it does |
|---|---|
| 1: `def interleave_table(s1: str, s2: str, s3: str) -> bool:` | Define the function or nested helper with its named inputs. |
| 2: `m, n = len(s1), len(s2)` | Update m, n as shown. The trace records the values before this update. |
| 3: `if m + n != len(s3):` | Choose the branch using the displayed condition. |
| 4: `return False` | Return the computed value to this call's caller. |
| 5: `dp = [[False] * (n + 1) for _ in range(m + 1)]` | Update dp as shown. The trace records the values before this update. |
| 6: `dp[0][0] = True` | Update dp[0][0] as shown. The trace records the values before this update. |
| 7: `for i in range(m + 1):` | Advance through the states selected by this loop. |
| 8: `for j in range(n + 1):` | Advance through the states selected by this loop. |
| 9: `k = i + j - 1` | Update k as shown. The trace records the values before this update. |
| 10: `if i > 0 and s1[i - 1] == s3[k] and dp[i - 1][j]:` | Choose the branch using the displayed condition. |
| 11: `dp[i][j] = True` | Update dp[i][j] as shown. The trace records the values before this update. |
| 12: `if j > 0 and s2[j - 1] == s3[k] and dp[i][j - 1]:` | Choose the branch using the displayed condition. |
| 13: `dp[i][j] = True` | Update dp[i][j] as shown. The trace records the values before this update. |
| 14: `return dp[m][n]` | Return the computed value to this call's caller. |

### Ambiguous first letters

Arguments: `['aab', 'axy', 'aaxaby']`.

| Step | Next operation or return | `s1` | `s2` | `s3` | `call_depth` | `m` | `n` | `_` | `dp` | `i` | `j` | `k` | Output |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 0 | Before line 2: m, n = len(s1), len(s2) | `'aab'` | `'axy'` | `'aaxaby'` | `0` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 1 | Before line 3: if m + n != len(s3): | `'aab'` | `'axy'` | `'aaxaby'` | `0` | `3` | `3` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 2 | Before line 5: dp = [[False] * (n + 1) for _ in range(m + 1)] | `'aab'` | `'axy'` | `'aaxaby'` | `0` | `3` | `3` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 3 | Before line 5: dp = [[False] * (n + 1) for _ in range(m + 1)] | `'-'` | `'-'` | `'-'` | `1` | `'-'` | `3` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 4 | Before line 5: dp = [[False] * (n + 1) for _ in range(m + 1)] | `'-'` | `'-'` | `'-'` | `1` | `'-'` | `3` | `0` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 5 | Before line 5: dp = [[False] * (n + 1) for _ in range(m + 1)] | `'-'` | `'-'` | `'-'` | `1` | `'-'` | `3` | `1` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 6 | Before line 5: dp = [[False] * (n + 1) for _ in range(m + 1)] | `'-'` | `'-'` | `'-'` | `1` | `'-'` | `3` | `2` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 7 | Before line 5: dp = [[False] * (n + 1) for _ in range(m + 1)] | `'-'` | `'-'` | `'-'` | `1` | `'-'` | `3` | `3` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 8 | Return [[False, False, False, False], [False, False, False, False], [False, False, False, False], [False, False, False, False]]. | `'-'` | `'-'` | `'-'` | `1` | `'-'` | `3` | `3` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 9 | Before line 6: dp[0][0] = True | `'aab'` | `'axy'` | `'aaxaby'` | `0` | `3` | `3` | `'-'` | `[[False, False, False, False], [False, False, False, False], [False, False, False, False], [False, False, False, False]]` | `'-'` | `'-'` | `'-'` | - |
| 10 | Before line 7: for i in range(m + 1): | `'aab'` | `'axy'` | `'aaxaby'` | `0` | `3` | `3` | `'-'` | `[[True, False, False, False], [False, False, False, False], [False, False, False, False], [False, False, False, False]]` | `'-'` | `'-'` | `'-'` | - |
| 11 | Before line 8: for j in range(n + 1): | `'aab'` | `'axy'` | `'aaxaby'` | `0` | `3` | `3` | `'-'` | `[[True, False, False, False], [False, False, False, False], [False, False, False, False], [False, False, False, False]]` | `0` | `'-'` | `'-'` | - |
| 12 | Before line 9: k = i + j - 1 | `'aab'` | `'axy'` | `'aaxaby'` | `0` | `3` | `3` | `'-'` | `[[True, False, False, False], [False, False, False, False], [False, False, False, False], [False, False, False, False]]` | `0` | `0` | `'-'` | - |
| 13 | Before line 10: if i > 0 and s1[i - 1] == s3[k] and dp[i - 1][j]: | `'aab'` | `'axy'` | `'aaxaby'` | `0` | `3` | `3` | `'-'` | `[[True, False, False, False], [False, False, False, False], [False, False, False, False], [False, False, False, False]]` | `0` | `0` | `-1` | - |
| 14 | Before line 12: if j > 0 and s2[j - 1] == s3[k] and dp[i][j - 1]: | `'aab'` | `'axy'` | `'aaxaby'` | `0` | `3` | `3` | `'-'` | `[[True, False, False, False], [False, False, False, False], [False, False, False, False], [False, False, False, False]]` | `0` | `0` | `-1` | - |
| 15 | Before line 8: for j in range(n + 1): | `'aab'` | `'axy'` | `'aaxaby'` | `0` | `3` | `3` | `'-'` | `[[True, False, False, False], [False, False, False, False], [False, False, False, False], [False, False, False, False]]` | `0` | `0` | `-1` | - |
| 16 | Before line 9: k = i + j - 1 | `'aab'` | `'axy'` | `'aaxaby'` | `0` | `3` | `3` | `'-'` | `[[True, False, False, False], [False, False, False, False], [False, False, False, False], [False, False, False, False]]` | `0` | `1` | `-1` | - |
| 17 | Before line 10: if i > 0 and s1[i - 1] == s3[k] and dp[i - 1][j]: | `'aab'` | `'axy'` | `'aaxaby'` | `0` | `3` | `3` | `'-'` | `[[True, False, False, False], [False, False, False, False], [False, False, False, False], [False, False, False, False]]` | `0` | `1` | `0` | - |
| 18 | Before line 12: if j > 0 and s2[j - 1] == s3[k] and dp[i][j - 1]: | `'aab'` | `'axy'` | `'aaxaby'` | `0` | `3` | `3` | `'-'` | `[[True, False, False, False], [False, False, False, False], [False, False, False, False], [False, False, False, False]]` | `0` | `1` | `0` | - |
| 19 | Before line 13: dp[i][j] = True | `'aab'` | `'axy'` | `'aaxaby'` | `0` | `3` | `3` | `'-'` | `[[True, False, False, False], [False, False, False, False], [False, False, False, False], [False, False, False, False]]` | `0` | `1` | `0` | - |
| 20 | Before line 8: for j in range(n + 1): | `'aab'` | `'axy'` | `'aaxaby'` | `0` | `3` | `3` | `'-'` | `[[True, True, False, False], [False, False, False, False], [False, False, False, False], [False, False, False, False]]` | `0` | `1` | `0` | - |
| 21 | Before line 9: k = i + j - 1 | `'aab'` | `'axy'` | `'aaxaby'` | `0` | `3` | `3` | `'-'` | `[[True, True, False, False], [False, False, False, False], [False, False, False, False], [False, False, False, False]]` | `0` | `2` | `0` | - |
| 22 | Before line 10: if i > 0 and s1[i - 1] == s3[k] and dp[i - 1][j]: | `'aab'` | `'axy'` | `'aaxaby'` | `0` | `3` | `3` | `'-'` | `[[True, True, False, False], [False, False, False, False], [False, False, False, False], [False, False, False, False]]` | `0` | `2` | `1` | - |
| 23 | Before line 12: if j > 0 and s2[j - 1] == s3[k] and dp[i][j - 1]: | `'aab'` | `'axy'` | `'aaxaby'` | `0` | `3` | `3` | `'-'` | `[[True, True, False, False], [False, False, False, False], [False, False, False, False], [False, False, False, False]]` | `0` | `2` | `1` | - |
| 24 | Before line 8: for j in range(n + 1): | `'aab'` | `'axy'` | `'aaxaby'` | `0` | `3` | `3` | `'-'` | `[[True, True, False, False], [False, False, False, False], [False, False, False, False], [False, False, False, False]]` | `0` | `2` | `1` | - |
| 25 | Before line 9: k = i + j - 1 | `'aab'` | `'axy'` | `'aaxaby'` | `0` | `3` | `3` | `'-'` | `[[True, True, False, False], [False, False, False, False], [False, False, False, False], [False, False, False, False]]` | `0` | `3` | `1` | - |
| 26 | Before line 10: if i > 0 and s1[i - 1] == s3[k] and dp[i - 1][j]: | `'aab'` | `'axy'` | `'aaxaby'` | `0` | `3` | `3` | `'-'` | `[[True, True, False, False], [False, False, False, False], [False, False, False, False], [False, False, False, False]]` | `0` | `3` | `2` | - |
| 27 | Before line 12: if j > 0 and s2[j - 1] == s3[k] and dp[i][j - 1]: | `'aab'` | `'axy'` | `'aaxaby'` | `0` | `3` | `3` | `'-'` | `[[True, True, False, False], [False, False, False, False], [False, False, False, False], [False, False, False, False]]` | `0` | `3` | `2` | - |
| 28 | Before line 8: for j in range(n + 1): | `'aab'` | `'axy'` | `'aaxaby'` | `0` | `3` | `3` | `'-'` | `[[True, True, False, False], [False, False, False, False], [False, False, False, False], [False, False, False, False]]` | `0` | `3` | `2` | - |
| 29 | Before line 7: for i in range(m + 1): | `'aab'` | `'axy'` | `'aaxaby'` | `0` | `3` | `3` | `'-'` | `[[True, True, False, False], [False, False, False, False], [False, False, False, False], [False, False, False, False]]` | `0` | `3` | `2` | - |
| 30 | Before line 8: for j in range(n + 1): | `'aab'` | `'axy'` | `'aaxaby'` | `0` | `3` | `3` | `'-'` | `[[True, True, False, False], [False, False, False, False], [False, False, False, False], [False, False, False, False]]` | `1` | `3` | `2` | - |
| 31 | Before line 9: k = i + j - 1 | `'aab'` | `'axy'` | `'aaxaby'` | `0` | `3` | `3` | `'-'` | `[[True, True, False, False], [False, False, False, False], [False, False, False, False], [False, False, False, False]]` | `1` | `0` | `2` | - |
| 32 | Before line 10: if i > 0 and s1[i - 1] == s3[k] and dp[i - 1][j]: | `'aab'` | `'axy'` | `'aaxaby'` | `0` | `3` | `3` | `'-'` | `[[True, True, False, False], [False, False, False, False], [False, False, False, False], [False, False, False, False]]` | `1` | `0` | `0` | - |
| 33 | Before line 11: dp[i][j] = True | `'aab'` | `'axy'` | `'aaxaby'` | `0` | `3` | `3` | `'-'` | `[[True, True, False, False], [False, False, False, False], [False, False, False, False], [False, False, False, False]]` | `1` | `0` | `0` | - |
| 34 | Before line 12: if j > 0 and s2[j - 1] == s3[k] and dp[i][j - 1]: | `'aab'` | `'axy'` | `'aaxaby'` | `0` | `3` | `3` | `'-'` | `[[True, True, False, False], [True, False, False, False], [False, False, False, False], [False, False, False, False]]` | `1` | `0` | `0` | - |
| 35 | Before line 8: for j in range(n + 1): | `'aab'` | `'axy'` | `'aaxaby'` | `0` | `3` | `3` | `'-'` | `[[True, True, False, False], [True, False, False, False], [False, False, False, False], [False, False, False, False]]` | `1` | `0` | `0` | - |
| 36 | Before line 9: k = i + j - 1 | `'aab'` | `'axy'` | `'aaxaby'` | `0` | `3` | `3` | `'-'` | `[[True, True, False, False], [True, False, False, False], [False, False, False, False], [False, False, False, False]]` | `1` | `1` | `0` | - |
| 37 | Before line 10: if i > 0 and s1[i - 1] == s3[k] and dp[i - 1][j]: | `'aab'` | `'axy'` | `'aaxaby'` | `0` | `3` | `3` | `'-'` | `[[True, True, False, False], [True, False, False, False], [False, False, False, False], [False, False, False, False]]` | `1` | `1` | `1` | - |
| 38 | Before line 11: dp[i][j] = True | `'aab'` | `'axy'` | `'aaxaby'` | `0` | `3` | `3` | `'-'` | `[[True, True, False, False], [True, False, False, False], [False, False, False, False], [False, False, False, False]]` | `1` | `1` | `1` | - |
| 39 | Before line 12: if j > 0 and s2[j - 1] == s3[k] and dp[i][j - 1]: | `'aab'` | `'axy'` | `'aaxaby'` | `0` | `3` | `3` | `'-'` | `[[True, True, False, False], [True, True, False, False], [False, False, False, False], [False, False, False, False]]` | `1` | `1` | `1` | - |
| 40 | Before line 13: dp[i][j] = True | `'aab'` | `'axy'` | `'aaxaby'` | `0` | `3` | `3` | `'-'` | `[[True, True, False, False], [True, True, False, False], [False, False, False, False], [False, False, False, False]]` | `1` | `1` | `1` | - |
| 41 | Before line 8: for j in range(n + 1): | `'aab'` | `'axy'` | `'aaxaby'` | `0` | `3` | `3` | `'-'` | `[[True, True, False, False], [True, True, False, False], [False, False, False, False], [False, False, False, False]]` | `1` | `1` | `1` | - |
| 42 | Before line 9: k = i + j - 1 | `'aab'` | `'axy'` | `'aaxaby'` | `0` | `3` | `3` | `'-'` | `[[True, True, False, False], [True, True, False, False], [False, False, False, False], [False, False, False, False]]` | `1` | `2` | `1` | - |
| 43 | Before line 10: if i > 0 and s1[i - 1] == s3[k] and dp[i - 1][j]: | `'aab'` | `'axy'` | `'aaxaby'` | `0` | `3` | `3` | `'-'` | `[[True, True, False, False], [True, True, False, False], [False, False, False, False], [False, False, False, False]]` | `1` | `2` | `2` | - |
| 44 | Before line 12: if j > 0 and s2[j - 1] == s3[k] and dp[i][j - 1]: | `'aab'` | `'axy'` | `'aaxaby'` | `0` | `3` | `3` | `'-'` | `[[True, True, False, False], [True, True, False, False], [False, False, False, False], [False, False, False, False]]` | `1` | `2` | `2` | - |
| 45 | Before line 13: dp[i][j] = True | `'aab'` | `'axy'` | `'aaxaby'` | `0` | `3` | `3` | `'-'` | `[[True, True, False, False], [True, True, False, False], [False, False, False, False], [False, False, False, False]]` | `1` | `2` | `2` | - |
| 46 | Before line 8: for j in range(n + 1): | `'aab'` | `'axy'` | `'aaxaby'` | `0` | `3` | `3` | `'-'` | `[[True, True, False, False], [True, True, True, False], [False, False, False, False], [False, False, False, False]]` | `1` | `2` | `2` | - |
| 47 | Before line 9: k = i + j - 1 | `'aab'` | `'axy'` | `'aaxaby'` | `0` | `3` | `3` | `'-'` | `[[True, True, False, False], [True, True, True, False], [False, False, False, False], [False, False, False, False]]` | `1` | `3` | `2` | - |
| 48 | Before line 10: if i > 0 and s1[i - 1] == s3[k] and dp[i - 1][j]: | `'aab'` | `'axy'` | `'aaxaby'` | `0` | `3` | `3` | `'-'` | `[[True, True, False, False], [True, True, True, False], [False, False, False, False], [False, False, False, False]]` | `1` | `3` | `3` | - |
| 49 | Before line 12: if j > 0 and s2[j - 1] == s3[k] and dp[i][j - 1]: | `'aab'` | `'axy'` | `'aaxaby'` | `0` | `3` | `3` | `'-'` | `[[True, True, False, False], [True, True, True, False], [False, False, False, False], [False, False, False, False]]` | `1` | `3` | `3` | - |
| 50 | Before line 8: for j in range(n + 1): | `'aab'` | `'axy'` | `'aaxaby'` | `0` | `3` | `3` | `'-'` | `[[True, True, False, False], [True, True, True, False], [False, False, False, False], [False, False, False, False]]` | `1` | `3` | `3` | - |
| 51 | Before line 7: for i in range(m + 1): | `'aab'` | `'axy'` | `'aaxaby'` | `0` | `3` | `3` | `'-'` | `[[True, True, False, False], [True, True, True, False], [False, False, False, False], [False, False, False, False]]` | `1` | `3` | `3` | - |
| 52 | Before line 8: for j in range(n + 1): | `'aab'` | `'axy'` | `'aaxaby'` | `0` | `3` | `3` | `'-'` | `[[True, True, False, False], [True, True, True, False], [False, False, False, False], [False, False, False, False]]` | `2` | `3` | `3` | - |
| 53 | Before line 9: k = i + j - 1 | `'aab'` | `'axy'` | `'aaxaby'` | `0` | `3` | `3` | `'-'` | `[[True, True, False, False], [True, True, True, False], [False, False, False, False], [False, False, False, False]]` | `2` | `0` | `3` | - |
| 54 | Before line 10: if i > 0 and s1[i - 1] == s3[k] and dp[i - 1][j]: | `'aab'` | `'axy'` | `'aaxaby'` | `0` | `3` | `3` | `'-'` | `[[True, True, False, False], [True, True, True, False], [False, False, False, False], [False, False, False, False]]` | `2` | `0` | `1` | - |
| 55 | Before line 11: dp[i][j] = True | `'aab'` | `'axy'` | `'aaxaby'` | `0` | `3` | `3` | `'-'` | `[[True, True, False, False], [True, True, True, False], [False, False, False, False], [False, False, False, False]]` | `2` | `0` | `1` | - |
| 56 | Before line 12: if j > 0 and s2[j - 1] == s3[k] and dp[i][j - 1]: | `'aab'` | `'axy'` | `'aaxaby'` | `0` | `3` | `3` | `'-'` | `[[True, True, False, False], [True, True, True, False], [True, False, False, False], [False, False, False, False]]` | `2` | `0` | `1` | - |
| 57 | Before line 8: for j in range(n + 1): | `'aab'` | `'axy'` | `'aaxaby'` | `0` | `3` | `3` | `'-'` | `[[True, True, False, False], [True, True, True, False], [True, False, False, False], [False, False, False, False]]` | `2` | `0` | `1` | - |
| 58 | Before line 9: k = i + j - 1 | `'aab'` | `'axy'` | `'aaxaby'` | `0` | `3` | `3` | `'-'` | `[[True, True, False, False], [True, True, True, False], [True, False, False, False], [False, False, False, False]]` | `2` | `1` | `1` | - |
| 59 | Before line 10: if i > 0 and s1[i - 1] == s3[k] and dp[i - 1][j]: | `'aab'` | `'axy'` | `'aaxaby'` | `0` | `3` | `3` | `'-'` | `[[True, True, False, False], [True, True, True, False], [True, False, False, False], [False, False, False, False]]` | `2` | `1` | `2` | - |
| 60 | Before line 12: if j > 0 and s2[j - 1] == s3[k] and dp[i][j - 1]: | `'aab'` | `'axy'` | `'aaxaby'` | `0` | `3` | `3` | `'-'` | `[[True, True, False, False], [True, True, True, False], [True, False, False, False], [False, False, False, False]]` | `2` | `1` | `2` | - |
| 61 | Before line 8: for j in range(n + 1): | `'aab'` | `'axy'` | `'aaxaby'` | `0` | `3` | `3` | `'-'` | `[[True, True, False, False], [True, True, True, False], [True, False, False, False], [False, False, False, False]]` | `2` | `1` | `2` | - |
| 62 | Before line 9: k = i + j - 1 | `'aab'` | `'axy'` | `'aaxaby'` | `0` | `3` | `3` | `'-'` | `[[True, True, False, False], [True, True, True, False], [True, False, False, False], [False, False, False, False]]` | `2` | `2` | `2` | - |
| 63 | Before line 10: if i > 0 and s1[i - 1] == s3[k] and dp[i - 1][j]: | `'aab'` | `'axy'` | `'aaxaby'` | `0` | `3` | `3` | `'-'` | `[[True, True, False, False], [True, True, True, False], [True, False, False, False], [False, False, False, False]]` | `2` | `2` | `3` | - |
| 64 | Before line 11: dp[i][j] = True | `'aab'` | `'axy'` | `'aaxaby'` | `0` | `3` | `3` | `'-'` | `[[True, True, False, False], [True, True, True, False], [True, False, False, False], [False, False, False, False]]` | `2` | `2` | `3` | - |
| 65 | Before line 12: if j > 0 and s2[j - 1] == s3[k] and dp[i][j - 1]: | `'aab'` | `'axy'` | `'aaxaby'` | `0` | `3` | `3` | `'-'` | `[[True, True, False, False], [True, True, True, False], [True, False, True, False], [False, False, False, False]]` | `2` | `2` | `3` | - |
| 66 | Before line 8: for j in range(n + 1): | `'aab'` | `'axy'` | `'aaxaby'` | `0` | `3` | `3` | `'-'` | `[[True, True, False, False], [True, True, True, False], [True, False, True, False], [False, False, False, False]]` | `2` | `2` | `3` | - |
| 67 | Before line 9: k = i + j - 1 | `'aab'` | `'axy'` | `'aaxaby'` | `0` | `3` | `3` | `'-'` | `[[True, True, False, False], [True, True, True, False], [True, False, True, False], [False, False, False, False]]` | `2` | `3` | `3` | - |
| 68 | Before line 10: if i > 0 and s1[i - 1] == s3[k] and dp[i - 1][j]: | `'aab'` | `'axy'` | `'aaxaby'` | `0` | `3` | `3` | `'-'` | `[[True, True, False, False], [True, True, True, False], [True, False, True, False], [False, False, False, False]]` | `2` | `3` | `4` | - |
| 69 | Before line 12: if j > 0 and s2[j - 1] == s3[k] and dp[i][j - 1]: | `'aab'` | `'axy'` | `'aaxaby'` | `0` | `3` | `3` | `'-'` | `[[True, True, False, False], [True, True, True, False], [True, False, True, False], [False, False, False, False]]` | `2` | `3` | `4` | - |
| 70 | Before line 8: for j in range(n + 1): | `'aab'` | `'axy'` | `'aaxaby'` | `0` | `3` | `3` | `'-'` | `[[True, True, False, False], [True, True, True, False], [True, False, True, False], [False, False, False, False]]` | `2` | `3` | `4` | - |
| 71 | Before line 7: for i in range(m + 1): | `'aab'` | `'axy'` | `'aaxaby'` | `0` | `3` | `3` | `'-'` | `[[True, True, False, False], [True, True, True, False], [True, False, True, False], [False, False, False, False]]` | `2` | `3` | `4` | - |
| 72 | Before line 8: for j in range(n + 1): | `'aab'` | `'axy'` | `'aaxaby'` | `0` | `3` | `3` | `'-'` | `[[True, True, False, False], [True, True, True, False], [True, False, True, False], [False, False, False, False]]` | `3` | `3` | `4` | - |
| 73 | Before line 9: k = i + j - 1 | `'aab'` | `'axy'` | `'aaxaby'` | `0` | `3` | `3` | `'-'` | `[[True, True, False, False], [True, True, True, False], [True, False, True, False], [False, False, False, False]]` | `3` | `0` | `4` | - |
| 74 | Before line 10: if i > 0 and s1[i - 1] == s3[k] and dp[i - 1][j]: | `'aab'` | `'axy'` | `'aaxaby'` | `0` | `3` | `3` | `'-'` | `[[True, True, False, False], [True, True, True, False], [True, False, True, False], [False, False, False, False]]` | `3` | `0` | `2` | - |
| 75 | Before line 12: if j > 0 and s2[j - 1] == s3[k] and dp[i][j - 1]: | `'aab'` | `'axy'` | `'aaxaby'` | `0` | `3` | `3` | `'-'` | `[[True, True, False, False], [True, True, True, False], [True, False, True, False], [False, False, False, False]]` | `3` | `0` | `2` | - |
| 76 | Before line 8: for j in range(n + 1): | `'aab'` | `'axy'` | `'aaxaby'` | `0` | `3` | `3` | `'-'` | `[[True, True, False, False], [True, True, True, False], [True, False, True, False], [False, False, False, False]]` | `3` | `0` | `2` | - |
| 77 | Before line 9: k = i + j - 1 | `'aab'` | `'axy'` | `'aaxaby'` | `0` | `3` | `3` | `'-'` | `[[True, True, False, False], [True, True, True, False], [True, False, True, False], [False, False, False, False]]` | `3` | `1` | `2` | - |
| 78 | Before line 10: if i > 0 and s1[i - 1] == s3[k] and dp[i - 1][j]: | `'aab'` | `'axy'` | `'aaxaby'` | `0` | `3` | `3` | `'-'` | `[[True, True, False, False], [True, True, True, False], [True, False, True, False], [False, False, False, False]]` | `3` | `1` | `3` | - |
| 79 | Before line 12: if j > 0 and s2[j - 1] == s3[k] and dp[i][j - 1]: | `'aab'` | `'axy'` | `'aaxaby'` | `0` | `3` | `3` | `'-'` | `[[True, True, False, False], [True, True, True, False], [True, False, True, False], [False, False, False, False]]` | `3` | `1` | `3` | - |
| 80 | Before line 8: for j in range(n + 1): | `'aab'` | `'axy'` | `'aaxaby'` | `0` | `3` | `3` | `'-'` | `[[True, True, False, False], [True, True, True, False], [True, False, True, False], [False, False, False, False]]` | `3` | `1` | `3` | - |
| 81 | Before line 9: k = i + j - 1 | `'aab'` | `'axy'` | `'aaxaby'` | `0` | `3` | `3` | `'-'` | `[[True, True, False, False], [True, True, True, False], [True, False, True, False], [False, False, False, False]]` | `3` | `2` | `3` | - |
| 82 | Before line 10: if i > 0 and s1[i - 1] == s3[k] and dp[i - 1][j]: | `'aab'` | `'axy'` | `'aaxaby'` | `0` | `3` | `3` | `'-'` | `[[True, True, False, False], [True, True, True, False], [True, False, True, False], [False, False, False, False]]` | `3` | `2` | `4` | - |
| 83 | Before line 11: dp[i][j] = True | `'aab'` | `'axy'` | `'aaxaby'` | `0` | `3` | `3` | `'-'` | `[[True, True, False, False], [True, True, True, False], [True, False, True, False], [False, False, False, False]]` | `3` | `2` | `4` | - |
| 84 | Before line 12: if j > 0 and s2[j - 1] == s3[k] and dp[i][j - 1]: | `'aab'` | `'axy'` | `'aaxaby'` | `0` | `3` | `3` | `'-'` | `[[True, True, False, False], [True, True, True, False], [True, False, True, False], [False, False, True, False]]` | `3` | `2` | `4` | - |
| 85 | Before line 8: for j in range(n + 1): | `'aab'` | `'axy'` | `'aaxaby'` | `0` | `3` | `3` | `'-'` | `[[True, True, False, False], [True, True, True, False], [True, False, True, False], [False, False, True, False]]` | `3` | `2` | `4` | - |
| 86 | Before line 9: k = i + j - 1 | `'aab'` | `'axy'` | `'aaxaby'` | `0` | `3` | `3` | `'-'` | `[[True, True, False, False], [True, True, True, False], [True, False, True, False], [False, False, True, False]]` | `3` | `3` | `4` | - |
| 87 | Before line 10: if i > 0 and s1[i - 1] == s3[k] and dp[i - 1][j]: | `'aab'` | `'axy'` | `'aaxaby'` | `0` | `3` | `3` | `'-'` | `[[True, True, False, False], [True, True, True, False], [True, False, True, False], [False, False, True, False]]` | `3` | `3` | `5` | - |
| 88 | Before line 12: if j > 0 and s2[j - 1] == s3[k] and dp[i][j - 1]: | `'aab'` | `'axy'` | `'aaxaby'` | `0` | `3` | `3` | `'-'` | `[[True, True, False, False], [True, True, True, False], [True, False, True, False], [False, False, True, False]]` | `3` | `3` | `5` | - |
| 89 | Before line 13: dp[i][j] = True | `'aab'` | `'axy'` | `'aaxaby'` | `0` | `3` | `3` | `'-'` | `[[True, True, False, False], [True, True, True, False], [True, False, True, False], [False, False, True, False]]` | `3` | `3` | `5` | - |
| 90 | Before line 8: for j in range(n + 1): | `'aab'` | `'axy'` | `'aaxaby'` | `0` | `3` | `3` | `'-'` | `[[True, True, False, False], [True, True, True, False], [True, False, True, False], [False, False, True, True]]` | `3` | `3` | `5` | - |
| 91 | Before line 7: for i in range(m + 1): | `'aab'` | `'axy'` | `'aaxaby'` | `0` | `3` | `3` | `'-'` | `[[True, True, False, False], [True, True, True, False], [True, False, True, False], [False, False, True, True]]` | `3` | `3` | `5` | - |
| 92 | Before line 14: return dp[m][n] | `'aab'` | `'axy'` | `'aaxaby'` | `0` | `3` | `3` | `'-'` | `[[True, True, False, False], [True, True, True, False], [True, False, True, False], [False, False, True, True]]` | `3` | `3` | `5` | - |
| 93 | Return True. | `'aab'` | `'axy'` | `'aaxaby'` | `0` | `3` | `3` | `'-'` | `[[True, True, False, False], [True, True, True, False], [True, False, True, False], [False, False, True, True]]` | `3` | `3` | `5` | `True` |

The outer call returns `True`, matching the notebook case. Time O(mn); auxiliary space O(mn) for the table. Keeping one row reduces space to O(n).

### Repeated letters

Arguments: `['aa', 'aa', 'aaaa']`.

| Step | Next operation or return | `s1` | `s2` | `s3` | `call_depth` | `m` | `n` | `_` | `dp` | `i` | `j` | `k` | Output |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 0 | Before line 2: m, n = len(s1), len(s2) | `'aa'` | `'aa'` | `'aaaa'` | `0` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 1 | Before line 3: if m + n != len(s3): | `'aa'` | `'aa'` | `'aaaa'` | `0` | `2` | `2` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 2 | Before line 5: dp = [[False] * (n + 1) for _ in range(m + 1)] | `'aa'` | `'aa'` | `'aaaa'` | `0` | `2` | `2` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 3 | Before line 5: dp = [[False] * (n + 1) for _ in range(m + 1)] | `'-'` | `'-'` | `'-'` | `1` | `'-'` | `2` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 4 | Before line 5: dp = [[False] * (n + 1) for _ in range(m + 1)] | `'-'` | `'-'` | `'-'` | `1` | `'-'` | `2` | `0` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 5 | Before line 5: dp = [[False] * (n + 1) for _ in range(m + 1)] | `'-'` | `'-'` | `'-'` | `1` | `'-'` | `2` | `1` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 6 | Before line 5: dp = [[False] * (n + 1) for _ in range(m + 1)] | `'-'` | `'-'` | `'-'` | `1` | `'-'` | `2` | `2` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 7 | Return [[False, False, False], [False, False, False], [False, False, False]]. | `'-'` | `'-'` | `'-'` | `1` | `'-'` | `2` | `2` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 8 | Before line 6: dp[0][0] = True | `'aa'` | `'aa'` | `'aaaa'` | `0` | `2` | `2` | `'-'` | `[[False, False, False], [False, False, False], [False, False, False]]` | `'-'` | `'-'` | `'-'` | - |
| 9 | Before line 7: for i in range(m + 1): | `'aa'` | `'aa'` | `'aaaa'` | `0` | `2` | `2` | `'-'` | `[[True, False, False], [False, False, False], [False, False, False]]` | `'-'` | `'-'` | `'-'` | - |
| 10 | Before line 8: for j in range(n + 1): | `'aa'` | `'aa'` | `'aaaa'` | `0` | `2` | `2` | `'-'` | `[[True, False, False], [False, False, False], [False, False, False]]` | `0` | `'-'` | `'-'` | - |
| 11 | Before line 9: k = i + j - 1 | `'aa'` | `'aa'` | `'aaaa'` | `0` | `2` | `2` | `'-'` | `[[True, False, False], [False, False, False], [False, False, False]]` | `0` | `0` | `'-'` | - |
| 12 | Before line 10: if i > 0 and s1[i - 1] == s3[k] and dp[i - 1][j]: | `'aa'` | `'aa'` | `'aaaa'` | `0` | `2` | `2` | `'-'` | `[[True, False, False], [False, False, False], [False, False, False]]` | `0` | `0` | `-1` | - |
| 13 | Before line 12: if j > 0 and s2[j - 1] == s3[k] and dp[i][j - 1]: | `'aa'` | `'aa'` | `'aaaa'` | `0` | `2` | `2` | `'-'` | `[[True, False, False], [False, False, False], [False, False, False]]` | `0` | `0` | `-1` | - |
| 14 | Before line 8: for j in range(n + 1): | `'aa'` | `'aa'` | `'aaaa'` | `0` | `2` | `2` | `'-'` | `[[True, False, False], [False, False, False], [False, False, False]]` | `0` | `0` | `-1` | - |
| 15 | Before line 9: k = i + j - 1 | `'aa'` | `'aa'` | `'aaaa'` | `0` | `2` | `2` | `'-'` | `[[True, False, False], [False, False, False], [False, False, False]]` | `0` | `1` | `-1` | - |
| 16 | Before line 10: if i > 0 and s1[i - 1] == s3[k] and dp[i - 1][j]: | `'aa'` | `'aa'` | `'aaaa'` | `0` | `2` | `2` | `'-'` | `[[True, False, False], [False, False, False], [False, False, False]]` | `0` | `1` | `0` | - |
| 17 | Before line 12: if j > 0 and s2[j - 1] == s3[k] and dp[i][j - 1]: | `'aa'` | `'aa'` | `'aaaa'` | `0` | `2` | `2` | `'-'` | `[[True, False, False], [False, False, False], [False, False, False]]` | `0` | `1` | `0` | - |
| 18 | Before line 13: dp[i][j] = True | `'aa'` | `'aa'` | `'aaaa'` | `0` | `2` | `2` | `'-'` | `[[True, False, False], [False, False, False], [False, False, False]]` | `0` | `1` | `0` | - |
| 19 | Before line 8: for j in range(n + 1): | `'aa'` | `'aa'` | `'aaaa'` | `0` | `2` | `2` | `'-'` | `[[True, True, False], [False, False, False], [False, False, False]]` | `0` | `1` | `0` | - |
| 20 | Before line 9: k = i + j - 1 | `'aa'` | `'aa'` | `'aaaa'` | `0` | `2` | `2` | `'-'` | `[[True, True, False], [False, False, False], [False, False, False]]` | `0` | `2` | `0` | - |
| 21 | Before line 10: if i > 0 and s1[i - 1] == s3[k] and dp[i - 1][j]: | `'aa'` | `'aa'` | `'aaaa'` | `0` | `2` | `2` | `'-'` | `[[True, True, False], [False, False, False], [False, False, False]]` | `0` | `2` | `1` | - |
| 22 | Before line 12: if j > 0 and s2[j - 1] == s3[k] and dp[i][j - 1]: | `'aa'` | `'aa'` | `'aaaa'` | `0` | `2` | `2` | `'-'` | `[[True, True, False], [False, False, False], [False, False, False]]` | `0` | `2` | `1` | - |
| 23 | Before line 13: dp[i][j] = True | `'aa'` | `'aa'` | `'aaaa'` | `0` | `2` | `2` | `'-'` | `[[True, True, False], [False, False, False], [False, False, False]]` | `0` | `2` | `1` | - |
| 24 | Before line 8: for j in range(n + 1): | `'aa'` | `'aa'` | `'aaaa'` | `0` | `2` | `2` | `'-'` | `[[True, True, True], [False, False, False], [False, False, False]]` | `0` | `2` | `1` | - |
| 25 | Before line 7: for i in range(m + 1): | `'aa'` | `'aa'` | `'aaaa'` | `0` | `2` | `2` | `'-'` | `[[True, True, True], [False, False, False], [False, False, False]]` | `0` | `2` | `1` | - |
| 26 | Before line 8: for j in range(n + 1): | `'aa'` | `'aa'` | `'aaaa'` | `0` | `2` | `2` | `'-'` | `[[True, True, True], [False, False, False], [False, False, False]]` | `1` | `2` | `1` | - |
| 27 | Before line 9: k = i + j - 1 | `'aa'` | `'aa'` | `'aaaa'` | `0` | `2` | `2` | `'-'` | `[[True, True, True], [False, False, False], [False, False, False]]` | `1` | `0` | `1` | - |
| 28 | Before line 10: if i > 0 and s1[i - 1] == s3[k] and dp[i - 1][j]: | `'aa'` | `'aa'` | `'aaaa'` | `0` | `2` | `2` | `'-'` | `[[True, True, True], [False, False, False], [False, False, False]]` | `1` | `0` | `0` | - |
| 29 | Before line 11: dp[i][j] = True | `'aa'` | `'aa'` | `'aaaa'` | `0` | `2` | `2` | `'-'` | `[[True, True, True], [False, False, False], [False, False, False]]` | `1` | `0` | `0` | - |
| 30 | Before line 12: if j > 0 and s2[j - 1] == s3[k] and dp[i][j - 1]: | `'aa'` | `'aa'` | `'aaaa'` | `0` | `2` | `2` | `'-'` | `[[True, True, True], [True, False, False], [False, False, False]]` | `1` | `0` | `0` | - |
| 31 | Before line 8: for j in range(n + 1): | `'aa'` | `'aa'` | `'aaaa'` | `0` | `2` | `2` | `'-'` | `[[True, True, True], [True, False, False], [False, False, False]]` | `1` | `0` | `0` | - |
| 32 | Before line 9: k = i + j - 1 | `'aa'` | `'aa'` | `'aaaa'` | `0` | `2` | `2` | `'-'` | `[[True, True, True], [True, False, False], [False, False, False]]` | `1` | `1` | `0` | - |
| 33 | Before line 10: if i > 0 and s1[i - 1] == s3[k] and dp[i - 1][j]: | `'aa'` | `'aa'` | `'aaaa'` | `0` | `2` | `2` | `'-'` | `[[True, True, True], [True, False, False], [False, False, False]]` | `1` | `1` | `1` | - |
| 34 | Before line 11: dp[i][j] = True | `'aa'` | `'aa'` | `'aaaa'` | `0` | `2` | `2` | `'-'` | `[[True, True, True], [True, False, False], [False, False, False]]` | `1` | `1` | `1` | - |
| 35 | Before line 12: if j > 0 and s2[j - 1] == s3[k] and dp[i][j - 1]: | `'aa'` | `'aa'` | `'aaaa'` | `0` | `2` | `2` | `'-'` | `[[True, True, True], [True, True, False], [False, False, False]]` | `1` | `1` | `1` | - |
| 36 | Before line 13: dp[i][j] = True | `'aa'` | `'aa'` | `'aaaa'` | `0` | `2` | `2` | `'-'` | `[[True, True, True], [True, True, False], [False, False, False]]` | `1` | `1` | `1` | - |
| 37 | Before line 8: for j in range(n + 1): | `'aa'` | `'aa'` | `'aaaa'` | `0` | `2` | `2` | `'-'` | `[[True, True, True], [True, True, False], [False, False, False]]` | `1` | `1` | `1` | - |
| 38 | Before line 9: k = i + j - 1 | `'aa'` | `'aa'` | `'aaaa'` | `0` | `2` | `2` | `'-'` | `[[True, True, True], [True, True, False], [False, False, False]]` | `1` | `2` | `1` | - |
| 39 | Before line 10: if i > 0 and s1[i - 1] == s3[k] and dp[i - 1][j]: | `'aa'` | `'aa'` | `'aaaa'` | `0` | `2` | `2` | `'-'` | `[[True, True, True], [True, True, False], [False, False, False]]` | `1` | `2` | `2` | - |
| 40 | Before line 11: dp[i][j] = True | `'aa'` | `'aa'` | `'aaaa'` | `0` | `2` | `2` | `'-'` | `[[True, True, True], [True, True, False], [False, False, False]]` | `1` | `2` | `2` | - |
| 41 | Before line 12: if j > 0 and s2[j - 1] == s3[k] and dp[i][j - 1]: | `'aa'` | `'aa'` | `'aaaa'` | `0` | `2` | `2` | `'-'` | `[[True, True, True], [True, True, True], [False, False, False]]` | `1` | `2` | `2` | - |
| 42 | Before line 13: dp[i][j] = True | `'aa'` | `'aa'` | `'aaaa'` | `0` | `2` | `2` | `'-'` | `[[True, True, True], [True, True, True], [False, False, False]]` | `1` | `2` | `2` | - |
| 43 | Before line 8: for j in range(n + 1): | `'aa'` | `'aa'` | `'aaaa'` | `0` | `2` | `2` | `'-'` | `[[True, True, True], [True, True, True], [False, False, False]]` | `1` | `2` | `2` | - |
| 44 | Before line 7: for i in range(m + 1): | `'aa'` | `'aa'` | `'aaaa'` | `0` | `2` | `2` | `'-'` | `[[True, True, True], [True, True, True], [False, False, False]]` | `1` | `2` | `2` | - |
| 45 | Before line 8: for j in range(n + 1): | `'aa'` | `'aa'` | `'aaaa'` | `0` | `2` | `2` | `'-'` | `[[True, True, True], [True, True, True], [False, False, False]]` | `2` | `2` | `2` | - |
| 46 | Before line 9: k = i + j - 1 | `'aa'` | `'aa'` | `'aaaa'` | `0` | `2` | `2` | `'-'` | `[[True, True, True], [True, True, True], [False, False, False]]` | `2` | `0` | `2` | - |
| 47 | Before line 10: if i > 0 and s1[i - 1] == s3[k] and dp[i - 1][j]: | `'aa'` | `'aa'` | `'aaaa'` | `0` | `2` | `2` | `'-'` | `[[True, True, True], [True, True, True], [False, False, False]]` | `2` | `0` | `1` | - |
| 48 | Before line 11: dp[i][j] = True | `'aa'` | `'aa'` | `'aaaa'` | `0` | `2` | `2` | `'-'` | `[[True, True, True], [True, True, True], [False, False, False]]` | `2` | `0` | `1` | - |
| 49 | Before line 12: if j > 0 and s2[j - 1] == s3[k] and dp[i][j - 1]: | `'aa'` | `'aa'` | `'aaaa'` | `0` | `2` | `2` | `'-'` | `[[True, True, True], [True, True, True], [True, False, False]]` | `2` | `0` | `1` | - |
| 50 | Before line 8: for j in range(n + 1): | `'aa'` | `'aa'` | `'aaaa'` | `0` | `2` | `2` | `'-'` | `[[True, True, True], [True, True, True], [True, False, False]]` | `2` | `0` | `1` | - |
| 51 | Before line 9: k = i + j - 1 | `'aa'` | `'aa'` | `'aaaa'` | `0` | `2` | `2` | `'-'` | `[[True, True, True], [True, True, True], [True, False, False]]` | `2` | `1` | `1` | - |
| 52 | Before line 10: if i > 0 and s1[i - 1] == s3[k] and dp[i - 1][j]: | `'aa'` | `'aa'` | `'aaaa'` | `0` | `2` | `2` | `'-'` | `[[True, True, True], [True, True, True], [True, False, False]]` | `2` | `1` | `2` | - |
| 53 | Before line 11: dp[i][j] = True | `'aa'` | `'aa'` | `'aaaa'` | `0` | `2` | `2` | `'-'` | `[[True, True, True], [True, True, True], [True, False, False]]` | `2` | `1` | `2` | - |
| 54 | Before line 12: if j > 0 and s2[j - 1] == s3[k] and dp[i][j - 1]: | `'aa'` | `'aa'` | `'aaaa'` | `0` | `2` | `2` | `'-'` | `[[True, True, True], [True, True, True], [True, True, False]]` | `2` | `1` | `2` | - |
| 55 | Before line 13: dp[i][j] = True | `'aa'` | `'aa'` | `'aaaa'` | `0` | `2` | `2` | `'-'` | `[[True, True, True], [True, True, True], [True, True, False]]` | `2` | `1` | `2` | - |
| 56 | Before line 8: for j in range(n + 1): | `'aa'` | `'aa'` | `'aaaa'` | `0` | `2` | `2` | `'-'` | `[[True, True, True], [True, True, True], [True, True, False]]` | `2` | `1` | `2` | - |
| 57 | Before line 9: k = i + j - 1 | `'aa'` | `'aa'` | `'aaaa'` | `0` | `2` | `2` | `'-'` | `[[True, True, True], [True, True, True], [True, True, False]]` | `2` | `2` | `2` | - |
| 58 | Before line 10: if i > 0 and s1[i - 1] == s3[k] and dp[i - 1][j]: | `'aa'` | `'aa'` | `'aaaa'` | `0` | `2` | `2` | `'-'` | `[[True, True, True], [True, True, True], [True, True, False]]` | `2` | `2` | `3` | - |
| 59 | Before line 11: dp[i][j] = True | `'aa'` | `'aa'` | `'aaaa'` | `0` | `2` | `2` | `'-'` | `[[True, True, True], [True, True, True], [True, True, False]]` | `2` | `2` | `3` | - |
| 60 | Before line 12: if j > 0 and s2[j - 1] == s3[k] and dp[i][j - 1]: | `'aa'` | `'aa'` | `'aaaa'` | `0` | `2` | `2` | `'-'` | `[[True, True, True], [True, True, True], [True, True, True]]` | `2` | `2` | `3` | - |
| 61 | Before line 13: dp[i][j] = True | `'aa'` | `'aa'` | `'aaaa'` | `0` | `2` | `2` | `'-'` | `[[True, True, True], [True, True, True], [True, True, True]]` | `2` | `2` | `3` | - |
| 62 | Before line 8: for j in range(n + 1): | `'aa'` | `'aa'` | `'aaaa'` | `0` | `2` | `2` | `'-'` | `[[True, True, True], [True, True, True], [True, True, True]]` | `2` | `2` | `3` | - |
| 63 | Before line 7: for i in range(m + 1): | `'aa'` | `'aa'` | `'aaaa'` | `0` | `2` | `2` | `'-'` | `[[True, True, True], [True, True, True], [True, True, True]]` | `2` | `2` | `3` | - |
| 64 | Before line 14: return dp[m][n] | `'aa'` | `'aa'` | `'aaaa'` | `0` | `2` | `2` | `'-'` | `[[True, True, True], [True, True, True], [True, True, True]]` | `2` | `2` | `3` | - |
| 65 | Return True. | `'aa'` | `'aa'` | `'aaaa'` | `0` | `2` | `2` | `'-'` | `[[True, True, True], [True, True, True], [True, True, True]]` | `2` | `2` | `3` | `True` |

The outer call returns `True`, matching the notebook case. Time O(mn); auxiliary space O(mn) for the table. Keeping one row reduces space to O(n).

### Mental model

- dp[i][j] is True exactly when s1[:i] and s2[:j] can interleave into s3[:i + j].
- Two strings consumed in order give a state (i, j). The target index is i + j, so it does not add a dimension.
- Related problems: Longest Common Subsequence, Edit Distance, Distinct Subsequences, Regular Expression Matching.
