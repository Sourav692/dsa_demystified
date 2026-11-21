# Plus One: execution traces

These traces follow the two functions in [the executed notebook](plus_one.ipynb). The [interactive walkthrough](plus_one.html) uses the same examples and snapshots. Indices start at zero.

```text
index:   0  1  2
digits: [1, 9, 9]    199 + 1 = 200
```

## `plus_one_copy`

Copy the list and carry one through every digit. The original input stays unchanged.

```python
def plus_one_copy(digits: list[int]) -> list[int]:
    result = digits.copy()  # Preserve the caller's list.
    carry = 1
    for i in range(len(result) - 1, -1, -1):
        total = result[i] + carry
        result[i] = total % 10  # Keep only this place's digit.
        carry = total // 10  # Pass the tens place to the left.
    if carry:
        result.insert(0, carry)  # All original digits were 9.
    return result
```

| Line / code | What it does |
|---|---|
| 1: `def plus_one_copy(digits: list[int]) -> list[int]:` | Accept the digit list. |
| 2: `result = digits.copy()  # Preserve the caller's list.` | Allocate a separate working list. |
| 3: `carry = 1` | Start the addition with one carry. |
| 4: `for i in range(len(result) - 1, -1, -1):` | Visit every index from right to left. |
| 5: `total = result[i] + carry` | Add the carry to the current digit. |
| 6: `result[i] = total % 10  # Keep only this place's digit.` | Keep the ones place. |
| 7: `carry = total // 10  # Pass the tens place to the left.` | Compute the carry for the next position. |
| 8: `if carry:` | Check for overflow beyond the first digit. |
| 9: `result.insert(0, carry)  # All original digits were 9.` | Make room for the new leading digit when needed. |
| 10: `return result` | Return the separate result. |

### Main example: `[1, 9, 9]`

| Step | Action | `i` | `total` | `carry` | `result` | Output |
|---|---|---|---|---|---|---|
| 0 | Start with [1, 9, 9]. | - | - | - | - | - |
| 1 | Copy the input into result. | - | - | - | `[1, 9, 9]` | - |
| 2 | Set carry to 1. | - | - | `1` | `[1, 9, 9]` | - |
| 3 | Visit index 2. | `2` | - | `1` | `[1, 9, 9]` | - |
| 4 | Add the digit and carry: total = 10. | `2` | `10` | `1` | `[1, 9, 9]` | - |
| 5 | Store total % 10 = 0 at index 2. | `2` | `10` | `1` | `[1, 9, 0]` | - |
| 6 | Pass total // 10 = 1 to the left. | `2` | `10` | `1` | `[1, 9, 0]` | - |
| 7 | Visit index 1. | `1` | `10` | `1` | `[1, 9, 0]` | - |
| 8 | Add the digit and carry: total = 10. | `1` | `10` | `1` | `[1, 9, 0]` | - |
| 9 | Store total % 10 = 0 at index 1. | `1` | `10` | `1` | `[1, 0, 0]` | - |
| 10 | Pass total // 10 = 1 to the left. | `1` | `10` | `1` | `[1, 0, 0]` | - |
| 11 | Visit index 0. | `0` | `10` | `1` | `[1, 0, 0]` | - |
| 12 | Add the digit and carry: total = 2. | `0` | `2` | `1` | `[1, 0, 0]` | - |
| 13 | Store total % 10 = 2 at index 0. | `0` | `2` | `1` | `[2, 0, 0]` | - |
| 14 | Pass total // 10 = 0 to the left. | `0` | `2` | `0` | `[2, 0, 0]` | - |
| 15 | Check whether a carry remains. | `0` | `2` | `0` | `[2, 0, 0]` | - |
| 16 | Return [2, 0, 0]. | `0` | `2` | `0` | `[2, 0, 0]` | `[2, 0, 0]` |

The returned value is `[2, 0, 0]`, matching the notebook assertion for `[1, 9, 9]`.
Time is O(n) and extra space is O(n): the function copies and visits every digit.

### Overflow example: `[9, 9]`

```text
[9, 9] + 1 = [1, 0, 0]
```

| Step | Action | `i` | `total` | `carry` | `result` | Output |
|---|---|---|---|---|---|---|
| 0 | Start with [9, 9]. | - | - | - | - | - |
| 1 | Copy the input into result. | - | - | - | `[9, 9]` | - |
| 2 | Set carry to 1. | - | - | `1` | `[9, 9]` | - |
| 3 | Visit index 1. | `1` | - | `1` | `[9, 9]` | - |
| 4 | Add the digit and carry: total = 10. | `1` | `10` | `1` | `[9, 9]` | - |
| 5 | Store total % 10 = 0 at index 1. | `1` | `10` | `1` | `[9, 0]` | - |
| 6 | Pass total // 10 = 1 to the left. | `1` | `10` | `1` | `[9, 0]` | - |
| 7 | Visit index 0. | `0` | `10` | `1` | `[9, 0]` | - |
| 8 | Add the digit and carry: total = 10. | `0` | `10` | `1` | `[9, 0]` | - |
| 9 | Store total % 10 = 0 at index 0. | `0` | `10` | `1` | `[0, 0]` | - |
| 10 | Pass total // 10 = 1 to the left. | `0` | `10` | `1` | `[0, 0]` | - |
| 11 | Check whether a carry remains. | `0` | `10` | `1` | `[0, 0]` | - |
| 12 | Insert the remaining carry at the front. | `0` | `10` | `1` | `[1, 0, 0]` | - |
| 13 | Return [1, 0, 0]. | `0` | `10` | `1` | `[1, 0, 0]` | `[1, 0, 0]` |

