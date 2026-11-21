# Distinct Subsequences: execution traces

[Notebook](distinct_subsequences.ipynb) | [Walkthrough](distinct_subsequences.html)

Snapshots record state immediately before the named Python line executes. Return rows record the value returned by that call. Call depth distinguishes nested calls.

```text
s = "babgbag"    t = "bag"
index: 0 1 2 3 4 5 6
letter: b a b g b a g
5 position sets spell "bag".
```

## Memoize take-or-skip counts

Count the ways to finish t[j:] from s[i:] by skipping s[i] and, on a match, also taking it.

```python
def num_distinct_memo(s: str, t: str) -> int:
    from functools import lru_cache
    @lru_cache(None)
    def count(i: int, j: int) -> int:
        if j == len(t):
            return 1
        if len(s) - i < len(t) - j:
            return 0
        ways = count(i + 1, j)
        if s[i] == t[j]:
            ways += count(i + 1, j + 1)
        return ways
    return count(0, 0)
```

| Line / code | What it does |
|---|---|
| 1: `def num_distinct_memo(s: str, t: str) -> int:` | Define the function or nested helper with its named inputs. |
| 2: `from functools import lru_cache` | Load the standard-library structure used by this method. |
| 3: `@lru_cache(None)` | Cache helper results by their argument values. |
| 4: `def count(i: int, j: int) -> int:` | Define the function or nested helper with its named inputs. |
| 5: `if j == len(t):` | Choose the branch using the displayed condition. |
| 6: `return 1` | Return the computed value to this call's caller. |
| 7: `if len(s) - i < len(t) - j:` | Choose the branch using the displayed condition. |
| 8: `return 0` | Return the computed value to this call's caller. |
| 9: `ways = count(i + 1, j)` | Update ways as shown. The trace records the values before this update. |
| 10: `if s[i] == t[j]:` | Choose the branch using the displayed condition. |
| 11: `ways += count(i + 1, j + 1)` | Update ways  as shown. The trace records the values before this update. |
| 12: `return ways` | Return the computed value to this call's caller. |
| 13: `return count(0, 0)` | Return the computed value to this call's caller. |

### Repeated letters

Arguments: `['babgbag', 'bag']`.

