# Valid Parenthesis String: execution traces

[Notebook](valid_parenthesis_string.ipynb) | [Walkthrough](valid_parenthesis_string.html)

Snapshots record state immediately before the named Python line executes. Return rows record the value returned by that call. Call depth distinguishes nested calls.

```text
s: (*))
possible interpretation: (())
lower/upper track the reachable open counts
```

## Store every reachable balance

Advance all possible open counts and discard negative ones.

```python
def valid_parenthesis_states(s: str) -> bool:
    balances = {0}
    for char in s:
        next_balances = set()
        for balance in balances:
            choices = (1, -1, 0) if char == '*' else ((1,) if char == '(' else (-1,))
            for change in choices:
                if balance + change >= 0:
                    next_balances.add(balance + change)
        balances = next_balances
    return 0 in balances
```

| Line / code | What it does |
|---|---|
| 1: `def valid_parenthesis_states(s: str) -> bool:` | Define the function or nested helper with its named inputs. |
| 2: `balances = {0}` | Update balances as shown. The trace records the values before this update. |
| 3: `for char in s:` | Advance through the states selected by this loop. |
| 4: `next_balances = set()` | Update next_balances as shown. The trace records the values before this update. |
| 5: `for balance in balances:` | Advance through the states selected by this loop. |
| 6: `choices = (1, -1, 0) if char == '*' else ((1,) if char == '(' else (-1,))` | Update choices as shown. The trace records the values before this update. |
| 7: `for change in choices:` | Advance through the states selected by this loop. |
| 8: `if balance + change >= 0:` | Choose the branch using the displayed condition. |
| 9: `next_balances.add(balance + change)` | Update next_balances.add(balance + change) as shown. The trace records the values before this update. |
| 10: `balances = next_balances` | Update balances as shown. The trace records the values before this update. |
| 11: `return 0 in balances` | Return the computed value to this call's caller. |

### Star as opening bracket

Arguments: `['(*))']`.

