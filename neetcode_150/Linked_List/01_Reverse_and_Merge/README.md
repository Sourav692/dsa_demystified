# Reverse and Merge

Rewire a chain while keeping the unprocessed suffix reachable. A saved successor or group boundary prevents losing nodes.

**Type:** Linked List  
**Problems:** 5  
[Interactive lesson](01_reverse_and_merge_lesson.html)

## The tell

- The result requires a different linked-node order.
- The task asks for O(1) auxiliary pointer work or forbids changing node values.
- A list prefix can be finalized while the remaining chain stays reachable.

## The idea

Rewire a chain while keeping the unprocessed suffix reachable. A saved successor or group boundary prevents losing nodes.

```text
before: 1 -> 2 -> 3 -> None
after:  3 -> 2 -> 1 -> None
```

## Template

The canonical example uses the exact tested implementation from its existing notebook. Other problems in this folder adapt the invariant rather than sharing one interchangeable function.

```python
def reverse_iter(head: Optional[ListNode]) -> Optional[ListNode]:
    prev = None                            # the reversed part starts empty
    while head:
        nxt = head.next                    # remember the rest before we overwrite the link
        head.next = prev                   # flip this node's arrow to point backward
        prev = head                        # prev moves up to this node
        head = nxt                         # continue with the rest of the list
    return prev                            # prev is the new head
```

## Problems

Let n and m be chain lengths, k a group size, and C the cache capacity. Auxiliary bounds exclude returned nodes. Existing Blind 75 versions are linked directly and keep their shared website identities.

| # | Problem | Difficulty | Twist on the template | Time | Space | Notebook | Interactive |
|---|---|---|---|---|---|---|---|
| 1 | Reverse Linked List | Easy | Reverse the whole chain | O(n) | O(1) iterative | [notebook](../../../blind_75/Linked%20List/reverse_linked_list.ipynb) | [walkthrough](../../../blind_75/Linked%20List/reverse_linked_list.html) |
| 2 | Merge Two Sorted Lists | Easy | Choose the smaller current node | O(m+n) | O(1) iterative auxiliary | [notebook](../../../blind_75/Linked%20List/merge_two_sorted_lists.ipynb) | [walkthrough](../../../blind_75/Linked%20List/merge_two_sorted_lists.html) |
| 3 | Reorder List | Medium | Split, reverse one half, and weave | O(n) | O(1) auxiliary | [notebook](../../../blind_75/Linked%20List/reorder_list.ipynb) | [walkthrough](../../../blind_75/Linked%20List/reorder_list.html) |
| 4 | Add Two Numbers | Medium | Allocate digit nodes and propagate carry | O(m+n) | O(1) auxiliary plus O(max(m,n)) output | [notebook](add_two_numbers.ipynb) | [walkthrough](add_two_numbers.html) · [step by step](add_two_numbers_optimal_explained.html) |
| 5 | Reverse Nodes in K-Group | Hard | Reverse only complete groups | O(n) | O(1) in-place auxiliary | [notebook](reverse_nodes_in_k_group.ipynb) | [walkthrough](reverse_nodes_in_k_group.html) · [step by step](reverse_nodes_in_k_group_optimal_explained.html) |

## Traps and look-alikes

- Overwriting next before saving the suffix loses access to nodes.
- Returning the old head after reversal returns only the old first node.
- Reversing an incomplete group violates the k-group contract.
- Changing values alone does not satisfy a pointer-reversal requirement.

## Say it in the interview

Name which references keep the unprocessed nodes reachable. Describe the link change before writing it. Check the first and final group as well as ordinary internal groups.
