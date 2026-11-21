# Regular Expression Matching: execution traces

[Notebook](regular_expression_matching.ipynb) | [Walkthrough](regular_expression_matching.html)

Snapshots record state immediately before the named Python line executes. Return rows record the value returned by that call. Call depth distinguishes nested calls.

```text
s="aab", p="c*a*b"
c*  matches zero c
a*  matches "aa"
b   matches "b"
answer: True
```

## Memoized recursion

Match the text from position i against the pattern from position j, and remember each answer.

```python
def is_match_memo(s: str, p: str) -> bool:
    memo = {}
    def match(i: int, j: int) -> bool:
        if (i, j) in memo:
            return memo[(i, j)]
        if j == len(p):
            return i == len(s)  # pattern used up: the text must be used up too
        first = i < len(s) and p[j] in (s[i], ".")
        if j + 1 < len(p) and p[j + 1] == "*":
            # skip "x*" entirely, or let it consume one more matching character
            ans = match(i, j + 2) or (first and match(i + 1, j))
        else:
            ans = first and match(i + 1, j + 1)
        memo[(i, j)] = ans
        return ans
    return match(0, 0)
```

| Line / code | What it does |
|---|---|
| 1: `def is_match_memo(s: str, p: str) -> bool:` | Define the function. `s` is the text and `p` is the pattern. |
| 2: `memo = {}` | Create the memo: `(i, j)` maps to the answer for `s[i:]` against `p[j:]`. |
| 3: `def match(i: int, j: int) -> bool:` | Define the helper that answers one suffix pair. |
| 4: `if (i, j) in memo:` | Check whether this suffix pair was already solved. |
| 5: `return memo[(i, j)]` | Reuse the stored answer. |
| 6: `if j == len(p):` | The whole pattern has been used. |
| 7: `return i == len(s)  # pattern used up: the text must be used up too` | Success only if the whole text has also been used. |
| 8: `first = i < len(s) and p[j] in (s[i], ".")` | Can the current atom match the current character? It cannot when the text is used up. |
| 9: `if j + 1 < len(p) and p[j + 1] == "*":` | Look one position ahead: a star changes how the atom is used. |
| 10: `# skip "x*" entirely, or let it consume one more matching character` | Comment line: names the two star choices. |
| 11: `ans = match(i, j + 2) or (first and match(i + 1, j))` | Try zero uses (skip two pattern positions) first. Otherwise consume one character and keep the star. |
| 12: `else:` | No star follows the atom. |
| 13: `ans = first and match(i + 1, j + 1)` | The atom must match exactly one character, then both positions advance. |
| 14: `memo[(i, j)] = ans` | Store the answer before returning it. |
| 15: `return ans` | Return the answer for `s[i:]` against `p[j:]`. |
| 16: `return match(0, 0)` | Start with the whole text and the whole pattern. |

### Chained stars, c* used zero times

Arguments: `['aab', 'c*a*b']`.

