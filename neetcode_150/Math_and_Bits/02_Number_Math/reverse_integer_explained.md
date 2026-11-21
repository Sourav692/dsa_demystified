# Reverse Integer: execution traces

These tables follow [the executed notebook](reverse_integer.ipynb) and use the same state snapshots as [the interactive walkthrough](reverse_integer.html). The main example is `-123`, whose answer is `-321`.

```text
input digits:    -123
popped digits:   -3, -2, -1
result:          -3, -32, -321
```

## `reverse_integer_string`

Reverse digit text and check the range afterward. This baseline uses Python integers beyond the signed 32-bit domain.

```python
def reverse_integer_string(x: int) -> int:
    negative = x < 0
    text = str(x).lstrip("-")
    reversed_text = text[::-1]
    value = int(reversed_text)
    if negative:
        value = -value
    return value if -(2**31) <= value <= 2**31 - 1 else 0
```

| Line / code | What it does |
|---|---|
| 1: `def reverse_integer_string(x: int) -> int:` | Accept a signed integer. |
| 2: `negative = x < 0` | Record the sign. |
| 3: `text = str(x).lstrip("-")` | Get digits without a minus sign. |
| 4: `reversed_text = text[::-1]` | Copy the digit text in reverse order. |
| 5: `value = int(reversed_text)` | Convert the reversed text into a Python integer. |
| 6: `if negative:` | Check the saved sign. |
| 7: `value = -value` | Restore the sign when needed. |
| 8: `return value if -(2**31) <= value <= 2**31 - 1 else 0` | Return the value if it fits signed 32 bits, otherwise zero. |

### Trace: `-123`

| Step | Action | State after operation |
|---|---|---|
| 0 | Start with -123. | `not set` |
| 1 | negative = True. | `negative: True` |
| 2 | Remove the sign from the decimal text. | `negative: True / text: 123` |
| 3 | Reverse the text. | `negative: True / text: 123 / reversed_text: 321` |
| 4 | Parse the reversed digits. | `negative: True / text: 123 / reversed_text: 321 / value: 321` |
| 5 | Check whether the sign was negative. | `negative: True / text: 123 / reversed_text: 321 / value: 321` |
| 6 | Restore the negative sign. | `negative: True / text: 123 / reversed_text: 321 / value: -321` |
| 7 | Return -321 after the range check. | `negative: True / text: 123 / reversed_text: 321 / value: -321 / returned: -321` |

The return value is `-321`, matching the notebook assertion for `-123`.

### Trace: `1534236469`

| Step | Action | State after operation |
|---|---|---|
| 0 | Start with 1534236469. | `not set` |
| 1 | negative = False. | `negative: False` |
| 2 | Remove the sign from the decimal text. | `negative: False / text: 1534236469` |
| 3 | Reverse the text. | `negative: False / text: 1534236469 / reversed_text: 9646324351` |
| 4 | Parse the reversed digits. | `negative: False / text: 1534236469 / reversed_text: 9646324351 / value: 9646324351` |
| 5 | Check whether the sign was negative. | `negative: False / text: 1534236469 / reversed_text: 9646324351 / value: 9646324351` |
| 6 | Return 0 after the range check. | `negative: False / text: 1534236469 / reversed_text: 9646324351 / value: 9646324351 / returned: 0` |

The return value is `0`, matching the notebook assertion for `1534236469`.

Time is O(d), with d decimal digits. Extra space is O(d) for temporary text. The range check follows conversion, which makes this a Python baseline.

### Mental model

- The sign belongs to the whole number, not to the reversed text.
- A leading zero in the reversed text contributes no value.
- A valid input can produce an invalid reversed output.

## `reverse_integer_optimal`

Build the reversed value in the negative range and reject overflow before multiplying or adding.

```python
def reverse_integer_optimal(x: int) -> int:
    negative = x < 0
    remaining = x if negative else -x  # Keep the magnitude in the negative range.
    result = 0
    last_digit = -8 if negative else -7
    while remaining:
        quotient, digit = divmod(remaining, 10)
        if digit:
            quotient += 1  # Convert floor division into truncation toward zero.
            digit -= 10  # The popped digit is nonpositive.
        if result < -214748364 or (result == -214748364 and digit < last_digit):
            return 0  # Reject before multiplying or adding outside signed 32 bits.
        result = result * 10 + digit
        remaining = quotient
    return result if negative else -result
```