| Step | Next operation or return | `s` | `call_depth` | `balances` | `char` | `next_balances` | `balance` | `choices` | `change` | Output |
|---|---|---|---|---|---|---|---|---|---|---|
| 0 | Before line 2: balances = {0} | `'(*))'` | `0` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 1 | Before line 3: for char in s: | `'(*))'` | `0` | `[0]` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 2 | Before line 4: next_balances = set() | `'(*))'` | `0` | `[0]` | `'('` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 3 | Before line 5: for balance in balances: | `'(*))'` | `0` | `[0]` | `'('` | `[]` | `'-'` | `'-'` | `'-'` | - |
| 4 | Before line 6: choices = (1, -1, 0) if char == '*' else ((1,) if char == '(' else (-1,)) | `'(*))'` | `0` | `[0]` | `'('` | `[]` | `0` | `'-'` | `'-'` | - |
| 5 | Before line 7: for change in choices: | `'(*))'` | `0` | `[0]` | `'('` | `[]` | `0` | `[1]` | `'-'` | - |
| 6 | Before line 8: if balance + change >= 0: | `'(*))'` | `0` | `[0]` | `'('` | `[]` | `0` | `[1]` | `1` | - |
| 7 | Before line 9: next_balances.add(balance + change) | `'(*))'` | `0` | `[0]` | `'('` | `[]` | `0` | `[1]` | `1` | - |
| 8 | Before line 7: for change in choices: | `'(*))'` | `0` | `[0]` | `'('` | `[1]` | `0` | `[1]` | `1` | - |
| 9 | Before line 5: for balance in balances: | `'(*))'` | `0` | `[0]` | `'('` | `[1]` | `0` | `[1]` | `1` | - |
| 10 | Before line 10: balances = next_balances | `'(*))'` | `0` | `[0]` | `'('` | `[1]` | `0` | `[1]` | `1` | - |
| 11 | Before line 3: for char in s: | `'(*))'` | `0` | `[1]` | `'('` | `[1]` | `0` | `[1]` | `1` | - |
| 12 | Before line 4: next_balances = set() | `'(*))'` | `0` | `[1]` | `'*'` | `[1]` | `0` | `[1]` | `1` | - |
| 13 | Before line 5: for balance in balances: | `'(*))'` | `0` | `[1]` | `'*'` | `[]` | `0` | `[1]` | `1` | - |
| 14 | Before line 6: choices = (1, -1, 0) if char == '*' else ((1,) if char == '(' else (-1,)) | `'(*))'` | `0` | `[1]` | `'*'` | `[]` | `1` | `[1]` | `1` | - |
| 15 | Before line 7: for change in choices: | `'(*))'` | `0` | `[1]` | `'*'` | `[]` | `1` | `[1, -1, 0]` | `1` | - |
| 16 | Before line 8: if balance + change >= 0: | `'(*))'` | `0` | `[1]` | `'*'` | `[]` | `1` | `[1, -1, 0]` | `1` | - |
| 17 | Before line 9: next_balances.add(balance + change) | `'(*))'` | `0` | `[1]` | `'*'` | `[]` | `1` | `[1, -1, 0]` | `1` | - |
| 18 | Before line 7: for change in choices: | `'(*))'` | `0` | `[1]` | `'*'` | `[2]` | `1` | `[1, -1, 0]` | `1` | - |
| 19 | Before line 8: if balance + change >= 0: | `'(*))'` | `0` | `[1]` | `'*'` | `[2]` | `1` | `[1, -1, 0]` | `-1` | - |
| 20 | Before line 9: next_balances.add(balance + change) | `'(*))'` | `0` | `[1]` | `'*'` | `[2]` | `1` | `[1, -1, 0]` | `-1` | - |
| 21 | Before line 7: for change in choices: | `'(*))'` | `0` | `[1]` | `'*'` | `[0, 2]` | `1` | `[1, -1, 0]` | `-1` | - |
| 22 | Before line 8: if balance + change >= 0: | `'(*))'` | `0` | `[1]` | `'*'` | `[0, 2]` | `1` | `[1, -1, 0]` | `0` | - |
| 23 | Before line 9: next_balances.add(balance + change) | `'(*))'` | `0` | `[1]` | `'*'` | `[0, 2]` | `1` | `[1, -1, 0]` | `0` | - |
| 24 | Before line 7: for change in choices: | `'(*))'` | `0` | `[1]` | `'*'` | `[0, 1, 2]` | `1` | `[1, -1, 0]` | `0` | - |
| 25 | Before line 5: for balance in balances: | `'(*))'` | `0` | `[1]` | `'*'` | `[0, 1, 2]` | `1` | `[1, -1, 0]` | `0` | - |
| 26 | Before line 10: balances = next_balances | `'(*))'` | `0` | `[1]` | `'*'` | `[0, 1, 2]` | `1` | `[1, -1, 0]` | `0` | - |
| 27 | Before line 3: for char in s: | `'(*))'` | `0` | `[0, 1, 2]` | `'*'` | `[0, 1, 2]` | `1` | `[1, -1, 0]` | `0` | - |
| 28 | Before line 4: next_balances = set() | `'(*))'` | `0` | `[0, 1, 2]` | `')'` | `[0, 1, 2]` | `1` | `[1, -1, 0]` | `0` | - |
| 29 | Before line 5: for balance in balances: | `'(*))'` | `0` | `[0, 1, 2]` | `')'` | `[]` | `1` | `[1, -1, 0]` | `0` | - |
| 30 | Before line 6: choices = (1, -1, 0) if char == '*' else ((1,) if char == '(' else (-1,)) | `'(*))'` | `0` | `[0, 1, 2]` | `')'` | `[]` | `0` | `[1, -1, 0]` | `0` | - |
| 31 | Before line 7: for change in choices: | `'(*))'` | `0` | `[0, 1, 2]` | `')'` | `[]` | `0` | `[-1]` | `0` | - |
| 32 | Before line 8: if balance + change >= 0: | `'(*))'` | `0` | `[0, 1, 2]` | `')'` | `[]` | `0` | `[-1]` | `-1` | - |
| 33 | Before line 7: for change in choices: | `'(*))'` | `0` | `[0, 1, 2]` | `')'` | `[]` | `0` | `[-1]` | `-1` | - |
| 34 | Before line 5: for balance in balances: | `'(*))'` | `0` | `[0, 1, 2]` | `')'` | `[]` | `0` | `[-1]` | `-1` | - |
| 35 | Before line 6: choices = (1, -1, 0) if char == '*' else ((1,) if char == '(' else (-1,)) | `'(*))'` | `0` | `[0, 1, 2]` | `')'` | `[]` | `1` | `[-1]` | `-1` | - |
| 36 | Before line 7: for change in choices: | `'(*))'` | `0` | `[0, 1, 2]` | `')'` | `[]` | `1` | `[-1]` | `-1` | - |
| 37 | Before line 8: if balance + change >= 0: | `'(*))'` | `0` | `[0, 1, 2]` | `')'` | `[]` | `1` | `[-1]` | `-1` | - |
| 38 | Before line 9: next_balances.add(balance + change) | `'(*))'` | `0` | `[0, 1, 2]` | `')'` | `[]` | `1` | `[-1]` | `-1` | - |
| 39 | Before line 7: for change in choices: | `'(*))'` | `0` | `[0, 1, 2]` | `')'` | `[0]` | `1` | `[-1]` | `-1` | - |
| 40 | Before line 5: for balance in balances: | `'(*))'` | `0` | `[0, 1, 2]` | `')'` | `[0]` | `1` | `[-1]` | `-1` | - |
| 41 | Before line 6: choices = (1, -1, 0) if char == '*' else ((1,) if char == '(' else (-1,)) | `'(*))'` | `0` | `[0, 1, 2]` | `')'` | `[0]` | `2` | `[-1]` | `-1` | - |
| 42 | Before line 7: for change in choices: | `'(*))'` | `0` | `[0, 1, 2]` | `')'` | `[0]` | `2` | `[-1]` | `-1` | - |
| 43 | Before line 8: if balance + change >= 0: | `'(*))'` | `0` | `[0, 1, 2]` | `')'` | `[0]` | `2` | `[-1]` | `-1` | - |
| 44 | Before line 9: next_balances.add(balance + change) | `'(*))'` | `0` | `[0, 1, 2]` | `')'` | `[0]` | `2` | `[-1]` | `-1` | - |
| 45 | Before line 7: for change in choices: | `'(*))'` | `0` | `[0, 1, 2]` | `')'` | `[0, 1]` | `2` | `[-1]` | `-1` | - |
| 46 | Before line 5: for balance in balances: | `'(*))'` | `0` | `[0, 1, 2]` | `')'` | `[0, 1]` | `2` | `[-1]` | `-1` | - |
| 47 | Before line 10: balances = next_balances | `'(*))'` | `0` | `[0, 1, 2]` | `')'` | `[0, 1]` | `2` | `[-1]` | `-1` | - |
| 48 | Before line 3: for char in s: | `'(*))'` | `0` | `[0, 1]` | `')'` | `[0, 1]` | `2` | `[-1]` | `-1` | - |
| 49 | Before line 4: next_balances = set() | `'(*))'` | `0` | `[0, 1]` | `')'` | `[0, 1]` | `2` | `[-1]` | `-1` | - |
| 50 | Before line 5: for balance in balances: | `'(*))'` | `0` | `[0, 1]` | `')'` | `[]` | `2` | `[-1]` | `-1` | - |
| 51 | Before line 6: choices = (1, -1, 0) if char == '*' else ((1,) if char == '(' else (-1,)) | `'(*))'` | `0` | `[0, 1]` | `')'` | `[]` | `0` | `[-1]` | `-1` | - |
| 52 | Before line 7: for change in choices: | `'(*))'` | `0` | `[0, 1]` | `')'` | `[]` | `0` | `[-1]` | `-1` | - |
| 53 | Before line 8: if balance + change >= 0: | `'(*))'` | `0` | `[0, 1]` | `')'` | `[]` | `0` | `[-1]` | `-1` | - |
| 54 | Before line 7: for change in choices: | `'(*))'` | `0` | `[0, 1]` | `')'` | `[]` | `0` | `[-1]` | `-1` | - |
| 55 | Before line 5: for balance in balances: | `'(*))'` | `0` | `[0, 1]` | `')'` | `[]` | `0` | `[-1]` | `-1` | - |
| 56 | Before line 6: choices = (1, -1, 0) if char == '*' else ((1,) if char == '(' else (-1,)) | `'(*))'` | `0` | `[0, 1]` | `')'` | `[]` | `1` | `[-1]` | `-1` | - |
| 57 | Before line 7: for change in choices: | `'(*))'` | `0` | `[0, 1]` | `')'` | `[]` | `1` | `[-1]` | `-1` | - |
| 58 | Before line 8: if balance + change >= 0: | `'(*))'` | `0` | `[0, 1]` | `')'` | `[]` | `1` | `[-1]` | `-1` | - |
| 59 | Before line 9: next_balances.add(balance + change) | `'(*))'` | `0` | `[0, 1]` | `')'` | `[]` | `1` | `[-1]` | `-1` | - |
| 60 | Before line 7: for change in choices: | `'(*))'` | `0` | `[0, 1]` | `')'` | `[0]` | `1` | `[-1]` | `-1` | - |
| 61 | Before line 5: for balance in balances: | `'(*))'` | `0` | `[0, 1]` | `')'` | `[0]` | `1` | `[-1]` | `-1` | - |
| 62 | Before line 10: balances = next_balances | `'(*))'` | `0` | `[0, 1]` | `')'` | `[0]` | `1` | `[-1]` | `-1` | - |
| 63 | Before line 3: for char in s: | `'(*))'` | `0` | `[0]` | `')'` | `[0]` | `1` | `[-1]` | `-1` | - |
| 64 | Before line 11: return 0 in balances | `'(*))'` | `0` | `[0]` | `')'` | `[0]` | `1` | `[-1]` | `-1` | - |
| 65 | Return True. | `'(*))'` | `0` | `[0]` | `')'` | `[0]` | `1` | `[-1]` | `-1` | `True` |

