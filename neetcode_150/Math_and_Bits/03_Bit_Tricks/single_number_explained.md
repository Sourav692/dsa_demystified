# Single Number: execution traces

[Notebook](single_number.ipynb) | [Interactive walkthrough](single_number.html)

Each state row is captured before its named line executes. A return row records the output. This convention matches the code highlight in the walkthrough.

```text
input: [4, 1, 2, 1, 2]
XOR:    4  5  7  6  4
```

## Toggle a set

Add the first occurrence and remove the second. One value remains.

Input: `[4, 1, 2, 1, 2]`.

```python
def single_number_set(nums: list[int]) -> int:
    unpaired = set()
    for value in nums:
        if value in unpaired:
            unpaired.remove(value)
        else:
            unpaired.add(value)
    return next(iter(unpaired))  # Exactly one value remains by the contract.
```

| Line / code | What it does |
|---|---|
| 1: `def single_number_set(nums: list[int]) -> int:` | Return the result for the current state. |
| 2: `unpaired = set()` | Create a set to hold values seen an odd number of times. |
| 3: `for value in nums:` | Visit the next input value in its original order. |
| 4: `if value in unpaired:` | Check whether this value already has an unmatched occurrence. |
| 5: `unpaired.remove(value)` | Cancel its first occurrence with the second. |
| 6: `else:` | Handle a value whose first unmatched occurrence has arrived. |
| 7: `unpaired.add(value)` | Store the first unmatched occurrence. |
| 8: `return next(iter(unpaired))  # Exactly one value remains by the contract.` | Return the result for the current state. |

### Input `[4, 1, 2, 1, 2]`

| Step | Action | `nums` | `unpaired` | `value` | Output |
|---|---|---|---|---|---|
| 0 | Before: unpaired = set() | `[4, 1, 2, 1, 2]` | `-` | `-` | - |
| 1 | Before: for value in nums: | `[4, 1, 2, 1, 2]` | `[]` | `-` | - |
| 2 | Before: if value in unpaired: | `[4, 1, 2, 1, 2]` | `[]` | `4` | - |
| 3 | Before: unpaired.add(value) | `[4, 1, 2, 1, 2]` | `[]` | `4` | - |
| 4 | Before: for value in nums: | `[4, 1, 2, 1, 2]` | `[4]` | `4` | - |
| 5 | Before: if value in unpaired: | `[4, 1, 2, 1, 2]` | `[4]` | `1` | - |
| 6 | Before: unpaired.add(value) | `[4, 1, 2, 1, 2]` | `[4]` | `1` | - |
| 7 | Before: for value in nums: | `[4, 1, 2, 1, 2]` | `[1, 4]` | `1` | - |
| 8 | Before: if value in unpaired: | `[4, 1, 2, 1, 2]` | `[1, 4]` | `2` | - |
| 9 | Before: unpaired.add(value) | `[4, 1, 2, 1, 2]` | `[1, 4]` | `2` | - |
| 10 | Before: for value in nums: | `[4, 1, 2, 1, 2]` | `[1, 2, 4]` | `2` | - |
| 11 | Before: if value in unpaired: | `[4, 1, 2, 1, 2]` | `[1, 2, 4]` | `1` | - |
| 12 | Before: unpaired.remove(value) | `[4, 1, 2, 1, 2]` | `[1, 2, 4]` | `1` | - |
| 13 | Before: for value in nums: | `[4, 1, 2, 1, 2]` | `[2, 4]` | `1` | - |
| 14 | Before: if value in unpaired: | `[4, 1, 2, 1, 2]` | `[2, 4]` | `2` | - |
| 15 | Before: unpaired.remove(value) | `[4, 1, 2, 1, 2]` | `[2, 4]` | `2` | - |
| 16 | Before: for value in nums: | `[4, 1, 2, 1, 2]` | `[4]` | `2` | - |
| 17 | Before: return next(iter(unpaired))  | `[4, 1, 2, 1, 2]` | `[4]` | `2` | - |
| 18 | Return 4. | `[4, 1, 2, 1, 2]` | `[4]` | `2` | `4` |

Returned `4`, matching the notebook case. O(n) average time; O(n) auxiliary space. This baseline does not meet the target memory bound.

### Input `[0]`

| Step | Action | `nums` | `unpaired` | `value` | Output |
|---|---|---|---|---|---|
| 0 | Before: unpaired = set() | `[0]` | `-` | `-` | - |
| 1 | Before: for value in nums: | `[0]` | `[]` | `-` | - |
| 2 | Before: if value in unpaired: | `[0]` | `[]` | `0` | - |
| 3 | Before: unpaired.add(value) | `[0]` | `[]` | `0` | - |
| 4 | Before: for value in nums: | `[0]` | `[0]` | `0` | - |
| 5 | Before: return next(iter(unpaired))  | `[0]` | `[0]` | `0` | - |
| 6 | Return 0. | `[0]` | `[0]` | `0` | `0` |