| Step | Next operation or return | `s` | `p` | `call_depth` | `memo` | `i` | `j` | `first` | `ans` | Output |
|---|---|---|---|---|---|---|---|---|---|---|
| 0 | Before line 2: memo = {} | `'aab'` | `'c*a*b'` | `0` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 1 | Before line 3: def match(i: int, j: int) -> bool: | `'aab'` | `'c*a*b'` | `0` | `{}` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 2 | Before line 16: return match(0, 0) | `'aab'` | `'c*a*b'` | `0` | `{}` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 3 | Before line 4: if (i, j) in memo: | `'aab'` | `'c*a*b'` | `1` | `{}` | `0` | `0` | `'-'` | `'-'` | - |
| 4 | Before line 6: if j == len(p): | `'aab'` | `'c*a*b'` | `1` | `{}` | `0` | `0` | `'-'` | `'-'` | - |
| 5 | Before line 8: first = i < len(s) and p[j] in (s[i], ".") | `'aab'` | `'c*a*b'` | `1` | `{}` | `0` | `0` | `'-'` | `'-'` | - |
| 6 | Before line 9: if j + 1 < len(p) and p[j + 1] == "*": | `'aab'` | `'c*a*b'` | `1` | `{}` | `0` | `0` | `False` | `'-'` | - |
| 7 | Before line 11: ans = match(i, j + 2) or (first and match(i + 1, j)) | `'aab'` | `'c*a*b'` | `1` | `{}` | `0` | `0` | `False` | `'-'` | - |
| 8 | Before line 4: if (i, j) in memo: | `'aab'` | `'c*a*b'` | `2` | `{}` | `0` | `2` | `'-'` | `'-'` | - |
| 9 | Before line 6: if j == len(p): | `'aab'` | `'c*a*b'` | `2` | `{}` | `0` | `2` | `'-'` | `'-'` | - |
| 10 | Before line 8: first = i < len(s) and p[j] in (s[i], ".") | `'aab'` | `'c*a*b'` | `2` | `{}` | `0` | `2` | `'-'` | `'-'` | - |
| 11 | Before line 9: if j + 1 < len(p) and p[j + 1] == "*": | `'aab'` | `'c*a*b'` | `2` | `{}` | `0` | `2` | `True` | `'-'` | - |
| 12 | Before line 11: ans = match(i, j + 2) or (first and match(i + 1, j)) | `'aab'` | `'c*a*b'` | `2` | `{}` | `0` | `2` | `True` | `'-'` | - |
| 13 | Before line 4: if (i, j) in memo: | `'aab'` | `'c*a*b'` | `3` | `{}` | `0` | `4` | `'-'` | `'-'` | - |
| 14 | Before line 6: if j == len(p): | `'aab'` | `'c*a*b'` | `3` | `{}` | `0` | `4` | `'-'` | `'-'` | - |
| 15 | Before line 8: first = i < len(s) and p[j] in (s[i], ".") | `'aab'` | `'c*a*b'` | `3` | `{}` | `0` | `4` | `'-'` | `'-'` | - |
| 16 | Before line 9: if j + 1 < len(p) and p[j + 1] == "*": | `'aab'` | `'c*a*b'` | `3` | `{}` | `0` | `4` | `False` | `'-'` | - |
| 17 | Before line 13: ans = first and match(i + 1, j + 1) | `'aab'` | `'c*a*b'` | `3` | `{}` | `0` | `4` | `False` | `'-'` | - |
| 18 | Before line 14: memo[(i, j)] = ans | `'aab'` | `'c*a*b'` | `3` | `{}` | `0` | `4` | `False` | `False` | - |
| 19 | Before line 15: return ans | `'aab'` | `'c*a*b'` | `3` | `{'(0, 4)': False}` | `0` | `4` | `False` | `False` | - |
| 20 | Return False. | `'aab'` | `'c*a*b'` | `3` | `{'(0, 4)': False}` | `0` | `4` | `False` | `False` | - |
| 21 | Before line 4: if (i, j) in memo: | `'aab'` | `'c*a*b'` | `3` | `{'(0, 4)': False}` | `1` | `2` | `'-'` | `'-'` | - |
| 22 | Before line 6: if j == len(p): | `'aab'` | `'c*a*b'` | `3` | `{'(0, 4)': False}` | `1` | `2` | `'-'` | `'-'` | - |
| 23 | Before line 8: first = i < len(s) and p[j] in (s[i], ".") | `'aab'` | `'c*a*b'` | `3` | `{'(0, 4)': False}` | `1` | `2` | `'-'` | `'-'` | - |
| 24 | Before line 9: if j + 1 < len(p) and p[j + 1] == "*": | `'aab'` | `'c*a*b'` | `3` | `{'(0, 4)': False}` | `1` | `2` | `True` | `'-'` | - |
| 25 | Before line 11: ans = match(i, j + 2) or (first and match(i + 1, j)) | `'aab'` | `'c*a*b'` | `3` | `{'(0, 4)': False}` | `1` | `2` | `True` | `'-'` | - |
| 26 | Before line 4: if (i, j) in memo: | `'aab'` | `'c*a*b'` | `4` | `{'(0, 4)': False}` | `1` | `4` | `'-'` | `'-'` | - |
| 27 | Before line 6: if j == len(p): | `'aab'` | `'c*a*b'` | `4` | `{'(0, 4)': False}` | `1` | `4` | `'-'` | `'-'` | - |
| 28 | Before line 8: first = i < len(s) and p[j] in (s[i], ".") | `'aab'` | `'c*a*b'` | `4` | `{'(0, 4)': False}` | `1` | `4` | `'-'` | `'-'` | - |
| 29 | Before line 9: if j + 1 < len(p) and p[j + 1] == "*": | `'aab'` | `'c*a*b'` | `4` | `{'(0, 4)': False}` | `1` | `4` | `False` | `'-'` | - |
| 30 | Before line 13: ans = first and match(i + 1, j + 1) | `'aab'` | `'c*a*b'` | `4` | `{'(0, 4)': False}` | `1` | `4` | `False` | `'-'` | - |
| 31 | Before line 14: memo[(i, j)] = ans | `'aab'` | `'c*a*b'` | `4` | `{'(0, 4)': False}` | `1` | `4` | `False` | `False` | - |
| 32 | Before line 15: return ans | `'aab'` | `'c*a*b'` | `4` | `{'(0, 4)': False, '(1, 4)': False}` | `1` | `4` | `False` | `False` | - |
| 33 | Return False. | `'aab'` | `'c*a*b'` | `4` | `{'(0, 4)': False, '(1, 4)': False}` | `1` | `4` | `False` | `False` | - |
| 34 | Before line 4: if (i, j) in memo: | `'aab'` | `'c*a*b'` | `4` | `{'(0, 4)': False, '(1, 4)': False}` | `2` | `2` | `'-'` | `'-'` | - |
| 35 | Before line 6: if j == len(p): | `'aab'` | `'c*a*b'` | `4` | `{'(0, 4)': False, '(1, 4)': False}` | `2` | `2` | `'-'` | `'-'` | - |
| 36 | Before line 8: first = i < len(s) and p[j] in (s[i], ".") | `'aab'` | `'c*a*b'` | `4` | `{'(0, 4)': False, '(1, 4)': False}` | `2` | `2` | `'-'` | `'-'` | - |
| 37 | Before line 9: if j + 1 < len(p) and p[j + 1] == "*": | `'aab'` | `'c*a*b'` | `4` | `{'(0, 4)': False, '(1, 4)': False}` | `2` | `2` | `False` | `'-'` | - |
| 38 | Before line 11: ans = match(i, j + 2) or (first and match(i + 1, j)) | `'aab'` | `'c*a*b'` | `4` | `{'(0, 4)': False, '(1, 4)': False}` | `2` | `2` | `False` | `'-'` | - |
| 39 | Before line 4: if (i, j) in memo: | `'aab'` | `'c*a*b'` | `5` | `{'(0, 4)': False, '(1, 4)': False}` | `2` | `4` | `'-'` | `'-'` | - |
| 40 | Before line 6: if j == len(p): | `'aab'` | `'c*a*b'` | `5` | `{'(0, 4)': False, '(1, 4)': False}` | `2` | `4` | `'-'` | `'-'` | - |
| 41 | Before line 8: first = i < len(s) and p[j] in (s[i], ".") | `'aab'` | `'c*a*b'` | `5` | `{'(0, 4)': False, '(1, 4)': False}` | `2` | `4` | `'-'` | `'-'` | - |
| 42 | Before line 9: if j + 1 < len(p) and p[j + 1] == "*": | `'aab'` | `'c*a*b'` | `5` | `{'(0, 4)': False, '(1, 4)': False}` | `2` | `4` | `True` | `'-'` | - |
| 43 | Before line 13: ans = first and match(i + 1, j + 1) | `'aab'` | `'c*a*b'` | `5` | `{'(0, 4)': False, '(1, 4)': False}` | `2` | `4` | `True` | `'-'` | - |
| 44 | Before line 4: if (i, j) in memo: | `'aab'` | `'c*a*b'` | `6` | `{'(0, 4)': False, '(1, 4)': False}` | `3` | `5` | `'-'` | `'-'` | - |
| 45 | Before line 6: if j == len(p): | `'aab'` | `'c*a*b'` | `6` | `{'(0, 4)': False, '(1, 4)': False}` | `3` | `5` | `'-'` | `'-'` | - |
| 46 | Before line 7: return i == len(s) | `'aab'` | `'c*a*b'` | `6` | `{'(0, 4)': False, '(1, 4)': False}` | `3` | `5` | `'-'` | `'-'` | - |
| 47 | Return True. | `'aab'` | `'c*a*b'` | `6` | `{'(0, 4)': False, '(1, 4)': False}` | `3` | `5` | `'-'` | `'-'` | - |
| 48 | Before line 13: ans = first and match(i + 1, j + 1) | `'aab'` | `'c*a*b'` | `5` | `{'(0, 4)': False, '(1, 4)': False}` | `2` | `4` | `True` | `'-'` | - |
| 49 | Before line 14: memo[(i, j)] = ans | `'aab'` | `'c*a*b'` | `5` | `{'(0, 4)': False, '(1, 4)': False}` | `2` | `4` | `True` | `True` | - |
| 50 | Before line 15: return ans | `'aab'` | `'c*a*b'` | `5` | `{'(0, 4)': False, '(1, 4)': False, '(2, 4)': True}` | `2` | `4` | `True` | `True` | - |
| 51 | Return True. | `'aab'` | `'c*a*b'` | `5` | `{'(0, 4)': False, '(1, 4)': False, '(2, 4)': True}` | `2` | `4` | `True` | `True` | - |
| 52 | Before line 14: memo[(i, j)] = ans | `'aab'` | `'c*a*b'` | `4` | `{'(0, 4)': False, '(1, 4)': False, '(2, 4)': True}` | `2` | `2` | `False` | `True` | - |
| 53 | Before line 15: return ans | `'aab'` | `'c*a*b'` | `4` | `{'(0, 4)': False, '(1, 4)': False, '(2, 4)': True, '(2, 2)': True}` | `2` | `2` | `False` | `True` | - |
| 54 | Return True. | `'aab'` | `'c*a*b'` | `4` | `{'(0, 4)': False, '(1, 4)': False, '(2, 4)': True, '(2, 2)': True}` | `2` | `2` | `False` | `True` | - |
| 55 | Before line 11: ans = match(i, j + 2) or (first and match(i + 1, j)) | `'aab'` | `'c*a*b'` | `3` | `{'(0, 4)': False, '(1, 4)': False, '(2, 4)': True, '(2, 2)': True}` | `1` | `2` | `True` | `'-'` | - |
| 56 | Before line 14: memo[(i, j)] = ans | `'aab'` | `'c*a*b'` | `3` | `{'(0, 4)': False, '(1, 4)': False, '(2, 4)': True, '(2, 2)': True}` | `1` | `2` | `True` | `True` | - |
| 57 | Before line 15: return ans | `'aab'` | `'c*a*b'` | `3` | `{'(0, 4)': False, '(1, 4)': False, '(2, 4)': True, '(2, 2)': True, '(1, 2)': True}` | `1` | `2` | `True` | `True` | - |
| 58 | Return True. | `'aab'` | `'c*a*b'` | `3` | `{'(0, 4)': False, '(1, 4)': False, '(2, 4)': True, '(2, 2)': True, '(1, 2)': True}` | `1` | `2` | `True` | `True` | - |
| 59 | Before line 11: ans = match(i, j + 2) or (first and match(i + 1, j)) | `'aab'` | `'c*a*b'` | `2` | `{'(0, 4)': False, '(1, 4)': False, '(2, 4)': True, '(2, 2)': True, '(1, 2)': True}` | `0` | `2` | `True` | `'-'` | - |
| 60 | Before line 14: memo[(i, j)] = ans | `'aab'` | `'c*a*b'` | `2` | `{'(0, 4)': False, '(1, 4)': False, '(2, 4)': True, '(2, 2)': True, '(1, 2)': True}` | `0` | `2` | `True` | `True` | - |
| 61 | Before line 15: return ans | `'aab'` | `'c*a*b'` | `2` | `{'(0, 4)': False, '(1, 4)': False, '(2, 4)': True, '(2, 2)': True, '(1, 2)': True, '(0, 2)': True}` | `0` | `2` | `True` | `True` | - |
| 62 | Return True. | `'aab'` | `'c*a*b'` | `2` | `{'(0, 4)': False, '(1, 4)': False, '(2, 4)': True, '(2, 2)': True, '(1, 2)': True, '(0, 2)': True}` | `0` | `2` | `True` | `True` | - |
| 63 | Before line 14: memo[(i, j)] = ans | `'aab'` | `'c*a*b'` | `1` | `{'(0, 4)': False, '(1, 4)': False, '(2, 4)': True, '(2, 2)': True, '(1, 2)': True, '(0, 2)': True}` | `0` | `0` | `False` | `True` | - |
| 64 | Before line 15: return ans | `'aab'` | `'c*a*b'` | `1` | `{'(0, 4)': False, '(1, 4)': False, '(2, 4)': True, '(2, 2)': True, '(1, 2)': True, '(0, 2)': True, '(0, 0)': True}` | `0` | `0` | `False` | `True` | - |
| 65 | Return True. | `'aab'` | `'c*a*b'` | `1` | `{'(0, 4)': False, '(1, 4)': False, '(2, 4)': True, '(2, 2)': True, '(1, 2)': True, '(0, 2)': True, '(0, 0)': True}` | `0` | `0` | `False` | `True` | - |
| 66 | Return True. | `'aab'` | `'c*a*b'` | `0` | `{'(0, 4)': False, '(1, 4)': False, '(2, 4)': True, '(2, 2)': True, '(1, 2)': True, '(0, 2)': True, '(0, 0)': True}` | `'-'` | `'-'` | `'-'` | `'-'` | `True` |