| Step | Next operation or return | `s` | `t` | `call_depth` | `i` | `j` | `ways` | Output |
|---|---|---|---|---|---|---|---|---|
| 0 | Before line 2: from functools import lru_cache | `'babgbag'` | `'bag'` | `0` | `'-'` | `'-'` | `'-'` | - |
| 1 | Before line 3: @lru_cache(None) | `'babgbag'` | `'bag'` | `0` | `'-'` | `'-'` | `'-'` | - |
| 2 | Before line 4: def count(i: int, j: int) -> int: | `'babgbag'` | `'bag'` | `0` | `'-'` | `'-'` | `'-'` | - |
| 3 | Before line 13: return count(0, 0) | `'babgbag'` | `'bag'` | `0` | `'-'` | `'-'` | `'-'` | - |
| 4 | Before line 5: if j == len(t): | `'babgbag'` | `'bag'` | `1` | `0` | `0` | `'-'` | - |
| 5 | Before line 7: if len(s) - i < len(t) - j: | `'babgbag'` | `'bag'` | `1` | `0` | `0` | `'-'` | - |
| 6 | Before line 9: ways = count(i + 1, j) | `'babgbag'` | `'bag'` | `1` | `0` | `0` | `'-'` | - |
| 7 | Before line 5: if j == len(t): | `'babgbag'` | `'bag'` | `2` | `1` | `0` | `'-'` | - |
| 8 | Before line 7: if len(s) - i < len(t) - j: | `'babgbag'` | `'bag'` | `2` | `1` | `0` | `'-'` | - |
| 9 | Before line 9: ways = count(i + 1, j) | `'babgbag'` | `'bag'` | `2` | `1` | `0` | `'-'` | - |
| 10 | Before line 5: if j == len(t): | `'babgbag'` | `'bag'` | `3` | `2` | `0` | `'-'` | - |
| 11 | Before line 7: if len(s) - i < len(t) - j: | `'babgbag'` | `'bag'` | `3` | `2` | `0` | `'-'` | - |
| 12 | Before line 9: ways = count(i + 1, j) | `'babgbag'` | `'bag'` | `3` | `2` | `0` | `'-'` | - |
| 13 | Before line 5: if j == len(t): | `'babgbag'` | `'bag'` | `4` | `3` | `0` | `'-'` | - |
| 14 | Before line 7: if len(s) - i < len(t) - j: | `'babgbag'` | `'bag'` | `4` | `3` | `0` | `'-'` | - |
| 15 | Before line 9: ways = count(i + 1, j) | `'babgbag'` | `'bag'` | `4` | `3` | `0` | `'-'` | - |
| 16 | Before line 5: if j == len(t): | `'babgbag'` | `'bag'` | `5` | `4` | `0` | `'-'` | - |
| 17 | Before line 7: if len(s) - i < len(t) - j: | `'babgbag'` | `'bag'` | `5` | `4` | `0` | `'-'` | - |
| 18 | Before line 9: ways = count(i + 1, j) | `'babgbag'` | `'bag'` | `5` | `4` | `0` | `'-'` | - |
| 19 | Before line 5: if j == len(t): | `'babgbag'` | `'bag'` | `6` | `5` | `0` | `'-'` | - |
| 20 | Before line 7: if len(s) - i < len(t) - j: | `'babgbag'` | `'bag'` | `6` | `5` | `0` | `'-'` | - |
| 21 | Before line 8: return 0 | `'babgbag'` | `'bag'` | `6` | `5` | `0` | `'-'` | - |
| 22 | Return 0. | `'babgbag'` | `'bag'` | `6` | `5` | `0` | `'-'` | - |
| 23 | Before line 10: if s[i] == t[j]: | `'babgbag'` | `'bag'` | `5` | `4` | `0` | `0` | - |
| 24 | Before line 11: ways += count(i + 1, j + 1) | `'babgbag'` | `'bag'` | `5` | `4` | `0` | `0` | - |
| 25 | Before line 5: if j == len(t): | `'babgbag'` | `'bag'` | `6` | `5` | `1` | `'-'` | - |
| 26 | Before line 7: if len(s) - i < len(t) - j: | `'babgbag'` | `'bag'` | `6` | `5` | `1` | `'-'` | - |
| 27 | Before line 9: ways = count(i + 1, j) | `'babgbag'` | `'bag'` | `6` | `5` | `1` | `'-'` | - |
| 28 | Before line 5: if j == len(t): | `'babgbag'` | `'bag'` | `7` | `6` | `1` | `'-'` | - |
| 29 | Before line 7: if len(s) - i < len(t) - j: | `'babgbag'` | `'bag'` | `7` | `6` | `1` | `'-'` | - |
| 30 | Before line 8: return 0 | `'babgbag'` | `'bag'` | `7` | `6` | `1` | `'-'` | - |
| 31 | Return 0. | `'babgbag'` | `'bag'` | `7` | `6` | `1` | `'-'` | - |
| 32 | Before line 10: if s[i] == t[j]: | `'babgbag'` | `'bag'` | `6` | `5` | `1` | `0` | - |
| 33 | Before line 11: ways += count(i + 1, j + 1) | `'babgbag'` | `'bag'` | `6` | `5` | `1` | `0` | - |
| 34 | Before line 5: if j == len(t): | `'babgbag'` | `'bag'` | `7` | `6` | `2` | `'-'` | - |
| 35 | Before line 7: if len(s) - i < len(t) - j: | `'babgbag'` | `'bag'` | `7` | `6` | `2` | `'-'` | - |
| 36 | Before line 9: ways = count(i + 1, j) | `'babgbag'` | `'bag'` | `7` | `6` | `2` | `'-'` | - |
| 37 | Before line 5: if j == len(t): | `'babgbag'` | `'bag'` | `8` | `7` | `2` | `'-'` | - |
| 38 | Before line 7: if len(s) - i < len(t) - j: | `'babgbag'` | `'bag'` | `8` | `7` | `2` | `'-'` | - |
| 39 | Before line 8: return 0 | `'babgbag'` | `'bag'` | `8` | `7` | `2` | `'-'` | - |
| 40 | Return 0. | `'babgbag'` | `'bag'` | `8` | `7` | `2` | `'-'` | - |
| 41 | Before line 10: if s[i] == t[j]: | `'babgbag'` | `'bag'` | `7` | `6` | `2` | `0` | - |
| 42 | Before line 11: ways += count(i + 1, j + 1) | `'babgbag'` | `'bag'` | `7` | `6` | `2` | `0` | - |
| 43 | Before line 5: if j == len(t): | `'babgbag'` | `'bag'` | `8` | `7` | `3` | `'-'` | - |
| 44 | Before line 6: return 1 | `'babgbag'` | `'bag'` | `8` | `7` | `3` | `'-'` | - |
| 45 | Return 1. | `'babgbag'` | `'bag'` | `8` | `7` | `3` | `'-'` | - |
| 46 | Before line 12: return ways | `'babgbag'` | `'bag'` | `7` | `6` | `2` | `1` | - |
| 47 | Return 1. | `'babgbag'` | `'bag'` | `7` | `6` | `2` | `1` | - |
| 48 | Before line 12: return ways | `'babgbag'` | `'bag'` | `6` | `5` | `1` | `1` | - |
| 49 | Return 1. | `'babgbag'` | `'bag'` | `6` | `5` | `1` | `1` | - |
| 50 | Before line 12: return ways | `'babgbag'` | `'bag'` | `5` | `4` | `0` | `1` | - |
| 51 | Return 1. | `'babgbag'` | `'bag'` | `5` | `4` | `0` | `1` | - |
| 52 | Before line 10: if s[i] == t[j]: | `'babgbag'` | `'bag'` | `4` | `3` | `0` | `1` | - |
| 53 | Before line 12: return ways | `'babgbag'` | `'bag'` | `4` | `3` | `0` | `1` | - |
| 54 | Return 1. | `'babgbag'` | `'bag'` | `4` | `3` | `0` | `1` | - |
| 55 | Before line 10: if s[i] == t[j]: | `'babgbag'` | `'bag'` | `3` | `2` | `0` | `1` | - |
| 56 | Before line 11: ways += count(i + 1, j + 1) | `'babgbag'` | `'bag'` | `3` | `2` | `0` | `1` | - |
| 57 | Before line 5: if j == len(t): | `'babgbag'` | `'bag'` | `4` | `3` | `1` | `'-'` | - |
| 58 | Before line 7: if len(s) - i < len(t) - j: | `'babgbag'` | `'bag'` | `4` | `3` | `1` | `'-'` | - |
| 59 | Before line 9: ways = count(i + 1, j) | `'babgbag'` | `'bag'` | `4` | `3` | `1` | `'-'` | - |
| 60 | Before line 5: if j == len(t): | `'babgbag'` | `'bag'` | `5` | `4` | `1` | `'-'` | - |
| 61 | Before line 7: if len(s) - i < len(t) - j: | `'babgbag'` | `'bag'` | `5` | `4` | `1` | `'-'` | - |
| 62 | Before line 9: ways = count(i + 1, j) | `'babgbag'` | `'bag'` | `5` | `4` | `1` | `'-'` | - |
| 63 | Before line 10: if s[i] == t[j]: | `'babgbag'` | `'bag'` | `5` | `4` | `1` | `1` | - |
| 64 | Before line 12: return ways | `'babgbag'` | `'bag'` | `5` | `4` | `1` | `1` | - |
| 65 | Return 1. | `'babgbag'` | `'bag'` | `5` | `4` | `1` | `1` | - |
| 66 | Before line 10: if s[i] == t[j]: | `'babgbag'` | `'bag'` | `4` | `3` | `1` | `1` | - |
| 67 | Before line 12: return ways | `'babgbag'` | `'bag'` | `4` | `3` | `1` | `1` | - |
| 68 | Return 1. | `'babgbag'` | `'bag'` | `4` | `3` | `1` | `1` | - |
| 69 | Before line 12: return ways | `'babgbag'` | `'bag'` | `3` | `2` | `0` | `2` | - |
| 70 | Return 2. | `'babgbag'` | `'bag'` | `3` | `2` | `0` | `2` | - |
| 71 | Before line 10: if s[i] == t[j]: | `'babgbag'` | `'bag'` | `2` | `1` | `0` | `2` | - |
| 72 | Before line 12: return ways | `'babgbag'` | `'bag'` | `2` | `1` | `0` | `2` | - |
| 73 | Return 2. | `'babgbag'` | `'bag'` | `2` | `1` | `0` | `2` | - |
| 74 | Before line 10: if s[i] == t[j]: | `'babgbag'` | `'bag'` | `1` | `0` | `0` | `2` | - |
| 75 | Before line 11: ways += count(i + 1, j + 1) | `'babgbag'` | `'bag'` | `1` | `0` | `0` | `2` | - |
| 76 | Before line 5: if j == len(t): | `'babgbag'` | `'bag'` | `2` | `1` | `1` | `'-'` | - |
| 77 | Before line 7: if len(s) - i < len(t) - j: | `'babgbag'` | `'bag'` | `2` | `1` | `1` | `'-'` | - |
| 78 | Before line 9: ways = count(i + 1, j) | `'babgbag'` | `'bag'` | `2` | `1` | `1` | `'-'` | - |
| 79 | Before line 5: if j == len(t): | `'babgbag'` | `'bag'` | `3` | `2` | `1` | `'-'` | - |
| 80 | Before line 7: if len(s) - i < len(t) - j: | `'babgbag'` | `'bag'` | `3` | `2` | `1` | `'-'` | - |
| 81 | Before line 9: ways = count(i + 1, j) | `'babgbag'` | `'bag'` | `3` | `2` | `1` | `'-'` | - |
| 82 | Before line 10: if s[i] == t[j]: | `'babgbag'` | `'bag'` | `3` | `2` | `1` | `1` | - |
| 83 | Before line 12: return ways | `'babgbag'` | `'bag'` | `3` | `2` | `1` | `1` | - |
| 84 | Return 1. | `'babgbag'` | `'bag'` | `3` | `2` | `1` | `1` | - |
| 85 | Before line 10: if s[i] == t[j]: | `'babgbag'` | `'bag'` | `2` | `1` | `1` | `1` | - |
| 86 | Before line 11: ways += count(i + 1, j + 1) | `'babgbag'` | `'bag'` | `2` | `1` | `1` | `1` | - |
| 87 | Before line 5: if j == len(t): | `'babgbag'` | `'bag'` | `3` | `2` | `2` | `'-'` | - |
| 88 | Before line 7: if len(s) - i < len(t) - j: | `'babgbag'` | `'bag'` | `3` | `2` | `2` | `'-'` | - |
| 89 | Before line 9: ways = count(i + 1, j) | `'babgbag'` | `'bag'` | `3` | `2` | `2` | `'-'` | - |
| 90 | Before line 5: if j == len(t): | `'babgbag'` | `'bag'` | `4` | `3` | `2` | `'-'` | - |
| 91 | Before line 7: if len(s) - i < len(t) - j: | `'babgbag'` | `'bag'` | `4` | `3` | `2` | `'-'` | - |
| 92 | Before line 9: ways = count(i + 1, j) | `'babgbag'` | `'bag'` | `4` | `3` | `2` | `'-'` | - |
| 93 | Before line 5: if j == len(t): | `'babgbag'` | `'bag'` | `5` | `4` | `2` | `'-'` | - |
| 94 | Before line 7: if len(s) - i < len(t) - j: | `'babgbag'` | `'bag'` | `5` | `4` | `2` | `'-'` | - |
| 95 | Before line 9: ways = count(i + 1, j) | `'babgbag'` | `'bag'` | `5` | `4` | `2` | `'-'` | - |
| 96 | Before line 5: if j == len(t): | `'babgbag'` | `'bag'` | `6` | `5` | `2` | `'-'` | - |
| 97 | Before line 7: if len(s) - i < len(t) - j: | `'babgbag'` | `'bag'` | `6` | `5` | `2` | `'-'` | - |
| 98 | Before line 9: ways = count(i + 1, j) | `'babgbag'` | `'bag'` | `6` | `5` | `2` | `'-'` | - |
| 99 | Before line 10: if s[i] == t[j]: | `'babgbag'` | `'bag'` | `6` | `5` | `2` | `1` | - |
| 100 | Before line 12: return ways | `'babgbag'` | `'bag'` | `6` | `5` | `2` | `1` | - |
| 101 | Return 1. | `'babgbag'` | `'bag'` | `6` | `5` | `2` | `1` | - |
| 102 | Before line 10: if s[i] == t[j]: | `'babgbag'` | `'bag'` | `5` | `4` | `2` | `1` | - |
| 103 | Before line 12: return ways | `'babgbag'` | `'bag'` | `5` | `4` | `2` | `1` | - |
| 104 | Return 1. | `'babgbag'` | `'bag'` | `5` | `4` | `2` | `1` | - |
| 105 | Before line 10: if s[i] == t[j]: | `'babgbag'` | `'bag'` | `4` | `3` | `2` | `1` | - |
| 106 | Before line 11: ways += count(i + 1, j + 1) | `'babgbag'` | `'bag'` | `4` | `3` | `2` | `1` | - |
| 107 | Before line 5: if j == len(t): | `'babgbag'` | `'bag'` | `5` | `4` | `3` | `'-'` | - |
| 108 | Before line 6: return 1 | `'babgbag'` | `'bag'` | `5` | `4` | `3` | `'-'` | - |
| 109 | Return 1. | `'babgbag'` | `'bag'` | `5` | `4` | `3` | `'-'` | - |
| 110 | Before line 12: return ways | `'babgbag'` | `'bag'` | `4` | `3` | `2` | `2` | - |
| 111 | Return 2. | `'babgbag'` | `'bag'` | `4` | `3` | `2` | `2` | - |
| 112 | Before line 10: if s[i] == t[j]: | `'babgbag'` | `'bag'` | `3` | `2` | `2` | `2` | - |
| 113 | Before line 12: return ways | `'babgbag'` | `'bag'` | `3` | `2` | `2` | `2` | - |
| 114 | Return 2. | `'babgbag'` | `'bag'` | `3` | `2` | `2` | `2` | - |
| 115 | Before line 12: return ways | `'babgbag'` | `'bag'` | `2` | `1` | `1` | `3` | - |
| 116 | Return 3. | `'babgbag'` | `'bag'` | `2` | `1` | `1` | `3` | - |
| 117 | Before line 12: return ways | `'babgbag'` | `'bag'` | `1` | `0` | `0` | `5` | - |
| 118 | Return 5. | `'babgbag'` | `'bag'` | `1` | `0` | `0` | `5` | - |
| 119 | Return 5. | `'babgbag'` | `'bag'` | `0` | `'-'` | `'-'` | `'-'` | `5` |

The outer call returns `5`, matching the notebook case. Time O(mn); auxiliary space O(mn) for the cache plus O(m) call stack.

### Repeated-letter multiplicity

Arguments: `['aaa', 'aa']`.

