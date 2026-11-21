# Hand of Straights: execution traces

[Notebook](hand_of_straights.ipynb) | [Walkthrough](hand_of_straights.html)

Snapshots record state immediately before the named Python line executes. Return rows record the value returned by that call. Call depth distinguishes nested calls.

```text
hand: [1,2,3,6,2,3,4,7,8], groupSize=3
groups: [1,2,3], [2,3,4], [6,7,8]
```

## Remove one card at a time

Sort the remaining cards, start at the minimum, and remove one copy of every required value.

```python
def hand_of_straights_list(hand: list[int], group_size: int) -> bool:
    if len(hand) % group_size:
        return False
    remaining = sorted(hand)
    while remaining:
        start = remaining[0]
        for value in range(start, start + group_size):
            if value not in remaining:
                return False
            remaining.remove(value)
    return True
```

| Line / code | What it does |
|---|---|
| 1: `def hand_of_straights_list(hand: list[int], group_size: int) -> bool:` | Define the function or nested helper with its named inputs. |
| 2: `if len(hand) % group_size:` | Choose the branch using the displayed condition. |
| 3: `return False` | Return the computed value to this call's caller. |
| 4: `remaining = sorted(hand)` | Update remaining as shown. The trace records the values before this update. |
| 5: `while remaining:` | Advance through the states selected by this loop. |
| 6: `start = remaining[0]` | Update start as shown. The trace records the values before this update. |
| 7: `for value in range(start, start + group_size):` | Advance through the states selected by this loop. |
| 8: `if value not in remaining:` | Choose the branch using the displayed condition. |
| 9: `return False` | Return the computed value to this call's caller. |
| 10: `remaining.remove(value)` | Update remaining.remove(value) as shown. The trace records the values before this update. |
| 11: `return True` | Return the computed value to this call's caller. |

### Repeated cards

Arguments: `[[1, 2, 3, 6, 2, 3, 4, 7, 8], 3]`.