The outer call returns `True`, matching the notebook case. Time O(n²) worst case; auxiliary space O(n).

### Early closing bracket

Arguments: `[')*(']`.

| Step | Next operation or return | `s` | `call_depth` | `balances` | `char` | `next_balances` | `balance` | `choices` | `change` | Output |
|---|---|---|---|---|---|---|---|---|---|---|
| 0 | Before line 2: balances = {0} | `')*('` | `0` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 1 | Before line 3: for char in s: | `')*('` | `0` | `[0]` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 2 | Before line 4: next_balances = set() | `')*('` | `0` | `[0]` | `')'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 3 | Before line 5: for balance in balances: | `')*('` | `0` | `[0]` | `')'` | `[]` | `'-'` | `'-'` | `'-'` | - |
| 4 | Before line 6: choices = (1, -1, 0) if char == '*' else ((1,) if char == '(' else (-1,)) | `')*('` | `0` | `[0]` | `')'` | `[]` | `0` | `'-'` | `'-'` | - |
| 5 | Before line 7: for change in choices: | `')*('` | `0` | `[0]` | `')'` | `[]` | `0` | `[-1]` | `'-'` | - |
| 6 | Before line 8: if balance + change >= 0: | `')*('` | `0` | `[0]` | `')'` | `[]` | `0` | `[-1]` | `-1` | - |
| 7 | Before line 7: for change in choices: | `')*('` | `0` | `[0]` | `')'` | `[]` | `0` | `[-1]` | `-1` | - |
| 8 | Before line 5: for balance in balances: | `')*('` | `0` | `[0]` | `')'` | `[]` | `0` | `[-1]` | `-1` | - |
| 9 | Before line 10: balances = next_balances | `')*('` | `0` | `[0]` | `')'` | `[]` | `0` | `[-1]` | `-1` | - |
| 10 | Before line 3: for char in s: | `')*('` | `0` | `[]` | `')'` | `[]` | `0` | `[-1]` | `-1` | - |
| 11 | Before line 4: next_balances = set() | `')*('` | `0` | `[]` | `'*'` | `[]` | `0` | `[-1]` | `-1` | - |
| 12 | Before line 5: for balance in balances: | `')*('` | `0` | `[]` | `'*'` | `[]` | `0` | `[-1]` | `-1` | - |
| 13 | Before line 10: balances = next_balances | `')*('` | `0` | `[]` | `'*'` | `[]` | `0` | `[-1]` | `-1` | - |
| 14 | Before line 3: for char in s: | `')*('` | `0` | `[]` | `'*'` | `[]` | `0` | `[-1]` | `-1` | - |
| 15 | Before line 4: next_balances = set() | `')*('` | `0` | `[]` | `'('` | `[]` | `0` | `[-1]` | `-1` | - |
| 16 | Before line 5: for balance in balances: | `')*('` | `0` | `[]` | `'('` | `[]` | `0` | `[-1]` | `-1` | - |
| 17 | Before line 10: balances = next_balances | `')*('` | `0` | `[]` | `'('` | `[]` | `0` | `[-1]` | `-1` | - |
| 18 | Before line 3: for char in s: | `')*('` | `0` | `[]` | `'('` | `[]` | `0` | `[-1]` | `-1` | - |
| 19 | Before line 11: return 0 in balances | `')*('` | `0` | `[]` | `'('` | `[]` | `0` | `[-1]` | `-1` | - |
| 20 | Return False. | `')*('` | `0` | `[]` | `'('` | `[]` | `0` | `[-1]` | `-1` | `False` |

The outer call returns `False`, matching the notebook case. Time O(n²) worst case; auxiliary space O(n).

### Mental model

- balances contains every nonnegative count reachable after the processed prefix.
- Reject as soon as even the maximum balance is negative.
- A final lower bound of zero means at least one interpretation is balanced.

## Keep only balance bounds

Update the reachable lower and upper limits once per character.

```python
def valid_parenthesis_bounds(s: str) -> bool:
    lower = 0
    upper = 0
    for char in s:
        if char == '(':
            lower += 1
            upper += 1
        elif char == ')':
            lower -= 1
            upper -= 1
        else:
            lower -= 1  # Treat a star as a close for the lower bound.
            upper += 1  # Treat it as an open for the upper bound.
        if upper < 0:
            return False
        lower = max(0, lower)
    return lower == 0
