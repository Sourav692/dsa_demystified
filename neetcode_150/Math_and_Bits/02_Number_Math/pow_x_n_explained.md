# Pow(x, n): execution traces

These traces follow the exact functions in [the notebook](pow_x_n.ipynb). The [interactive walkthrough](pow_x_n.html) uses the same captured executions. A row marked "Before line" shows the state immediately before that line executes. A return row shows its value. Depth 0 is the outer call.

```text
x = 2.0, n = 5
2 * 2 * 2 * 2 * 2 = 32
5 = 4 + 1 = binary 101
```

## `pow_repeated`

Multiply by the normalized base once per exponent unit. A negative exponent first changes the base to its reciprocal.

```python
def pow_repeated(x: float, n: int) -> float:
    if n < 0:
        x = 1.0 / x  # A negative exponent uses the reciprocal base.
        n = -n
    result = 1.0
    for _ in range(n):
        result *= x
    return result
```

| Line / code | What it does |
|---|---|
| 1: `def pow_repeated(x: float, n: int) -> float:` | Accept the base and integer exponent. |
| 2: `if n < 0:` | Choose reciprocal normalization for negative exponents. |
| 3: `x = 1.0 / x  # A negative exponent uses the reciprocal base.` | Replace the base with its reciprocal. |
| 4: `n = -n` | Use a nonnegative exponent after normalization. |
| 5: `result = 1.0` | Start with the empty product, one. |
| 6: `for _ in range(n):` | Visit each multiplication in the linear baseline. |
| 7: `result *= x` | Include one more copy of the normalized base. |
| 8: `return result` | Return the accumulated approximation. |

### Full run: `x=2.0, n=5`

| Step | Action | `x` | `n` | `depth` | `result` | `_` | Return |
|---|---|---|---|---|---|---|---|
| 0 | Before line 2: if n < 0: | `2.0` | `5` | `0` | `-` | `-` | - |
| 1 | Before line 5: result = 1.0 | `2.0` | `5` | `0` | `-` | `-` | - |
| 2 | Before line 6: for _ in range(n): | `2.0` | `5` | `0` | `1.0` | `-` | - |
| 3 | Before line 7: result *= x | `2.0` | `5` | `0` | `1.0` | `0` | - |
| 4 | Before line 6: for _ in range(n): | `2.0` | `5` | `0` | `2.0` | `0` | - |
| 5 | Before line 7: result *= x | `2.0` | `5` | `0` | `2.0` | `1` | - |
| 6 | Before line 6: for _ in range(n): | `2.0` | `5` | `0` | `4.0` | `1` | - |
| 7 | Before line 7: result *= x | `2.0` | `5` | `0` | `4.0` | `2` | - |
| 8 | Before line 6: for _ in range(n): | `2.0` | `5` | `0` | `8.0` | `2` | - |
| 9 | Before line 7: result *= x | `2.0` | `5` | `0` | `8.0` | `3` | - |
| 10 | Before line 6: for _ in range(n): | `2.0` | `5` | `0` | `16.0` | `3` | - |
| 11 | Before line 7: result *= x | `2.0` | `5` | `0` | `16.0` | `4` | - |
| 12 | Before line 6: for _ in range(n): | `2.0` | `5` | `0` | `32.0` | `4` | - |
| 13 | Before line 8: return result | `2.0` | `5` | `0` | `32.0` | `4` | - |
| 14 | Return 32 from pow_repeated. | `2.0` | `5` | `0` | `32.0` | `4` | `32.0` |

The outer call returns `32.0`, matching the notebook assertion. Time O(N + 1), extra space O(1), where N = abs(n).

### Reciprocal run: `x=2.0, n=-3`