| Step | Next operation or return | `hand` | `group_size` | `call_depth` | `remaining` | `start` | `value` | Output |
|---|---|---|---|---|---|---|---|---|
| 0 | Before line 2: if len(hand) % group_size: | `[1, 2, 3, 6, 2, 3, 4, 7, 8]` | `3` | `0` | `'-'` | `'-'` | `'-'` | - |
| 1 | Before line 4: remaining = sorted(hand) | `[1, 2, 3, 6, 2, 3, 4, 7, 8]` | `3` | `0` | `'-'` | `'-'` | `'-'` | - |
| 2 | Before line 5: while remaining: | `[1, 2, 3, 6, 2, 3, 4, 7, 8]` | `3` | `0` | `[1, 2, 2, 3, 3, 4, 6, 7, 8]` | `'-'` | `'-'` | - |
| 3 | Before line 6: start = remaining[0] | `[1, 2, 3, 6, 2, 3, 4, 7, 8]` | `3` | `0` | `[1, 2, 2, 3, 3, 4, 6, 7, 8]` | `'-'` | `'-'` | - |
| 4 | Before line 7: for value in range(start, start + group_size): | `[1, 2, 3, 6, 2, 3, 4, 7, 8]` | `3` | `0` | `[1, 2, 2, 3, 3, 4, 6, 7, 8]` | `1` | `'-'` | - |
| 5 | Before line 8: if value not in remaining: | `[1, 2, 3, 6, 2, 3, 4, 7, 8]` | `3` | `0` | `[1, 2, 2, 3, 3, 4, 6, 7, 8]` | `1` | `1` | - |
| 6 | Before line 10: remaining.remove(value) | `[1, 2, 3, 6, 2, 3, 4, 7, 8]` | `3` | `0` | `[1, 2, 2, 3, 3, 4, 6, 7, 8]` | `1` | `1` | - |
| 7 | Before line 7: for value in range(start, start + group_size): | `[1, 2, 3, 6, 2, 3, 4, 7, 8]` | `3` | `0` | `[2, 2, 3, 3, 4, 6, 7, 8]` | `1` | `1` | - |
| 8 | Before line 8: if value not in remaining: | `[1, 2, 3, 6, 2, 3, 4, 7, 8]` | `3` | `0` | `[2, 2, 3, 3, 4, 6, 7, 8]` | `1` | `2` | - |
| 9 | Before line 10: remaining.remove(value) | `[1, 2, 3, 6, 2, 3, 4, 7, 8]` | `3` | `0` | `[2, 2, 3, 3, 4, 6, 7, 8]` | `1` | `2` | - |
| 10 | Before line 7: for value in range(start, start + group_size): | `[1, 2, 3, 6, 2, 3, 4, 7, 8]` | `3` | `0` | `[2, 3, 3, 4, 6, 7, 8]` | `1` | `2` | - |
| 11 | Before line 8: if value not in remaining: | `[1, 2, 3, 6, 2, 3, 4, 7, 8]` | `3` | `0` | `[2, 3, 3, 4, 6, 7, 8]` | `1` | `3` | - |
| 12 | Before line 10: remaining.remove(value) | `[1, 2, 3, 6, 2, 3, 4, 7, 8]` | `3` | `0` | `[2, 3, 3, 4, 6, 7, 8]` | `1` | `3` | - |
| 13 | Before line 7: for value in range(start, start + group_size): | `[1, 2, 3, 6, 2, 3, 4, 7, 8]` | `3` | `0` | `[2, 3, 4, 6, 7, 8]` | `1` | `3` | - |
| 14 | Before line 5: while remaining: | `[1, 2, 3, 6, 2, 3, 4, 7, 8]` | `3` | `0` | `[2, 3, 4, 6, 7, 8]` | `1` | `3` | - |
| 15 | Before line 6: start = remaining[0] | `[1, 2, 3, 6, 2, 3, 4, 7, 8]` | `3` | `0` | `[2, 3, 4, 6, 7, 8]` | `1` | `3` | - |
| 16 | Before line 7: for value in range(start, start + group_size): | `[1, 2, 3, 6, 2, 3, 4, 7, 8]` | `3` | `0` | `[2, 3, 4, 6, 7, 8]` | `2` | `3` | - |
| 17 | Before line 8: if value not in remaining: | `[1, 2, 3, 6, 2, 3, 4, 7, 8]` | `3` | `0` | `[2, 3, 4, 6, 7, 8]` | `2` | `2` | - |
| 18 | Before line 10: remaining.remove(value) | `[1, 2, 3, 6, 2, 3, 4, 7, 8]` | `3` | `0` | `[2, 3, 4, 6, 7, 8]` | `2` | `2` | - |
| 19 | Before line 7: for value in range(start, start + group_size): | `[1, 2, 3, 6, 2, 3, 4, 7, 8]` | `3` | `0` | `[3, 4, 6, 7, 8]` | `2` | `2` | - |
| 20 | Before line 8: if value not in remaining: | `[1, 2, 3, 6, 2, 3, 4, 7, 8]` | `3` | `0` | `[3, 4, 6, 7, 8]` | `2` | `3` | - |
| 21 | Before line 10: remaining.remove(value) | `[1, 2, 3, 6, 2, 3, 4, 7, 8]` | `3` | `0` | `[3, 4, 6, 7, 8]` | `2` | `3` | - |
| 22 | Before line 7: for value in range(start, start + group_size): | `[1, 2, 3, 6, 2, 3, 4, 7, 8]` | `3` | `0` | `[4, 6, 7, 8]` | `2` | `3` | - |
| 23 | Before line 8: if value not in remaining: | `[1, 2, 3, 6, 2, 3, 4, 7, 8]` | `3` | `0` | `[4, 6, 7, 8]` | `2` | `4` | - |
| 24 | Before line 10: remaining.remove(value) | `[1, 2, 3, 6, 2, 3, 4, 7, 8]` | `3` | `0` | `[4, 6, 7, 8]` | `2` | `4` | - |
| 25 | Before line 7: for value in range(start, start + group_size): | `[1, 2, 3, 6, 2, 3, 4, 7, 8]` | `3` | `0` | `[6, 7, 8]` | `2` | `4` | - |
| 26 | Before line 5: while remaining: | `[1, 2, 3, 6, 2, 3, 4, 7, 8]` | `3` | `0` | `[6, 7, 8]` | `2` | `4` | - |
| 27 | Before line 6: start = remaining[0] | `[1, 2, 3, 6, 2, 3, 4, 7, 8]` | `3` | `0` | `[6, 7, 8]` | `2` | `4` | - |
| 28 | Before line 7: for value in range(start, start + group_size): | `[1, 2, 3, 6, 2, 3, 4, 7, 8]` | `3` | `0` | `[6, 7, 8]` | `6` | `4` | - |
| 29 | Before line 8: if value not in remaining: | `[1, 2, 3, 6, 2, 3, 4, 7, 8]` | `3` | `0` | `[6, 7, 8]` | `6` | `6` | - |
| 30 | Before line 10: remaining.remove(value) | `[1, 2, 3, 6, 2, 3, 4, 7, 8]` | `3` | `0` | `[6, 7, 8]` | `6` | `6` | - |
| 31 | Before line 7: for value in range(start, start + group_size): | `[1, 2, 3, 6, 2, 3, 4, 7, 8]` | `3` | `0` | `[7, 8]` | `6` | `6` | - |
| 32 | Before line 8: if value not in remaining: | `[1, 2, 3, 6, 2, 3, 4, 7, 8]` | `3` | `0` | `[7, 8]` | `6` | `7` | - |
| 33 | Before line 10: remaining.remove(value) | `[1, 2, 3, 6, 2, 3, 4, 7, 8]` | `3` | `0` | `[7, 8]` | `6` | `7` | - |
| 34 | Before line 7: for value in range(start, start + group_size): | `[1, 2, 3, 6, 2, 3, 4, 7, 8]` | `3` | `0` | `[8]` | `6` | `7` | - |
| 35 | Before line 8: if value not in remaining: | `[1, 2, 3, 6, 2, 3, 4, 7, 8]` | `3` | `0` | `[8]` | `6` | `8` | - |
| 36 | Before line 10: remaining.remove(value) | `[1, 2, 3, 6, 2, 3, 4, 7, 8]` | `3` | `0` | `[8]` | `6` | `8` | - |
| 37 | Before line 7: for value in range(start, start + group_size): | `[1, 2, 3, 6, 2, 3, 4, 7, 8]` | `3` | `0` | `[]` | `6` | `8` | - |
| 38 | Before line 5: while remaining: | `[1, 2, 3, 6, 2, 3, 4, 7, 8]` | `3` | `0` | `[]` | `6` | `8` | - |
| 39 | Before line 11: return True | `[1, 2, 3, 6, 2, 3, 4, 7, 8]` | `3` | `0` | `[]` | `6` | `8` | - |
| 40 | Return True. | `[1, 2, 3, 6, 2, 3, 4, 7, 8]` | `3` | `0` | `[]` | `6` | `8` | `True` |