Returned `0`, matching the notebook case. O(n) average time; O(n) auxiliary space. This baseline does not meet the target memory bound.

### Mental model

- Use XOR cancellation when every other value occurs exactly twice.
- State the invariant: the accumulator is the XOR of the visited prefix.
- Do not replace XOR with OR or addition. Those operations do not cancel equal pairs.
- Related practice: Missing Number cancels indices against values, Number of 1 Bits clears set bits, and Sum of Two Integers separates sum bits from carry bits.
- A value occurring three times violates this problem's contract and requires different logic.

## XOR accumulator

XOR each value into one accumulator. Equal pairs cancel regardless of order.

Input: `[4, 1, 2, 1, 2]`.

```python
def single_number_xor(nums: list[int]) -> int:
    answer = 0
    for value in nums:
        answer ^= value  # Equal values cancel, even when separated.
    return answer
```

| Line / code | What it does |
|---|---|
| 1: `def single_number_xor(nums: list[int]) -> int:` | Return the result for the current state. |
| 2: `answer = 0` | Start with the XOR identity value. |
| 3: `for value in nums:` | Visit the next input value in its original order. |
| 4: `answer ^= value  # Equal values cancel, even when separated.` | Combine the next value with the XOR of the visited prefix. |
| 5: `return answer` | Return the result for the current state. |

### Input `[4, 1, 2, 1, 2]`

| Step | Action | `nums` | `answer` | `value` | Output |
|---|---|---|---|---|---|
| 0 | Before: answer = 0 | `[4, 1, 2, 1, 2]` | `-` | `-` | - |
| 1 | Before: for value in nums: | `[4, 1, 2, 1, 2]` | `0` | `-` | - |
| 2 | Before: answer ^= value  | `[4, 1, 2, 1, 2]` | `0` | `4` | - |
| 3 | Before: for value in nums: | `[4, 1, 2, 1, 2]` | `4` | `4` | - |
| 4 | Before: answer ^= value  | `[4, 1, 2, 1, 2]` | `4` | `1` | - |
| 5 | Before: for value in nums: | `[4, 1, 2, 1, 2]` | `5` | `1` | - |
| 6 | Before: answer ^= value  | `[4, 1, 2, 1, 2]` | `5` | `2` | - |
| 7 | Before: for value in nums: | `[4, 1, 2, 1, 2]` | `7` | `2` | - |
| 8 | Before: answer ^= value  | `[4, 1, 2, 1, 2]` | `7` | `1` | - |
| 9 | Before: for value in nums: | `[4, 1, 2, 1, 2]` | `6` | `1` | - |
| 10 | Before: answer ^= value  | `[4, 1, 2, 1, 2]` | `6` | `2` | - |
| 11 | Before: for value in nums: | `[4, 1, 2, 1, 2]` | `4` | `2` | - |
| 12 | Before: return answer | `[4, 1, 2, 1, 2]` | `4` | `2` | - |
| 13 | Return 4. | `[4, 1, 2, 1, 2]` | `4` | `2` | `4` |

Returned `4`, matching the notebook case. O(n) time; O(1) auxiliary space for the bounded input values.

### Input `[0]`

| Step | Action | `nums` | `answer` | `value` | Output |
|---|---|---|---|---|---|
| 0 | Before: answer = 0 | `[0]` | `-` | `-` | - |
| 1 | Before: for value in nums: | `[0]` | `0` | `-` | - |
| 2 | Before: answer ^= value  | `[0]` | `0` | `0` | - |
| 3 | Before: for value in nums: | `[0]` | `0` | `0` | - |
| 4 | Before: return answer | `[0]` | `0` | `0` | - |
| 5 | Return 0. | `[0]` | `0` | `0` | `0` |

Returned `0`, matching the notebook case. O(n) time; O(1) auxiliary space for the bounded input values.

### Mental model

- Use XOR cancellation when every other value occurs exactly twice.
- State the invariant: the accumulator is the XOR of the visited prefix.
- Do not replace XOR with OR or addition. Those operations do not cancel equal pairs.
- Related practice: Missing Number cancels indices against values, Number of 1 Bits clears set bits, and Sum of Two Integers separates sum bits from carry bits.
- A value occurring three times violates this problem's contract and requires different logic.
