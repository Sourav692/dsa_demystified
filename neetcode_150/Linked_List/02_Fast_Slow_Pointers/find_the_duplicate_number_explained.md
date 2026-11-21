# Find the Duplicate Number: execution traces

[Notebook](find_the_duplicate_number.ipynb) | [Walkthrough](find_the_duplicate_number.html)

Node labels identify objects. States are captured before the named line executes. A final return row records the normalized answer. For node outputs, normalization lists values or random-target indices without changing the implementation.

## Remember seen values

Visit each value until one is already in the set.

```python
def duplicate_set(nums: list[int]) -> int:
    seen = set()
    for value in nums:
        if value in seen:
            return value
        seen.add(value)
    raise ValueError("The input contract requires a duplicate")
```

| Line / code | What it does |
|---|---|
| 1: `def duplicate_set(nums: list[int]) -> int:` | Run this update or guard with the references and values recorded below. |
| 2: `seen = set()` | Run this update or guard with the references and values recorded below. |
| 3: `for value in nums:` | Run this update or guard with the references and values recorded below. |
| 4: `if value in seen:` | Run this update or guard with the references and values recorded below. |
| 5: `return value` | Return the current call's result. |
| 6: `seen.add(value)` | Run this update or guard with the references and values recorded below. |
| 7: `raise ValueError("The input contract requires a duplicate")` | Run this update or guard with the references and values recorded below. |

### Input `[[1, 3, 4, 2, 2]]`

| Step | Action | State before line | Output |
|---|---|---|---|
| 0 | Before: seen = set() | `{"nums": [1, 3, 4, 2, 2]}` | - |
| 1 | Before: for value in nums: | `{"nums": [1, 3, 4, 2, 2], "seen": []}` | - |
| 2 | Before: if value in seen: | `{"nums": [1, 3, 4, 2, 2], "seen": [], "value": 1}` | - |
| 3 | Before: seen.add(value) | `{"nums": [1, 3, 4, 2, 2], "seen": [], "value": 1}` | - |
| 4 | Before: for value in nums: | `{"nums": [1, 3, 4, 2, 2], "seen": [1], "value": 1}` | - |
| 5 | Before: if value in seen: | `{"nums": [1, 3, 4, 2, 2], "seen": [1], "value": 3}` | - |
| 6 | Before: seen.add(value) | `{"nums": [1, 3, 4, 2, 2], "seen": [1], "value": 3}` | - |
| 7 | Before: for value in nums: | `{"nums": [1, 3, 4, 2, 2], "seen": [1, 3], "value": 3}` | - |
| 8 | Before: if value in seen: | `{"nums": [1, 3, 4, 2, 2], "seen": [1, 3], "value": 4}` | - |
| 9 | Before: seen.add(value) | `{"nums": [1, 3, 4, 2, 2], "seen": [1, 3], "value": 4}` | - |
| 10 | Before: for value in nums: | `{"nums": [1, 3, 4, 2, 2], "seen": [1, 3, 4], "value": 4}` | - |
| 11 | Before: if value in seen: | `{"nums": [1, 3, 4, 2, 2], "seen": [1, 3, 4], "value": 2}` | - |
| 12 | Before: seen.add(value) | `{"nums": [1, 3, 4, 2, 2], "seen": [1, 3, 4], "value": 2}` | - |
| 13 | Before: for value in nums: | `{"nums": [1, 3, 4, 2, 2], "seen": [1, 2, 3, 4], "value": 2}` | - |
| 14 | Before: if value in seen: | `{"nums": [1, 3, 4, 2, 2], "seen": [1, 2, 3, 4], "value": 2}` | - |
| 15 | Before: return value | `{"nums": [1, 3, 4, 2, 2], "seen": [1, 2, 3, 4], "value": 2}` | - |
| 16 | Return 2. | `{"nums": [1, 3, 4, 2, 2], "seen": [1, 2, 3, 4], "value": 2}` | `2` |

Returned `2`, matching the notebook fixture. O(n) average time; O(n) auxiliary space.

### Input `[[3, 1, 3, 4, 2]]`

| Step | Action | State before line | Output |
|---|---|---|---|
| 0 | Before: seen = set() | `{"nums": [3, 1, 3, 4, 2]}` | - |
| 1 | Before: for value in nums: | `{"nums": [3, 1, 3, 4, 2], "seen": []}` | - |
| 2 | Before: if value in seen: | `{"nums": [3, 1, 3, 4, 2], "seen": [], "value": 3}` | - |
| 3 | Before: seen.add(value) | `{"nums": [3, 1, 3, 4, 2], "seen": [], "value": 3}` | - |
| 4 | Before: for value in nums: | `{"nums": [3, 1, 3, 4, 2], "seen": [3], "value": 3}` | - |
| 5 | Before: if value in seen: | `{"nums": [3, 1, 3, 4, 2], "seen": [3], "value": 1}` | - |
| 6 | Before: seen.add(value) | `{"nums": [3, 1, 3, 4, 2], "seen": [3], "value": 1}` | - |
| 7 | Before: for value in nums: | `{"nums": [3, 1, 3, 4, 2], "seen": [1, 3], "value": 1}` | - |
| 8 | Before: if value in seen: | `{"nums": [3, 1, 3, 4, 2], "seen": [1, 3], "value": 3}` | - |
| 9 | Before: return value | `{"nums": [3, 1, 3, 4, 2], "seen": [1, 3], "value": 3}` | - |
| 10 | Return 3. | `{"nums": [3, 1, 3, 4, 2], "seen": [1, 3], "value": 3}` | `3` |