The outer call returns `True`, matching the notebook case. Time O(n²) worst case; auxiliary space O(n).

### Missing middle card

Arguments: `[[1, 2, 4], 3]`.

| Step | Next operation or return | `hand` | `group_size` | `call_depth` | `remaining` | `start` | `value` | Output |
|---|---|---|---|---|---|---|---|---|
| 0 | Before line 2: if len(hand) % group_size: | `[1, 2, 4]` | `3` | `0` | `'-'` | `'-'` | `'-'` | - |
| 1 | Before line 4: remaining = sorted(hand) | `[1, 2, 4]` | `3` | `0` | `'-'` | `'-'` | `'-'` | - |
| 2 | Before line 5: while remaining: | `[1, 2, 4]` | `3` | `0` | `[1, 2, 4]` | `'-'` | `'-'` | - |
| 3 | Before line 6: start = remaining[0] | `[1, 2, 4]` | `3` | `0` | `[1, 2, 4]` | `'-'` | `'-'` | - |
| 4 | Before line 7: for value in range(start, start + group_size): | `[1, 2, 4]` | `3` | `0` | `[1, 2, 4]` | `1` | `'-'` | - |
| 5 | Before line 8: if value not in remaining: | `[1, 2, 4]` | `3` | `0` | `[1, 2, 4]` | `1` | `1` | - |
| 6 | Before line 10: remaining.remove(value) | `[1, 2, 4]` | `3` | `0` | `[1, 2, 4]` | `1` | `1` | - |
| 7 | Before line 7: for value in range(start, start + group_size): | `[1, 2, 4]` | `3` | `0` | `[2, 4]` | `1` | `1` | - |
| 8 | Before line 8: if value not in remaining: | `[1, 2, 4]` | `3` | `0` | `[2, 4]` | `1` | `2` | - |
| 9 | Before line 10: remaining.remove(value) | `[1, 2, 4]` | `3` | `0` | `[2, 4]` | `1` | `2` | - |
| 10 | Before line 7: for value in range(start, start + group_size): | `[1, 2, 4]` | `3` | `0` | `[4]` | `1` | `2` | - |
| 11 | Before line 8: if value not in remaining: | `[1, 2, 4]` | `3` | `0` | `[4]` | `1` | `3` | - |
| 12 | Before line 9: return False | `[1, 2, 4]` | `3` | `0` | `[4]` | `1` | `3` | - |
| 13 | Return False. | `[1, 2, 4]` | `3` | `0` | `[4]` | `1` | `3` | `False` |