| Line / code | What it does |
|---|---|
| 1: `def reverse_integer_optimal(x: int) -> int:` | Accept a signed integer. |
| 2: `negative = x < 0` | Record the original sign. |
| 3: `remaining = x if negative else -x  # Keep the magnitude in the negative range.` | Keep remaining input in the negative range. |
| 4: `result = 0` | Start with no processed digits. |
| 5: `last_digit = -8 if negative else -7` | Choose the correct lower-bound final digit. |
| 6: `while remaining:` | Process the unconsumed prefix. |
| 7: `quotient, digit = divmod(remaining, 10)` | Pop a quotient and remainder using Python floor division. |
| 8: `if digit:` | Detect when floor division differs from truncation. |
| 9: `quotient += 1  # Convert floor division into truncation toward zero.` | Correct the quotient toward zero. |
| 10: `digit -= 10  # The popped digit is nonpositive.` | Correct the remainder to a nonpositive digit. |
| 11: `if result < -214748364 or (result == -214748364 and digit < last_digit):` | Check the multiply/add bound before touching the result. |
| 12: `return 0  # Reject before multiplying or adding outside signed 32 bits.` | Return zero before any overflow. |
| 13: `result = result * 10 + digit` | Append one digit. |
| 14: `remaining = quotient` | Discard the processed place. |
| 15: `return result if negative else -result` | Restore the original sign. |

### Trace: `-123`

| Step | Action | State after operation |
|---|---|---|
| 0 | Start with -123. | `not set` |
| 1 | negative = True. | `negative: True` |
| 2 | Keep the remaining input nonpositive. | `negative: True / remaining: -123` |
| 3 | Start the accumulator at 0. | `negative: True / remaining: -123 / result: 0` |
| 4 | The final allowed boundary digit is -8. | `negative: True / remaining: -123 / result: 0 / last_digit: -8` |
| 5 | The remaining input is nonzero. | `negative: True / remaining: -123 / result: 0 / last_digit: -8` |
| 6 | Divide by 10 with Python floor semantics. | `negative: True / remaining: -123 / result: 0 / last_digit: -8 / quotient: -13 / digit: 7` |
| 7 | Check whether the remainder is nonzero. | `negative: True / remaining: -123 / result: 0 / last_digit: -8 / quotient: -13 / digit: 7` |
| 8 | Adjust the quotient toward zero. | `negative: True / remaining: -123 / result: 0 / last_digit: -8 / quotient: -12 / digit: 7` |
| 9 | Use the matching nonpositive popped digit. | `negative: True / remaining: -123 / result: 0 / last_digit: -8 / quotient: -12 / digit: -3` |
| 10 | Check before append: overflow = False. | `negative: True / remaining: -123 / result: 0 / last_digit: -8 / quotient: -12 / digit: -3 / overflow: False` |
| 11 | Append the popped digit to the negative result. | `negative: True / remaining: -123 / result: -3 / last_digit: -8 / quotient: -12 / digit: -3 / overflow: False` |
| 12 | Continue with the remaining prefix. | `negative: True / remaining: -12 / result: -3 / last_digit: -8 / quotient: -12 / digit: -3 / overflow: False` |
| 13 | The remaining input is nonzero. | `negative: True / remaining: -12 / result: -3 / last_digit: -8 / quotient: -12 / digit: -3 / overflow: False` |
| 14 | Divide by 10 with Python floor semantics. | `negative: True / remaining: -12 / result: -3 / last_digit: -8 / quotient: -2 / digit: 8 / overflow: False` |
| 15 | Check whether the remainder is nonzero. | `negative: True / remaining: -12 / result: -3 / last_digit: -8 / quotient: -2 / digit: 8 / overflow: False` |
| 16 | Adjust the quotient toward zero. | `negative: True / remaining: -12 / result: -3 / last_digit: -8 / quotient: -1 / digit: 8 / overflow: False` |
| 17 | Use the matching nonpositive popped digit. | `negative: True / remaining: -12 / result: -3 / last_digit: -8 / quotient: -1 / digit: -2 / overflow: False` |
| 18 | Check before append: overflow = False. | `negative: True / remaining: -12 / result: -3 / last_digit: -8 / quotient: -1 / digit: -2 / overflow: False` |
| 19 | Append the popped digit to the negative result. | `negative: True / remaining: -12 / result: -32 / last_digit: -8 / quotient: -1 / digit: -2 / overflow: False` |
| 20 | Continue with the remaining prefix. | `negative: True / remaining: -1 / result: -32 / last_digit: -8 / quotient: -1 / digit: -2 / overflow: False` |
| 21 | The remaining input is nonzero. | `negative: True / remaining: -1 / result: -32 / last_digit: -8 / quotient: -1 / digit: -2 / overflow: False` |
| 22 | Divide by 10 with Python floor semantics. | `negative: True / remaining: -1 / result: -32 / last_digit: -8 / quotient: -1 / digit: 9 / overflow: False` |
| 23 | Check whether the remainder is nonzero. | `negative: True / remaining: -1 / result: -32 / last_digit: -8 / quotient: -1 / digit: 9 / overflow: False` |
| 24 | Adjust the quotient toward zero. | `negative: True / remaining: -1 / result: -32 / last_digit: -8 / quotient: 0 / digit: 9 / overflow: False` |
| 25 | Use the matching nonpositive popped digit. | `negative: True / remaining: -1 / result: -32 / last_digit: -8 / quotient: 0 / digit: -1 / overflow: False` |
| 26 | Check before append: overflow = False. | `negative: True / remaining: -1 / result: -32 / last_digit: -8 / quotient: 0 / digit: -1 / overflow: False` |
| 27 | Append the popped digit to the negative result. | `negative: True / remaining: -1 / result: -321 / last_digit: -8 / quotient: 0 / digit: -1 / overflow: False` |
| 28 | Continue with the remaining prefix. | `negative: True / remaining: 0 / result: -321 / last_digit: -8 / quotient: 0 / digit: -1 / overflow: False` |
| 29 | Return -321 with the original sign. | `negative: True / remaining: 0 / result: -321 / last_digit: -8 / quotient: 0 / digit: -1 / overflow: False / returned: -321` |