The outer call returns `True`, matching the notebook case. Time O(mn); auxiliary space O(mn) memo plus an O(m + n) call stack, for text length m and pattern length n.

### Reject a partial match

Arguments: `['aa', 'a']`.

| Step | Next operation or return | `s` | `p` | `call_depth` | `memo` | `i` | `j` | `first` | `ans` | Output |
|---|---|---|---|---|---|---|---|---|---|---|
| 0 | Before line 2: memo = {} | `'aa'` | `'a'` | `0` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 1 | Before line 3: def match(i: int, j: int) -> bool: | `'aa'` | `'a'` | `0` | `{}` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 2 | Before line 16: return match(0, 0) | `'aa'` | `'a'` | `0` | `{}` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 3 | Before line 4: if (i, j) in memo: | `'aa'` | `'a'` | `1` | `{}` | `0` | `0` | `'-'` | `'-'` | - |
| 4 | Before line 6: if j == len(p): | `'aa'` | `'a'` | `1` | `{}` | `0` | `0` | `'-'` | `'-'` | - |
| 5 | Before line 8: first = i < len(s) and p[j] in (s[i], ".") | `'aa'` | `'a'` | `1` | `{}` | `0` | `0` | `'-'` | `'-'` | - |
| 6 | Before line 9: if j + 1 < len(p) and p[j + 1] == "*": | `'aa'` | `'a'` | `1` | `{}` | `0` | `0` | `True` | `'-'` | - |
| 7 | Before line 13: ans = first and match(i + 1, j + 1) | `'aa'` | `'a'` | `1` | `{}` | `0` | `0` | `True` | `'-'` | - |
| 8 | Before line 4: if (i, j) in memo: | `'aa'` | `'a'` | `2` | `{}` | `1` | `1` | `'-'` | `'-'` | - |
| 9 | Before line 6: if j == len(p): | `'aa'` | `'a'` | `2` | `{}` | `1` | `1` | `'-'` | `'-'` | - |
| 10 | Before line 7: return i == len(s) | `'aa'` | `'a'` | `2` | `{}` | `1` | `1` | `'-'` | `'-'` | - |
| 11 | Return False. | `'aa'` | `'a'` | `2` | `{}` | `1` | `1` | `'-'` | `'-'` | - |
| 12 | Before line 13: ans = first and match(i + 1, j + 1) | `'aa'` | `'a'` | `1` | `{}` | `0` | `0` | `True` | `'-'` | - |
| 13 | Before line 14: memo[(i, j)] = ans | `'aa'` | `'a'` | `1` | `{}` | `0` | `0` | `True` | `False` | - |
| 14 | Before line 15: return ans | `'aa'` | `'a'` | `1` | `{'(0, 0)': False}` | `0` | `0` | `True` | `False` | - |
| 15 | Return False. | `'aa'` | `'a'` | `1` | `{'(0, 0)': False}` | `0` | `0` | `True` | `False` | - |
| 16 | Return False. | `'aa'` | `'a'` | `0` | `{'(0, 0)': False}` | `'-'` | `'-'` | `'-'` | `'-'` | `False` |

The outer call returns `False`, matching the notebook case. Time O(mn); auxiliary space O(mn) memo plus an O(m + n) call stack, for text length m and pattern length n.

### Mental model

- match(i, j) is True exactly when s[i:] fully matches p[j:].
- Two-string DP: `dp[i][j]` says whether the text prefix `s[:i]` matches the pattern prefix `p[:j]`.
- Trap: a full match is required. `"aa"` against `"a"` is False even though the prefix matches.

## Bottom-up prefix table

Fill a table where each cell says whether a text prefix matches a pattern prefix.