The outer call returns `False`, matching the notebook case. Time O(n²) worst case; auxiliary space O(n).

### Mental model

- The remaining list contains exactly the cards not assigned to a completed group.
- The smallest remaining value must start a group.
- Checking divisibility alone does not detect a missing middle value.

## Consume group counts

Sort distinct starting values. Remove every available copy of the smallest start in one group-count update.

```python
def hand_of_straights_counts(hand: list[int], group_size: int) -> bool:
    from collections import Counter
    if len(hand) % group_size:
        return False
    counts = Counter(hand)
    for start in sorted(counts):
        copies = counts[start]
        if copies:
            for value in range(start, start + group_size):
                if counts[value] < copies:
                    return False
                counts[value] -= copies  # Consume all groups starting here.
    return True
```

| Line / code | What it does |
|---|---|
| 1: `def hand_of_straights_counts(hand: list[int], group_size: int) -> bool:` | Define the function or nested helper with its named inputs. |
| 2: `from collections import Counter` | Load the standard-library structure used by this method. |
| 3: `if len(hand) % group_size:` | Choose the branch using the displayed condition. |
| 4: `return False` | Return the computed value to this call's caller. |
| 5: `counts = Counter(hand)` | Update counts as shown. The trace records the values before this update. |
| 6: `for start in sorted(counts):` | Advance through the states selected by this loop. |
| 7: `copies = counts[start]` | Update copies as shown. The trace records the values before this update. |
| 8: `if copies:` | Choose the branch using the displayed condition. |
| 9: `for value in range(start, start + group_size):` | Advance through the states selected by this loop. |
| 10: `if counts[value] < copies:` | Choose the branch using the displayed condition. |
| 11: `return False` | Return the computed value to this call's caller. |
| 12: `counts[value] -= copies  # Consume all groups starting here.` | Consume all groups starting here. |
| 13: `return True` | Return the computed value to this call's caller. |

### Repeated cards

Arguments: `[[1, 2, 3, 6, 2, 3, 4, 7, 8], 3]`.