The return value is `-321`, matching the notebook assertion for `-123`.

### Trace: `1534236469`

| Step | Action | State after operation |
|---|---|---|
| 0 | Start with 1534236469. | `not set` |
| 1 | negative = False. | `negative: False` |
| 2 | Keep the remaining input nonpositive. | `negative: False / remaining: -1534236469` |
| 3 | Start the accumulator at 0. | `negative: False / remaining: -1534236469 / result: 0` |
| 4 | The final allowed boundary digit is -7. | `negative: False / remaining: -1534236469 / result: 0 / last_digit: -7` |
| 5 | The remaining input is nonzero. | `negative: False / remaining: -1534236469 / result: 0 / last_digit: -7` |
| 6 | Divide by 10 with Python floor semantics. | `negative: False / remaining: -1534236469 / result: 0 / last_digit: -7 / quotient: -153423647 / digit: 1` |
| 7 | Check whether the remainder is nonzero. | `negative: False / remaining: -1534236469 / result: 0 / last_digit: -7 / quotient: -153423647 / digit: 1` |
| 8 | Adjust the quotient toward zero. | `negative: False / remaining: -1534236469 / result: 0 / last_digit: -7 / quotient: -153423646 / digit: 1` |
| 9 | Use the matching nonpositive popped digit. | `negative: False / remaining: -1534236469 / result: 0 / last_digit: -7 / quotient: -153423646 / digit: -9` |
| 10 | Check before append: overflow = False. | `negative: False / remaining: -1534236469 / result: 0 / last_digit: -7 / quotient: -153423646 / digit: -9 / overflow: False` |
| 11 | Append the popped digit to the negative result. | `negative: False / remaining: -1534236469 / result: -9 / last_digit: -7 / quotient: -153423646 / digit: -9 / overflow: False` |
| 12 | Continue with the remaining prefix. | `negative: False / remaining: -153423646 / result: -9 / last_digit: -7 / quotient: -153423646 / digit: -9 / overflow: False` |
| 13 | The remaining input is nonzero. | `negative: False / remaining: -153423646 / result: -9 / last_digit: -7 / quotient: -153423646 / digit: -9 / overflow: False` |
| 14 | Divide by 10 with Python floor semantics. | `negative: False / remaining: -153423646 / result: -9 / last_digit: -7 / quotient: -15342365 / digit: 4 / overflow: False` |
| 15 | Check whether the remainder is nonzero. | `negative: False / remaining: -153423646 / result: -9 / last_digit: -7 / quotient: -15342365 / digit: 4 / overflow: False` |
| 16 | Adjust the quotient toward zero. | `negative: False / remaining: -153423646 / result: -9 / last_digit: -7 / quotient: -15342364 / digit: 4 / overflow: False` |
| 17 | Use the matching nonpositive popped digit. | `negative: False / remaining: -153423646 / result: -9 / last_digit: -7 / quotient: -15342364 / digit: -6 / overflow: False` |
| 18 | Check before append: overflow = False. | `negative: False / remaining: -153423646 / result: -9 / last_digit: -7 / quotient: -15342364 / digit: -6 / overflow: False` |
| 19 | Append the popped digit to the negative result. | `negative: False / remaining: -153423646 / result: -96 / last_digit: -7 / quotient: -15342364 / digit: -6 / overflow: False` |
| 20 | Continue with the remaining prefix. | `negative: False / remaining: -15342364 / result: -96 / last_digit: -7 / quotient: -15342364 / digit: -6 / overflow: False` |
| 21 | The remaining input is nonzero. | `negative: False / remaining: -15342364 / result: -96 / last_digit: -7 / quotient: -15342364 / digit: -6 / overflow: False` |
| 22 | Divide by 10 with Python floor semantics. | `negative: False / remaining: -15342364 / result: -96 / last_digit: -7 / quotient: -1534237 / digit: 6 / overflow: False` |
| 23 | Check whether the remainder is nonzero. | `negative: False / remaining: -15342364 / result: -96 / last_digit: -7 / quotient: -1534237 / digit: 6 / overflow: False` |
| 24 | Adjust the quotient toward zero. | `negative: False / remaining: -15342364 / result: -96 / last_digit: -7 / quotient: -1534236 / digit: 6 / overflow: False` |
| 25 | Use the matching nonpositive popped digit. | `negative: False / remaining: -15342364 / result: -96 / last_digit: -7 / quotient: -1534236 / digit: -4 / overflow: False` |
| 26 | Check before append: overflow = False. | `negative: False / remaining: -15342364 / result: -96 / last_digit: -7 / quotient: -1534236 / digit: -4 / overflow: False` |
| 27 | Append the popped digit to the negative result. | `negative: False / remaining: -15342364 / result: -964 / last_digit: -7 / quotient: -1534236 / digit: -4 / overflow: False` |
| 28 | Continue with the remaining prefix. | `negative: False / remaining: -1534236 / result: -964 / last_digit: -7 / quotient: -1534236 / digit: -4 / overflow: False` |
| 29 | The remaining input is nonzero. | `negative: False / remaining: -1534236 / result: -964 / last_digit: -7 / quotient: -1534236 / digit: -4 / overflow: False` |
| 30 | Divide by 10 with Python floor semantics. | `negative: False / remaining: -1534236 / result: -964 / last_digit: -7 / quotient: -153424 / digit: 4 / overflow: False` |
| 31 | Check whether the remainder is nonzero. | `negative: False / remaining: -1534236 / result: -964 / last_digit: -7 / quotient: -153424 / digit: 4 / overflow: False` |
| 32 | Adjust the quotient toward zero. | `negative: False / remaining: -1534236 / result: -964 / last_digit: -7 / quotient: -153423 / digit: 4 / overflow: False` |
| 33 | Use the matching nonpositive popped digit. | `negative: False / remaining: -1534236 / result: -964 / last_digit: -7 / quotient: -153423 / digit: -6 / overflow: False` |
| 34 | Check before append: overflow = False. | `negative: False / remaining: -1534236 / result: -964 / last_digit: -7 / quotient: -153423 / digit: -6 / overflow: False` |
| 35 | Append the popped digit to the negative result. | `negative: False / remaining: -1534236 / result: -9646 / last_digit: -7 / quotient: -153423 / digit: -6 / overflow: False` |
| 36 | Continue with the remaining prefix. | `negative: False / remaining: -153423 / result: -9646 / last_digit: -7 / quotient: -153423 / digit: -6 / overflow: False` |
| 37 | The remaining input is nonzero. | `negative: False / remaining: -153423 / result: -9646 / last_digit: -7 / quotient: -153423 / digit: -6 / overflow: False` |
| 38 | Divide by 10 with Python floor semantics. | `negative: False / remaining: -153423 / result: -9646 / last_digit: -7 / quotient: -15343 / digit: 7 / overflow: False` |
| 39 | Check whether the remainder is nonzero. | `negative: False / remaining: -153423 / result: -9646 / last_digit: -7 / quotient: -15343 / digit: 7 / overflow: False` |
| 40 | Adjust the quotient toward zero. | `negative: False / remaining: -153423 / result: -9646 / last_digit: -7 / quotient: -15342 / digit: 7 / overflow: False` |
| 41 | Use the matching nonpositive popped digit. | `negative: False / remaining: -153423 / result: -9646 / last_digit: -7 / quotient: -15342 / digit: -3 / overflow: False` |
| 42 | Check before append: overflow = False. | `negative: False / remaining: -153423 / result: -9646 / last_digit: -7 / quotient: -15342 / digit: -3 / overflow: False` |
| 43 | Append the popped digit to the negative result. | `negative: False / remaining: -153423 / result: -96463 / last_digit: -7 / quotient: -15342 / digit: -3 / overflow: False` |
| 44 | Continue with the remaining prefix. | `negative: False / remaining: -15342 / result: -96463 / last_digit: -7 / quotient: -15342 / digit: -3 / overflow: False` |
| 45 | The remaining input is nonzero. | `negative: False / remaining: -15342 / result: -96463 / last_digit: -7 / quotient: -15342 / digit: -3 / overflow: False` |
| 46 | Divide by 10 with Python floor semantics. | `negative: False / remaining: -15342 / result: -96463 / last_digit: -7 / quotient: -1535 / digit: 8 / overflow: False` |
| 47 | Check whether the remainder is nonzero. | `negative: False / remaining: -15342 / result: -96463 / last_digit: -7 / quotient: -1535 / digit: 8 / overflow: False` |
| 48 | Adjust the quotient toward zero. | `negative: False / remaining: -15342 / result: -96463 / last_digit: -7 / quotient: -1534 / digit: 8 / overflow: False` |
| 49 | Use the matching nonpositive popped digit. | `negative: False / remaining: -15342 / result: -96463 / last_digit: -7 / quotient: -1534 / digit: -2 / overflow: False` |
| 50 | Check before append: overflow = False. | `negative: False / remaining: -15342 / result: -96463 / last_digit: -7 / quotient: -1534 / digit: -2 / overflow: False` |
| 51 | Append the popped digit to the negative result. | `negative: False / remaining: -15342 / result: -964632 / last_digit: -7 / quotient: -1534 / digit: -2 / overflow: False` |
| 52 | Continue with the remaining prefix. | `negative: False / remaining: -1534 / result: -964632 / last_digit: -7 / quotient: -1534 / digit: -2 / overflow: False` |
| 53 | The remaining input is nonzero. | `negative: False / remaining: -1534 / result: -964632 / last_digit: -7 / quotient: -1534 / digit: -2 / overflow: False` |
| 54 | Divide by 10 with Python floor semantics. | `negative: False / remaining: -1534 / result: -964632 / last_digit: -7 / quotient: -154 / digit: 6 / overflow: False` |
| 55 | Check whether the remainder is nonzero. | `negative: False / remaining: -1534 / result: -964632 / last_digit: -7 / quotient: -154 / digit: 6 / overflow: False` |
| 56 | Adjust the quotient toward zero. | `negative: False / remaining: -1534 / result: -964632 / last_digit: -7 / quotient: -153 / digit: 6 / overflow: False` |
| 57 | Use the matching nonpositive popped digit. | `negative: False / remaining: -1534 / result: -964632 / last_digit: -7 / quotient: -153 / digit: -4 / overflow: False` |
| 58 | Check before append: overflow = False. | `negative: False / remaining: -1534 / result: -964632 / last_digit: -7 / quotient: -153 / digit: -4 / overflow: False` |
| 59 | Append the popped digit to the negative result. | `negative: False / remaining: -1534 / result: -9646324 / last_digit: -7 / quotient: -153 / digit: -4 / overflow: False` |
| 60 | Continue with the remaining prefix. | `negative: False / remaining: -153 / result: -9646324 / last_digit: -7 / quotient: -153 / digit: -4 / overflow: False` |
| 61 | The remaining input is nonzero. | `negative: False / remaining: -153 / result: -9646324 / last_digit: -7 / quotient: -153 / digit: -4 / overflow: False` |
| 62 | Divide by 10 with Python floor semantics. | `negative: False / remaining: -153 / result: -9646324 / last_digit: -7 / quotient: -16 / digit: 7 / overflow: False` |
| 63 | Check whether the remainder is nonzero. | `negative: False / remaining: -153 / result: -9646324 / last_digit: -7 / quotient: -16 / digit: 7 / overflow: False` |
| 64 | Adjust the quotient toward zero. | `negative: False / remaining: -153 / result: -9646324 / last_digit: -7 / quotient: -15 / digit: 7 / overflow: False` |
| 65 | Use the matching nonpositive popped digit. | `negative: False / remaining: -153 / result: -9646324 / last_digit: -7 / quotient: -15 / digit: -3 / overflow: False` |
| 66 | Check before append: overflow = False. | `negative: False / remaining: -153 / result: -9646324 / last_digit: -7 / quotient: -15 / digit: -3 / overflow: False` |
| 67 | Append the popped digit to the negative result. | `negative: False / remaining: -153 / result: -96463243 / last_digit: -7 / quotient: -15 / digit: -3 / overflow: False` |
| 68 | Continue with the remaining prefix. | `negative: False / remaining: -15 / result: -96463243 / last_digit: -7 / quotient: -15 / digit: -3 / overflow: False` |
| 69 | The remaining input is nonzero. | `negative: False / remaining: -15 / result: -96463243 / last_digit: -7 / quotient: -15 / digit: -3 / overflow: False` |
| 70 | Divide by 10 with Python floor semantics. | `negative: False / remaining: -15 / result: -96463243 / last_digit: -7 / quotient: -2 / digit: 5 / overflow: False` |
| 71 | Check whether the remainder is nonzero. | `negative: False / remaining: -15 / result: -96463243 / last_digit: -7 / quotient: -2 / digit: 5 / overflow: False` |
| 72 | Adjust the quotient toward zero. | `negative: False / remaining: -15 / result: -96463243 / last_digit: -7 / quotient: -1 / digit: 5 / overflow: False` |
| 73 | Use the matching nonpositive popped digit. | `negative: False / remaining: -15 / result: -96463243 / last_digit: -7 / quotient: -1 / digit: -5 / overflow: False` |
| 74 | Check before append: overflow = False. | `negative: False / remaining: -15 / result: -96463243 / last_digit: -7 / quotient: -1 / digit: -5 / overflow: False` |
| 75 | Append the popped digit to the negative result. | `negative: False / remaining: -15 / result: -964632435 / last_digit: -7 / quotient: -1 / digit: -5 / overflow: False` |
| 76 | Continue with the remaining prefix. | `negative: False / remaining: -1 / result: -964632435 / last_digit: -7 / quotient: -1 / digit: -5 / overflow: False` |
| 77 | The remaining input is nonzero. | `negative: False / remaining: -1 / result: -964632435 / last_digit: -7 / quotient: -1 / digit: -5 / overflow: False` |
| 78 | Divide by 10 with Python floor semantics. | `negative: False / remaining: -1 / result: -964632435 / last_digit: -7 / quotient: -1 / digit: 9 / overflow: False` |
| 79 | Check whether the remainder is nonzero. | `negative: False / remaining: -1 / result: -964632435 / last_digit: -7 / quotient: -1 / digit: 9 / overflow: False` |
| 80 | Adjust the quotient toward zero. | `negative: False / remaining: -1 / result: -964632435 / last_digit: -7 / quotient: 0 / digit: 9 / overflow: False` |
| 81 | Use the matching nonpositive popped digit. | `negative: False / remaining: -1 / result: -964632435 / last_digit: -7 / quotient: 0 / digit: -1 / overflow: False` |
| 82 | Check before append: overflow = True. | `negative: False / remaining: -1 / result: -964632435 / last_digit: -7 / quotient: 0 / digit: -1 / overflow: True` |
| 83 | Return 0 before unsafe arithmetic. | `negative: False / remaining: -1 / result: -964632435 / last_digit: -7 / quotient: 0 / digit: -1 / overflow: True / returned: 0` |

The return value is `0`, matching the notebook assertion for `1534236469`.

Time is O(d), with d decimal digits. Auxiliary space is O(1). All integer locals remain in the signed 32-bit range. The actual domain has at most ten digits.

### Mental model

- Negative accumulation can represent the minimum signed value without negating it.
- The division correction preserves `remaining = quotient * 10 + digit`.
- The guard protects the next operation before it executes.
- The sign-specific last digit handles the asymmetric signed bounds.

## Common confusions

- Python `-123 // 10` is `-13`, not `-12`. The correction is required for digit removal toward zero.
- Python `-123 % 10` is `7`. Using it as the appended signed digit would reverse the wrong value.
- Taking `abs(-2147483648)` would not fit a signed 32-bit positive variable in a fixed-width implementation.
- Returning zero for overflow is part of the required answer, not an input-validation error.
- The input is an integer. Trailing decimal zeros disappear in the reversed number, as in `120` becoming `21`.