| Step | Action | `x` | `n` | `depth` | `result` | `_` | Return |
|---|---|---|---|---|---|---|---|
| 0 | Before line 2: if n < 0: | `2.0` | `-3` | `0` | `-` | `-` | - |
| 1 | Before line 3: x = 1.0 / x  # A negative exponent uses the reciprocal base. | `2.0` | `-3` | `0` | `-` | `-` | - |
| 2 | Before line 4: n = -n | `0.5` | `-3` | `0` | `-` | `-` | - |
| 3 | Before line 5: result = 1.0 | `0.5` | `3` | `0` | `-` | `-` | - |
| 4 | Before line 6: for _ in range(n): | `0.5` | `3` | `0` | `1.0` | `-` | - |
| 5 | Before line 7: result *= x | `0.5` | `3` | `0` | `1.0` | `0` | - |
| 6 | Before line 6: for _ in range(n): | `0.5` | `3` | `0` | `0.5` | `0` | - |
| 7 | Before line 7: result *= x | `0.5` | `3` | `0` | `0.5` | `1` | - |
| 8 | Before line 6: for _ in range(n): | `0.5` | `3` | `0` | `0.25` | `1` | - |
| 9 | Before line 7: result *= x | `0.5` | `3` | `0` | `0.25` | `2` | - |
| 10 | Before line 6: for _ in range(n): | `0.5` | `3` | `0` | `0.125` | `2` | - |
| 11 | Before line 8: return result | `0.5` | `3` | `0` | `0.125` | `2` | - |
| 12 | Return 0.125 from pow_repeated. | `0.5` | `3` | `0` | `0.125` | `2` | `0.125` |

The outer call returns `0.125`, matching the notebook assertion for the negative exponent.

### Mental model

- The accumulator contains the product of the factors already visited.
- Exponent normalization changes the base once before multiplication.
- Exponent zero leaves the initial result unchanged.

## `pow_recursive`

Compute one half-sized power, square it, and include one extra base for an odd exponent. Reuse the half result instead of making two recursive calls.

```python
def pow_recursive(x: float, n: int) -> float:
    if n < 0:
        x = 1.0 / x
        n = -n  # Python integers safely represent abs(-2**31).

    def half_power(exponent: int) -> float:
        if exponent == 0:
            return 1.0
        half = half_power(exponent // 2)  # Solve the half-sized problem once.
        squared = half * half
        return squared * x if exponent % 2 else squared

    return half_power(n)
```

| Line / code | What it does |
|---|---|
| 1: `def pow_recursive(x: float, n: int) -> float:` | Accept the base and integer exponent. |
| 2: `if n < 0:` | Choose reciprocal normalization for negative exponents. |
| 3: `x = 1.0 / x` | Replace the base with its reciprocal. |
| 4: `n = -n  # Python integers safely represent abs(-2**31).` | Use a nonnegative exponent after normalization. |
| 6: `def half_power(exponent: int) -> float:` | Define the recursive helper using the normalized outer base. |
| 7: `if exponent == 0:` | Recognize the empty product base case. |
| 8: `return 1.0` | Return one when no factors remain. |
| 9: `half = half_power(exponent // 2)  # Solve the half-sized problem once.` | Compute one half-sized power and wait for its result. |
| 10: `squared = half * half` | Reuse the half-power by squaring it. |
| 11: `return squared * x if exponent % 2 else squared` | Include one extra base only for an odd exponent. |
| 13: `return half_power(n)` | Start the helper on the normalized exponent. |

### Full run: `x=2.0, n=5`