```

| Line / code | What it does |
|---|---|
| 1: `def valid_parenthesis_bounds(s: str) -> bool:` | Define the function or nested helper with its named inputs. |
| 2: `lower = 0` | Update lower as shown. The trace records the values before this update. |
| 3: `upper = 0` | Update upper as shown. The trace records the values before this update. |
| 4: `for char in s:` | Advance through the states selected by this loop. |
| 5: `if char == '(':` | Choose the branch using the displayed condition. |
| 6: `lower += 1` | Update lower  as shown. The trace records the values before this update. |
| 7: `upper += 1` | Update upper  as shown. The trace records the values before this update. |
| 8: `elif char == ')':` | Choose the branch using the displayed condition. |
| 9: `lower -= 1` | Update lower  as shown. The trace records the values before this update. |
| 10: `upper -= 1` | Update upper  as shown. The trace records the values before this update. |
| 11: `else:` | Choose the branch using the displayed condition. |
| 12: `lower -= 1  # Treat a star as a close for the lower bound.` | Treat a star as a close for the lower bound. |
| 13: `upper += 1  # Treat it as an open for the upper bound.` | Treat it as an open for the upper bound. |
| 14: `if upper < 0:` | Choose the branch using the displayed condition. |
| 15: `return False` | Return the computed value to this call's caller. |
| 16: `lower = max(0, lower)` | Update lower as shown. The trace records the values before this update. |
| 17: `return lower == 0` | Return the computed value to this call's caller. |

