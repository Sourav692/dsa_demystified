# Fast and Slow Pointers

Compare references that move at different speeds or maintain a fixed gap. The relationship between them identifies a cycle, entrance, or removal predecessor.

**Type:** Linked List  
**Problems:** 3  
[Interactive lesson](02_fast_slow_pointers_lesson.html)

## The tell

- A linked walk may revisit an object.
- The answer depends on relative positions rather than stored values.
- The problem asks to locate a node without storing every visited object.

## The idea

Compare references that move at different speeds or maintain a fixed gap. The relationship between them identifies a cycle, entrance, or removal predecessor.

```text
slow: one next link per round
fast: two next links per round
cycle: fast eventually catches slow
```

## Template

The canonical example uses the exact tested implementation from its existing notebook. Other problems in this folder adapt the invariant rather than sharing one interchangeable function.

```python
def has_cycle_floyd(head: Optional[ListNode]) -> bool:
    slow = fast = head                     # two runners starting together
    while fast and fast.next:              # fast needs two nodes ahead to step
        slow = slow.next                   # slow moves 1 step
        fast = fast.next.next              # fast moves 2 steps
        if slow is fast:                   # they met -> the fast one lapped inside a loop
            return True
    return False                           # fast fell off the end -> no loop
```

## Problems

Let n and m be chain lengths, k a group size, and C the cache capacity. Auxiliary bounds exclude returned nodes. Existing Blind 75 versions are linked directly and keep their shared website identities.

| # | Problem | Difficulty | Twist on the template | Time | Space | Notebook | Interactive |
|---|---|---|---|---|---|---|---|
| 1 | Linked List Cycle | Easy | Detect a repeated node identity | O(n) | O(1) with Floyd | [notebook](../../../blind_75/Linked%20List/detect_cycle_linked_list.ipynb) | [walkthrough](../../../blind_75/Linked%20List/detect_cycle_linked_list.html) |
| 2 | Remove Nth Node From End of List | Medium | Maintain a fixed n-node gap | O(n) | O(1) auxiliary | [notebook](../../../blind_75/Linked%20List/remove_nth_node_from_end.ipynb) | [walkthrough](../../../blind_75/Linked%20List/remove_nth_node_from_end.html) |
| 3 | Find the Duplicate Number | Medium | Treat nums[i] as next and find the entrance | O(n) | O(1), input unchanged | [notebook](find_the_duplicate_number.ipynb) | [walkthrough](find_the_duplicate_number.html) · [step by step](find_the_duplicate_number_optimal_explained.html) |

## Traps and look-alikes

- Using slow.val == fast.val can report a false cycle for distinct nodes with equal values.
- Dereferencing fast.next.next before checking fast.next raises an error on a finite chain.
- Returning the first cycle meeting does not find the duplicate number.
- Changing array entries to mark visits violates the duplicate-number input contract.

## Say it in the interview

State why both fast and fast.next must exist before a two-link move. Explain why equal node values are insufficient for identity comparison. For the duplicate array, reset one index to zero and walk equally to the entrance.
