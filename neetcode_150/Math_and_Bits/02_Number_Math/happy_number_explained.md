# Happy Number: execution traces

[Notebook](happy_number.ipynb) | [Interactive walkthrough](happy_number.html)

Each state row is captured before its named line executes. A return row records the output. This convention matches the code highlight in the walkthrough.

```text
19 -> 82 -> 68 -> 100 -> 1
```

## Shared digit transformation

```python
def digit_square_sum(n: int) -> int:
    total = 0
    while n:
        digit = n % 10
        total += digit * digit
        n //= 10
    return total
```

For `digit_square_sum(19)`, the loop extracts 9 and then 1.

| Step | Action | n after | digit | total after |
|---|---|---|---|---|
| 0 | Initialize total | 19 | - | 0 |
| 1 | Extract digit | 19 | 9 | 0 |
| 2 | Add its square | 19 | 9 | 81 |
| 3 | Remove digit | 1 | 9 | 81 |
| 4 | Extract digit | 1 | 1 | 81 |
| 5 | Add its square | 1 | 1 | 82 |
| 6 | Remove digit | 0 | 1 | 82 |
| 7 | Return total | 0 | 1 | 82 |

The output is 82, matching the notebook assertion. One transform costs O(D) time and O(1) auxiliary state for a D-digit bounded integer.

## Remember visited states

Record every state. Stop at 1 or at a value already seen.

Input: `19`.

```python
def happy_number_seen(n: int) -> bool:
    seen = set()
    while n != 1 and n not in seen:
        seen.add(n)  # A repeated state would have the same future.
        n = digit_square_sum(n)
    return n == 1
```

| Line / code | What it does |
|---|---|
| 1: `def happy_number_seen(n: int) -> bool:` | Return the result for the current state. |
| 2: `seen = set()` | Create an empty record of visited numeric states. |
| 3: `while n != 1 and n not in seen:` | Continue only before success and before a repeated state. |
| 4: `seen.add(n)  # A repeated state would have the same future.` | Remember this state before applying the next transformation. |
| 5: `n = digit_square_sum(n)` | Replace the current number with its digit-square sum. |
| 6: `return n == 1` | Return the result for the current state. |

### Input `19`

| Step | Action | `n` | `seen` | Output |
|---|---|---|---|---|
| 0 | Before: seen = set() | `19` | `-` | - |
| 1 | Before: while n != 1 and n not in seen: | `19` | `[]` | - |
| 2 | Before: seen.add(n)  | `19` | `[]` | - |
| 3 | Before: n = digit_square_sum(n) | `19` | `[19]` | - |
| 4 | Before: while n != 1 and n not in seen: | `82` | `[19]` | - |
| 5 | Before: seen.add(n)  | `82` | `[19]` | - |
| 6 | Before: n = digit_square_sum(n) | `82` | `[19, 82]` | - |
| 7 | Before: while n != 1 and n not in seen: | `68` | `[19, 82]` | - |
| 8 | Before: seen.add(n)  | `68` | `[19, 82]` | - |
| 9 | Before: n = digit_square_sum(n) | `68` | `[19, 68, 82]` | - |
| 10 | Before: while n != 1 and n not in seen: | `100` | `[19, 68, 82]` | - |
| 11 | Before: seen.add(n)  | `100` | `[19, 68, 82]` | - |
| 12 | Before: n = digit_square_sum(n) | `100` | `[19, 68, 82, 100]` | - |
| 13 | Before: while n != 1 and n not in seen: | `1` | `[19, 68, 82, 100]` | - |
| 14 | Before: return n == 1 | `1` | `[19, 68, 82, 100]` | - |
| 15 | Return True. | `1` | `[19, 68, 82, 100]` | `True` |

Returned `True`, matching the notebook case. O(TD) time; O(T) stored states. Hash-set operations are O(1) on average.

### Input `2`