### Star as opening bracket

Arguments: `['(*))']`.

| Step | Next operation or return | `s` | `call_depth` | `lower` | `upper` | `char` | Output |
|---|---|---|---|---|---|---|---|
| 0 | Before line 2: lower = 0 | `'(*))'` | `0` | `'-'` | `'-'` | `'-'` | - |
| 1 | Before line 3: upper = 0 | `'(*))'` | `0` | `0` | `'-'` | `'-'` | - |
| 2 | Before line 4: for char in s: | `'(*))'` | `0` | `0` | `0` | `'-'` | - |
| 3 | Before line 5: if char == '(': | `'(*))'` | `0` | `0` | `0` | `'('` | - |
| 4 | Before line 6: lower += 1 | `'(*))'` | `0` | `0` | `0` | `'('` | - |
| 5 | Before line 7: upper += 1 | `'(*))'` | `0` | `1` | `0` | `'('` | - |
| 6 | Before line 14: if upper < 0: | `'(*))'` | `0` | `1` | `1` | `'('` | - |
| 7 | Before line 16: lower = max(0, lower) | `'(*))'` | `0` | `1` | `1` | `'('` | - |
| 8 | Before line 4: for char in s: | `'(*))'` | `0` | `1` | `1` | `'('` | - |
| 9 | Before line 5: if char == '(': | `'(*))'` | `0` | `1` | `1` | `'*'` | - |
| 10 | Before line 8: elif char == ')': | `'(*))'` | `0` | `1` | `1` | `'*'` | - |
| 11 | Before line 12: lower -= 1 | `'(*))'` | `0` | `1` | `1` | `'*'` | - |
| 12 | Before line 13: upper += 1 | `'(*))'` | `0` | `0` | `1` | `'*'` | - |
| 13 | Before line 14: if upper < 0: | `'(*))'` | `0` | `0` | `2` | `'*'` | - |
| 14 | Before line 16: lower = max(0, lower) | `'(*))'` | `0` | `0` | `2` | `'*'` | - |
| 15 | Before line 4: for char in s: | `'(*))'` | `0` | `0` | `2` | `'*'` | - |
| 16 | Before line 5: if char == '(': | `'(*))'` | `0` | `0` | `2` | `')'` | - |
| 17 | Before line 8: elif char == ')': | `'(*))'` | `0` | `0` | `2` | `')'` | - |
| 18 | Before line 9: lower -= 1 | `'(*))'` | `0` | `0` | `2` | `')'` | - |
| 19 | Before line 10: upper -= 1 | `'(*))'` | `0` | `-1` | `2` | `')'` | - |
| 20 | Before line 14: if upper < 0: | `'(*))'` | `0` | `-1` | `1` | `')'` | - |
| 21 | Before line 16: lower = max(0, lower) | `'(*))'` | `0` | `-1` | `1` | `')'` | - |
| 22 | Before line 4: for char in s: | `'(*))'` | `0` | `0` | `1` | `')'` | - |
| 23 | Before line 5: if char == '(': | `'(*))'` | `0` | `0` | `1` | `')'` | - |
| 24 | Before line 8: elif char == ')': | `'(*))'` | `0` | `0` | `1` | `')'` | - |
| 25 | Before line 9: lower -= 1 | `'(*))'` | `0` | `0` | `1` | `')'` | - |
| 26 | Before line 10: upper -= 1 | `'(*))'` | `0` | `-1` | `1` | `')'` | - |
| 27 | Before line 14: if upper < 0: | `'(*))'` | `0` | `-1` | `0` | `')'` | - |
| 28 | Before line 16: lower = max(0, lower) | `'(*))'` | `0` | `-1` | `0` | `')'` | - |
| 29 | Before line 4: for char in s: | `'(*))'` | `0` | `0` | `0` | `')'` | - |
| 30 | Before line 17: return lower == 0 | `'(*))'` | `0` | `0` | `0` | `')'` | - |
| 31 | Return True. | `'(*))'` | `0` | `0` | `0` | `')'` | `True` |