| Step | Next operation or return | `s` | `t` | `call_depth` | `i` | `j` | `ways` | Output |
|---|---|---|---|---|---|---|---|---|
| 0 | Before line 2: from functools import lru_cache | `'aaa'` | `'aa'` | `0` | `'-'` | `'-'` | `'-'` | - |
| 1 | Before line 3: @lru_cache(None) | `'aaa'` | `'aa'` | `0` | `'-'` | `'-'` | `'-'` | - |
| 2 | Before line 4: def count(i: int, j: int) -> int: | `'aaa'` | `'aa'` | `0` | `'-'` | `'-'` | `'-'` | - |
| 3 | Before line 13: return count(0, 0) | `'aaa'` | `'aa'` | `0` | `'-'` | `'-'` | `'-'` | - |
| 4 | Before line 5: if j == len(t): | `'aaa'` | `'aa'` | `1` | `0` | `0` | `'-'` | - |
| 5 | Before line 7: if len(s) - i < len(t) - j: | `'aaa'` | `'aa'` | `1` | `0` | `0` | `'-'` | - |
| 6 | Before line 9: ways = count(i + 1, j) | `'aaa'` | `'aa'` | `1` | `0` | `0` | `'-'` | - |
| 7 | Before line 5: if j == len(t): | `'aaa'` | `'aa'` | `2` | `1` | `0` | `'-'` | - |
| 8 | Before line 7: if len(s) - i < len(t) - j: | `'aaa'` | `'aa'` | `2` | `1` | `0` | `'-'` | - |
| 9 | Before line 9: ways = count(i + 1, j) | `'aaa'` | `'aa'` | `2` | `1` | `0` | `'-'` | - |
| 10 | Before line 5: if j == len(t): | `'aaa'` | `'aa'` | `3` | `2` | `0` | `'-'` | - |
| 11 | Before line 7: if len(s) - i < len(t) - j: | `'aaa'` | `'aa'` | `3` | `2` | `0` | `'-'` | - |
| 12 | Before line 8: return 0 | `'aaa'` | `'aa'` | `3` | `2` | `0` | `'-'` | - |
| 13 | Return 0. | `'aaa'` | `'aa'` | `3` | `2` | `0` | `'-'` | - |
| 14 | Before line 10: if s[i] == t[j]: | `'aaa'` | `'aa'` | `2` | `1` | `0` | `0` | - |
| 15 | Before line 11: ways += count(i + 1, j + 1) | `'aaa'` | `'aa'` | `2` | `1` | `0` | `0` | - |
| 16 | Before line 5: if j == len(t): | `'aaa'` | `'aa'` | `3` | `2` | `1` | `'-'` | - |
| 17 | Before line 7: if len(s) - i < len(t) - j: | `'aaa'` | `'aa'` | `3` | `2` | `1` | `'-'` | - |
| 18 | Before line 9: ways = count(i + 1, j) | `'aaa'` | `'aa'` | `3` | `2` | `1` | `'-'` | - |
| 19 | Before line 5: if j == len(t): | `'aaa'` | `'aa'` | `4` | `3` | `1` | `'-'` | - |
| 20 | Before line 7: if len(s) - i < len(t) - j: | `'aaa'` | `'aa'` | `4` | `3` | `1` | `'-'` | - |
| 21 | Before line 8: return 0 | `'aaa'` | `'aa'` | `4` | `3` | `1` | `'-'` | - |
| 22 | Return 0. | `'aaa'` | `'aa'` | `4` | `3` | `1` | `'-'` | - |
| 23 | Before line 10: if s[i] == t[j]: | `'aaa'` | `'aa'` | `3` | `2` | `1` | `0` | - |
| 24 | Before line 11: ways += count(i + 1, j + 1) | `'aaa'` | `'aa'` | `3` | `2` | `1` | `0` | - |
| 25 | Before line 5: if j == len(t): | `'aaa'` | `'aa'` | `4` | `3` | `2` | `'-'` | - |
| 26 | Before line 6: return 1 | `'aaa'` | `'aa'` | `4` | `3` | `2` | `'-'` | - |
| 27 | Return 1. | `'aaa'` | `'aa'` | `4` | `3` | `2` | `'-'` | - |
| 28 | Before line 12: return ways | `'aaa'` | `'aa'` | `3` | `2` | `1` | `1` | - |
| 29 | Return 1. | `'aaa'` | `'aa'` | `3` | `2` | `1` | `1` | - |
| 30 | Before line 12: return ways | `'aaa'` | `'aa'` | `2` | `1` | `0` | `1` | - |
| 31 | Return 1. | `'aaa'` | `'aa'` | `2` | `1` | `0` | `1` | - |
| 32 | Before line 10: if s[i] == t[j]: | `'aaa'` | `'aa'` | `1` | `0` | `0` | `1` | - |
| 33 | Before line 11: ways += count(i + 1, j + 1) | `'aaa'` | `'aa'` | `1` | `0` | `0` | `1` | - |
| 34 | Before line 5: if j == len(t): | `'aaa'` | `'aa'` | `2` | `1` | `1` | `'-'` | - |
| 35 | Before line 7: if len(s) - i < len(t) - j: | `'aaa'` | `'aa'` | `2` | `1` | `1` | `'-'` | - |
| 36 | Before line 9: ways = count(i + 1, j) | `'aaa'` | `'aa'` | `2` | `1` | `1` | `'-'` | - |
| 37 | Before line 10: if s[i] == t[j]: | `'aaa'` | `'aa'` | `2` | `1` | `1` | `1` | - |
| 38 | Before line 11: ways += count(i + 1, j + 1) | `'aaa'` | `'aa'` | `2` | `1` | `1` | `1` | - |
| 39 | Before line 5: if j == len(t): | `'aaa'` | `'aa'` | `3` | `2` | `2` | `'-'` | - |
| 40 | Before line 6: return 1 | `'aaa'` | `'aa'` | `3` | `2` | `2` | `'-'` | - |
| 41 | Return 1. | `'aaa'` | `'aa'` | `3` | `2` | `2` | `'-'` | - |
| 42 | Before line 12: return ways | `'aaa'` | `'aa'` | `2` | `1` | `1` | `2` | - |
| 43 | Return 2. | `'aaa'` | `'aa'` | `2` | `1` | `1` | `2` | - |
| 44 | Before line 12: return ways | `'aaa'` | `'aa'` | `1` | `0` | `0` | `3` | - |
| 45 | Return 3. | `'aaa'` | `'aa'` | `1` | `0` | `0` | `3` | - |
| 46 | Return 3. | `'aaa'` | `'aa'` | `0` | `'-'` | `'-'` | `'-'` | `3` |

The outer call returns `3`, matching the notebook case. Time O(mn); auxiliary space O(mn) for the cache plus O(m) call stack.

### Mental model

- count(i, j) equals the number of position sets in s[i:] that spell t[j:].
- Count problems over two strings add the skip count and the take count. The two choices never share a position set.
- Related problems: Longest Common Subsequence, Interleaving String, Edit Distance, Regular Expression Matching.

## Fill the prefix count table

Build dp[i][j] from the row above: always inherit the skip count, and add the diagonal on a letter match.

```python
def num_distinct_table(s: str, t: str) -> int:
    m, n = len(s), len(t)
    dp = [[0] * (n + 1) for _ in range(m + 1)]
    for i in range(m + 1):
        dp[i][0] = 1
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            dp[i][j] = dp[i - 1][j]
            if s[i - 1] == t[j - 1]:
                dp[i][j] += dp[i - 1][j - 1]
    return dp[m][n]
```

| Line / code | What it does |
|---|---|
| 1: `def num_distinct_table(s: str, t: str) -> int:` | Define the function or nested helper with its named inputs. |
| 2: `m, n = len(s), len(t)` | Update m, n as shown. The trace records the values before this update. |
| 3: `dp = [[0] * (n + 1) for _ in range(m + 1)]` | Update dp as shown. The trace records the values before this update. |
| 4: `for i in range(m + 1):` | Advance through the states selected by this loop. |
| 5: `dp[i][0] = 1` | Update dp[i][0] as shown. The trace records the values before this update. |
| 6: `for i in range(1, m + 1):` | Advance through the states selected by this loop. |
| 7: `for j in range(1, n + 1):` | Advance through the states selected by this loop. |
| 8: `dp[i][j] = dp[i - 1][j]` | Update dp[i][j] as shown. The trace records the values before this update. |
| 9: `if s[i - 1] == t[j - 1]:` | Choose the branch using the displayed condition. |
| 10: `dp[i][j] += dp[i - 1][j - 1]` | Update dp[i][j]  as shown. The trace records the values before this update. |
| 11: `return dp[m][n]` | Return the computed value to this call's caller. |

### Repeated letters

Arguments: `['babgbag', 'bag']`.