Returned `3`, matching the notebook fixture. O(n) average time; O(n) auxiliary space.

### Mental model

- A next-state lookup can encode a linked structure without allocating nodes.
- Meeting inside a cycle is not the same as finding its entrance.
- Reset one reference and run the second phase to obtain the duplicate.
- The 1..n value range makes every next-index lookup valid.
- Related practice: Linked List Cycle detects the first-phase meeting, and Happy Number follows numeric next states.

## Find the cycle entrance

First find a meeting in the cycle. Then walk from zero and the meeting point to the entrance.

```python
def duplicate_floyd(nums: list[int]) -> int:
    slow = 0
    fast = 0
    while True:
        slow = nums[slow]
        fast = nums[nums[fast]]
        if slow == fast:
            break
    finder = 0
    while finder != slow:
        finder = nums[finder]
        slow = nums[slow]
    return finder
```

| Line / code | What it does |
|---|---|
| 1: `def duplicate_floyd(nums: list[int]) -> int:` | Run this update or guard with the references and values recorded below. |
| 2: `slow = 0` | Run this update or guard with the references and values recorded below. |
| 3: `fast = 0` | Run this update or guard with the references and values recorded below. |
| 4: `while True:` | Run this update or guard with the references and values recorded below. |
| 5: `slow = nums[slow]` | Run this update or guard with the references and values recorded below. |
| 6: `fast = nums[nums[fast]]` | Run this update or guard with the references and values recorded below. |
| 7: `if slow == fast:` | Run this update or guard with the references and values recorded below. |
| 8: `break` | Run this update or guard with the references and values recorded below. |
| 9: `finder = 0` | Run this update or guard with the references and values recorded below. |
| 10: `while finder != slow:` | Run this update or guard with the references and values recorded below. |
| 11: `finder = nums[finder]` | Run this update or guard with the references and values recorded below. |
| 12: `slow = nums[slow]` | Run this update or guard with the references and values recorded below. |
| 13: `return finder` | Return the current call's result. |

### Input `[[1, 3, 4, 2, 2]]`

| Step | Action | State before line | Output |
|---|---|---|---|
| 0 | Before: slow = 0 | `{"nums": [1, 3, 4, 2, 2]}` | - |
| 1 | Before: fast = 0 | `{"nums": [1, 3, 4, 2, 2], "slow": 0}` | - |
| 2 | Before: slow = nums[slow] | `{"nums": [1, 3, 4, 2, 2], "slow": 0, "fast": 0}` | - |
| 3 | Before: fast = nums[nums[fast]] | `{"nums": [1, 3, 4, 2, 2], "slow": 1, "fast": 0}` | - |
| 4 | Before: if slow == fast: | `{"nums": [1, 3, 4, 2, 2], "slow": 1, "fast": 3}` | - |
| 5 | Before: slow = nums[slow] | `{"nums": [1, 3, 4, 2, 2], "slow": 1, "fast": 3}` | - |
| 6 | Before: fast = nums[nums[fast]] | `{"nums": [1, 3, 4, 2, 2], "slow": 3, "fast": 3}` | - |
| 7 | Before: if slow == fast: | `{"nums": [1, 3, 4, 2, 2], "slow": 3, "fast": 4}` | - |
| 8 | Before: slow = nums[slow] | `{"nums": [1, 3, 4, 2, 2], "slow": 3, "fast": 4}` | - |
| 9 | Before: fast = nums[nums[fast]] | `{"nums": [1, 3, 4, 2, 2], "slow": 2, "fast": 4}` | - |
| 10 | Before: if slow == fast: | `{"nums": [1, 3, 4, 2, 2], "slow": 2, "fast": 4}` | - |
| 11 | Before: slow = nums[slow] | `{"nums": [1, 3, 4, 2, 2], "slow": 2, "fast": 4}` | - |
| 12 | Before: fast = nums[nums[fast]] | `{"nums": [1, 3, 4, 2, 2], "slow": 4, "fast": 4}` | - |
| 13 | Before: if slow == fast: | `{"nums": [1, 3, 4, 2, 2], "slow": 4, "fast": 4}` | - |
| 14 | Before: break | `{"nums": [1, 3, 4, 2, 2], "slow": 4, "fast": 4}` | - |
| 15 | Before: finder = 0 | `{"nums": [1, 3, 4, 2, 2], "slow": 4, "fast": 4}` | - |
| 16 | Before: while finder != slow: | `{"nums": [1, 3, 4, 2, 2], "slow": 4, "fast": 4, "finder": 0}` | - |
| 17 | Before: finder = nums[finder] | `{"nums": [1, 3, 4, 2, 2], "slow": 4, "fast": 4, "finder": 0}` | - |
| 18 | Before: slow = nums[slow] | `{"nums": [1, 3, 4, 2, 2], "slow": 4, "fast": 4, "finder": 1}` | - |
| 19 | Before: while finder != slow: | `{"nums": [1, 3, 4, 2, 2], "slow": 2, "fast": 4, "finder": 1}` | - |
| 20 | Before: finder = nums[finder] | `{"nums": [1, 3, 4, 2, 2], "slow": 2, "fast": 4, "finder": 1}` | - |
| 21 | Before: slow = nums[slow] | `{"nums": [1, 3, 4, 2, 2], "slow": 2, "fast": 4, "finder": 3}` | - |
| 22 | Before: while finder != slow: | `{"nums": [1, 3, 4, 2, 2], "slow": 4, "fast": 4, "finder": 3}` | - |
| 23 | Before: finder = nums[finder] | `{"nums": [1, 3, 4, 2, 2], "slow": 4, "fast": 4, "finder": 3}` | - |
| 24 | Before: slow = nums[slow] | `{"nums": [1, 3, 4, 2, 2], "slow": 4, "fast": 4, "finder": 2}` | - |
| 25 | Before: while finder != slow: | `{"nums": [1, 3, 4, 2, 2], "slow": 2, "fast": 4, "finder": 2}` | - |
| 26 | Before: return finder | `{"nums": [1, 3, 4, 2, 2], "slow": 2, "fast": 4, "finder": 2}` | - |
| 27 | Return 2. | `{"nums": [1, 3, 4, 2, 2], "slow": 2, "fast": 4, "finder": 2}` | `2` |