| Step | Next operation or return | `hand` | `group_size` | `call_depth` | `counts` | `start` | `copies` | `value` | Output |
|---|---|---|---|---|---|---|---|---|---|
| 0 | Before line 2: from collections import Counter | `[1, 2, 3, 6, 2, 3, 4, 7, 8]` | `3` | `0` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 1 | Before line 3: if len(hand) % group_size: | `[1, 2, 3, 6, 2, 3, 4, 7, 8]` | `3` | `0` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 2 | Before line 5: counts = Counter(hand) | `[1, 2, 3, 6, 2, 3, 4, 7, 8]` | `3` | `0` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 3 | Before line 6: for start in sorted(counts): | `[1, 2, 3, 6, 2, 3, 4, 7, 8]` | `3` | `0` | `{'1': 1, '2': 2, '3': 2, '6': 1, '4': 1, '7': 1, '8': 1}` | `'-'` | `'-'` | `'-'` | - |
| 4 | Before line 7: copies = counts[start] | `[1, 2, 3, 6, 2, 3, 4, 7, 8]` | `3` | `0` | `{'1': 1, '2': 2, '3': 2, '6': 1, '4': 1, '7': 1, '8': 1}` | `1` | `'-'` | `'-'` | - |
| 5 | Before line 8: if copies: | `[1, 2, 3, 6, 2, 3, 4, 7, 8]` | `3` | `0` | `{'1': 1, '2': 2, '3': 2, '6': 1, '4': 1, '7': 1, '8': 1}` | `1` | `1` | `'-'` | - |
| 6 | Before line 9: for value in range(start, start + group_size): | `[1, 2, 3, 6, 2, 3, 4, 7, 8]` | `3` | `0` | `{'1': 1, '2': 2, '3': 2, '6': 1, '4': 1, '7': 1, '8': 1}` | `1` | `1` | `'-'` | - |
| 7 | Before line 10: if counts[value] < copies: | `[1, 2, 3, 6, 2, 3, 4, 7, 8]` | `3` | `0` | `{'1': 1, '2': 2, '3': 2, '6': 1, '4': 1, '7': 1, '8': 1}` | `1` | `1` | `1` | - |
| 8 | Before line 12: counts[value] -= copies | `[1, 2, 3, 6, 2, 3, 4, 7, 8]` | `3` | `0` | `{'1': 1, '2': 2, '3': 2, '6': 1, '4': 1, '7': 1, '8': 1}` | `1` | `1` | `1` | - |
| 9 | Before line 9: for value in range(start, start + group_size): | `[1, 2, 3, 6, 2, 3, 4, 7, 8]` | `3` | `0` | `{'1': 0, '2': 2, '3': 2, '6': 1, '4': 1, '7': 1, '8': 1}` | `1` | `1` | `1` | - |
| 10 | Before line 10: if counts[value] < copies: | `[1, 2, 3, 6, 2, 3, 4, 7, 8]` | `3` | `0` | `{'1': 0, '2': 2, '3': 2, '6': 1, '4': 1, '7': 1, '8': 1}` | `1` | `1` | `2` | - |
| 11 | Before line 12: counts[value] -= copies | `[1, 2, 3, 6, 2, 3, 4, 7, 8]` | `3` | `0` | `{'1': 0, '2': 2, '3': 2, '6': 1, '4': 1, '7': 1, '8': 1}` | `1` | `1` | `2` | - |
| 12 | Before line 9: for value in range(start, start + group_size): | `[1, 2, 3, 6, 2, 3, 4, 7, 8]` | `3` | `0` | `{'1': 0, '2': 1, '3': 2, '6': 1, '4': 1, '7': 1, '8': 1}` | `1` | `1` | `2` | - |
| 13 | Before line 10: if counts[value] < copies: | `[1, 2, 3, 6, 2, 3, 4, 7, 8]` | `3` | `0` | `{'1': 0, '2': 1, '3': 2, '6': 1, '4': 1, '7': 1, '8': 1}` | `1` | `1` | `3` | - |
| 14 | Before line 12: counts[value] -= copies | `[1, 2, 3, 6, 2, 3, 4, 7, 8]` | `3` | `0` | `{'1': 0, '2': 1, '3': 2, '6': 1, '4': 1, '7': 1, '8': 1}` | `1` | `1` | `3` | - |
| 15 | Before line 9: for value in range(start, start + group_size): | `[1, 2, 3, 6, 2, 3, 4, 7, 8]` | `3` | `0` | `{'1': 0, '2': 1, '3': 1, '6': 1, '4': 1, '7': 1, '8': 1}` | `1` | `1` | `3` | - |
| 16 | Before line 6: for start in sorted(counts): | `[1, 2, 3, 6, 2, 3, 4, 7, 8]` | `3` | `0` | `{'1': 0, '2': 1, '3': 1, '6': 1, '4': 1, '7': 1, '8': 1}` | `1` | `1` | `3` | - |
| 17 | Before line 7: copies = counts[start] | `[1, 2, 3, 6, 2, 3, 4, 7, 8]` | `3` | `0` | `{'1': 0, '2': 1, '3': 1, '6': 1, '4': 1, '7': 1, '8': 1}` | `2` | `1` | `3` | - |
| 18 | Before line 8: if copies: | `[1, 2, 3, 6, 2, 3, 4, 7, 8]` | `3` | `0` | `{'1': 0, '2': 1, '3': 1, '6': 1, '4': 1, '7': 1, '8': 1}` | `2` | `1` | `3` | - |
| 19 | Before line 9: for value in range(start, start + group_size): | `[1, 2, 3, 6, 2, 3, 4, 7, 8]` | `3` | `0` | `{'1': 0, '2': 1, '3': 1, '6': 1, '4': 1, '7': 1, '8': 1}` | `2` | `1` | `3` | - |
| 20 | Before line 10: if counts[value] < copies: | `[1, 2, 3, 6, 2, 3, 4, 7, 8]` | `3` | `0` | `{'1': 0, '2': 1, '3': 1, '6': 1, '4': 1, '7': 1, '8': 1}` | `2` | `1` | `2` | - |
| 21 | Before line 12: counts[value] -= copies | `[1, 2, 3, 6, 2, 3, 4, 7, 8]` | `3` | `0` | `{'1': 0, '2': 1, '3': 1, '6': 1, '4': 1, '7': 1, '8': 1}` | `2` | `1` | `2` | - |
| 22 | Before line 9: for value in range(start, start + group_size): | `[1, 2, 3, 6, 2, 3, 4, 7, 8]` | `3` | `0` | `{'1': 0, '2': 0, '3': 1, '6': 1, '4': 1, '7': 1, '8': 1}` | `2` | `1` | `2` | - |
| 23 | Before line 10: if counts[value] < copies: | `[1, 2, 3, 6, 2, 3, 4, 7, 8]` | `3` | `0` | `{'1': 0, '2': 0, '3': 1, '6': 1, '4': 1, '7': 1, '8': 1}` | `2` | `1` | `3` | - |
| 24 | Before line 12: counts[value] -= copies | `[1, 2, 3, 6, 2, 3, 4, 7, 8]` | `3` | `0` | `{'1': 0, '2': 0, '3': 1, '6': 1, '4': 1, '7': 1, '8': 1}` | `2` | `1` | `3` | - |
| 25 | Before line 9: for value in range(start, start + group_size): | `[1, 2, 3, 6, 2, 3, 4, 7, 8]` | `3` | `0` | `{'1': 0, '2': 0, '3': 0, '6': 1, '4': 1, '7': 1, '8': 1}` | `2` | `1` | `3` | - |
| 26 | Before line 10: if counts[value] < copies: | `[1, 2, 3, 6, 2, 3, 4, 7, 8]` | `3` | `0` | `{'1': 0, '2': 0, '3': 0, '6': 1, '4': 1, '7': 1, '8': 1}` | `2` | `1` | `4` | - |
| 27 | Before line 12: counts[value] -= copies | `[1, 2, 3, 6, 2, 3, 4, 7, 8]` | `3` | `0` | `{'1': 0, '2': 0, '3': 0, '6': 1, '4': 1, '7': 1, '8': 1}` | `2` | `1` | `4` | - |
| 28 | Before line 9: for value in range(start, start + group_size): | `[1, 2, 3, 6, 2, 3, 4, 7, 8]` | `3` | `0` | `{'1': 0, '2': 0, '3': 0, '6': 1, '4': 0, '7': 1, '8': 1}` | `2` | `1` | `4` | - |
| 29 | Before line 6: for start in sorted(counts): | `[1, 2, 3, 6, 2, 3, 4, 7, 8]` | `3` | `0` | `{'1': 0, '2': 0, '3': 0, '6': 1, '4': 0, '7': 1, '8': 1}` | `2` | `1` | `4` | - |
| 30 | Before line 7: copies = counts[start] | `[1, 2, 3, 6, 2, 3, 4, 7, 8]` | `3` | `0` | `{'1': 0, '2': 0, '3': 0, '6': 1, '4': 0, '7': 1, '8': 1}` | `3` | `1` | `4` | - |
| 31 | Before line 8: if copies: | `[1, 2, 3, 6, 2, 3, 4, 7, 8]` | `3` | `0` | `{'1': 0, '2': 0, '3': 0, '6': 1, '4': 0, '7': 1, '8': 1}` | `3` | `0` | `4` | - |
| 32 | Before line 6: for start in sorted(counts): | `[1, 2, 3, 6, 2, 3, 4, 7, 8]` | `3` | `0` | `{'1': 0, '2': 0, '3': 0, '6': 1, '4': 0, '7': 1, '8': 1}` | `3` | `0` | `4` | - |
| 33 | Before line 7: copies = counts[start] | `[1, 2, 3, 6, 2, 3, 4, 7, 8]` | `3` | `0` | `{'1': 0, '2': 0, '3': 0, '6': 1, '4': 0, '7': 1, '8': 1}` | `4` | `0` | `4` | - |
| 34 | Before line 8: if copies: | `[1, 2, 3, 6, 2, 3, 4, 7, 8]` | `3` | `0` | `{'1': 0, '2': 0, '3': 0, '6': 1, '4': 0, '7': 1, '8': 1}` | `4` | `0` | `4` | - |
| 35 | Before line 6: for start in sorted(counts): | `[1, 2, 3, 6, 2, 3, 4, 7, 8]` | `3` | `0` | `{'1': 0, '2': 0, '3': 0, '6': 1, '4': 0, '7': 1, '8': 1}` | `4` | `0` | `4` | - |
| 36 | Before line 7: copies = counts[start] | `[1, 2, 3, 6, 2, 3, 4, 7, 8]` | `3` | `0` | `{'1': 0, '2': 0, '3': 0, '6': 1, '4': 0, '7': 1, '8': 1}` | `6` | `0` | `4` | - |
| 37 | Before line 8: if copies: | `[1, 2, 3, 6, 2, 3, 4, 7, 8]` | `3` | `0` | `{'1': 0, '2': 0, '3': 0, '6': 1, '4': 0, '7': 1, '8': 1}` | `6` | `1` | `4` | - |
| 38 | Before line 9: for value in range(start, start + group_size): | `[1, 2, 3, 6, 2, 3, 4, 7, 8]` | `3` | `0` | `{'1': 0, '2': 0, '3': 0, '6': 1, '4': 0, '7': 1, '8': 1}` | `6` | `1` | `4` | - |
| 39 | Before line 10: if counts[value] < copies: | `[1, 2, 3, 6, 2, 3, 4, 7, 8]` | `3` | `0` | `{'1': 0, '2': 0, '3': 0, '6': 1, '4': 0, '7': 1, '8': 1}` | `6` | `1` | `6` | - |
| 40 | Before line 12: counts[value] -= copies | `[1, 2, 3, 6, 2, 3, 4, 7, 8]` | `3` | `0` | `{'1': 0, '2': 0, '3': 0, '6': 1, '4': 0, '7': 1, '8': 1}` | `6` | `1` | `6` | - |
| 41 | Before line 9: for value in range(start, start + group_size): | `[1, 2, 3, 6, 2, 3, 4, 7, 8]` | `3` | `0` | `{'1': 0, '2': 0, '3': 0, '6': 0, '4': 0, '7': 1, '8': 1}` | `6` | `1` | `6` | - |
| 42 | Before line 10: if counts[value] < copies: | `[1, 2, 3, 6, 2, 3, 4, 7, 8]` | `3` | `0` | `{'1': 0, '2': 0, '3': 0, '6': 0, '4': 0, '7': 1, '8': 1}` | `6` | `1` | `7` | - |
| 43 | Before line 12: counts[value] -= copies | `[1, 2, 3, 6, 2, 3, 4, 7, 8]` | `3` | `0` | `{'1': 0, '2': 0, '3': 0, '6': 0, '4': 0, '7': 1, '8': 1}` | `6` | `1` | `7` | - |
| 44 | Before line 9: for value in range(start, start + group_size): | `[1, 2, 3, 6, 2, 3, 4, 7, 8]` | `3` | `0` | `{'1': 0, '2': 0, '3': 0, '6': 0, '4': 0, '7': 0, '8': 1}` | `6` | `1` | `7` | - |
| 45 | Before line 10: if counts[value] < copies: | `[1, 2, 3, 6, 2, 3, 4, 7, 8]` | `3` | `0` | `{'1': 0, '2': 0, '3': 0, '6': 0, '4': 0, '7': 0, '8': 1}` | `6` | `1` | `8` | - |
| 46 | Before line 12: counts[value] -= copies | `[1, 2, 3, 6, 2, 3, 4, 7, 8]` | `3` | `0` | `{'1': 0, '2': 0, '3': 0, '6': 0, '4': 0, '7': 0, '8': 1}` | `6` | `1` | `8` | - |
| 47 | Before line 9: for value in range(start, start + group_size): | `[1, 2, 3, 6, 2, 3, 4, 7, 8]` | `3` | `0` | `{'1': 0, '2': 0, '3': 0, '6': 0, '4': 0, '7': 0, '8': 0}` | `6` | `1` | `8` | - |
| 48 | Before line 6: for start in sorted(counts): | `[1, 2, 3, 6, 2, 3, 4, 7, 8]` | `3` | `0` | `{'1': 0, '2': 0, '3': 0, '6': 0, '4': 0, '7': 0, '8': 0}` | `6` | `1` | `8` | - |
| 49 | Before line 7: copies = counts[start] | `[1, 2, 3, 6, 2, 3, 4, 7, 8]` | `3` | `0` | `{'1': 0, '2': 0, '3': 0, '6': 0, '4': 0, '7': 0, '8': 0}` | `7` | `1` | `8` | - |
| 50 | Before line 8: if copies: | `[1, 2, 3, 6, 2, 3, 4, 7, 8]` | `3` | `0` | `{'1': 0, '2': 0, '3': 0, '6': 0, '4': 0, '7': 0, '8': 0}` | `7` | `0` | `8` | - |
| 51 | Before line 6: for start in sorted(counts): | `[1, 2, 3, 6, 2, 3, 4, 7, 8]` | `3` | `0` | `{'1': 0, '2': 0, '3': 0, '6': 0, '4': 0, '7': 0, '8': 0}` | `7` | `0` | `8` | - |
| 52 | Before line 7: copies = counts[start] | `[1, 2, 3, 6, 2, 3, 4, 7, 8]` | `3` | `0` | `{'1': 0, '2': 0, '3': 0, '6': 0, '4': 0, '7': 0, '8': 0}` | `8` | `0` | `8` | - |
| 53 | Before line 8: if copies: | `[1, 2, 3, 6, 2, 3, 4, 7, 8]` | `3` | `0` | `{'1': 0, '2': 0, '3': 0, '6': 0, '4': 0, '7': 0, '8': 0}` | `8` | `0` | `8` | - |
| 54 | Before line 6: for start in sorted(counts): | `[1, 2, 3, 6, 2, 3, 4, 7, 8]` | `3` | `0` | `{'1': 0, '2': 0, '3': 0, '6': 0, '4': 0, '7': 0, '8': 0}` | `8` | `0` | `8` | - |
| 55 | Before line 13: return True | `[1, 2, 3, 6, 2, 3, 4, 7, 8]` | `3` | `0` | `{'1': 0, '2': 0, '3': 0, '6': 0, '4': 0, '7': 0, '8': 0}` | `8` | `0` | `8` | - |
| 56 | Return True. | `[1, 2, 3, 6, 2, 3, 4, 7, 8]` | `3` | `0` | `{'1': 0, '2': 0, '3': 0, '6': 0, '4': 0, '7': 0, '8': 0}` | `8` | `0` | `8` | `True` |