| Step | Action | `n` | `seen` | Output |
|---|---|---|---|---|
| 0 | Before: seen = set() | `2` | `-` | - |
| 1 | Before: while n != 1 and n not in seen: | `2` | `[]` | - |
| 2 | Before: seen.add(n)  | `2` | `[]` | - |
| 3 | Before: n = digit_square_sum(n) | `2` | `[2]` | - |
| 4 | Before: while n != 1 and n not in seen: | `4` | `[2]` | - |
| 5 | Before: seen.add(n)  | `4` | `[2]` | - |
| 6 | Before: n = digit_square_sum(n) | `4` | `[2, 4]` | - |
| 7 | Before: while n != 1 and n not in seen: | `16` | `[2, 4]` | - |
| 8 | Before: seen.add(n)  | `16` | `[2, 4]` | - |
| 9 | Before: n = digit_square_sum(n) | `16` | `[2, 4, 16]` | - |
| 10 | Before: while n != 1 and n not in seen: | `37` | `[2, 4, 16]` | - |
| 11 | Before: seen.add(n)  | `37` | `[2, 4, 16]` | - |
| 12 | Before: n = digit_square_sum(n) | `37` | `[2, 4, 16, 37]` | - |
| 13 | Before: while n != 1 and n not in seen: | `58` | `[2, 4, 16, 37]` | - |
| 14 | Before: seen.add(n)  | `58` | `[2, 4, 16, 37]` | - |
| 15 | Before: n = digit_square_sum(n) | `58` | `[2, 4, 16, 37, 58]` | - |
| 16 | Before: while n != 1 and n not in seen: | `89` | `[2, 4, 16, 37, 58]` | - |
| 17 | Before: seen.add(n)  | `89` | `[2, 4, 16, 37, 58]` | - |
| 18 | Before: n = digit_square_sum(n) | `89` | `[2, 4, 16, 37, 58, 89]` | - |
| 19 | Before: while n != 1 and n not in seen: | `145` | `[2, 4, 16, 37, 58, 89]` | - |
| 20 | Before: seen.add(n)  | `145` | `[2, 4, 16, 37, 58, 89]` | - |
| 21 | Before: n = digit_square_sum(n) | `145` | `[2, 4, 16, 37, 58, 89, 145]` | - |
| 22 | Before: while n != 1 and n not in seen: | `42` | `[2, 4, 16, 37, 58, 89, 145]` | - |
| 23 | Before: seen.add(n)  | `42` | `[2, 4, 16, 37, 58, 89, 145]` | - |
| 24 | Before: n = digit_square_sum(n) | `42` | `[2, 4, 16, 37, 42, 58, 89, 145]` | - |
| 25 | Before: while n != 1 and n not in seen: | `20` | `[2, 4, 16, 37, 42, 58, 89, 145]` | - |
| 26 | Before: seen.add(n)  | `20` | `[2, 4, 16, 37, 42, 58, 89, 145]` | - |
| 27 | Before: n = digit_square_sum(n) | `20` | `[2, 4, 16, 20, 37, 42, 58, 89, 145]` | - |
| 28 | Before: while n != 1 and n not in seen: | `4` | `[2, 4, 16, 20, 37, 42, 58, 89, 145]` | - |
| 29 | Before: return n == 1 | `4` | `[2, 4, 16, 20, 37, 42, 58, 89, 145]` | - |
| 30 | Return False. | `4` | `[2, 4, 16, 20, 37, 42, 58, 89, 145]` | `False` |

Returned `False`, matching the notebook case. O(TD) time; O(T) stored states. Hash-set operations are O(1) on average.

### Mental model

- Treat a deterministic number transformation as a sequence of states.
- Prove a finite state bound before relying on repeated-state detection.
- Floyd trades remembered history for a second moving state.
- Related practice: Linked List Cycle uses two speeds, Find the Duplicate Number treats array entries as next states, and Plus One practices decimal digit operations.
- A number that reaches 1 is happy even though 1 is itself a self-cycle.

## Floyd cycle detection

Advance one state once and another twice. Their meeting identifies the eventual cycle.

Input: `19`.

```python
def happy_number_floyd(n: int) -> bool:
    slow = n
    fast = digit_square_sum(n)
    while fast != 1 and slow != fast:
        slow = digit_square_sum(slow)
        fast = digit_square_sum(digit_square_sum(fast))
    return fast == 1
```

| Line / code | What it does |
|---|---|
| 1: `def happy_number_floyd(n: int) -> bool:` | Return the result for the current state. |
| 2: `slow = n` | Start the slow state at the input value. |
| 3: `fast = digit_square_sum(n)` | Start the fast state one transformation ahead. |
| 4: `while fast != 1 and slow != fast:` | Continue until success or a meeting in a non-1 cycle. |
| 5: `slow = digit_square_sum(slow)` | Move the slow state by one transformation. |
| 6: `fast = digit_square_sum(digit_square_sum(fast))` | Move the fast state by two transformations. |
| 7: `return fast == 1` | Return the result for the current state. |