Returned `2`, matching the notebook fixture. O(n) time; O(1) auxiliary space; input unchanged.

### Input `[[3, 1, 3, 4, 2]]`

| Step | Action | State before line | Output |
|---|---|---|---|
| 0 | Before: slow = 0 | `{"nums": [3, 1, 3, 4, 2]}` | - |
| 1 | Before: fast = 0 | `{"nums": [3, 1, 3, 4, 2], "slow": 0}` | - |
| 2 | Before: slow = nums[slow] | `{"nums": [3, 1, 3, 4, 2], "slow": 0, "fast": 0}` | - |
| 3 | Before: fast = nums[nums[fast]] | `{"nums": [3, 1, 3, 4, 2], "slow": 3, "fast": 0}` | - |
| 4 | Before: if slow == fast: | `{"nums": [3, 1, 3, 4, 2], "slow": 3, "fast": 4}` | - |
| 5 | Before: slow = nums[slow] | `{"nums": [3, 1, 3, 4, 2], "slow": 3, "fast": 4}` | - |
| 6 | Before: fast = nums[nums[fast]] | `{"nums": [3, 1, 3, 4, 2], "slow": 4, "fast": 4}` | - |
| 7 | Before: if slow == fast: | `{"nums": [3, 1, 3, 4, 2], "slow": 4, "fast": 3}` | - |
| 8 | Before: slow = nums[slow] | `{"nums": [3, 1, 3, 4, 2], "slow": 4, "fast": 3}` | - |
| 9 | Before: fast = nums[nums[fast]] | `{"nums": [3, 1, 3, 4, 2], "slow": 2, "fast": 3}` | - |
| 10 | Before: if slow == fast: | `{"nums": [3, 1, 3, 4, 2], "slow": 2, "fast": 2}` | - |
| 11 | Before: break | `{"nums": [3, 1, 3, 4, 2], "slow": 2, "fast": 2}` | - |
| 12 | Before: finder = 0 | `{"nums": [3, 1, 3, 4, 2], "slow": 2, "fast": 2}` | - |
| 13 | Before: while finder != slow: | `{"nums": [3, 1, 3, 4, 2], "slow": 2, "fast": 2, "finder": 0}` | - |
| 14 | Before: finder = nums[finder] | `{"nums": [3, 1, 3, 4, 2], "slow": 2, "fast": 2, "finder": 0}` | - |
| 15 | Before: slow = nums[slow] | `{"nums": [3, 1, 3, 4, 2], "slow": 2, "fast": 2, "finder": 3}` | - |
| 16 | Before: while finder != slow: | `{"nums": [3, 1, 3, 4, 2], "slow": 3, "fast": 2, "finder": 3}` | - |
| 17 | Before: return finder | `{"nums": [3, 1, 3, 4, 2], "slow": 3, "fast": 2, "finder": 3}` | - |
| 18 | Return 3. | `{"nums": [3, 1, 3, 4, 2], "slow": 3, "fast": 2, "finder": 3}` | `3` |

Returned `3`, matching the notebook fixture. O(n) time; O(1) auxiliary space; input unchanged.

### Mental model

- A next-state lookup can encode a linked structure without allocating nodes.
- Meeting inside a cycle is not the same as finding its entrance.
- Reset one reference and run the second phase to obtain the duplicate.
- The 1..n value range makes every next-index lookup valid.
- Related practice: Linked List Cycle detects the first-phase meeting, and Happy Number follows numeric next states.