```python
def is_match_table(s: str, p: str) -> bool:
    m, n = len(s), len(p)
    dp = [[False] * (n + 1) for _ in range(m + 1)]
    dp[0][0] = True  # empty text matches empty pattern
    for c in range(2, n + 1):
        if p[c - 1] == "*":
            dp[0][c] = dp[0][c - 2]  # "x*" may match nothing
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if p[j - 1] == "*":
                zero = dp[i][j - 2]  # use "x*" zero times
                more = p[j - 2] in (s[i - 1], ".") and dp[i - 1][j]  # x* eats s[i-1]
                dp[i][j] = zero or more
            else:
                dp[i][j] = p[j - 1] in (s[i - 1], ".") and dp[i - 1][j - 1]
    return dp[m][n]
```

| Line / code | What it does |
|---|---|
| 1: `def is_match_table(s: str, p: str) -> bool:` | Define the function with the same inputs as the memo version. |
| 2: `m, n = len(s), len(p)` | Store both lengths. Prefixes can be empty, so the table needs one extra row and column. |
| 3: `dp = [[False] * (n + 1) for _ in range(m + 1)]` | Create the table with every cell False. |
| 4: `dp[0][0] = True  # empty text matches empty pattern` | The empty text matches the empty pattern. |
| 5: `for c in range(2, n + 1):` | Fill row 0 from column 2: only a star can match empty text. |
| 6: `if p[c - 1] == "*":` | Check whether this pattern prefix ends with a star. |
| 7: `dp[0][c] = dp[0][c - 2]  # "x*" may match nothing` | Drop the starred atom: the empty text matches if the shorter prefix did. |
| 8: `for i in range(1, m + 1):` | Visit each text prefix that ends at a real character. |
| 9: `for j in range(1, n + 1):` | Visit each pattern prefix, left to right. |
| 10: `if p[j - 1] == "*":` | Does the pattern prefix end with a star? |
| 11: `zero = dp[i][j - 2]  # use "x*" zero times` | Zero uses: ignore the atom and its star, two columns left. |
| 12: `more = p[j - 2] in (s[i - 1], ".") and dp[i - 1][j]  # x* eats s[i-1]` | One more use: the atom must match `s[i - 1]` and the row above must already match with the star still available. |
| 13: `dp[i][j] = zero or more` | Either choice is enough. |
| 14: `else:` | The prefix ends with a letter or dot. |
| 15: `dp[i][j] = p[j - 1] in (s[i - 1], ".") and dp[i - 1][j - 1]` | It must match `s[i - 1]`, and the prefixes before both characters must match. |
| 16: `return dp[m][n]` | The bottom-right cell covers the whole text and the whole pattern. |

### Chained stars, c* used zero times

Arguments: `['aab', 'c*a*b']`.