| Step | Action | `n` | `x` | `depth` | `exponent` | `half` | `squared` | Return |
|---|---|---|---|---|---|---|---|---|
| 0 | Before line 2: if n < 0: | `5` | `2.0` | `0` | `-` | `-` | `-` | - |
| 1 | Before line 6: def half_power(exponent: int) -> float: | `5` | `2.0` | `0` | `-` | `-` | `-` | - |
| 2 | Before line 13: return half_power(n) | `5` | `2.0` | `0` | `-` | `-` | `-` | - |
| 3 | Before line 7: if exponent == 0: | `-` | `2.0` | `1` | `5` | `-` | `-` | - |
| 4 | Before line 9: half = half_power(exponent // 2)  # Solve the half-sized problem once. | `-` | `2.0` | `1` | `5` | `-` | `-` | - |
| 5 | Before line 7: if exponent == 0: | `-` | `2.0` | `2` | `2` | `-` | `-` | - |
| 6 | Before line 9: half = half_power(exponent // 2)  # Solve the half-sized problem once. | `-` | `2.0` | `2` | `2` | `-` | `-` | - |
| 7 | Before line 7: if exponent == 0: | `-` | `2.0` | `3` | `1` | `-` | `-` | - |
| 8 | Before line 9: half = half_power(exponent // 2)  # Solve the half-sized problem once. | `-` | `2.0` | `3` | `1` | `-` | `-` | - |
| 9 | Before line 7: if exponent == 0: | `-` | `2.0` | `4` | `0` | `-` | `-` | - |
| 10 | Before line 8: return 1.0 | `-` | `2.0` | `4` | `0` | `-` | `-` | - |
| 11 | Return 1 from half_power. | `-` | `2.0` | `4` | `0` | `-` | `-` | `1.0` |
| 12 | Before line 10: squared = half * half | `-` | `2.0` | `3` | `1` | `1.0` | `-` | - |
| 13 | Before line 11: return squared * x if exponent % 2 else squared | `-` | `2.0` | `3` | `1` | `1.0` | `1.0` | - |
| 14 | Return 2 from half_power. | `-` | `2.0` | `3` | `1` | `1.0` | `1.0` | `2.0` |
| 15 | Before line 10: squared = half * half | `-` | `2.0` | `2` | `2` | `2.0` | `-` | - |
| 16 | Before line 11: return squared * x if exponent % 2 else squared | `-` | `2.0` | `2` | `2` | `2.0` | `4.0` | - |
| 17 | Return 4 from half_power. | `-` | `2.0` | `2` | `2` | `2.0` | `4.0` | `4.0` |
| 18 | Before line 10: squared = half * half | `-` | `2.0` | `1` | `5` | `4.0` | `-` | - |
| 19 | Before line 11: return squared * x if exponent % 2 else squared | `-` | `2.0` | `1` | `5` | `4.0` | `16.0` | - |
| 20 | Return 32 from half_power. | `-` | `2.0` | `1` | `5` | `4.0` | `16.0` | `32.0` |
| 21 | Return 32 from pow_recursive. | `5` | `2.0` | `0` | `-` | `-` | `-` | `32.0` |

The outer call returns `32.0`, matching the notebook assertion. Time O(log(N + 1)), call-stack space O(log(N + 1)).

### Reciprocal run: `x=2.0, n=-3`

| Step | Action | `n` | `x` | `depth` | `exponent` | `half` | `squared` | Return |
|---|---|---|---|---|---|---|---|---|
| 0 | Before line 2: if n < 0: | `-3` | `2.0` | `0` | `-` | `-` | `-` | - |
| 1 | Before line 3: x = 1.0 / x | `-3` | `2.0` | `0` | `-` | `-` | `-` | - |
| 2 | Before line 4: n = -n  # Python integers safely represent abs(-2**31). | `-3` | `0.5` | `0` | `-` | `-` | `-` | - |
| 3 | Before line 6: def half_power(exponent: int) -> float: | `3` | `0.5` | `0` | `-` | `-` | `-` | - |
| 4 | Before line 13: return half_power(n) | `3` | `0.5` | `0` | `-` | `-` | `-` | - |
| 5 | Before line 7: if exponent == 0: | `-` | `0.5` | `1` | `3` | `-` | `-` | - |
| 6 | Before line 9: half = half_power(exponent // 2)  # Solve the half-sized problem once. | `-` | `0.5` | `1` | `3` | `-` | `-` | - |
| 7 | Before line 7: if exponent == 0: | `-` | `0.5` | `2` | `1` | `-` | `-` | - |
| 8 | Before line 9: half = half_power(exponent // 2)  # Solve the half-sized problem once. | `-` | `0.5` | `2` | `1` | `-` | `-` | - |
| 9 | Before line 7: if exponent == 0: | `-` | `0.5` | `3` | `0` | `-` | `-` | - |
| 10 | Before line 8: return 1.0 | `-` | `0.5` | `3` | `0` | `-` | `-` | - |
| 11 | Return 1 from half_power. | `-` | `0.5` | `3` | `0` | `-` | `-` | `1.0` |
| 12 | Before line 10: squared = half * half | `-` | `0.5` | `2` | `1` | `1.0` | `-` | - |
| 13 | Before line 11: return squared * x if exponent % 2 else squared | `-` | `0.5` | `2` | `1` | `1.0` | `1.0` | - |
| 14 | Return 0.5 from half_power. | `-` | `0.5` | `2` | `1` | `1.0` | `1.0` | `0.5` |
| 15 | Before line 10: squared = half * half | `-` | `0.5` | `1` | `3` | `0.5` | `-` | - |
| 16 | Before line 11: return squared * x if exponent % 2 else squared | `-` | `0.5` | `1` | `3` | `0.5` | `0.25` | - |
| 17 | Return 0.125 from half_power. | `-` | `0.5` | `1` | `3` | `0.5` | `0.25` | `0.125` |
| 18 | Return 0.125 from pow_recursive. | `3` | `0.5` | `0` | `-` | `-` | `-` | `0.125` |

The outer call returns `0.125`, matching the notebook assertion for the negative exponent.

### Mental model

- Each call waits for one smaller exponent, not two separate subcalls.
- Unwinding a call doubles the represented exponent by squaring.
- An odd exponent needs one factor that cannot be paired.

## `pow_iterative`

Read the exponent in binary from right to left. An odd bit selects the current base. Halve the exponent and square the base for the next bit.

```python
def pow_iterative(x: float, n: int) -> float:
    if n < 0:
        x = 1.0 / x
        n = -n
    result = 1.0
    base = x
    exponent = n
    while exponent:
        if exponent % 2:
            result *= base  # The current exponent bit selects this factor.
        exponent //= 2
        if exponent:
            base *= base  # Prepare the factor for the next exponent bit.
    return result
```

| Line / code | What it does |
|---|---|
| 1: `def pow_iterative(x: float, n: int) -> float:` | Accept the base and integer exponent. |
| 2: `if n < 0:` | Choose reciprocal normalization for negative exponents. |
| 3: `x = 1.0 / x` | Replace the base with its reciprocal. |
| 4: `n = -n` | Use a nonnegative exponent after normalization. |
| 5: `result = 1.0` | Start with the empty product, one. |
| 6: `base = x` | Set the first reusable power. |
| 7: `exponent = n` | Keep a separate count of unprocessed exponent bits. |
| 8: `while exponent:` | Continue until all exponent bits are consumed. |
| 9: `if exponent % 2:` | Check whether the lowest remaining bit selects this factor. |
| 10: `result *= base  # The current exponent bit selects this factor.` | Multiply in a selected binary power. |
| 11: `exponent //= 2` | Remove the lowest exponent bit. |
| 12: `if exponent:` | Avoid squaring after the final bit. |
| 13: `base *= base  # Prepare the factor for the next exponent bit.` | Prepare the factor associated with the next bit. |
| 14: `return result` | Return the accumulated approximation. |

### Full run: `x=2.0, n=5`

| Step | Action | `x` | `n` | `depth` | `result` | `base` | `exponent` | Return |
|---|---|---|---|---|---|---|---|---|
| 0 | Before line 2: if n < 0: | `2.0` | `5` | `0` | `-` | `-` | `-` | - |
| 1 | Before line 5: result = 1.0 | `2.0` | `5` | `0` | `-` | `-` | `-` | - |
| 2 | Before line 6: base = x | `2.0` | `5` | `0` | `1.0` | `-` | `-` | - |
| 3 | Before line 7: exponent = n | `2.0` | `5` | `0` | `1.0` | `2.0` | `-` | - |
| 4 | Before line 8: while exponent: | `2.0` | `5` | `0` | `1.0` | `2.0` | `5` | - |
| 5 | Before line 9: if exponent % 2: | `2.0` | `5` | `0` | `1.0` | `2.0` | `5` | - |
| 6 | Before line 10: result *= base  # The current exponent bit selects this factor. | `2.0` | `5` | `0` | `1.0` | `2.0` | `5` | - |
| 7 | Before line 11: exponent //= 2 | `2.0` | `5` | `0` | `2.0` | `2.0` | `5` | - |
| 8 | Before line 12: if exponent: | `2.0` | `5` | `0` | `2.0` | `2.0` | `2` | - |
| 9 | Before line 13: base *= base  # Prepare the factor for the next exponent bit. | `2.0` | `5` | `0` | `2.0` | `2.0` | `2` | - |
| 10 | Before line 8: while exponent: | `2.0` | `5` | `0` | `2.0` | `4.0` | `2` | - |
| 11 | Before line 9: if exponent % 2: | `2.0` | `5` | `0` | `2.0` | `4.0` | `2` | - |
| 12 | Before line 11: exponent //= 2 | `2.0` | `5` | `0` | `2.0` | `4.0` | `2` | - |
| 13 | Before line 12: if exponent: | `2.0` | `5` | `0` | `2.0` | `4.0` | `1` | - |
| 14 | Before line 13: base *= base  # Prepare the factor for the next exponent bit. | `2.0` | `5` | `0` | `2.0` | `4.0` | `1` | - |
| 15 | Before line 8: while exponent: | `2.0` | `5` | `0` | `2.0` | `16.0` | `1` | - |
| 16 | Before line 9: if exponent % 2: | `2.0` | `5` | `0` | `2.0` | `16.0` | `1` | - |
| 17 | Before line 10: result *= base  # The current exponent bit selects this factor. | `2.0` | `5` | `0` | `2.0` | `16.0` | `1` | - |
| 18 | Before line 11: exponent //= 2 | `2.0` | `5` | `0` | `32.0` | `16.0` | `1` | - |
| 19 | Before line 12: if exponent: | `2.0` | `5` | `0` | `32.0` | `16.0` | `0` | - |
| 20 | Before line 8: while exponent: | `2.0` | `5` | `0` | `32.0` | `16.0` | `0` | - |
| 21 | Before line 14: return result | `2.0` | `5` | `0` | `32.0` | `16.0` | `0` | - |
| 22 | Return 32 from pow_iterative. | `2.0` | `5` | `0` | `32.0` | `16.0` | `0` | `32.0` |

The outer call returns `32.0`, matching the notebook assertion. Time O(log(N + 1)), auxiliary space O(1).

### Reciprocal run: `x=2.0, n=-3`

| Step | Action | `x` | `n` | `depth` | `result` | `base` | `exponent` | Return |
|---|---|---|---|---|---|---|---|---|
| 0 | Before line 2: if n < 0: | `2.0` | `-3` | `0` | `-` | `-` | `-` | - |
| 1 | Before line 3: x = 1.0 / x | `2.0` | `-3` | `0` | `-` | `-` | `-` | - |
| 2 | Before line 4: n = -n | `0.5` | `-3` | `0` | `-` | `-` | `-` | - |
| 3 | Before line 5: result = 1.0 | `0.5` | `3` | `0` | `-` | `-` | `-` | - |
| 4 | Before line 6: base = x | `0.5` | `3` | `0` | `1.0` | `-` | `-` | - |
| 5 | Before line 7: exponent = n | `0.5` | `3` | `0` | `1.0` | `0.5` | `-` | - |
| 6 | Before line 8: while exponent: | `0.5` | `3` | `0` | `1.0` | `0.5` | `3` | - |
| 7 | Before line 9: if exponent % 2: | `0.5` | `3` | `0` | `1.0` | `0.5` | `3` | - |
| 8 | Before line 10: result *= base  # The current exponent bit selects this factor. | `0.5` | `3` | `0` | `1.0` | `0.5` | `3` | - |
| 9 | Before line 11: exponent //= 2 | `0.5` | `3` | `0` | `0.5` | `0.5` | `3` | - |
| 10 | Before line 12: if exponent: | `0.5` | `3` | `0` | `0.5` | `0.5` | `1` | - |
| 11 | Before line 13: base *= base  # Prepare the factor for the next exponent bit. | `0.5` | `3` | `0` | `0.5` | `0.5` | `1` | - |
| 12 | Before line 8: while exponent: | `0.5` | `3` | `0` | `0.5` | `0.25` | `1` | - |
| 13 | Before line 9: if exponent % 2: | `0.5` | `3` | `0` | `0.5` | `0.25` | `1` | - |
| 14 | Before line 10: result *= base  # The current exponent bit selects this factor. | `0.5` | `3` | `0` | `0.5` | `0.25` | `1` | - |
| 15 | Before line 11: exponent //= 2 | `0.5` | `3` | `0` | `0.125` | `0.25` | `1` | - |
| 16 | Before line 12: if exponent: | `0.5` | `3` | `0` | `0.125` | `0.25` | `0` | - |
| 17 | Before line 8: while exponent: | `0.5` | `3` | `0` | `0.125` | `0.25` | `0` | - |
| 18 | Before line 14: return result | `0.5` | `3` | `0` | `0.125` | `0.25` | `0` | - |
| 19 | Return 0.125 from pow_iterative. | `0.5` | `3` | `0` | `0.125` | `0.25` | `0` | `0.125` |

The outer call returns `0.125`, matching the notebook assertion for the negative exponent.

### Mental model

- Each exponent bit chooses whether the current power contributes.
- Squaring moves from x to x squared, x to the fourth, and higher powers.
- Halving the remaining exponent consumes exactly one binary position.

## Common confusions

- Negating `-2**31` is safe for Python integers. A fixed-width implementation must widen first.
- An exponent of zero returns one for a nonzero base. The contract excludes zero to a nonpositive exponent.
- The baseline is instructional. Do not run it on the largest exponent magnitudes.
- Floating-point evaluation orders can differ slightly. The notebook uses tolerance comparisons.
- Recursion needs O(log(abs(n) + 1)) stack storage. The iterative version avoids that stack.