| Step | Next operation or return | `s` | `t` | `call_depth` | `m` | `n` | `_` | `dp` | `i` | `j` | Output |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 0 | Before line 2: m, n = len(s), len(t) | `'babgbag'` | `'bag'` | `0` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 1 | Before line 3: dp = [[0] * (n + 1) for _ in range(m + 1)] | `'babgbag'` | `'bag'` | `0` | `7` | `3` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 2 | Before line 3: dp = [[0] * (n + 1) for _ in range(m + 1)] | `'-'` | `'-'` | `1` | `'-'` | `3` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 3 | Before line 3: dp = [[0] * (n + 1) for _ in range(m + 1)] | `'-'` | `'-'` | `1` | `'-'` | `3` | `0` | `'-'` | `'-'` | `'-'` | - |
| 4 | Before line 3: dp = [[0] * (n + 1) for _ in range(m + 1)] | `'-'` | `'-'` | `1` | `'-'` | `3` | `1` | `'-'` | `'-'` | `'-'` | - |
| 5 | Before line 3: dp = [[0] * (n + 1) for _ in range(m + 1)] | `'-'` | `'-'` | `1` | `'-'` | `3` | `2` | `'-'` | `'-'` | `'-'` | - |
| 6 | Before line 3: dp = [[0] * (n + 1) for _ in range(m + 1)] | `'-'` | `'-'` | `1` | `'-'` | `3` | `3` | `'-'` | `'-'` | `'-'` | - |
| 7 | Before line 3: dp = [[0] * (n + 1) for _ in range(m + 1)] | `'-'` | `'-'` | `1` | `'-'` | `3` | `4` | `'-'` | `'-'` | `'-'` | - |
| 8 | Before line 3: dp = [[0] * (n + 1) for _ in range(m + 1)] | `'-'` | `'-'` | `1` | `'-'` | `3` | `5` | `'-'` | `'-'` | `'-'` | - |
| 9 | Before line 3: dp = [[0] * (n + 1) for _ in range(m + 1)] | `'-'` | `'-'` | `1` | `'-'` | `3` | `6` | `'-'` | `'-'` | `'-'` | - |
| 10 | Before line 3: dp = [[0] * (n + 1) for _ in range(m + 1)] | `'-'` | `'-'` | `1` | `'-'` | `3` | `7` | `'-'` | `'-'` | `'-'` | - |
| 11 | Return [[0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]]. | `'-'` | `'-'` | `1` | `'-'` | `3` | `7` | `'-'` | `'-'` | `'-'` | - |
| 12 | Before line 4: for i in range(m + 1): | `'babgbag'` | `'bag'` | `0` | `7` | `3` | `'-'` | `[[0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]]` | `'-'` | `'-'` | - |
| 13 | Before line 5: dp[i][0] = 1 | `'babgbag'` | `'bag'` | `0` | `7` | `3` | `'-'` | `[[0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]]` | `0` | `'-'` | - |
| 14 | Before line 4: for i in range(m + 1): | `'babgbag'` | `'bag'` | `0` | `7` | `3` | `'-'` | `[[1, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]]` | `0` | `'-'` | - |
| 15 | Before line 5: dp[i][0] = 1 | `'babgbag'` | `'bag'` | `0` | `7` | `3` | `'-'` | `[[1, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]]` | `1` | `'-'` | - |
| 16 | Before line 4: for i in range(m + 1): | `'babgbag'` | `'bag'` | `0` | `7` | `3` | `'-'` | `[[1, 0, 0, 0], [1, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]]` | `1` | `'-'` | - |
| 17 | Before line 5: dp[i][0] = 1 | `'babgbag'` | `'bag'` | `0` | `7` | `3` | `'-'` | `[[1, 0, 0, 0], [1, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]]` | `2` | `'-'` | - |
| 18 | Before line 4: for i in range(m + 1): | `'babgbag'` | `'bag'` | `0` | `7` | `3` | `'-'` | `[[1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]]` | `2` | `'-'` | - |
| 19 | Before line 5: dp[i][0] = 1 | `'babgbag'` | `'bag'` | `0` | `7` | `3` | `'-'` | `[[1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]]` | `3` | `'-'` | - |
| 20 | Before line 4: for i in range(m + 1): | `'babgbag'` | `'bag'` | `0` | `7` | `3` | `'-'` | `[[1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]]` | `3` | `'-'` | - |
| 21 | Before line 5: dp[i][0] = 1 | `'babgbag'` | `'bag'` | `0` | `7` | `3` | `'-'` | `[[1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]]` | `4` | `'-'` | - |
| 22 | Before line 4: for i in range(m + 1): | `'babgbag'` | `'bag'` | `0` | `7` | `3` | `'-'` | `[[1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]]` | `4` | `'-'` | - |
| 23 | Before line 5: dp[i][0] = 1 | `'babgbag'` | `'bag'` | `0` | `7` | `3` | `'-'` | `[[1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]]` | `5` | `'-'` | - |
| 24 | Before line 4: for i in range(m + 1): | `'babgbag'` | `'bag'` | `0` | `7` | `3` | `'-'` | `[[1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]]` | `5` | `'-'` | - |
| 25 | Before line 5: dp[i][0] = 1 | `'babgbag'` | `'bag'` | `0` | `7` | `3` | `'-'` | `[[1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]]` | `6` | `'-'` | - |
| 26 | Before line 4: for i in range(m + 1): | `'babgbag'` | `'bag'` | `0` | `7` | `3` | `'-'` | `[[1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [0, 0, 0, 0]]` | `6` | `'-'` | - |
| 27 | Before line 5: dp[i][0] = 1 | `'babgbag'` | `'bag'` | `0` | `7` | `3` | `'-'` | `[[1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [0, 0, 0, 0]]` | `7` | `'-'` | - |
| 28 | Before line 4: for i in range(m + 1): | `'babgbag'` | `'bag'` | `0` | `7` | `3` | `'-'` | `[[1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0]]` | `7` | `'-'` | - |
| 29 | Before line 6: for i in range(1, m + 1): | `'babgbag'` | `'bag'` | `0` | `7` | `3` | `'-'` | `[[1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0]]` | `7` | `'-'` | - |
| 30 | Before line 7: for j in range(1, n + 1): | `'babgbag'` | `'bag'` | `0` | `7` | `3` | `'-'` | `[[1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0]]` | `1` | `'-'` | - |
| 31 | Before line 8: dp[i][j] = dp[i - 1][j] | `'babgbag'` | `'bag'` | `0` | `7` | `3` | `'-'` | `[[1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0]]` | `1` | `1` | - |
| 32 | Before line 9: if s[i - 1] == t[j - 1]: | `'babgbag'` | `'bag'` | `0` | `7` | `3` | `'-'` | `[[1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0]]` | `1` | `1` | - |
| 33 | Before line 10: dp[i][j] += dp[i - 1][j - 1] | `'babgbag'` | `'bag'` | `0` | `7` | `3` | `'-'` | `[[1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0]]` | `1` | `1` | - |
| 34 | Before line 7: for j in range(1, n + 1): | `'babgbag'` | `'bag'` | `0` | `7` | `3` | `'-'` | `[[1, 0, 0, 0], [1, 1, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0]]` | `1` | `1` | - |
| 35 | Before line 8: dp[i][j] = dp[i - 1][j] | `'babgbag'` | `'bag'` | `0` | `7` | `3` | `'-'` | `[[1, 0, 0, 0], [1, 1, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0]]` | `1` | `2` | - |
| 36 | Before line 9: if s[i - 1] == t[j - 1]: | `'babgbag'` | `'bag'` | `0` | `7` | `3` | `'-'` | `[[1, 0, 0, 0], [1, 1, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0]]` | `1` | `2` | - |
| 37 | Before line 7: for j in range(1, n + 1): | `'babgbag'` | `'bag'` | `0` | `7` | `3` | `'-'` | `[[1, 0, 0, 0], [1, 1, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0]]` | `1` | `2` | - |
| 38 | Before line 8: dp[i][j] = dp[i - 1][j] | `'babgbag'` | `'bag'` | `0` | `7` | `3` | `'-'` | `[[1, 0, 0, 0], [1, 1, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0]]` | `1` | `3` | - |
| 39 | Before line 9: if s[i - 1] == t[j - 1]: | `'babgbag'` | `'bag'` | `0` | `7` | `3` | `'-'` | `[[1, 0, 0, 0], [1, 1, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0]]` | `1` | `3` | - |
| 40 | Before line 7: for j in range(1, n + 1): | `'babgbag'` | `'bag'` | `0` | `7` | `3` | `'-'` | `[[1, 0, 0, 0], [1, 1, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0]]` | `1` | `3` | - |
| 41 | Before line 6: for i in range(1, m + 1): | `'babgbag'` | `'bag'` | `0` | `7` | `3` | `'-'` | `[[1, 0, 0, 0], [1, 1, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0]]` | `1` | `3` | - |
| 42 | Before line 7: for j in range(1, n + 1): | `'babgbag'` | `'bag'` | `0` | `7` | `3` | `'-'` | `[[1, 0, 0, 0], [1, 1, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0]]` | `2` | `3` | - |
| 43 | Before line 8: dp[i][j] = dp[i - 1][j] | `'babgbag'` | `'bag'` | `0` | `7` | `3` | `'-'` | `[[1, 0, 0, 0], [1, 1, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0]]` | `2` | `1` | - |
| 44 | Before line 9: if s[i - 1] == t[j - 1]: | `'babgbag'` | `'bag'` | `0` | `7` | `3` | `'-'` | `[[1, 0, 0, 0], [1, 1, 0, 0], [1, 1, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0]]` | `2` | `1` | - |
| 45 | Before line 7: for j in range(1, n + 1): | `'babgbag'` | `'bag'` | `0` | `7` | `3` | `'-'` | `[[1, 0, 0, 0], [1, 1, 0, 0], [1, 1, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0]]` | `2` | `1` | - |
| 46 | Before line 8: dp[i][j] = dp[i - 1][j] | `'babgbag'` | `'bag'` | `0` | `7` | `3` | `'-'` | `[[1, 0, 0, 0], [1, 1, 0, 0], [1, 1, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0]]` | `2` | `2` | - |
| 47 | Before line 9: if s[i - 1] == t[j - 1]: | `'babgbag'` | `'bag'` | `0` | `7` | `3` | `'-'` | `[[1, 0, 0, 0], [1, 1, 0, 0], [1, 1, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0]]` | `2` | `2` | - |
| 48 | Before line 10: dp[i][j] += dp[i - 1][j - 1] | `'babgbag'` | `'bag'` | `0` | `7` | `3` | `'-'` | `[[1, 0, 0, 0], [1, 1, 0, 0], [1, 1, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0]]` | `2` | `2` | - |
| 49 | Before line 7: for j in range(1, n + 1): | `'babgbag'` | `'bag'` | `0` | `7` | `3` | `'-'` | `[[1, 0, 0, 0], [1, 1, 0, 0], [1, 1, 1, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0]]` | `2` | `2` | - |
| 50 | Before line 8: dp[i][j] = dp[i - 1][j] | `'babgbag'` | `'bag'` | `0` | `7` | `3` | `'-'` | `[[1, 0, 0, 0], [1, 1, 0, 0], [1, 1, 1, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0]]` | `2` | `3` | - |
| 51 | Before line 9: if s[i - 1] == t[j - 1]: | `'babgbag'` | `'bag'` | `0` | `7` | `3` | `'-'` | `[[1, 0, 0, 0], [1, 1, 0, 0], [1, 1, 1, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0]]` | `2` | `3` | - |
| 52 | Before line 7: for j in range(1, n + 1): | `'babgbag'` | `'bag'` | `0` | `7` | `3` | `'-'` | `[[1, 0, 0, 0], [1, 1, 0, 0], [1, 1, 1, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0]]` | `2` | `3` | - |
| 53 | Before line 6: for i in range(1, m + 1): | `'babgbag'` | `'bag'` | `0` | `7` | `3` | `'-'` | `[[1, 0, 0, 0], [1, 1, 0, 0], [1, 1, 1, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0]]` | `2` | `3` | - |
| 54 | Before line 7: for j in range(1, n + 1): | `'babgbag'` | `'bag'` | `0` | `7` | `3` | `'-'` | `[[1, 0, 0, 0], [1, 1, 0, 0], [1, 1, 1, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0]]` | `3` | `3` | - |
| 55 | Before line 8: dp[i][j] = dp[i - 1][j] | `'babgbag'` | `'bag'` | `0` | `7` | `3` | `'-'` | `[[1, 0, 0, 0], [1, 1, 0, 0], [1, 1, 1, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0]]` | `3` | `1` | - |
| 56 | Before line 9: if s[i - 1] == t[j - 1]: | `'babgbag'` | `'bag'` | `0` | `7` | `3` | `'-'` | `[[1, 0, 0, 0], [1, 1, 0, 0], [1, 1, 1, 0], [1, 1, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0]]` | `3` | `1` | - |
| 57 | Before line 10: dp[i][j] += dp[i - 1][j - 1] | `'babgbag'` | `'bag'` | `0` | `7` | `3` | `'-'` | `[[1, 0, 0, 0], [1, 1, 0, 0], [1, 1, 1, 0], [1, 1, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0]]` | `3` | `1` | - |
| 58 | Before line 7: for j in range(1, n + 1): | `'babgbag'` | `'bag'` | `0` | `7` | `3` | `'-'` | `[[1, 0, 0, 0], [1, 1, 0, 0], [1, 1, 1, 0], [1, 2, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0]]` | `3` | `1` | - |
| 59 | Before line 8: dp[i][j] = dp[i - 1][j] | `'babgbag'` | `'bag'` | `0` | `7` | `3` | `'-'` | `[[1, 0, 0, 0], [1, 1, 0, 0], [1, 1, 1, 0], [1, 2, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0]]` | `3` | `2` | - |
| 60 | Before line 9: if s[i - 1] == t[j - 1]: | `'babgbag'` | `'bag'` | `0` | `7` | `3` | `'-'` | `[[1, 0, 0, 0], [1, 1, 0, 0], [1, 1, 1, 0], [1, 2, 1, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0]]` | `3` | `2` | - |
| 61 | Before line 7: for j in range(1, n + 1): | `'babgbag'` | `'bag'` | `0` | `7` | `3` | `'-'` | `[[1, 0, 0, 0], [1, 1, 0, 0], [1, 1, 1, 0], [1, 2, 1, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0]]` | `3` | `2` | - |
| 62 | Before line 8: dp[i][j] = dp[i - 1][j] | `'babgbag'` | `'bag'` | `0` | `7` | `3` | `'-'` | `[[1, 0, 0, 0], [1, 1, 0, 0], [1, 1, 1, 0], [1, 2, 1, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0]]` | `3` | `3` | - |
| 63 | Before line 9: if s[i - 1] == t[j - 1]: | `'babgbag'` | `'bag'` | `0` | `7` | `3` | `'-'` | `[[1, 0, 0, 0], [1, 1, 0, 0], [1, 1, 1, 0], [1, 2, 1, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0]]` | `3` | `3` | - |
| 64 | Before line 7: for j in range(1, n + 1): | `'babgbag'` | `'bag'` | `0` | `7` | `3` | `'-'` | `[[1, 0, 0, 0], [1, 1, 0, 0], [1, 1, 1, 0], [1, 2, 1, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0]]` | `3` | `3` | - |
| 65 | Before line 6: for i in range(1, m + 1): | `'babgbag'` | `'bag'` | `0` | `7` | `3` | `'-'` | `[[1, 0, 0, 0], [1, 1, 0, 0], [1, 1, 1, 0], [1, 2, 1, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0]]` | `3` | `3` | - |
| 66 | Before line 7: for j in range(1, n + 1): | `'babgbag'` | `'bag'` | `0` | `7` | `3` | `'-'` | `[[1, 0, 0, 0], [1, 1, 0, 0], [1, 1, 1, 0], [1, 2, 1, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0]]` | `4` | `3` | - |
| 67 | Before line 8: dp[i][j] = dp[i - 1][j] | `'babgbag'` | `'bag'` | `0` | `7` | `3` | `'-'` | `[[1, 0, 0, 0], [1, 1, 0, 0], [1, 1, 1, 0], [1, 2, 1, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0]]` | `4` | `1` | - |
| 68 | Before line 9: if s[i - 1] == t[j - 1]: | `'babgbag'` | `'bag'` | `0` | `7` | `3` | `'-'` | `[[1, 0, 0, 0], [1, 1, 0, 0], [1, 1, 1, 0], [1, 2, 1, 0], [1, 2, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0]]` | `4` | `1` | - |
| 69 | Before line 7: for j in range(1, n + 1): | `'babgbag'` | `'bag'` | `0` | `7` | `3` | `'-'` | `[[1, 0, 0, 0], [1, 1, 0, 0], [1, 1, 1, 0], [1, 2, 1, 0], [1, 2, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0]]` | `4` | `1` | - |
| 70 | Before line 8: dp[i][j] = dp[i - 1][j] | `'babgbag'` | `'bag'` | `0` | `7` | `3` | `'-'` | `[[1, 0, 0, 0], [1, 1, 0, 0], [1, 1, 1, 0], [1, 2, 1, 0], [1, 2, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0]]` | `4` | `2` | - |
| 71 | Before line 9: if s[i - 1] == t[j - 1]: | `'babgbag'` | `'bag'` | `0` | `7` | `3` | `'-'` | `[[1, 0, 0, 0], [1, 1, 0, 0], [1, 1, 1, 0], [1, 2, 1, 0], [1, 2, 1, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0]]` | `4` | `2` | - |
| 72 | Before line 7: for j in range(1, n + 1): | `'babgbag'` | `'bag'` | `0` | `7` | `3` | `'-'` | `[[1, 0, 0, 0], [1, 1, 0, 0], [1, 1, 1, 0], [1, 2, 1, 0], [1, 2, 1, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0]]` | `4` | `2` | - |
| 73 | Before line 8: dp[i][j] = dp[i - 1][j] | `'babgbag'` | `'bag'` | `0` | `7` | `3` | `'-'` | `[[1, 0, 0, 0], [1, 1, 0, 0], [1, 1, 1, 0], [1, 2, 1, 0], [1, 2, 1, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0]]` | `4` | `3` | - |
| 74 | Before line 9: if s[i - 1] == t[j - 1]: | `'babgbag'` | `'bag'` | `0` | `7` | `3` | `'-'` | `[[1, 0, 0, 0], [1, 1, 0, 0], [1, 1, 1, 0], [1, 2, 1, 0], [1, 2, 1, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0]]` | `4` | `3` | - |
| 75 | Before line 10: dp[i][j] += dp[i - 1][j - 1] | `'babgbag'` | `'bag'` | `0` | `7` | `3` | `'-'` | `[[1, 0, 0, 0], [1, 1, 0, 0], [1, 1, 1, 0], [1, 2, 1, 0], [1, 2, 1, 0], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0]]` | `4` | `3` | - |
| 76 | Before line 7: for j in range(1, n + 1): | `'babgbag'` | `'bag'` | `0` | `7` | `3` | `'-'` | `[[1, 0, 0, 0], [1, 1, 0, 0], [1, 1, 1, 0], [1, 2, 1, 0], [1, 2, 1, 1], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0]]` | `4` | `3` | - |
| 77 | Before line 6: for i in range(1, m + 1): | `'babgbag'` | `'bag'` | `0` | `7` | `3` | `'-'` | `[[1, 0, 0, 0], [1, 1, 0, 0], [1, 1, 1, 0], [1, 2, 1, 0], [1, 2, 1, 1], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0]]` | `4` | `3` | - |
| 78 | Before line 7: for j in range(1, n + 1): | `'babgbag'` | `'bag'` | `0` | `7` | `3` | `'-'` | `[[1, 0, 0, 0], [1, 1, 0, 0], [1, 1, 1, 0], [1, 2, 1, 0], [1, 2, 1, 1], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0]]` | `5` | `3` | - |
| 79 | Before line 8: dp[i][j] = dp[i - 1][j] | `'babgbag'` | `'bag'` | `0` | `7` | `3` | `'-'` | `[[1, 0, 0, 0], [1, 1, 0, 0], [1, 1, 1, 0], [1, 2, 1, 0], [1, 2, 1, 1], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0]]` | `5` | `1` | - |
| 80 | Before line 9: if s[i - 1] == t[j - 1]: | `'babgbag'` | `'bag'` | `0` | `7` | `3` | `'-'` | `[[1, 0, 0, 0], [1, 1, 0, 0], [1, 1, 1, 0], [1, 2, 1, 0], [1, 2, 1, 1], [1, 2, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0]]` | `5` | `1` | - |
| 81 | Before line 10: dp[i][j] += dp[i - 1][j - 1] | `'babgbag'` | `'bag'` | `0` | `7` | `3` | `'-'` | `[[1, 0, 0, 0], [1, 1, 0, 0], [1, 1, 1, 0], [1, 2, 1, 0], [1, 2, 1, 1], [1, 2, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0]]` | `5` | `1` | - |
| 82 | Before line 7: for j in range(1, n + 1): | `'babgbag'` | `'bag'` | `0` | `7` | `3` | `'-'` | `[[1, 0, 0, 0], [1, 1, 0, 0], [1, 1, 1, 0], [1, 2, 1, 0], [1, 2, 1, 1], [1, 3, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0]]` | `5` | `1` | - |
| 83 | Before line 8: dp[i][j] = dp[i - 1][j] | `'babgbag'` | `'bag'` | `0` | `7` | `3` | `'-'` | `[[1, 0, 0, 0], [1, 1, 0, 0], [1, 1, 1, 0], [1, 2, 1, 0], [1, 2, 1, 1], [1, 3, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0]]` | `5` | `2` | - |
| 84 | Before line 9: if s[i - 1] == t[j - 1]: | `'babgbag'` | `'bag'` | `0` | `7` | `3` | `'-'` | `[[1, 0, 0, 0], [1, 1, 0, 0], [1, 1, 1, 0], [1, 2, 1, 0], [1, 2, 1, 1], [1, 3, 1, 0], [1, 0, 0, 0], [1, 0, 0, 0]]` | `5` | `2` | - |
| 85 | Before line 7: for j in range(1, n + 1): | `'babgbag'` | `'bag'` | `0` | `7` | `3` | `'-'` | `[[1, 0, 0, 0], [1, 1, 0, 0], [1, 1, 1, 0], [1, 2, 1, 0], [1, 2, 1, 1], [1, 3, 1, 0], [1, 0, 0, 0], [1, 0, 0, 0]]` | `5` | `2` | - |
| 86 | Before line 8: dp[i][j] = dp[i - 1][j] | `'babgbag'` | `'bag'` | `0` | `7` | `3` | `'-'` | `[[1, 0, 0, 0], [1, 1, 0, 0], [1, 1, 1, 0], [1, 2, 1, 0], [1, 2, 1, 1], [1, 3, 1, 0], [1, 0, 0, 0], [1, 0, 0, 0]]` | `5` | `3` | - |
| 87 | Before line 9: if s[i - 1] == t[j - 1]: | `'babgbag'` | `'bag'` | `0` | `7` | `3` | `'-'` | `[[1, 0, 0, 0], [1, 1, 0, 0], [1, 1, 1, 0], [1, 2, 1, 0], [1, 2, 1, 1], [1, 3, 1, 1], [1, 0, 0, 0], [1, 0, 0, 0]]` | `5` | `3` | - |
| 88 | Before line 7: for j in range(1, n + 1): | `'babgbag'` | `'bag'` | `0` | `7` | `3` | `'-'` | `[[1, 0, 0, 0], [1, 1, 0, 0], [1, 1, 1, 0], [1, 2, 1, 0], [1, 2, 1, 1], [1, 3, 1, 1], [1, 0, 0, 0], [1, 0, 0, 0]]` | `5` | `3` | - |
| 89 | Before line 6: for i in range(1, m + 1): | `'babgbag'` | `'bag'` | `0` | `7` | `3` | `'-'` | `[[1, 0, 0, 0], [1, 1, 0, 0], [1, 1, 1, 0], [1, 2, 1, 0], [1, 2, 1, 1], [1, 3, 1, 1], [1, 0, 0, 0], [1, 0, 0, 0]]` | `5` | `3` | - |
| 90 | Before line 7: for j in range(1, n + 1): | `'babgbag'` | `'bag'` | `0` | `7` | `3` | `'-'` | `[[1, 0, 0, 0], [1, 1, 0, 0], [1, 1, 1, 0], [1, 2, 1, 0], [1, 2, 1, 1], [1, 3, 1, 1], [1, 0, 0, 0], [1, 0, 0, 0]]` | `6` | `3` | - |
| 91 | Before line 8: dp[i][j] = dp[i - 1][j] | `'babgbag'` | `'bag'` | `0` | `7` | `3` | `'-'` | `[[1, 0, 0, 0], [1, 1, 0, 0], [1, 1, 1, 0], [1, 2, 1, 0], [1, 2, 1, 1], [1, 3, 1, 1], [1, 0, 0, 0], [1, 0, 0, 0]]` | `6` | `1` | - |
| 92 | Before line 9: if s[i - 1] == t[j - 1]: | `'babgbag'` | `'bag'` | `0` | `7` | `3` | `'-'` | `[[1, 0, 0, 0], [1, 1, 0, 0], [1, 1, 1, 0], [1, 2, 1, 0], [1, 2, 1, 1], [1, 3, 1, 1], [1, 3, 0, 0], [1, 0, 0, 0]]` | `6` | `1` | - |
| 93 | Before line 7: for j in range(1, n + 1): | `'babgbag'` | `'bag'` | `0` | `7` | `3` | `'-'` | `[[1, 0, 0, 0], [1, 1, 0, 0], [1, 1, 1, 0], [1, 2, 1, 0], [1, 2, 1, 1], [1, 3, 1, 1], [1, 3, 0, 0], [1, 0, 0, 0]]` | `6` | `1` | - |
| 94 | Before line 8: dp[i][j] = dp[i - 1][j] | `'babgbag'` | `'bag'` | `0` | `7` | `3` | `'-'` | `[[1, 0, 0, 0], [1, 1, 0, 0], [1, 1, 1, 0], [1, 2, 1, 0], [1, 2, 1, 1], [1, 3, 1, 1], [1, 3, 0, 0], [1, 0, 0, 0]]` | `6` | `2` | - |
| 95 | Before line 9: if s[i - 1] == t[j - 1]: | `'babgbag'` | `'bag'` | `0` | `7` | `3` | `'-'` | `[[1, 0, 0, 0], [1, 1, 0, 0], [1, 1, 1, 0], [1, 2, 1, 0], [1, 2, 1, 1], [1, 3, 1, 1], [1, 3, 1, 0], [1, 0, 0, 0]]` | `6` | `2` | - |
| 96 | Before line 10: dp[i][j] += dp[i - 1][j - 1] | `'babgbag'` | `'bag'` | `0` | `7` | `3` | `'-'` | `[[1, 0, 0, 0], [1, 1, 0, 0], [1, 1, 1, 0], [1, 2, 1, 0], [1, 2, 1, 1], [1, 3, 1, 1], [1, 3, 1, 0], [1, 0, 0, 0]]` | `6` | `2` | - |
| 97 | Before line 7: for j in range(1, n + 1): | `'babgbag'` | `'bag'` | `0` | `7` | `3` | `'-'` | `[[1, 0, 0, 0], [1, 1, 0, 0], [1, 1, 1, 0], [1, 2, 1, 0], [1, 2, 1, 1], [1, 3, 1, 1], [1, 3, 4, 0], [1, 0, 0, 0]]` | `6` | `2` | - |
| 98 | Before line 8: dp[i][j] = dp[i - 1][j] | `'babgbag'` | `'bag'` | `0` | `7` | `3` | `'-'` | `[[1, 0, 0, 0], [1, 1, 0, 0], [1, 1, 1, 0], [1, 2, 1, 0], [1, 2, 1, 1], [1, 3, 1, 1], [1, 3, 4, 0], [1, 0, 0, 0]]` | `6` | `3` | - |
| 99 | Before line 9: if s[i - 1] == t[j - 1]: | `'babgbag'` | `'bag'` | `0` | `7` | `3` | `'-'` | `[[1, 0, 0, 0], [1, 1, 0, 0], [1, 1, 1, 0], [1, 2, 1, 0], [1, 2, 1, 1], [1, 3, 1, 1], [1, 3, 4, 1], [1, 0, 0, 0]]` | `6` | `3` | - |
| 100 | Before line 7: for j in range(1, n + 1): | `'babgbag'` | `'bag'` | `0` | `7` | `3` | `'-'` | `[[1, 0, 0, 0], [1, 1, 0, 0], [1, 1, 1, 0], [1, 2, 1, 0], [1, 2, 1, 1], [1, 3, 1, 1], [1, 3, 4, 1], [1, 0, 0, 0]]` | `6` | `3` | - |
| 101 | Before line 6: for i in range(1, m + 1): | `'babgbag'` | `'bag'` | `0` | `7` | `3` | `'-'` | `[[1, 0, 0, 0], [1, 1, 0, 0], [1, 1, 1, 0], [1, 2, 1, 0], [1, 2, 1, 1], [1, 3, 1, 1], [1, 3, 4, 1], [1, 0, 0, 0]]` | `6` | `3` | - |
| 102 | Before line 7: for j in range(1, n + 1): | `'babgbag'` | `'bag'` | `0` | `7` | `3` | `'-'` | `[[1, 0, 0, 0], [1, 1, 0, 0], [1, 1, 1, 0], [1, 2, 1, 0], [1, 2, 1, 1], [1, 3, 1, 1], [1, 3, 4, 1], [1, 0, 0, 0]]` | `7` | `3` | - |
| 103 | Before line 8: dp[i][j] = dp[i - 1][j] | `'babgbag'` | `'bag'` | `0` | `7` | `3` | `'-'` | `[[1, 0, 0, 0], [1, 1, 0, 0], [1, 1, 1, 0], [1, 2, 1, 0], [1, 2, 1, 1], [1, 3, 1, 1], [1, 3, 4, 1], [1, 0, 0, 0]]` | `7` | `1` | - |
| 104 | Before line 9: if s[i - 1] == t[j - 1]: | `'babgbag'` | `'bag'` | `0` | `7` | `3` | `'-'` | `[[1, 0, 0, 0], [1, 1, 0, 0], [1, 1, 1, 0], [1, 2, 1, 0], [1, 2, 1, 1], [1, 3, 1, 1], [1, 3, 4, 1], [1, 3, 0, 0]]` | `7` | `1` | - |
| 105 | Before line 7: for j in range(1, n + 1): | `'babgbag'` | `'bag'` | `0` | `7` | `3` | `'-'` | `[[1, 0, 0, 0], [1, 1, 0, 0], [1, 1, 1, 0], [1, 2, 1, 0], [1, 2, 1, 1], [1, 3, 1, 1], [1, 3, 4, 1], [1, 3, 0, 0]]` | `7` | `1` | - |
| 106 | Before line 8: dp[i][j] = dp[i - 1][j] | `'babgbag'` | `'bag'` | `0` | `7` | `3` | `'-'` | `[[1, 0, 0, 0], [1, 1, 0, 0], [1, 1, 1, 0], [1, 2, 1, 0], [1, 2, 1, 1], [1, 3, 1, 1], [1, 3, 4, 1], [1, 3, 0, 0]]` | `7` | `2` | - |
| 107 | Before line 9: if s[i - 1] == t[j - 1]: | `'babgbag'` | `'bag'` | `0` | `7` | `3` | `'-'` | `[[1, 0, 0, 0], [1, 1, 0, 0], [1, 1, 1, 0], [1, 2, 1, 0], [1, 2, 1, 1], [1, 3, 1, 1], [1, 3, 4, 1], [1, 3, 4, 0]]` | `7` | `2` | - |
| 108 | Before line 7: for j in range(1, n + 1): | `'babgbag'` | `'bag'` | `0` | `7` | `3` | `'-'` | `[[1, 0, 0, 0], [1, 1, 0, 0], [1, 1, 1, 0], [1, 2, 1, 0], [1, 2, 1, 1], [1, 3, 1, 1], [1, 3, 4, 1], [1, 3, 4, 0]]` | `7` | `2` | - |
| 109 | Before line 8: dp[i][j] = dp[i - 1][j] | `'babgbag'` | `'bag'` | `0` | `7` | `3` | `'-'` | `[[1, 0, 0, 0], [1, 1, 0, 0], [1, 1, 1, 0], [1, 2, 1, 0], [1, 2, 1, 1], [1, 3, 1, 1], [1, 3, 4, 1], [1, 3, 4, 0]]` | `7` | `3` | - |
| 110 | Before line 9: if s[i - 1] == t[j - 1]: | `'babgbag'` | `'bag'` | `0` | `7` | `3` | `'-'` | `[[1, 0, 0, 0], [1, 1, 0, 0], [1, 1, 1, 0], [1, 2, 1, 0], [1, 2, 1, 1], [1, 3, 1, 1], [1, 3, 4, 1], [1, 3, 4, 1]]` | `7` | `3` | - |
| 111 | Before line 10: dp[i][j] += dp[i - 1][j - 1] | `'babgbag'` | `'bag'` | `0` | `7` | `3` | `'-'` | `[[1, 0, 0, 0], [1, 1, 0, 0], [1, 1, 1, 0], [1, 2, 1, 0], [1, 2, 1, 1], [1, 3, 1, 1], [1, 3, 4, 1], [1, 3, 4, 1]]` | `7` | `3` | - |
| 112 | Before line 7: for j in range(1, n + 1): | `'babgbag'` | `'bag'` | `0` | `7` | `3` | `'-'` | `[[1, 0, 0, 0], [1, 1, 0, 0], [1, 1, 1, 0], [1, 2, 1, 0], [1, 2, 1, 1], [1, 3, 1, 1], [1, 3, 4, 1], [1, 3, 4, 5]]` | `7` | `3` | - |
| 113 | Before line 6: for i in range(1, m + 1): | `'babgbag'` | `'bag'` | `0` | `7` | `3` | `'-'` | `[[1, 0, 0, 0], [1, 1, 0, 0], [1, 1, 1, 0], [1, 2, 1, 0], [1, 2, 1, 1], [1, 3, 1, 1], [1, 3, 4, 1], [1, 3, 4, 5]]` | `7` | `3` | - |
| 114 | Before line 11: return dp[m][n] | `'babgbag'` | `'bag'` | `0` | `7` | `3` | `'-'` | `[[1, 0, 0, 0], [1, 1, 0, 0], [1, 1, 1, 0], [1, 2, 1, 0], [1, 2, 1, 1], [1, 3, 1, 1], [1, 3, 4, 1], [1, 3, 4, 5]]` | `7` | `3` | - |
| 115 | Return 5. | `'babgbag'` | `'bag'` | `0` | `7` | `3` | `'-'` | `[[1, 0, 0, 0], [1, 1, 0, 0], [1, 1, 1, 0], [1, 2, 1, 0], [1, 2, 1, 1], [1, 3, 1, 1], [1, 3, 4, 1], [1, 3, 4, 5]]` | `7` | `3` | `5` |

