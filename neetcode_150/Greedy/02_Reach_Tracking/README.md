# Reach Tracking

Represent reachable positions by a boundary and extend it after considering every option in the current range.

**Type:** Greedy  
**Problems:** 2  
[Interactive lesson](02_reach_tracking_lesson.html)

## The tell

- Array values bound forward reach.
- The question asks for feasibility or the minimum number of jumps.

## The idea

A single farthest index summarizes reachability. For minimum jumps, keep a second boundary for the current jump layer and count a jump when that layer is fully scanned.

```text
nums: [2, 3, 1, 1, 4]
first range ends at 2
next range reaches 4
minimum jumps: 2
```

## Template

The traced implementation is the companion notebook's tested expand one jump range approach.

```python
def jump_game_greedy(nums: list[int]) -> int:
    jumps = 0
    end = 0
    farthest = 0
    for i in range(len(nums) - 1):
        farthest = max(farthest, i + nums[i])
        if i == end:
            jumps += 1
            end = farthest  # All next-jump candidates were considered.
    return jumps
```

## Problems

Existing shared versions remain linked. Auxiliary space excludes returned output unless stated otherwise.

| # | Problem | Difficulty | Twist on the template | Time / space | Notebook | Interactive |
|---|---|---|---|---|---|---|
| 1 | Jump Game | Medium | Track farthest reachable | O(n) time, O(1) auxiliary space | [notebook](../../../blind_75/Dynamic%20Programming/jump_game.ipynb) | [walkthrough](../../../blind_75/Dynamic%20Programming/jump_game.html) |
| 2 | Jump Game II | Medium | BFS-style farthest per level | O(n) time, O(1) auxiliary space | [notebook](jump_game_ii.ipynb) | [walkthrough](jump_game_ii.html) · [step by step](jump_game_ii_optimal_explained.html) |

## Traps and look-alikes

- Choosing the largest raw jump length can miss a better landing position.
- Incrementing at the final index overcounts.
- Applying the jump-count loop to unreachable inputs without an extra guard violates its contract.

## Say it in the interview

I will view each jump count as a range of reachable positions. While scanning a range I compute the farthest next boundary. Crossing the current boundary commits one jump after every competing landing has been considered.