### Input `19`

| Step | Action | `n` | `slow` | `fast` | Output |
|---|---|---|---|---|---|
| 0 | Before: slow = n | `19` | `-` | `-` | - |
| 1 | Before: fast = digit_square_sum(n) | `19` | `19` | `-` | - |
| 2 | Before: while fast != 1 and slow != fast: | `19` | `19` | `82` | - |
| 3 | Before: slow = digit_square_sum(slow) | `19` | `19` | `82` | - |
| 4 | Before: fast = digit_square_sum(digit_square_sum(fast)) | `19` | `82` | `82` | - |
| 5 | Before: while fast != 1 and slow != fast: | `19` | `82` | `100` | - |
| 6 | Before: slow = digit_square_sum(slow) | `19` | `82` | `100` | - |
| 7 | Before: fast = digit_square_sum(digit_square_sum(fast)) | `19` | `68` | `100` | - |
| 8 | Before: while fast != 1 and slow != fast: | `19` | `68` | `1` | - |
| 9 | Before: return fast == 1 | `19` | `68` | `1` | - |
| 10 | Return True. | `19` | `68` | `1` | `True` |

Returned `True`, matching the notebook case. O(TD) time; O(1) auxiliary machine-word state under the input bounds.

### Input `2`

| Step | Action | `n` | `slow` | `fast` | Output |
|---|---|---|---|---|---|
| 0 | Before: slow = n | `2` | `-` | `-` | - |
| 1 | Before: fast = digit_square_sum(n) | `2` | `2` | `-` | - |
| 2 | Before: while fast != 1 and slow != fast: | `2` | `2` | `4` | - |
| 3 | Before: slow = digit_square_sum(slow) | `2` | `2` | `4` | - |
| 4 | Before: fast = digit_square_sum(digit_square_sum(fast)) | `2` | `4` | `4` | - |
| 5 | Before: while fast != 1 and slow != fast: | `2` | `4` | `37` | - |
| 6 | Before: slow = digit_square_sum(slow) | `2` | `4` | `37` | - |
| 7 | Before: fast = digit_square_sum(digit_square_sum(fast)) | `2` | `16` | `37` | - |
| 8 | Before: while fast != 1 and slow != fast: | `2` | `16` | `89` | - |
| 9 | Before: slow = digit_square_sum(slow) | `2` | `16` | `89` | - |
| 10 | Before: fast = digit_square_sum(digit_square_sum(fast)) | `2` | `37` | `89` | - |
| 11 | Before: while fast != 1 and slow != fast: | `2` | `37` | `42` | - |
| 12 | Before: slow = digit_square_sum(slow) | `2` | `37` | `42` | - |
| 13 | Before: fast = digit_square_sum(digit_square_sum(fast)) | `2` | `58` | `42` | - |
| 14 | Before: while fast != 1 and slow != fast: | `2` | `58` | `4` | - |
| 15 | Before: slow = digit_square_sum(slow) | `2` | `58` | `4` | - |
| 16 | Before: fast = digit_square_sum(digit_square_sum(fast)) | `2` | `89` | `4` | - |
| 17 | Before: while fast != 1 and slow != fast: | `2` | `89` | `37` | - |
| 18 | Before: slow = digit_square_sum(slow) | `2` | `89` | `37` | - |
| 19 | Before: fast = digit_square_sum(digit_square_sum(fast)) | `2` | `145` | `37` | - |
| 20 | Before: while fast != 1 and slow != fast: | `2` | `145` | `89` | - |
| 21 | Before: slow = digit_square_sum(slow) | `2` | `145` | `89` | - |
| 22 | Before: fast = digit_square_sum(digit_square_sum(fast)) | `2` | `42` | `89` | - |
| 23 | Before: while fast != 1 and slow != fast: | `2` | `42` | `42` | - |
| 24 | Before: return fast == 1 | `2` | `42` | `42` | - |
| 25 | Return False. | `2` | `42` | `42` | `False` |

Returned `False`, matching the notebook case. O(TD) time; O(1) auxiliary machine-word state under the input bounds.

### Mental model

- Treat a deterministic number transformation as a sequence of states.
- Prove a finite state bound before relying on repeated-state detection.
- Floyd trades remembered history for a second moving state.
- Related practice: Linked List Cycle uses two speeds, Find the Duplicate Number treats array entries as next states, and Plus One practices decimal digit operations.
- A number that reaches 1 is happy even though 1 is itself a self-cycle.
