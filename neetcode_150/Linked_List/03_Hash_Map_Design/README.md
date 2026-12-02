# Hash Map Design

Use a dictionary to translate identities or locate linked objects, while separate links preserve structure or recency.

**Type:** Linked List  
**Problems:** 2  
[Interactive lesson](03_hash_map_design_lesson.html)

## The tell

- You need direct access to an object by key or original identity.
- Links carry information that values alone cannot identify.
- Lookup and ordering have different requirements that must stay in agreement.

## The idea

Use a dictionary to translate identities or locate linked objects, while separate links preserve structure or recency.

```text
original object -> copied object
cache key -> doubly linked recency node
```

## Template

The canonical example uses the exact tested implementation from its existing notebook. Other problems in this folder adapt the invariant rather than sharing one interchangeable function.

```python
def copy_random_map(head):
    copies = {None: None}
    current = head
    while current is not None:
        copies[current] = RandomNode(current.val)
        current = current.next
    current = head
    while current is not None:
        copies[current].next = copies[current.next]
        copies[current].random = copies[current.random]
        current = current.next
    return copies[head]
```

## Problems

Let n and m be chain lengths, k a group size, and C the cache capacity. Auxiliary bounds exclude returned nodes. Existing Blind 75 versions are linked directly and keep their shared website identities.

| # | Problem | Difficulty | Twist on the template | Time | Space | Notebook | Interactive |
|---|---|---|---|---|---|---|---|
| 1 | Copy List with Random Pointer | Medium | Translate both next and random targets | O(n) | O(n) map or O(1) auxiliary weaving, plus O(n) output | [notebook](copy_list_with_random_pointer.ipynb) | [walkthrough](copy_list_with_random_pointer.html) · [step by step](copy_list_with_random_pointer_optimal_explained.html) |
| 2 | LRU Cache | Medium | Locate and promote cached recency nodes | O(1) average per operation | O(C) storage | [notebook](lru_cache.ipynb) | [walkthrough](lru_cache.html) · [step by step](lru_cache_optimal_explained.html) |

## Traps and look-alikes

- Using a node value as a copy-map key merges distinct equal-valued nodes.
- Leaving a copied random link pointing into the original breaks deep-copy independence.
- Interleaving without a restoration pass leaves the original list changed.
- A cache hit and a cache update must both promote the key.

## Say it in the interview

State the exact mapping: original node to copied node, or key to recency node. Explain which operations require ordering in addition to lookup. Name the mutation tradeoff before choosing interleaving over an explicit map.
