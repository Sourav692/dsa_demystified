# Local Choice

Make a local update only after identifying the invariant that preserves all feasible solutions.

**Type:** Greedy  
**Problems:** 4  
[Interactive lesson](03_local_choice_lesson.html)

## The tell

- A local rejection can be proved permanent.
- An interval, count, or boundary summarizes what future choices need.

## The idea

This folder contains several different greedy proofs. Balance bounds preserve all bracket interpretations. Other variants use the smallest remaining card, eligible coordinate coverage, or last-occurrence boundaries.

```text
s: (*))
possible interpretation: (())
lower/upper track the reachable open counts
```

## Template

The traced implementation is the companion notebook's tested keep only balance bounds approach.

```python
def valid_parenthesis_bounds(s: str) -> bool:
    lower = 0
    upper = 0
    for char in s:
        if char == '(':
            lower += 1
            upper += 1
        elif char == ')':
            lower -= 1
            upper -= 1
        else:
            lower -= 1  # Treat a star as a close for the lower bound.
            upper += 1  # Treat it as an open for the upper bound.
        if upper < 0:
            return False
        lower = max(0, lower)
    return lower == 0
```

## Problems

Existing shared versions remain linked. Auxiliary space excludes returned output unless stated otherwise.

| # | Problem | Difficulty | Twist on the template | Time / space | Notebook | Interactive |
|---|---|---|---|---|---|---|
| 1 | Hand of Straights | Medium | Counter + min-heap consecutive | O(n+d log d) time, O(d) auxiliary space | [notebook](hand_of_straights.ipynb) | [walkthrough](hand_of_straights.html) · [step by step](hand_of_straights_optimal_explained.html) |
| 2 | Merge Triplets to Form Target Triplet | Medium | Filter valid + OR-check | O(n) time, O(1) auxiliary space | [notebook](merge_triplets_to_form_target_triplet.ipynb) | [walkthrough](merge_triplets_to_form_target_triplet.html) · [step by step](merge_triplets_to_form_target_triplet_optimal_explained.html) |
| 3 | Partition Labels | Medium | Last index + expand window | O(n) time, O(a) auxiliary space for alphabet size a | [notebook](partition_labels.ipynb) | [walkthrough](partition_labels.html) · [step by step](partition_labels_optimal_explained.html) |
| 4 | Valid Parenthesis String | Medium | Track lo/hi open count | O(n) time, O(1) auxiliary space | [notebook](valid_parenthesis_string.ipynb) | [walkthrough](valid_parenthesis_string.html) · [step by step](valid_parenthesis_string_optimal_explained.html) |

## Traps and look-alikes

- A greedy rule from one problem does not prove a rule in another.
- Checking only the final bracket count ignores invalid prefixes.
- Accepting an overshooting triplet breaks the target maximum permanently.
- Card divisibility alone cannot prove consecutive groups exist.

## Say it in the interview

I will state what remains feasible after each prefix. For starred brackets, feasible open counts stay in an interval, so I retain its endpoints. I reject when even the upper endpoint is negative and accept only when zero remains feasible at the end.