The outer call returns `True`, matching the notebook case. Time O(n); auxiliary space O(1).

### Early closing bracket

Arguments: `[')*(']`.

| Step | Next operation or return | `s` | `call_depth` | `lower` | `upper` | `char` | Output |
|---|---|---|---|---|---|---|---|
| 0 | Before line 2: lower = 0 | `')*('` | `0` | `'-'` | `'-'` | `'-'` | - |
| 1 | Before line 3: upper = 0 | `')*('` | `0` | `0` | `'-'` | `'-'` | - |
| 2 | Before line 4: for char in s: | `')*('` | `0` | `0` | `0` | `'-'` | - |
| 3 | Before line 5: if char == '(': | `')*('` | `0` | `0` | `0` | `')'` | - |
| 4 | Before line 8: elif char == ')': | `')*('` | `0` | `0` | `0` | `')'` | - |
| 5 | Before line 9: lower -= 1 | `')*('` | `0` | `0` | `0` | `')'` | - |
| 6 | Before line 10: upper -= 1 | `')*('` | `0` | `-1` | `0` | `')'` | - |
| 7 | Before line 14: if upper < 0: | `')*('` | `0` | `-1` | `-1` | `')'` | - |
| 8 | Before line 15: return False | `')*('` | `0` | `-1` | `-1` | `')'` | - |
| 9 | Return False. | `')*('` | `0` | `-1` | `-1` | `')'` | `False` |

The outer call returns `False`, matching the notebook case. Time O(n); auxiliary space O(1).

### Mental model

- Every feasible nonnegative open count lies between lower and upper after the prefix.
- Reject as soon as even the maximum balance is negative.
- A final lower bound of zero means at least one interpretation is balanced.