| Step | Next operation or return | `s` | `p` | `call_depth` | `m` | `n` | `_` | `dp` | `c` | `i` | `j` | `zero` | `more` | Output |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 0 | Before line 2: m, n = len(s), len(p) | `'aab'` | `'c*a*b'` | `0` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 1 | Before line 3: dp = [[False] * (n + 1) for _ in range(m + 1)] | `'aab'` | `'c*a*b'` | `0` | `3` | `5` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 2 | Before line 3: dp = [[False] * (n + 1) for _ in range(m + 1)] | `'aab'` | `'c*a*b'` | `0` | `3` | `5` | `0` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 3 | Before line 3: dp = [[False] * (n + 1) for _ in range(m + 1)] | `'aab'` | `'c*a*b'` | `0` | `3` | `5` | `1` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 4 | Before line 3: dp = [[False] * (n + 1) for _ in range(m + 1)] | `'aab'` | `'c*a*b'` | `0` | `3` | `5` | `2` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 5 | Before line 3: dp = [[False] * (n + 1) for _ in range(m + 1)] | `'aab'` | `'c*a*b'` | `0` | `3` | `5` | `3` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 6 | Before line 4: dp[0][0] = True | `'aab'` | `'c*a*b'` | `0` | `3` | `5` | `'-'` | `[[False, False, False, False, False, False], [False, False, False, False, False, False], [False, False, False, False, False, False], [False, False, False, False, False, False]]` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 7 | Before line 5: for c in range(2, n + 1): | `'aab'` | `'c*a*b'` | `0` | `3` | `5` | `'-'` | `[[True, False, False, False, False, False], [False, False, False, False, False, False], [False, False, False, False, False, False], [False, False, False, False, False, False]]` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 8 | Before line 6: if p[c - 1] == "*": | `'aab'` | `'c*a*b'` | `0` | `3` | `5` | `'-'` | `[[True, False, False, False, False, False], [False, False, False, False, False, False], [False, False, False, False, False, False], [False, False, False, False, False, False]]` | `2` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 9 | Before line 7: dp[0][c] = dp[0][c - 2] | `'aab'` | `'c*a*b'` | `0` | `3` | `5` | `'-'` | `[[True, False, False, False, False, False], [False, False, False, False, False, False], [False, False, False, False, False, False], [False, False, False, False, False, False]]` | `2` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 10 | Before line 5: for c in range(2, n + 1): | `'aab'` | `'c*a*b'` | `0` | `3` | `5` | `'-'` | `[[True, False, True, False, False, False], [False, False, False, False, False, False], [False, False, False, False, False, False], [False, False, False, False, False, False]]` | `2` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 11 | Before line 6: if p[c - 1] == "*": | `'aab'` | `'c*a*b'` | `0` | `3` | `5` | `'-'` | `[[True, False, True, False, False, False], [False, False, False, False, False, False], [False, False, False, False, False, False], [False, False, False, False, False, False]]` | `3` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 12 | Before line 5: for c in range(2, n + 1): | `'aab'` | `'c*a*b'` | `0` | `3` | `5` | `'-'` | `[[True, False, True, False, False, False], [False, False, False, False, False, False], [False, False, False, False, False, False], [False, False, False, False, False, False]]` | `3` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 13 | Before line 6: if p[c - 1] == "*": | `'aab'` | `'c*a*b'` | `0` | `3` | `5` | `'-'` | `[[True, False, True, False, False, False], [False, False, False, False, False, False], [False, False, False, False, False, False], [False, False, False, False, False, False]]` | `4` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 14 | Before line 7: dp[0][c] = dp[0][c - 2] | `'aab'` | `'c*a*b'` | `0` | `3` | `5` | `'-'` | `[[True, False, True, False, False, False], [False, False, False, False, False, False], [False, False, False, False, False, False], [False, False, False, False, False, False]]` | `4` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 15 | Before line 5: for c in range(2, n + 1): | `'aab'` | `'c*a*b'` | `0` | `3` | `5` | `'-'` | `[[True, False, True, False, True, False], [False, False, False, False, False, False], [False, False, False, False, False, False], [False, False, False, False, False, False]]` | `4` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 16 | Before line 6: if p[c - 1] == "*": | `'aab'` | `'c*a*b'` | `0` | `3` | `5` | `'-'` | `[[True, False, True, False, True, False], [False, False, False, False, False, False], [False, False, False, False, False, False], [False, False, False, False, False, False]]` | `5` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 17 | Before line 5: for c in range(2, n + 1): | `'aab'` | `'c*a*b'` | `0` | `3` | `5` | `'-'` | `[[True, False, True, False, True, False], [False, False, False, False, False, False], [False, False, False, False, False, False], [False, False, False, False, False, False]]` | `5` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 18 | Before line 8: for i in range(1, m + 1): | `'aab'` | `'c*a*b'` | `0` | `3` | `5` | `'-'` | `[[True, False, True, False, True, False], [False, False, False, False, False, False], [False, False, False, False, False, False], [False, False, False, False, False, False]]` | `5` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 19 | Before line 9: for j in range(1, n + 1): | `'aab'` | `'c*a*b'` | `0` | `3` | `5` | `'-'` | `[[True, False, True, False, True, False], [False, False, False, False, False, False], [False, False, False, False, False, False], [False, False, False, False, False, False]]` | `5` | `1` | `'-'` | `'-'` | `'-'` | - |
| 20 | Before line 10: if p[j - 1] == "*": | `'aab'` | `'c*a*b'` | `0` | `3` | `5` | `'-'` | `[[True, False, True, False, True, False], [False, False, False, False, False, False], [False, False, False, False, False, False], [False, False, False, False, False, False]]` | `5` | `1` | `1` | `'-'` | `'-'` | - |
| 21 | Before line 15: dp[i][j] = p[j - 1] in (s[i - 1], ".") and dp[i - 1][j - 1] | `'aab'` | `'c*a*b'` | `0` | `3` | `5` | `'-'` | `[[True, False, True, False, True, False], [False, False, False, False, False, False], [False, False, False, False, False, False], [False, False, False, False, False, False]]` | `5` | `1` | `1` | `'-'` | `'-'` | - |
| 22 | Before line 9: for j in range(1, n + 1): | `'aab'` | `'c*a*b'` | `0` | `3` | `5` | `'-'` | `[[True, False, True, False, True, False], [False, False, False, False, False, False], [False, False, False, False, False, False], [False, False, False, False, False, False]]` | `5` | `1` | `1` | `'-'` | `'-'` | - |
| 23 | Before line 10: if p[j - 1] == "*": | `'aab'` | `'c*a*b'` | `0` | `3` | `5` | `'-'` | `[[True, False, True, False, True, False], [False, False, False, False, False, False], [False, False, False, False, False, False], [False, False, False, False, False, False]]` | `5` | `1` | `2` | `'-'` | `'-'` | - |
| 24 | Before line 11: zero = dp[i][j - 2] | `'aab'` | `'c*a*b'` | `0` | `3` | `5` | `'-'` | `[[True, False, True, False, True, False], [False, False, False, False, False, False], [False, False, False, False, False, False], [False, False, False, False, False, False]]` | `5` | `1` | `2` | `'-'` | `'-'` | - |
| 25 | Before line 12: more = p[j - 2] in (s[i - 1], ".") and dp[i - 1][j] | `'aab'` | `'c*a*b'` | `0` | `3` | `5` | `'-'` | `[[True, False, True, False, True, False], [False, False, False, False, False, False], [False, False, False, False, False, False], [False, False, False, False, False, False]]` | `5` | `1` | `2` | `False` | `'-'` | - |
| 26 | Before line 13: dp[i][j] = zero or more | `'aab'` | `'c*a*b'` | `0` | `3` | `5` | `'-'` | `[[True, False, True, False, True, False], [False, False, False, False, False, False], [False, False, False, False, False, False], [False, False, False, False, False, False]]` | `5` | `1` | `2` | `False` | `False` | - |
| 27 | Before line 9: for j in range(1, n + 1): | `'aab'` | `'c*a*b'` | `0` | `3` | `5` | `'-'` | `[[True, False, True, False, True, False], [False, False, False, False, False, False], [False, False, False, False, False, False], [False, False, False, False, False, False]]` | `5` | `1` | `2` | `False` | `False` | - |
| 28 | Before line 10: if p[j - 1] == "*": | `'aab'` | `'c*a*b'` | `0` | `3` | `5` | `'-'` | `[[True, False, True, False, True, False], [False, False, False, False, False, False], [False, False, False, False, False, False], [False, False, False, False, False, False]]` | `5` | `1` | `3` | `False` | `False` | - |
| 29 | Before line 15: dp[i][j] = p[j - 1] in (s[i - 1], ".") and dp[i - 1][j - 1] | `'aab'` | `'c*a*b'` | `0` | `3` | `5` | `'-'` | `[[True, False, True, False, True, False], [False, False, False, False, False, False], [False, False, False, False, False, False], [False, False, False, False, False, False]]` | `5` | `1` | `3` | `False` | `False` | - |
| 30 | Before line 9: for j in range(1, n + 1): | `'aab'` | `'c*a*b'` | `0` | `3` | `5` | `'-'` | `[[True, False, True, False, True, False], [False, False, False, True, False, False], [False, False, False, False, False, False], [False, False, False, False, False, False]]` | `5` | `1` | `3` | `False` | `False` | - |
| 31 | Before line 10: if p[j - 1] == "*": | `'aab'` | `'c*a*b'` | `0` | `3` | `5` | `'-'` | `[[True, False, True, False, True, False], [False, False, False, True, False, False], [False, False, False, False, False, False], [False, False, False, False, False, False]]` | `5` | `1` | `4` | `False` | `False` | - |
| 32 | Before line 11: zero = dp[i][j - 2] | `'aab'` | `'c*a*b'` | `0` | `3` | `5` | `'-'` | `[[True, False, True, False, True, False], [False, False, False, True, False, False], [False, False, False, False, False, False], [False, False, False, False, False, False]]` | `5` | `1` | `4` | `False` | `False` | - |
| 33 | Before line 12: more = p[j - 2] in (s[i - 1], ".") and dp[i - 1][j] | `'aab'` | `'c*a*b'` | `0` | `3` | `5` | `'-'` | `[[True, False, True, False, True, False], [False, False, False, True, False, False], [False, False, False, False, False, False], [False, False, False, False, False, False]]` | `5` | `1` | `4` | `False` | `False` | - |
| 34 | Before line 13: dp[i][j] = zero or more | `'aab'` | `'c*a*b'` | `0` | `3` | `5` | `'-'` | `[[True, False, True, False, True, False], [False, False, False, True, False, False], [False, False, False, False, False, False], [False, False, False, False, False, False]]` | `5` | `1` | `4` | `False` | `True` | - |
| 35 | Before line 9: for j in range(1, n + 1): | `'aab'` | `'c*a*b'` | `0` | `3` | `5` | `'-'` | `[[True, False, True, False, True, False], [False, False, False, True, True, False], [False, False, False, False, False, False], [False, False, False, False, False, False]]` | `5` | `1` | `4` | `False` | `True` | - |
| 36 | Before line 10: if p[j - 1] == "*": | `'aab'` | `'c*a*b'` | `0` | `3` | `5` | `'-'` | `[[True, False, True, False, True, False], [False, False, False, True, True, False], [False, False, False, False, False, False], [False, False, False, False, False, False]]` | `5` | `1` | `5` | `False` | `True` | - |
| 37 | Before line 15: dp[i][j] = p[j - 1] in (s[i - 1], ".") and dp[i - 1][j - 1] | `'aab'` | `'c*a*b'` | `0` | `3` | `5` | `'-'` | `[[True, False, True, False, True, False], [False, False, False, True, True, False], [False, False, False, False, False, False], [False, False, False, False, False, False]]` | `5` | `1` | `5` | `False` | `True` | - |
| 38 | Before line 9: for j in range(1, n + 1): | `'aab'` | `'c*a*b'` | `0` | `3` | `5` | `'-'` | `[[True, False, True, False, True, False], [False, False, False, True, True, False], [False, False, False, False, False, False], [False, False, False, False, False, False]]` | `5` | `1` | `5` | `False` | `True` | - |
| 39 | Before line 8: for i in range(1, m + 1): | `'aab'` | `'c*a*b'` | `0` | `3` | `5` | `'-'` | `[[True, False, True, False, True, False], [False, False, False, True, True, False], [False, False, False, False, False, False], [False, False, False, False, False, False]]` | `5` | `1` | `5` | `False` | `True` | - |
| 40 | Before line 9: for j in range(1, n + 1): | `'aab'` | `'c*a*b'` | `0` | `3` | `5` | `'-'` | `[[True, False, True, False, True, False], [False, False, False, True, True, False], [False, False, False, False, False, False], [False, False, False, False, False, False]]` | `5` | `2` | `5` | `False` | `True` | - |
| 41 | Before line 10: if p[j - 1] == "*": | `'aab'` | `'c*a*b'` | `0` | `3` | `5` | `'-'` | `[[True, False, True, False, True, False], [False, False, False, True, True, False], [False, False, False, False, False, False], [False, False, False, False, False, False]]` | `5` | `2` | `1` | `False` | `True` | - |
| 42 | Before line 15: dp[i][j] = p[j - 1] in (s[i - 1], ".") and dp[i - 1][j - 1] | `'aab'` | `'c*a*b'` | `0` | `3` | `5` | `'-'` | `[[True, False, True, False, True, False], [False, False, False, True, True, False], [False, False, False, False, False, False], [False, False, False, False, False, False]]` | `5` | `2` | `1` | `False` | `True` | - |
| 43 | Before line 9: for j in range(1, n + 1): | `'aab'` | `'c*a*b'` | `0` | `3` | `5` | `'-'` | `[[True, False, True, False, True, False], [False, False, False, True, True, False], [False, False, False, False, False, False], [False, False, False, False, False, False]]` | `5` | `2` | `1` | `False` | `True` | - |
| 44 | Before line 10: if p[j - 1] == "*": | `'aab'` | `'c*a*b'` | `0` | `3` | `5` | `'-'` | `[[True, False, True, False, True, False], [False, False, False, True, True, False], [False, False, False, False, False, False], [False, False, False, False, False, False]]` | `5` | `2` | `2` | `False` | `True` | - |
| 45 | Before line 11: zero = dp[i][j - 2] | `'aab'` | `'c*a*b'` | `0` | `3` | `5` | `'-'` | `[[True, False, True, False, True, False], [False, False, False, True, True, False], [False, False, False, False, False, False], [False, False, False, False, False, False]]` | `5` | `2` | `2` | `False` | `True` | - |
| 46 | Before line 12: more = p[j - 2] in (s[i - 1], ".") and dp[i - 1][j] | `'aab'` | `'c*a*b'` | `0` | `3` | `5` | `'-'` | `[[True, False, True, False, True, False], [False, False, False, True, True, False], [False, False, False, False, False, False], [False, False, False, False, False, False]]` | `5` | `2` | `2` | `False` | `True` | - |
| 47 | Before line 13: dp[i][j] = zero or more | `'aab'` | `'c*a*b'` | `0` | `3` | `5` | `'-'` | `[[True, False, True, False, True, False], [False, False, False, True, True, False], [False, False, False, False, False, False], [False, False, False, False, False, False]]` | `5` | `2` | `2` | `False` | `False` | - |
| 48 | Before line 9: for j in range(1, n + 1): | `'aab'` | `'c*a*b'` | `0` | `3` | `5` | `'-'` | `[[True, False, True, False, True, False], [False, False, False, True, True, False], [False, False, False, False, False, False], [False, False, False, False, False, False]]` | `5` | `2` | `2` | `False` | `False` | - |
| 49 | Before line 10: if p[j - 1] == "*": | `'aab'` | `'c*a*b'` | `0` | `3` | `5` | `'-'` | `[[True, False, True, False, True, False], [False, False, False, True, True, False], [False, False, False, False, False, False], [False, False, False, False, False, False]]` | `5` | `2` | `3` | `False` | `False` | - |
| 50 | Before line 15: dp[i][j] = p[j - 1] in (s[i - 1], ".") and dp[i - 1][j - 1] | `'aab'` | `'c*a*b'` | `0` | `3` | `5` | `'-'` | `[[True, False, True, False, True, False], [False, False, False, True, True, False], [False, False, False, False, False, False], [False, False, False, False, False, False]]` | `5` | `2` | `3` | `False` | `False` | - |
| 51 | Before line 9: for j in range(1, n + 1): | `'aab'` | `'c*a*b'` | `0` | `3` | `5` | `'-'` | `[[True, False, True, False, True, False], [False, False, False, True, True, False], [False, False, False, False, False, False], [False, False, False, False, False, False]]` | `5` | `2` | `3` | `False` | `False` | - |
| 52 | Before line 10: if p[j - 1] == "*": | `'aab'` | `'c*a*b'` | `0` | `3` | `5` | `'-'` | `[[True, False, True, False, True, False], [False, False, False, True, True, False], [False, False, False, False, False, False], [False, False, False, False, False, False]]` | `5` | `2` | `4` | `False` | `False` | - |
| 53 | Before line 11: zero = dp[i][j - 2] | `'aab'` | `'c*a*b'` | `0` | `3` | `5` | `'-'` | `[[True, False, True, False, True, False], [False, False, False, True, True, False], [False, False, False, False, False, False], [False, False, False, False, False, False]]` | `5` | `2` | `4` | `False` | `False` | - |
| 54 | Before line 12: more = p[j - 2] in (s[i - 1], ".") and dp[i - 1][j] | `'aab'` | `'c*a*b'` | `0` | `3` | `5` | `'-'` | `[[True, False, True, False, True, False], [False, False, False, True, True, False], [False, False, False, False, False, False], [False, False, False, False, False, False]]` | `5` | `2` | `4` | `False` | `False` | - |
| 55 | Before line 13: dp[i][j] = zero or more | `'aab'` | `'c*a*b'` | `0` | `3` | `5` | `'-'` | `[[True, False, True, False, True, False], [False, False, False, True, True, False], [False, False, False, False, False, False], [False, False, False, False, False, False]]` | `5` | `2` | `4` | `False` | `True` | - |
| 56 | Before line 9: for j in range(1, n + 1): | `'aab'` | `'c*a*b'` | `0` | `3` | `5` | `'-'` | `[[True, False, True, False, True, False], [False, False, False, True, True, False], [False, False, False, False, True, False], [False, False, False, False, False, False]]` | `5` | `2` | `4` | `False` | `True` | - |
| 57 | Before line 10: if p[j - 1] == "*": | `'aab'` | `'c*a*b'` | `0` | `3` | `5` | `'-'` | `[[True, False, True, False, True, False], [False, False, False, True, True, False], [False, False, False, False, True, False], [False, False, False, False, False, False]]` | `5` | `2` | `5` | `False` | `True` | - |
| 58 | Before line 15: dp[i][j] = p[j - 1] in (s[i - 1], ".") and dp[i - 1][j - 1] | `'aab'` | `'c*a*b'` | `0` | `3` | `5` | `'-'` | `[[True, False, True, False, True, False], [False, False, False, True, True, False], [False, False, False, False, True, False], [False, False, False, False, False, False]]` | `5` | `2` | `5` | `False` | `True` | - |
| 59 | Before line 9: for j in range(1, n + 1): | `'aab'` | `'c*a*b'` | `0` | `3` | `5` | `'-'` | `[[True, False, True, False, True, False], [False, False, False, True, True, False], [False, False, False, False, True, False], [False, False, False, False, False, False]]` | `5` | `2` | `5` | `False` | `True` | - |
| 60 | Before line 8: for i in range(1, m + 1): | `'aab'` | `'c*a*b'` | `0` | `3` | `5` | `'-'` | `[[True, False, True, False, True, False], [False, False, False, True, True, False], [False, False, False, False, True, False], [False, False, False, False, False, False]]` | `5` | `2` | `5` | `False` | `True` | - |
| 61 | Before line 9: for j in range(1, n + 1): | `'aab'` | `'c*a*b'` | `0` | `3` | `5` | `'-'` | `[[True, False, True, False, True, False], [False, False, False, True, True, False], [False, False, False, False, True, False], [False, False, False, False, False, False]]` | `5` | `3` | `5` | `False` | `True` | - |
| 62 | Before line 10: if p[j - 1] == "*": | `'aab'` | `'c*a*b'` | `0` | `3` | `5` | `'-'` | `[[True, False, True, False, True, False], [False, False, False, True, True, False], [False, False, False, False, True, False], [False, False, False, False, False, False]]` | `5` | `3` | `1` | `False` | `True` | - |
| 63 | Before line 15: dp[i][j] = p[j - 1] in (s[i - 1], ".") and dp[i - 1][j - 1] | `'aab'` | `'c*a*b'` | `0` | `3` | `5` | `'-'` | `[[True, False, True, False, True, False], [False, False, False, True, True, False], [False, False, False, False, True, False], [False, False, False, False, False, False]]` | `5` | `3` | `1` | `False` | `True` | - |
| 64 | Before line 9: for j in range(1, n + 1): | `'aab'` | `'c*a*b'` | `0` | `3` | `5` | `'-'` | `[[True, False, True, False, True, False], [False, False, False, True, True, False], [False, False, False, False, True, False], [False, False, False, False, False, False]]` | `5` | `3` | `1` | `False` | `True` | - |
| 65 | Before line 10: if p[j - 1] == "*": | `'aab'` | `'c*a*b'` | `0` | `3` | `5` | `'-'` | `[[True, False, True, False, True, False], [False, False, False, True, True, False], [False, False, False, False, True, False], [False, False, False, False, False, False]]` | `5` | `3` | `2` | `False` | `True` | - |
| 66 | Before line 11: zero = dp[i][j - 2] | `'aab'` | `'c*a*b'` | `0` | `3` | `5` | `'-'` | `[[True, False, True, False, True, False], [False, False, False, True, True, False], [False, False, False, False, True, False], [False, False, False, False, False, False]]` | `5` | `3` | `2` | `False` | `True` | - |
| 67 | Before line 12: more = p[j - 2] in (s[i - 1], ".") and dp[i - 1][j] | `'aab'` | `'c*a*b'` | `0` | `3` | `5` | `'-'` | `[[True, False, True, False, True, False], [False, False, False, True, True, False], [False, False, False, False, True, False], [False, False, False, False, False, False]]` | `5` | `3` | `2` | `False` | `True` | - |
| 68 | Before line 13: dp[i][j] = zero or more | `'aab'` | `'c*a*b'` | `0` | `3` | `5` | `'-'` | `[[True, False, True, False, True, False], [False, False, False, True, True, False], [False, False, False, False, True, False], [False, False, False, False, False, False]]` | `5` | `3` | `2` | `False` | `False` | - |
| 69 | Before line 9: for j in range(1, n + 1): | `'aab'` | `'c*a*b'` | `0` | `3` | `5` | `'-'` | `[[True, False, True, False, True, False], [False, False, False, True, True, False], [False, False, False, False, True, False], [False, False, False, False, False, False]]` | `5` | `3` | `2` | `False` | `False` | - |
| 70 | Before line 10: if p[j - 1] == "*": | `'aab'` | `'c*a*b'` | `0` | `3` | `5` | `'-'` | `[[True, False, True, False, True, False], [False, False, False, True, True, False], [False, False, False, False, True, False], [False, False, False, False, False, False]]` | `5` | `3` | `3` | `False` | `False` | - |
| 71 | Before line 15: dp[i][j] = p[j - 1] in (s[i - 1], ".") and dp[i - 1][j - 1] | `'aab'` | `'c*a*b'` | `0` | `3` | `5` | `'-'` | `[[True, False, True, False, True, False], [False, False, False, True, True, False], [False, False, False, False, True, False], [False, False, False, False, False, False]]` | `5` | `3` | `3` | `False` | `False` | - |
| 72 | Before line 9: for j in range(1, n + 1): | `'aab'` | `'c*a*b'` | `0` | `3` | `5` | `'-'` | `[[True, False, True, False, True, False], [False, False, False, True, True, False], [False, False, False, False, True, False], [False, False, False, False, False, False]]` | `5` | `3` | `3` | `False` | `False` | - |
| 73 | Before line 10: if p[j - 1] == "*": | `'aab'` | `'c*a*b'` | `0` | `3` | `5` | `'-'` | `[[True, False, True, False, True, False], [False, False, False, True, True, False], [False, False, False, False, True, False], [False, False, False, False, False, False]]` | `5` | `3` | `4` | `False` | `False` | - |
| 74 | Before line 11: zero = dp[i][j - 2] | `'aab'` | `'c*a*b'` | `0` | `3` | `5` | `'-'` | `[[True, False, True, False, True, False], [False, False, False, True, True, False], [False, False, False, False, True, False], [False, False, False, False, False, False]]` | `5` | `3` | `4` | `False` | `False` | - |
| 75 | Before line 12: more = p[j - 2] in (s[i - 1], ".") and dp[i - 1][j] | `'aab'` | `'c*a*b'` | `0` | `3` | `5` | `'-'` | `[[True, False, True, False, True, False], [False, False, False, True, True, False], [False, False, False, False, True, False], [False, False, False, False, False, False]]` | `5` | `3` | `4` | `False` | `False` | - |
| 76 | Before line 13: dp[i][j] = zero or more | `'aab'` | `'c*a*b'` | `0` | `3` | `5` | `'-'` | `[[True, False, True, False, True, False], [False, False, False, True, True, False], [False, False, False, False, True, False], [False, False, False, False, False, False]]` | `5` | `3` | `4` | `False` | `False` | - |
| 77 | Before line 9: for j in range(1, n + 1): | `'aab'` | `'c*a*b'` | `0` | `3` | `5` | `'-'` | `[[True, False, True, False, True, False], [False, False, False, True, True, False], [False, False, False, False, True, False], [False, False, False, False, False, False]]` | `5` | `3` | `4` | `False` | `False` | - |
| 78 | Before line 10: if p[j - 1] == "*": | `'aab'` | `'c*a*b'` | `0` | `3` | `5` | `'-'` | `[[True, False, True, False, True, False], [False, False, False, True, True, False], [False, False, False, False, True, False], [False, False, False, False, False, False]]` | `5` | `3` | `5` | `False` | `False` | - |
| 79 | Before line 15: dp[i][j] = p[j - 1] in (s[i - 1], ".") and dp[i - 1][j - 1] | `'aab'` | `'c*a*b'` | `0` | `3` | `5` | `'-'` | `[[True, False, True, False, True, False], [False, False, False, True, True, False], [False, False, False, False, True, False], [False, False, False, False, False, False]]` | `5` | `3` | `5` | `False` | `False` | - |
| 80 | Before line 9: for j in range(1, n + 1): | `'aab'` | `'c*a*b'` | `0` | `3` | `5` | `'-'` | `[[True, False, True, False, True, False], [False, False, False, True, True, False], [False, False, False, False, True, False], [False, False, False, False, False, True]]` | `5` | `3` | `5` | `False` | `False` | - |
| 81 | Before line 8: for i in range(1, m + 1): | `'aab'` | `'c*a*b'` | `0` | `3` | `5` | `'-'` | `[[True, False, True, False, True, False], [False, False, False, True, True, False], [False, False, False, False, True, False], [False, False, False, False, False, True]]` | `5` | `3` | `5` | `False` | `False` | - |
| 82 | Before line 16: return dp[m][n] | `'aab'` | `'c*a*b'` | `0` | `3` | `5` | `'-'` | `[[True, False, True, False, True, False], [False, False, False, True, True, False], [False, False, False, False, True, False], [False, False, False, False, False, True]]` | `5` | `3` | `5` | `False` | `False` | - |
| 83 | Return True. | `'aab'` | `'c*a*b'` | `0` | `3` | `5` | `'-'` | `[[True, False, True, False, True, False], [False, False, False, True, True, False], [False, False, False, False, True, False], [False, False, False, False, False, True]]` | `5` | `3` | `5` | `False` | `False` | `True` |