The outer call returns `5`, matching the notebook case. Time O(mn); auxiliary space O(mn) for the table. One row updated right to left reduces space to O(n).

### Repeated-letter multiplicity

Arguments: `['aaa', 'aa']`.

| Step | Next operation or return | `s` | `t` | `call_depth` | `m` | `n` | `_` | `dp` | `i` | `j` | Output |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 0 | Before line 2: m, n = len(s), len(t) | `'aaa'` | `'aa'` | `0` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 1 | Before line 3: dp = [[0] * (n + 1) for _ in range(m + 1)] | `'aaa'` | `'aa'` | `0` | `3` | `2` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 2 | Before line 3: dp = [[0] * (n + 1) for _ in range(m + 1)] | `'-'` | `'-'` | `1` | `'-'` | `2` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 3 | Before line 3: dp = [[0] * (n + 1) for _ in range(m + 1)] | `'-'` | `'-'` | `1` | `'-'` | `2` | `0` | `'-'` | `'-'` | `'-'` | - |
| 4 | Before line 3: dp = [[0] * (n + 1) for _ in range(m + 1)] | `'-'` | `'-'` | `1` | `'-'` | `2` | `1` | `'-'` | `'-'` | `'-'` | - |
| 5 | Before line 3: dp = [[0] * (n + 1) for _ in range(m + 1)] | `'-'` | `'-'` | `1` | `'-'` | `2` | `2` | `'-'` | `'-'` | `'-'` | - |
| 6 | Before line 3: dp = [[0] * (n + 1) for _ in range(m + 1)] | `'-'` | `'-'` | `1` | `'-'` | `2` | `3` | `'-'` | `'-'` | `'-'` | - |
| 7 | Return [[0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0]]. | `'-'` | `'-'` | `1` | `'-'` | `2` | `3` | `'-'` | `'-'` | `'-'` | - |
| 8 | Before line 4: for i in range(m + 1): | `'aaa'` | `'aa'` | `0` | `3` | `2` | `'-'` | `[[0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0]]` | `'-'` | `'-'` | - |
| 9 | Before line 5: dp[i][0] = 1 | `'aaa'` | `'aa'` | `0` | `3` | `2` | `'-'` | `[[0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0]]` | `0` | `'-'` | - |
| 10 | Before line 4: for i in range(m + 1): | `'aaa'` | `'aa'` | `0` | `3` | `2` | `'-'` | `[[1, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0]]` | `0` | `'-'` | - |
| 11 | Before line 5: dp[i][0] = 1 | `'aaa'` | `'aa'` | `0` | `3` | `2` | `'-'` | `[[1, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0]]` | `1` | `'-'` | - |
| 12 | Before line 4: for i in range(m + 1): | `'aaa'` | `'aa'` | `0` | `3` | `2` | `'-'` | `[[1, 0, 0], [1, 0, 0], [0, 0, 0], [0, 0, 0]]` | `1` | `'-'` | - |
| 13 | Before line 5: dp[i][0] = 1 | `'aaa'` | `'aa'` | `0` | `3` | `2` | `'-'` | `[[1, 0, 0], [1, 0, 0], [0, 0, 0], [0, 0, 0]]` | `2` | `'-'` | - |
| 14 | Before line 4: for i in range(m + 1): | `'aaa'` | `'aa'` | `0` | `3` | `2` | `'-'` | `[[1, 0, 0], [1, 0, 0], [1, 0, 0], [0, 0, 0]]` | `2` | `'-'` | - |
| 15 | Before line 5: dp[i][0] = 1 | `'aaa'` | `'aa'` | `0` | `3` | `2` | `'-'` | `[[1, 0, 0], [1, 0, 0], [1, 0, 0], [0, 0, 0]]` | `3` | `'-'` | - |
| 16 | Before line 4: for i in range(m + 1): | `'aaa'` | `'aa'` | `0` | `3` | `2` | `'-'` | `[[1, 0, 0], [1, 0, 0], [1, 0, 0], [1, 0, 0]]` | `3` | `'-'` | - |
| 17 | Before line 6: for i in range(1, m + 1): | `'aaa'` | `'aa'` | `0` | `3` | `2` | `'-'` | `[[1, 0, 0], [1, 0, 0], [1, 0, 0], [1, 0, 0]]` | `3` | `'-'` | - |
| 18 | Before line 7: for j in range(1, n + 1): | `'aaa'` | `'aa'` | `0` | `3` | `2` | `'-'` | `[[1, 0, 0], [1, 0, 0], [1, 0, 0], [1, 0, 0]]` | `1` | `'-'` | - |
| 19 | Before line 8: dp[i][j] = dp[i - 1][j] | `'aaa'` | `'aa'` | `0` | `3` | `2` | `'-'` | `[[1, 0, 0], [1, 0, 0], [1, 0, 0], [1, 0, 0]]` | `1` | `1` | - |
| 20 | Before line 9: if s[i - 1] == t[j - 1]: | `'aaa'` | `'aa'` | `0` | `3` | `2` | `'-'` | `[[1, 0, 0], [1, 0, 0], [1, 0, 0], [1, 0, 0]]` | `1` | `1` | - |
| 21 | Before line 10: dp[i][j] += dp[i - 1][j - 1] | `'aaa'` | `'aa'` | `0` | `3` | `2` | `'-'` | `[[1, 0, 0], [1, 0, 0], [1, 0, 0], [1, 0, 0]]` | `1` | `1` | - |
| 22 | Before line 7: for j in range(1, n + 1): | `'aaa'` | `'aa'` | `0` | `3` | `2` | `'-'` | `[[1, 0, 0], [1, 1, 0], [1, 0, 0], [1, 0, 0]]` | `1` | `1` | - |
| 23 | Before line 8: dp[i][j] = dp[i - 1][j] | `'aaa'` | `'aa'` | `0` | `3` | `2` | `'-'` | `[[1, 0, 0], [1, 1, 0], [1, 0, 0], [1, 0, 0]]` | `1` | `2` | - |
| 24 | Before line 9: if s[i - 1] == t[j - 1]: | `'aaa'` | `'aa'` | `0` | `3` | `2` | `'-'` | `[[1, 0, 0], [1, 1, 0], [1, 0, 0], [1, 0, 0]]` | `1` | `2` | - |
| 25 | Before line 10: dp[i][j] += dp[i - 1][j - 1] | `'aaa'` | `'aa'` | `0` | `3` | `2` | `'-'` | `[[1, 0, 0], [1, 1, 0], [1, 0, 0], [1, 0, 0]]` | `1` | `2` | - |
| 26 | Before line 7: for j in range(1, n + 1): | `'aaa'` | `'aa'` | `0` | `3` | `2` | `'-'` | `[[1, 0, 0], [1, 1, 0], [1, 0, 0], [1, 0, 0]]` | `1` | `2` | - |
| 27 | Before line 6: for i in range(1, m + 1): | `'aaa'` | `'aa'` | `0` | `3` | `2` | `'-'` | `[[1, 0, 0], [1, 1, 0], [1, 0, 0], [1, 0, 0]]` | `1` | `2` | - |
| 28 | Before line 7: for j in range(1, n + 1): | `'aaa'` | `'aa'` | `0` | `3` | `2` | `'-'` | `[[1, 0, 0], [1, 1, 0], [1, 0, 0], [1, 0, 0]]` | `2` | `2` | - |
| 29 | Before line 8: dp[i][j] = dp[i - 1][j] | `'aaa'` | `'aa'` | `0` | `3` | `2` | `'-'` | `[[1, 0, 0], [1, 1, 0], [1, 0, 0], [1, 0, 0]]` | `2` | `1` | - |
| 30 | Before line 9: if s[i - 1] == t[j - 1]: | `'aaa'` | `'aa'` | `0` | `3` | `2` | `'-'` | `[[1, 0, 0], [1, 1, 0], [1, 1, 0], [1, 0, 0]]` | `2` | `1` | - |
| 31 | Before line 10: dp[i][j] += dp[i - 1][j - 1] | `'aaa'` | `'aa'` | `0` | `3` | `2` | `'-'` | `[[1, 0, 0], [1, 1, 0], [1, 1, 0], [1, 0, 0]]` | `2` | `1` | - |
| 32 | Before line 7: for j in range(1, n + 1): | `'aaa'` | `'aa'` | `0` | `3` | `2` | `'-'` | `[[1, 0, 0], [1, 1, 0], [1, 2, 0], [1, 0, 0]]` | `2` | `1` | - |
| 33 | Before line 8: dp[i][j] = dp[i - 1][j] | `'aaa'` | `'aa'` | `0` | `3` | `2` | `'-'` | `[[1, 0, 0], [1, 1, 0], [1, 2, 0], [1, 0, 0]]` | `2` | `2` | - |
| 34 | Before line 9: if s[i - 1] == t[j - 1]: | `'aaa'` | `'aa'` | `0` | `3` | `2` | `'-'` | `[[1, 0, 0], [1, 1, 0], [1, 2, 0], [1, 0, 0]]` | `2` | `2` | - |
| 35 | Before line 10: dp[i][j] += dp[i - 1][j - 1] | `'aaa'` | `'aa'` | `0` | `3` | `2` | `'-'` | `[[1, 0, 0], [1, 1, 0], [1, 2, 0], [1, 0, 0]]` | `2` | `2` | - |
| 36 | Before line 7: for j in range(1, n + 1): | `'aaa'` | `'aa'` | `0` | `3` | `2` | `'-'` | `[[1, 0, 0], [1, 1, 0], [1, 2, 1], [1, 0, 0]]` | `2` | `2` | - |
| 37 | Before line 6: for i in range(1, m + 1): | `'aaa'` | `'aa'` | `0` | `3` | `2` | `'-'` | `[[1, 0, 0], [1, 1, 0], [1, 2, 1], [1, 0, 0]]` | `2` | `2` | - |
| 38 | Before line 7: for j in range(1, n + 1): | `'aaa'` | `'aa'` | `0` | `3` | `2` | `'-'` | `[[1, 0, 0], [1, 1, 0], [1, 2, 1], [1, 0, 0]]` | `3` | `2` | - |
| 39 | Before line 8: dp[i][j] = dp[i - 1][j] | `'aaa'` | `'aa'` | `0` | `3` | `2` | `'-'` | `[[1, 0, 0], [1, 1, 0], [1, 2, 1], [1, 0, 0]]` | `3` | `1` | - |
| 40 | Before line 9: if s[i - 1] == t[j - 1]: | `'aaa'` | `'aa'` | `0` | `3` | `2` | `'-'` | `[[1, 0, 0], [1, 1, 0], [1, 2, 1], [1, 2, 0]]` | `3` | `1` | - |
| 41 | Before line 10: dp[i][j] += dp[i - 1][j - 1] | `'aaa'` | `'aa'` | `0` | `3` | `2` | `'-'` | `[[1, 0, 0], [1, 1, 0], [1, 2, 1], [1, 2, 0]]` | `3` | `1` | - |
| 42 | Before line 7: for j in range(1, n + 1): | `'aaa'` | `'aa'` | `0` | `3` | `2` | `'-'` | `[[1, 0, 0], [1, 1, 0], [1, 2, 1], [1, 3, 0]]` | `3` | `1` | - |
| 43 | Before line 8: dp[i][j] = dp[i - 1][j] | `'aaa'` | `'aa'` | `0` | `3` | `2` | `'-'` | `[[1, 0, 0], [1, 1, 0], [1, 2, 1], [1, 3, 0]]` | `3` | `2` | - |
| 44 | Before line 9: if s[i - 1] == t[j - 1]: | `'aaa'` | `'aa'` | `0` | `3` | `2` | `'-'` | `[[1, 0, 0], [1, 1, 0], [1, 2, 1], [1, 3, 1]]` | `3` | `2` | - |
| 45 | Before line 10: dp[i][j] += dp[i - 1][j - 1] | `'aaa'` | `'aa'` | `0` | `3` | `2` | `'-'` | `[[1, 0, 0], [1, 1, 0], [1, 2, 1], [1, 3, 1]]` | `3` | `2` | - |
| 46 | Before line 7: for j in range(1, n + 1): | `'aaa'` | `'aa'` | `0` | `3` | `2` | `'-'` | `[[1, 0, 0], [1, 1, 0], [1, 2, 1], [1, 3, 3]]` | `3` | `2` | - |
| 47 | Before line 6: for i in range(1, m + 1): | `'aaa'` | `'aa'` | `0` | `3` | `2` | `'-'` | `[[1, 0, 0], [1, 1, 0], [1, 2, 1], [1, 3, 3]]` | `3` | `2` | - |
| 48 | Before line 11: return dp[m][n] | `'aaa'` | `'aa'` | `0` | `3` | `2` | `'-'` | `[[1, 0, 0], [1, 1, 0], [1, 2, 1], [1, 3, 3]]` | `3` | `2` | - |
| 49 | Return 3. | `'aaa'` | `'aa'` | `0` | `3` | `2` | `'-'` | `[[1, 0, 0], [1, 1, 0], [1, 2, 1], [1, 3, 3]]` | `3` | `2` | `3` |

The outer call returns `3`, matching the notebook case. Time O(mn); auxiliary space O(mn) for the table. One row updated right to left reduces space to O(n).

### Mental model

- dp[i][j] equals the number of position sets in s[:i] that spell t[:j].
- Count problems over two strings add the skip count and the take count. The two choices never share a position set.
- Related problems: Longest Common Subsequence, Interleaving String, Edit Distance, Regular Expression Matching.