The outer call returns `True`, matching the notebook case. Time O(n + d log d) average, with d distinct values; auxiliary space O(d), bounded by O(n).

### Missing middle card

Arguments: `[[1, 2, 4], 3]`.

| Step | Next operation or return | `hand` | `group_size` | `call_depth` | `counts` | `start` | `copies` | `value` | Output |
|---|---|---|---|---|---|---|---|---|---|
| 0 | Before line 2: from collections import Counter | `[1, 2, 4]` | `3` | `0` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 1 | Before line 3: if len(hand) % group_size: | `[1, 2, 4]` | `3` | `0` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 2 | Before line 5: counts = Counter(hand) | `[1, 2, 4]` | `3` | `0` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 3 | Before line 6: for start in sorted(counts): | `[1, 2, 4]` | `3` | `0` | `{'1': 1, '2': 1, '4': 1}` | `'-'` | `'-'` | `'-'` | - |
| 4 | Before line 7: copies = counts[start] | `[1, 2, 4]` | `3` | `0` | `{'1': 1, '2': 1, '4': 1}` | `1` | `'-'` | `'-'` | - |
| 5 | Before line 8: if copies: | `[1, 2, 4]` | `3` | `0` | `{'1': 1, '2': 1, '4': 1}` | `1` | `1` | `'-'` | - |
| 6 | Before line 9: for value in range(start, start + group_size): | `[1, 2, 4]` | `3` | `0` | `{'1': 1, '2': 1, '4': 1}` | `1` | `1` | `'-'` | - |
| 7 | Before line 10: if counts[value] < copies: | `[1, 2, 4]` | `3` | `0` | `{'1': 1, '2': 1, '4': 1}` | `1` | `1` | `1` | - |
| 8 | Before line 12: counts[value] -= copies | `[1, 2, 4]` | `3` | `0` | `{'1': 1, '2': 1, '4': 1}` | `1` | `1` | `1` | - |
| 9 | Before line 9: for value in range(start, start + group_size): | `[1, 2, 4]` | `3` | `0` | `{'1': 0, '2': 1, '4': 1}` | `1` | `1` | `1` | - |
| 10 | Before line 10: if counts[value] < copies: | `[1, 2, 4]` | `3` | `0` | `{'1': 0, '2': 1, '4': 1}` | `1` | `1` | `2` | - |
| 11 | Before line 12: counts[value] -= copies | `[1, 2, 4]` | `3` | `0` | `{'1': 0, '2': 1, '4': 1}` | `1` | `1` | `2` | - |
| 12 | Before line 9: for value in range(start, start + group_size): | `[1, 2, 4]` | `3` | `0` | `{'1': 0, '2': 0, '4': 1}` | `1` | `1` | `2` | - |
| 13 | Before line 10: if counts[value] < copies: | `[1, 2, 4]` | `3` | `0` | `{'1': 0, '2': 0, '4': 1}` | `1` | `1` | `3` | - |
| 14 | Before line 11: return False | `[1, 2, 4]` | `3` | `0` | `{'1': 0, '2': 0, '4': 1}` | `1` | `1` | `3` | - |
| 15 | Return False. | `[1, 2, 4]` | `3` | `0` | `{'1': 0, '2': 0, '4': 1}` | `1` | `1` | `3` | `False` |

The outer call returns `False`, matching the notebook case. Time O(n + d log d) average, with d distinct values; auxiliary space O(d), bounded by O(n).

### Mental model

- Before processing a start, every smaller card has already been assigned.
- The smallest remaining value must start a group.
- Checking divisibility alone does not detect a missing middle value.