The outer call returns `True`, matching the notebook case. Time O(mn); auxiliary space O(mn).

### Reject a partial match

Arguments: `['aa', 'a']`.

| Step | Next operation or return | `s` | `p` | `call_depth` | `m` | `n` | `_` | `dp` | `i` | `j` | Output |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 0 | Before line 2: m, n = len(s), len(p) | `'aa'` | `'a'` | `0` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 1 | Before line 3: dp = [[False] * (n + 1) for _ in range(m + 1)] | `'aa'` | `'a'` | `0` | `2` | `1` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 2 | Before line 3: dp = [[False] * (n + 1) for _ in range(m + 1)] | `'aa'` | `'a'` | `0` | `2` | `1` | `0` | `'-'` | `'-'` | `'-'` | - |
| 3 | Before line 3: dp = [[False] * (n + 1) for _ in range(m + 1)] | `'aa'` | `'a'` | `0` | `2` | `1` | `1` | `'-'` | `'-'` | `'-'` | - |
| 4 | Before line 3: dp = [[False] * (n + 1) for _ in range(m + 1)] | `'aa'` | `'a'` | `0` | `2` | `1` | `2` | `'-'` | `'-'` | `'-'` | - |
| 5 | Before line 4: dp[0][0] = True | `'aa'` | `'a'` | `0` | `2` | `1` | `'-'` | `[[False, False], [False, False], [False, False]]` | `'-'` | `'-'` | - |
| 6 | Before line 5: for c in range(2, n + 1): | `'aa'` | `'a'` | `0` | `2` | `1` | `'-'` | `[[True, False], [False, False], [False, False]]` | `'-'` | `'-'` | - |
| 7 | Before line 8: for i in range(1, m + 1): | `'aa'` | `'a'` | `0` | `2` | `1` | `'-'` | `[[True, False], [False, False], [False, False]]` | `'-'` | `'-'` | - |
| 8 | Before line 9: for j in range(1, n + 1): | `'aa'` | `'a'` | `0` | `2` | `1` | `'-'` | `[[True, False], [False, False], [False, False]]` | `1` | `'-'` | - |
| 9 | Before line 10: if p[j - 1] == "*": | `'aa'` | `'a'` | `0` | `2` | `1` | `'-'` | `[[True, False], [False, False], [False, False]]` | `1` | `1` | - |
| 10 | Before line 15: dp[i][j] = p[j - 1] in (s[i - 1], ".") and dp[i - 1][j - 1] | `'aa'` | `'a'` | `0` | `2` | `1` | `'-'` | `[[True, False], [False, False], [False, False]]` | `1` | `1` | - |
| 11 | Before line 9: for j in range(1, n + 1): | `'aa'` | `'a'` | `0` | `2` | `1` | `'-'` | `[[True, False], [False, True], [False, False]]` | `1` | `1` | - |
| 12 | Before line 8: for i in range(1, m + 1): | `'aa'` | `'a'` | `0` | `2` | `1` | `'-'` | `[[True, False], [False, True], [False, False]]` | `1` | `1` | - |
| 13 | Before line 9: for j in range(1, n + 1): | `'aa'` | `'a'` | `0` | `2` | `1` | `'-'` | `[[True, False], [False, True], [False, False]]` | `2` | `1` | - |
| 14 | Before line 10: if p[j - 1] == "*": | `'aa'` | `'a'` | `0` | `2` | `1` | `'-'` | `[[True, False], [False, True], [False, False]]` | `2` | `1` | - |
| 15 | Before line 15: dp[i][j] = p[j - 1] in (s[i - 1], ".") and dp[i - 1][j - 1] | `'aa'` | `'a'` | `0` | `2` | `1` | `'-'` | `[[True, False], [False, True], [False, False]]` | `2` | `1` | - |
| 16 | Before line 9: for j in range(1, n + 1): | `'aa'` | `'a'` | `0` | `2` | `1` | `'-'` | `[[True, False], [False, True], [False, False]]` | `2` | `1` | - |
| 17 | Before line 8: for i in range(1, m + 1): | `'aa'` | `'a'` | `0` | `2` | `1` | `'-'` | `[[True, False], [False, True], [False, False]]` | `2` | `1` | - |
| 18 | Before line 16: return dp[m][n] | `'aa'` | `'a'` | `0` | `2` | `1` | `'-'` | `[[True, False], [False, True], [False, False]]` | `2` | `1` | - |
| 19 | Return False. | `'aa'` | `'a'` | `0` | `2` | `1` | `'-'` | `[[True, False], [False, True], [False, False]]` | `2` | `1` | `False` |

The outer call returns `False`, matching the notebook case. Time O(mn); auxiliary space O(mn).

### Mental model

- dp[i][j] is True exactly when s[:i] fully matches p[:j].
- Two-string DP: `dp[i][j]` says whether the text prefix `s[:i]` matches the pattern prefix `p[:j]`.
- Trap: a full match is required. `"aa"` against `"a"` is False even though the prefix matches.