The returned value is `[1, 0, 0]`, matching the notebook assertion for `[9, 9]`.
The original input remains `[9, 9]`. The copied result gains a new leading digit.

### Mental model

- Each iteration finishes one decimal place.
- `% 10` stores a valid digit even when total is 10.
- `// 10` records whether one still needs to move left.
- Continuing with carry zero copies the unchanged prefix through the same arithmetic.

## `plus_one_optimal`

Change trailing 9s to zeros, then increment the first smaller digit and return.

```python
def plus_one_optimal(digits: list[int]) -> list[int]:
    for i in range(len(digits) - 1, -1, -1):
        if digits[i] < 9:
            digits[i] += 1
            return digits  # No carry remains, so the prefix stays unchanged.
        digits[i] = 0  # A 9 becomes 0 and carries one to the left.
    return [1] + digits  # All n digits overflowed; allocate the n+1 digit output.
```

| Line / code | What it does |
|---|---|
| 1: `def plus_one_optimal(digits: list[int]) -> list[int]:` | Accept the caller's digit list. |
| 2: `for i in range(len(digits) - 1, -1, -1):` | Visit indices from right to left. |
| 3: `if digits[i] < 9:` | Check whether this digit can absorb the carry. |
| 4: `digits[i] += 1` | Absorb one without overflowing. |
| 5: `return digits  # No carry remains, so the prefix stays unchanged.` | Stop before changing the prefix. |
| 6: `digits[i] = 0  # A 9 becomes 0 and carries one to the left.` | Turn a 9 into 0 and continue carrying. |
| 7: `return [1] + digits  # All n digits overflowed; allocate the n+1 digit output.` | Return the longer answer after every digit overflowed. |

### Main example: `[1, 9, 9]`

| Step | Action | `i` | `digits` | Output |
|---|---|---|---|---|
| 0 | Start with [1, 9, 9]. | - | `[1, 9, 9]` | - |
| 1 | Visit index 2. | `2` | `[1, 9, 9]` | - |
| 2 | Check 9 < 9: False. | `2` | `[1, 9, 9]` | - |
| 3 | Set index 2 to 0; carry one left. | `2` | `[1, 9, 0]` | - |
| 4 | Visit index 1. | `1` | `[1, 9, 0]` | - |
| 5 | Check 9 < 9: False. | `1` | `[1, 9, 0]` | - |
| 6 | Set index 1 to 0; carry one left. | `1` | `[1, 0, 0]` | - |
| 7 | Visit index 0. | `0` | `[1, 0, 0]` | - |
| 8 | Check 1 < 9: True. | `0` | `[1, 0, 0]` | - |
| 9 | Increment index 0; the carry ends. | `0` | `[2, 0, 0]` | - |
| 10 | Return the updated input [2, 0, 0]. | `0` | `[2, 0, 0]` | `[2, 0, 0]` |

The returned value is `[2, 0, 0]`, matching the notebook assertion for `[1, 9, 9]`.
Time is O(t + 1) for t trailing 9s followed by a smaller digit, and O(n) in the worst case. Auxiliary space is O(1). The overflow branch allocates O(n) output storage.

### Overflow example: `[9, 9]`

```text
[9, 9] + 1 = [1, 0, 0]
```

| Step | Action | `i` | `digits` | Output |
|---|---|---|---|---|
| 0 | Start with [9, 9]. | - | `[9, 9]` | - |
| 1 | Visit index 1. | `1` | `[9, 9]` | - |
| 2 | Check 9 < 9: False. | `1` | `[9, 9]` | - |
| 3 | Set index 1 to 0; carry one left. | `1` | `[9, 0]` | - |
| 4 | Visit index 0. | `0` | `[9, 0]` | - |
| 5 | Check 9 < 9: False. | `0` | `[9, 0]` | - |
| 6 | Set index 0 to 0; carry one left. | `0` | `[0, 0]` | - |
| 7 | Every digit overflowed. Return a new list [1, 0, 0]. | `0` | `[0, 0]` | `[1, 0, 0]` |

The returned value is `[1, 0, 0]`, matching the notebook assertion for `[9, 9]`.
The original input is now `[0, 0]`. The returned `[1, 0, 0]` is a different list, as checked by the notebook's mutation assertions.

### Mental model

- A processed suffix of zeros means its old 9s overflowed.
- A digit below 9 ends the carry, making the unvisited prefix final.
- Reaching the end of the loop proves every original digit was 9.
- An all-9s answer requires one extra output position.

## Common confusions

- Incrementing only the final digit can create an invalid digit of 10.
- Processing from the left cannot resolve a carry originating at the ones place.
- Returning the zeroed input after an all-9s scan loses the leading 1.
- O(1) auxiliary space does not mean the longer output takes no memory.
- Passing `digits.copy()` to preserve the caller's input adds O(n) copying time and storage.
