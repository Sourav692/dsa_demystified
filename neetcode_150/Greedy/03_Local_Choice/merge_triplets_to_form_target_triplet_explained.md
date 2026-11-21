# Merge Triplets to Form Target Triplet: execution traces

[Notebook](merge_triplets_to_form_target_triplet.ipynb) | [Walkthrough](merge_triplets_to_form_target_triplet.html)

Snapshots record state immediately before the named Python line executes. Return rows record the value returned by that call. Call depth distinguishes nested calls.

```text
triplets: [[2,5,3],[1,8,4],[1,7,5]]
target:   [2,7,5]
reject [1,8,4]; merge [2,5,3] and [1,7,5]
```

## Try every subset

Merge each nonempty subset and compare the result with the target.

```python
def merge_triplets_subsets(triplets: list[list[int]], target: list[int]) -> bool:
    n = len(triplets)
    for mask in range(1, 1 << n):
        merged = [0, 0, 0]
        for i in range(n):
            if mask & (1 << i):
                for j in range(3):
                    merged[j] = max(merged[j], triplets[i][j])
        if merged == target:
            return True
    return False
```

| Line / code | What it does |
|---|---|
| 1: `def merge_triplets_subsets(triplets: list[list[int]], target: list[int]) -> bool:` | Define the function or nested helper with its named inputs. |
| 2: `n = len(triplets)` | Update n as shown. The trace records the values before this update. |
| 3: `for mask in range(1, 1 << n):` | Advance through the states selected by this loop. |
| 4: `merged = [0, 0, 0]` | Update merged as shown. The trace records the values before this update. |
| 5: `for i in range(n):` | Advance through the states selected by this loop. |
| 6: `if mask & (1 << i):` | Choose the branch using the displayed condition. |
| 7: `for j in range(3):` | Advance through the states selected by this loop. |
| 8: `merged[j] = max(merged[j], triplets[i][j])` | Update merged[j] as shown. The trace records the values before this update. |
| 9: `if merged == target:` | Choose the branch using the displayed condition. |
| 10: `return True` | Return the computed value to this call's caller. |
| 11: `return False` | Return the computed value to this call's caller. |

### Reject one overshoot

Arguments: `[[[2, 5, 3], [1, 8, 4], [1, 7, 5]], [2, 7, 5]]`.

| Step | Next operation or return | `triplets` | `target` | `call_depth` | `n` | `mask` | `merged` | `i` | `j` | Output |
|---|---|---|---|---|---|---|---|---|---|---|
| 0 | Before line 2: n = len(triplets) | `[[2, 5, 3], [1, 8, 4], [1, 7, 5]]` | `[2, 7, 5]` | `0` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 1 | Before line 3: for mask in range(1, 1 << n): | `[[2, 5, 3], [1, 8, 4], [1, 7, 5]]` | `[2, 7, 5]` | `0` | `3` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 2 | Before line 4: merged = [0, 0, 0] | `[[2, 5, 3], [1, 8, 4], [1, 7, 5]]` | `[2, 7, 5]` | `0` | `3` | `1` | `'-'` | `'-'` | `'-'` | - |
| 3 | Before line 5: for i in range(n): | `[[2, 5, 3], [1, 8, 4], [1, 7, 5]]` | `[2, 7, 5]` | `0` | `3` | `1` | `[0, 0, 0]` | `'-'` | `'-'` | - |
| 4 | Before line 6: if mask & (1 << i): | `[[2, 5, 3], [1, 8, 4], [1, 7, 5]]` | `[2, 7, 5]` | `0` | `3` | `1` | `[0, 0, 0]` | `0` | `'-'` | - |
| 5 | Before line 7: for j in range(3): | `[[2, 5, 3], [1, 8, 4], [1, 7, 5]]` | `[2, 7, 5]` | `0` | `3` | `1` | `[0, 0, 0]` | `0` | `'-'` | - |
| 6 | Before line 8: merged[j] = max(merged[j], triplets[i][j]) | `[[2, 5, 3], [1, 8, 4], [1, 7, 5]]` | `[2, 7, 5]` | `0` | `3` | `1` | `[0, 0, 0]` | `0` | `0` | - |
| 7 | Before line 7: for j in range(3): | `[[2, 5, 3], [1, 8, 4], [1, 7, 5]]` | `[2, 7, 5]` | `0` | `3` | `1` | `[2, 0, 0]` | `0` | `0` | - |
| 8 | Before line 8: merged[j] = max(merged[j], triplets[i][j]) | `[[2, 5, 3], [1, 8, 4], [1, 7, 5]]` | `[2, 7, 5]` | `0` | `3` | `1` | `[2, 0, 0]` | `0` | `1` | - |
| 9 | Before line 7: for j in range(3): | `[[2, 5, 3], [1, 8, 4], [1, 7, 5]]` | `[2, 7, 5]` | `0` | `3` | `1` | `[2, 5, 0]` | `0` | `1` | - |
| 10 | Before line 8: merged[j] = max(merged[j], triplets[i][j]) | `[[2, 5, 3], [1, 8, 4], [1, 7, 5]]` | `[2, 7, 5]` | `0` | `3` | `1` | `[2, 5, 0]` | `0` | `2` | - |
| 11 | Before line 7: for j in range(3): | `[[2, 5, 3], [1, 8, 4], [1, 7, 5]]` | `[2, 7, 5]` | `0` | `3` | `1` | `[2, 5, 3]` | `0` | `2` | - |
| 12 | Before line 5: for i in range(n): | `[[2, 5, 3], [1, 8, 4], [1, 7, 5]]` | `[2, 7, 5]` | `0` | `3` | `1` | `[2, 5, 3]` | `0` | `2` | - |
| 13 | Before line 6: if mask & (1 << i): | `[[2, 5, 3], [1, 8, 4], [1, 7, 5]]` | `[2, 7, 5]` | `0` | `3` | `1` | `[2, 5, 3]` | `1` | `2` | - |
| 14 | Before line 5: for i in range(n): | `[[2, 5, 3], [1, 8, 4], [1, 7, 5]]` | `[2, 7, 5]` | `0` | `3` | `1` | `[2, 5, 3]` | `1` | `2` | - |
| 15 | Before line 6: if mask & (1 << i): | `[[2, 5, 3], [1, 8, 4], [1, 7, 5]]` | `[2, 7, 5]` | `0` | `3` | `1` | `[2, 5, 3]` | `2` | `2` | - |
| 16 | Before line 5: for i in range(n): | `[[2, 5, 3], [1, 8, 4], [1, 7, 5]]` | `[2, 7, 5]` | `0` | `3` | `1` | `[2, 5, 3]` | `2` | `2` | - |
| 17 | Before line 9: if merged == target: | `[[2, 5, 3], [1, 8, 4], [1, 7, 5]]` | `[2, 7, 5]` | `0` | `3` | `1` | `[2, 5, 3]` | `2` | `2` | - |
| 18 | Before line 3: for mask in range(1, 1 << n): | `[[2, 5, 3], [1, 8, 4], [1, 7, 5]]` | `[2, 7, 5]` | `0` | `3` | `1` | `[2, 5, 3]` | `2` | `2` | - |
| 19 | Before line 4: merged = [0, 0, 0] | `[[2, 5, 3], [1, 8, 4], [1, 7, 5]]` | `[2, 7, 5]` | `0` | `3` | `2` | `[2, 5, 3]` | `2` | `2` | - |
| 20 | Before line 5: for i in range(n): | `[[2, 5, 3], [1, 8, 4], [1, 7, 5]]` | `[2, 7, 5]` | `0` | `3` | `2` | `[0, 0, 0]` | `2` | `2` | - |
| 21 | Before line 6: if mask & (1 << i): | `[[2, 5, 3], [1, 8, 4], [1, 7, 5]]` | `[2, 7, 5]` | `0` | `3` | `2` | `[0, 0, 0]` | `0` | `2` | - |
| 22 | Before line 5: for i in range(n): | `[[2, 5, 3], [1, 8, 4], [1, 7, 5]]` | `[2, 7, 5]` | `0` | `3` | `2` | `[0, 0, 0]` | `0` | `2` | - |
| 23 | Before line 6: if mask & (1 << i): | `[[2, 5, 3], [1, 8, 4], [1, 7, 5]]` | `[2, 7, 5]` | `0` | `3` | `2` | `[0, 0, 0]` | `1` | `2` | - |
| 24 | Before line 7: for j in range(3): | `[[2, 5, 3], [1, 8, 4], [1, 7, 5]]` | `[2, 7, 5]` | `0` | `3` | `2` | `[0, 0, 0]` | `1` | `2` | - |
| 25 | Before line 8: merged[j] = max(merged[j], triplets[i][j]) | `[[2, 5, 3], [1, 8, 4], [1, 7, 5]]` | `[2, 7, 5]` | `0` | `3` | `2` | `[0, 0, 0]` | `1` | `0` | - |
| 26 | Before line 7: for j in range(3): | `[[2, 5, 3], [1, 8, 4], [1, 7, 5]]` | `[2, 7, 5]` | `0` | `3` | `2` | `[1, 0, 0]` | `1` | `0` | - |
| 27 | Before line 8: merged[j] = max(merged[j], triplets[i][j]) | `[[2, 5, 3], [1, 8, 4], [1, 7, 5]]` | `[2, 7, 5]` | `0` | `3` | `2` | `[1, 0, 0]` | `1` | `1` | - |
| 28 | Before line 7: for j in range(3): | `[[2, 5, 3], [1, 8, 4], [1, 7, 5]]` | `[2, 7, 5]` | `0` | `3` | `2` | `[1, 8, 0]` | `1` | `1` | - |
| 29 | Before line 8: merged[j] = max(merged[j], triplets[i][j]) | `[[2, 5, 3], [1, 8, 4], [1, 7, 5]]` | `[2, 7, 5]` | `0` | `3` | `2` | `[1, 8, 0]` | `1` | `2` | - |
| 30 | Before line 7: for j in range(3): | `[[2, 5, 3], [1, 8, 4], [1, 7, 5]]` | `[2, 7, 5]` | `0` | `3` | `2` | `[1, 8, 4]` | `1` | `2` | - |
| 31 | Before line 5: for i in range(n): | `[[2, 5, 3], [1, 8, 4], [1, 7, 5]]` | `[2, 7, 5]` | `0` | `3` | `2` | `[1, 8, 4]` | `1` | `2` | - |
| 32 | Before line 6: if mask & (1 << i): | `[[2, 5, 3], [1, 8, 4], [1, 7, 5]]` | `[2, 7, 5]` | `0` | `3` | `2` | `[1, 8, 4]` | `2` | `2` | - |
| 33 | Before line 5: for i in range(n): | `[[2, 5, 3], [1, 8, 4], [1, 7, 5]]` | `[2, 7, 5]` | `0` | `3` | `2` | `[1, 8, 4]` | `2` | `2` | - |
| 34 | Before line 9: if merged == target: | `[[2, 5, 3], [1, 8, 4], [1, 7, 5]]` | `[2, 7, 5]` | `0` | `3` | `2` | `[1, 8, 4]` | `2` | `2` | - |
| 35 | Before line 3: for mask in range(1, 1 << n): | `[[2, 5, 3], [1, 8, 4], [1, 7, 5]]` | `[2, 7, 5]` | `0` | `3` | `2` | `[1, 8, 4]` | `2` | `2` | - |
| 36 | Before line 4: merged = [0, 0, 0] | `[[2, 5, 3], [1, 8, 4], [1, 7, 5]]` | `[2, 7, 5]` | `0` | `3` | `3` | `[1, 8, 4]` | `2` | `2` | - |
| 37 | Before line 5: for i in range(n): | `[[2, 5, 3], [1, 8, 4], [1, 7, 5]]` | `[2, 7, 5]` | `0` | `3` | `3` | `[0, 0, 0]` | `2` | `2` | - |
| 38 | Before line 6: if mask & (1 << i): | `[[2, 5, 3], [1, 8, 4], [1, 7, 5]]` | `[2, 7, 5]` | `0` | `3` | `3` | `[0, 0, 0]` | `0` | `2` | - |
| 39 | Before line 7: for j in range(3): | `[[2, 5, 3], [1, 8, 4], [1, 7, 5]]` | `[2, 7, 5]` | `0` | `3` | `3` | `[0, 0, 0]` | `0` | `2` | - |
| 40 | Before line 8: merged[j] = max(merged[j], triplets[i][j]) | `[[2, 5, 3], [1, 8, 4], [1, 7, 5]]` | `[2, 7, 5]` | `0` | `3` | `3` | `[0, 0, 0]` | `0` | `0` | - |
| 41 | Before line 7: for j in range(3): | `[[2, 5, 3], [1, 8, 4], [1, 7, 5]]` | `[2, 7, 5]` | `0` | `3` | `3` | `[2, 0, 0]` | `0` | `0` | - |
| 42 | Before line 8: merged[j] = max(merged[j], triplets[i][j]) | `[[2, 5, 3], [1, 8, 4], [1, 7, 5]]` | `[2, 7, 5]` | `0` | `3` | `3` | `[2, 0, 0]` | `0` | `1` | - |
| 43 | Before line 7: for j in range(3): | `[[2, 5, 3], [1, 8, 4], [1, 7, 5]]` | `[2, 7, 5]` | `0` | `3` | `3` | `[2, 5, 0]` | `0` | `1` | - |
| 44 | Before line 8: merged[j] = max(merged[j], triplets[i][j]) | `[[2, 5, 3], [1, 8, 4], [1, 7, 5]]` | `[2, 7, 5]` | `0` | `3` | `3` | `[2, 5, 0]` | `0` | `2` | - |
| 45 | Before line 7: for j in range(3): | `[[2, 5, 3], [1, 8, 4], [1, 7, 5]]` | `[2, 7, 5]` | `0` | `3` | `3` | `[2, 5, 3]` | `0` | `2` | - |
| 46 | Before line 5: for i in range(n): | `[[2, 5, 3], [1, 8, 4], [1, 7, 5]]` | `[2, 7, 5]` | `0` | `3` | `3` | `[2, 5, 3]` | `0` | `2` | - |
| 47 | Before line 6: if mask & (1 << i): | `[[2, 5, 3], [1, 8, 4], [1, 7, 5]]` | `[2, 7, 5]` | `0` | `3` | `3` | `[2, 5, 3]` | `1` | `2` | - |
| 48 | Before line 7: for j in range(3): | `[[2, 5, 3], [1, 8, 4], [1, 7, 5]]` | `[2, 7, 5]` | `0` | `3` | `3` | `[2, 5, 3]` | `1` | `2` | - |
| 49 | Before line 8: merged[j] = max(merged[j], triplets[i][j]) | `[[2, 5, 3], [1, 8, 4], [1, 7, 5]]` | `[2, 7, 5]` | `0` | `3` | `3` | `[2, 5, 3]` | `1` | `0` | - |
| 50 | Before line 7: for j in range(3): | `[[2, 5, 3], [1, 8, 4], [1, 7, 5]]` | `[2, 7, 5]` | `0` | `3` | `3` | `[2, 5, 3]` | `1` | `0` | - |
| 51 | Before line 8: merged[j] = max(merged[j], triplets[i][j]) | `[[2, 5, 3], [1, 8, 4], [1, 7, 5]]` | `[2, 7, 5]` | `0` | `3` | `3` | `[2, 5, 3]` | `1` | `1` | - |
| 52 | Before line 7: for j in range(3): | `[[2, 5, 3], [1, 8, 4], [1, 7, 5]]` | `[2, 7, 5]` | `0` | `3` | `3` | `[2, 8, 3]` | `1` | `1` | - |
| 53 | Before line 8: merged[j] = max(merged[j], triplets[i][j]) | `[[2, 5, 3], [1, 8, 4], [1, 7, 5]]` | `[2, 7, 5]` | `0` | `3` | `3` | `[2, 8, 3]` | `1` | `2` | - |
| 54 | Before line 7: for j in range(3): | `[[2, 5, 3], [1, 8, 4], [1, 7, 5]]` | `[2, 7, 5]` | `0` | `3` | `3` | `[2, 8, 4]` | `1` | `2` | - |
| 55 | Before line 5: for i in range(n): | `[[2, 5, 3], [1, 8, 4], [1, 7, 5]]` | `[2, 7, 5]` | `0` | `3` | `3` | `[2, 8, 4]` | `1` | `2` | - |
| 56 | Before line 6: if mask & (1 << i): | `[[2, 5, 3], [1, 8, 4], [1, 7, 5]]` | `[2, 7, 5]` | `0` | `3` | `3` | `[2, 8, 4]` | `2` | `2` | - |
| 57 | Before line 5: for i in range(n): | `[[2, 5, 3], [1, 8, 4], [1, 7, 5]]` | `[2, 7, 5]` | `0` | `3` | `3` | `[2, 8, 4]` | `2` | `2` | - |
| 58 | Before line 9: if merged == target: | `[[2, 5, 3], [1, 8, 4], [1, 7, 5]]` | `[2, 7, 5]` | `0` | `3` | `3` | `[2, 8, 4]` | `2` | `2` | - |
| 59 | Before line 3: for mask in range(1, 1 << n): | `[[2, 5, 3], [1, 8, 4], [1, 7, 5]]` | `[2, 7, 5]` | `0` | `3` | `3` | `[2, 8, 4]` | `2` | `2` | - |
| 60 | Before line 4: merged = [0, 0, 0] | `[[2, 5, 3], [1, 8, 4], [1, 7, 5]]` | `[2, 7, 5]` | `0` | `3` | `4` | `[2, 8, 4]` | `2` | `2` | - |
| 61 | Before line 5: for i in range(n): | `[[2, 5, 3], [1, 8, 4], [1, 7, 5]]` | `[2, 7, 5]` | `0` | `3` | `4` | `[0, 0, 0]` | `2` | `2` | - |
| 62 | Before line 6: if mask & (1 << i): | `[[2, 5, 3], [1, 8, 4], [1, 7, 5]]` | `[2, 7, 5]` | `0` | `3` | `4` | `[0, 0, 0]` | `0` | `2` | - |
| 63 | Before line 5: for i in range(n): | `[[2, 5, 3], [1, 8, 4], [1, 7, 5]]` | `[2, 7, 5]` | `0` | `3` | `4` | `[0, 0, 0]` | `0` | `2` | - |
| 64 | Before line 6: if mask & (1 << i): | `[[2, 5, 3], [1, 8, 4], [1, 7, 5]]` | `[2, 7, 5]` | `0` | `3` | `4` | `[0, 0, 0]` | `1` | `2` | - |
| 65 | Before line 5: for i in range(n): | `[[2, 5, 3], [1, 8, 4], [1, 7, 5]]` | `[2, 7, 5]` | `0` | `3` | `4` | `[0, 0, 0]` | `1` | `2` | - |
| 66 | Before line 6: if mask & (1 << i): | `[[2, 5, 3], [1, 8, 4], [1, 7, 5]]` | `[2, 7, 5]` | `0` | `3` | `4` | `[0, 0, 0]` | `2` | `2` | - |
| 67 | Before line 7: for j in range(3): | `[[2, 5, 3], [1, 8, 4], [1, 7, 5]]` | `[2, 7, 5]` | `0` | `3` | `4` | `[0, 0, 0]` | `2` | `2` | - |
| 68 | Before line 8: merged[j] = max(merged[j], triplets[i][j]) | `[[2, 5, 3], [1, 8, 4], [1, 7, 5]]` | `[2, 7, 5]` | `0` | `3` | `4` | `[0, 0, 0]` | `2` | `0` | - |
| 69 | Before line 7: for j in range(3): | `[[2, 5, 3], [1, 8, 4], [1, 7, 5]]` | `[2, 7, 5]` | `0` | `3` | `4` | `[1, 0, 0]` | `2` | `0` | - |
| 70 | Before line 8: merged[j] = max(merged[j], triplets[i][j]) | `[[2, 5, 3], [1, 8, 4], [1, 7, 5]]` | `[2, 7, 5]` | `0` | `3` | `4` | `[1, 0, 0]` | `2` | `1` | - |
| 71 | Before line 7: for j in range(3): | `[[2, 5, 3], [1, 8, 4], [1, 7, 5]]` | `[2, 7, 5]` | `0` | `3` | `4` | `[1, 7, 0]` | `2` | `1` | - |
| 72 | Before line 8: merged[j] = max(merged[j], triplets[i][j]) | `[[2, 5, 3], [1, 8, 4], [1, 7, 5]]` | `[2, 7, 5]` | `0` | `3` | `4` | `[1, 7, 0]` | `2` | `2` | - |
| 73 | Before line 7: for j in range(3): | `[[2, 5, 3], [1, 8, 4], [1, 7, 5]]` | `[2, 7, 5]` | `0` | `3` | `4` | `[1, 7, 5]` | `2` | `2` | - |
| 74 | Before line 5: for i in range(n): | `[[2, 5, 3], [1, 8, 4], [1, 7, 5]]` | `[2, 7, 5]` | `0` | `3` | `4` | `[1, 7, 5]` | `2` | `2` | - |
| 75 | Before line 9: if merged == target: | `[[2, 5, 3], [1, 8, 4], [1, 7, 5]]` | `[2, 7, 5]` | `0` | `3` | `4` | `[1, 7, 5]` | `2` | `2` | - |
| 76 | Before line 3: for mask in range(1, 1 << n): | `[[2, 5, 3], [1, 8, 4], [1, 7, 5]]` | `[2, 7, 5]` | `0` | `3` | `4` | `[1, 7, 5]` | `2` | `2` | - |
| 77 | Before line 4: merged = [0, 0, 0] | `[[2, 5, 3], [1, 8, 4], [1, 7, 5]]` | `[2, 7, 5]` | `0` | `3` | `5` | `[1, 7, 5]` | `2` | `2` | - |
| 78 | Before line 5: for i in range(n): | `[[2, 5, 3], [1, 8, 4], [1, 7, 5]]` | `[2, 7, 5]` | `0` | `3` | `5` | `[0, 0, 0]` | `2` | `2` | - |
| 79 | Before line 6: if mask & (1 << i): | `[[2, 5, 3], [1, 8, 4], [1, 7, 5]]` | `[2, 7, 5]` | `0` | `3` | `5` | `[0, 0, 0]` | `0` | `2` | - |
| 80 | Before line 7: for j in range(3): | `[[2, 5, 3], [1, 8, 4], [1, 7, 5]]` | `[2, 7, 5]` | `0` | `3` | `5` | `[0, 0, 0]` | `0` | `2` | - |
| 81 | Before line 8: merged[j] = max(merged[j], triplets[i][j]) | `[[2, 5, 3], [1, 8, 4], [1, 7, 5]]` | `[2, 7, 5]` | `0` | `3` | `5` | `[0, 0, 0]` | `0` | `0` | - |
| 82 | Before line 7: for j in range(3): | `[[2, 5, 3], [1, 8, 4], [1, 7, 5]]` | `[2, 7, 5]` | `0` | `3` | `5` | `[2, 0, 0]` | `0` | `0` | - |
| 83 | Before line 8: merged[j] = max(merged[j], triplets[i][j]) | `[[2, 5, 3], [1, 8, 4], [1, 7, 5]]` | `[2, 7, 5]` | `0` | `3` | `5` | `[2, 0, 0]` | `0` | `1` | - |
| 84 | Before line 7: for j in range(3): | `[[2, 5, 3], [1, 8, 4], [1, 7, 5]]` | `[2, 7, 5]` | `0` | `3` | `5` | `[2, 5, 0]` | `0` | `1` | - |
| 85 | Before line 8: merged[j] = max(merged[j], triplets[i][j]) | `[[2, 5, 3], [1, 8, 4], [1, 7, 5]]` | `[2, 7, 5]` | `0` | `3` | `5` | `[2, 5, 0]` | `0` | `2` | - |
| 86 | Before line 7: for j in range(3): | `[[2, 5, 3], [1, 8, 4], [1, 7, 5]]` | `[2, 7, 5]` | `0` | `3` | `5` | `[2, 5, 3]` | `0` | `2` | - |
| 87 | Before line 5: for i in range(n): | `[[2, 5, 3], [1, 8, 4], [1, 7, 5]]` | `[2, 7, 5]` | `0` | `3` | `5` | `[2, 5, 3]` | `0` | `2` | - |
| 88 | Before line 6: if mask & (1 << i): | `[[2, 5, 3], [1, 8, 4], [1, 7, 5]]` | `[2, 7, 5]` | `0` | `3` | `5` | `[2, 5, 3]` | `1` | `2` | - |
| 89 | Before line 5: for i in range(n): | `[[2, 5, 3], [1, 8, 4], [1, 7, 5]]` | `[2, 7, 5]` | `0` | `3` | `5` | `[2, 5, 3]` | `1` | `2` | - |
| 90 | Before line 6: if mask & (1 << i): | `[[2, 5, 3], [1, 8, 4], [1, 7, 5]]` | `[2, 7, 5]` | `0` | `3` | `5` | `[2, 5, 3]` | `2` | `2` | - |
| 91 | Before line 7: for j in range(3): | `[[2, 5, 3], [1, 8, 4], [1, 7, 5]]` | `[2, 7, 5]` | `0` | `3` | `5` | `[2, 5, 3]` | `2` | `2` | - |
| 92 | Before line 8: merged[j] = max(merged[j], triplets[i][j]) | `[[2, 5, 3], [1, 8, 4], [1, 7, 5]]` | `[2, 7, 5]` | `0` | `3` | `5` | `[2, 5, 3]` | `2` | `0` | - |
| 93 | Before line 7: for j in range(3): | `[[2, 5, 3], [1, 8, 4], [1, 7, 5]]` | `[2, 7, 5]` | `0` | `3` | `5` | `[2, 5, 3]` | `2` | `0` | - |
| 94 | Before line 8: merged[j] = max(merged[j], triplets[i][j]) | `[[2, 5, 3], [1, 8, 4], [1, 7, 5]]` | `[2, 7, 5]` | `0` | `3` | `5` | `[2, 5, 3]` | `2` | `1` | - |
| 95 | Before line 7: for j in range(3): | `[[2, 5, 3], [1, 8, 4], [1, 7, 5]]` | `[2, 7, 5]` | `0` | `3` | `5` | `[2, 7, 3]` | `2` | `1` | - |
| 96 | Before line 8: merged[j] = max(merged[j], triplets[i][j]) | `[[2, 5, 3], [1, 8, 4], [1, 7, 5]]` | `[2, 7, 5]` | `0` | `3` | `5` | `[2, 7, 3]` | `2` | `2` | - |
| 97 | Before line 7: for j in range(3): | `[[2, 5, 3], [1, 8, 4], [1, 7, 5]]` | `[2, 7, 5]` | `0` | `3` | `5` | `[2, 7, 5]` | `2` | `2` | - |
| 98 | Before line 5: for i in range(n): | `[[2, 5, 3], [1, 8, 4], [1, 7, 5]]` | `[2, 7, 5]` | `0` | `3` | `5` | `[2, 7, 5]` | `2` | `2` | - |
| 99 | Before line 9: if merged == target: | `[[2, 5, 3], [1, 8, 4], [1, 7, 5]]` | `[2, 7, 5]` | `0` | `3` | `5` | `[2, 7, 5]` | `2` | `2` | - |
| 100 | Before line 10: return True | `[[2, 5, 3], [1, 8, 4], [1, 7, 5]]` | `[2, 7, 5]` | `0` | `3` | `5` | `[2, 7, 5]` | `2` | `2` | - |
| 101 | Return True. | `[[2, 5, 3], [1, 8, 4], [1, 7, 5]]` | `[2, 7, 5]` | `0` | `3` | `5` | `[2, 7, 5]` | `2` | `2` | `True` |

The outer call returns `True`, matching the notebook case. O(n * 2**n) selected-element visits for the small demonstration masks. Auxiliary storage is O(n) bits for the mask and O(1) coordinate state. Arbitrary-width Python bit operations add cost beyond a machine-word mask.

### Missing coordinate

Arguments: `[[[1, 1, 1], [1, 2, 1]], [2, 2, 2]]`.

| Step | Next operation or return | `triplets` | `target` | `call_depth` | `n` | `mask` | `merged` | `i` | `j` | Output |
|---|---|---|---|---|---|---|---|---|---|---|
| 0 | Before line 2: n = len(triplets) | `[[1, 1, 1], [1, 2, 1]]` | `[2, 2, 2]` | `0` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 1 | Before line 3: for mask in range(1, 1 << n): | `[[1, 1, 1], [1, 2, 1]]` | `[2, 2, 2]` | `0` | `2` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 2 | Before line 4: merged = [0, 0, 0] | `[[1, 1, 1], [1, 2, 1]]` | `[2, 2, 2]` | `0` | `2` | `1` | `'-'` | `'-'` | `'-'` | - |
| 3 | Before line 5: for i in range(n): | `[[1, 1, 1], [1, 2, 1]]` | `[2, 2, 2]` | `0` | `2` | `1` | `[0, 0, 0]` | `'-'` | `'-'` | - |
| 4 | Before line 6: if mask & (1 << i): | `[[1, 1, 1], [1, 2, 1]]` | `[2, 2, 2]` | `0` | `2` | `1` | `[0, 0, 0]` | `0` | `'-'` | - |
| 5 | Before line 7: for j in range(3): | `[[1, 1, 1], [1, 2, 1]]` | `[2, 2, 2]` | `0` | `2` | `1` | `[0, 0, 0]` | `0` | `'-'` | - |
| 6 | Before line 8: merged[j] = max(merged[j], triplets[i][j]) | `[[1, 1, 1], [1, 2, 1]]` | `[2, 2, 2]` | `0` | `2` | `1` | `[0, 0, 0]` | `0` | `0` | - |
| 7 | Before line 7: for j in range(3): | `[[1, 1, 1], [1, 2, 1]]` | `[2, 2, 2]` | `0` | `2` | `1` | `[1, 0, 0]` | `0` | `0` | - |
| 8 | Before line 8: merged[j] = max(merged[j], triplets[i][j]) | `[[1, 1, 1], [1, 2, 1]]` | `[2, 2, 2]` | `0` | `2` | `1` | `[1, 0, 0]` | `0` | `1` | - |
| 9 | Before line 7: for j in range(3): | `[[1, 1, 1], [1, 2, 1]]` | `[2, 2, 2]` | `0` | `2` | `1` | `[1, 1, 0]` | `0` | `1` | - |
| 10 | Before line 8: merged[j] = max(merged[j], triplets[i][j]) | `[[1, 1, 1], [1, 2, 1]]` | `[2, 2, 2]` | `0` | `2` | `1` | `[1, 1, 0]` | `0` | `2` | - |
| 11 | Before line 7: for j in range(3): | `[[1, 1, 1], [1, 2, 1]]` | `[2, 2, 2]` | `0` | `2` | `1` | `[1, 1, 1]` | `0` | `2` | - |
| 12 | Before line 5: for i in range(n): | `[[1, 1, 1], [1, 2, 1]]` | `[2, 2, 2]` | `0` | `2` | `1` | `[1, 1, 1]` | `0` | `2` | - |
| 13 | Before line 6: if mask & (1 << i): | `[[1, 1, 1], [1, 2, 1]]` | `[2, 2, 2]` | `0` | `2` | `1` | `[1, 1, 1]` | `1` | `2` | - |
| 14 | Before line 5: for i in range(n): | `[[1, 1, 1], [1, 2, 1]]` | `[2, 2, 2]` | `0` | `2` | `1` | `[1, 1, 1]` | `1` | `2` | - |
| 15 | Before line 9: if merged == target: | `[[1, 1, 1], [1, 2, 1]]` | `[2, 2, 2]` | `0` | `2` | `1` | `[1, 1, 1]` | `1` | `2` | - |
| 16 | Before line 3: for mask in range(1, 1 << n): | `[[1, 1, 1], [1, 2, 1]]` | `[2, 2, 2]` | `0` | `2` | `1` | `[1, 1, 1]` | `1` | `2` | - |
| 17 | Before line 4: merged = [0, 0, 0] | `[[1, 1, 1], [1, 2, 1]]` | `[2, 2, 2]` | `0` | `2` | `2` | `[1, 1, 1]` | `1` | `2` | - |
| 18 | Before line 5: for i in range(n): | `[[1, 1, 1], [1, 2, 1]]` | `[2, 2, 2]` | `0` | `2` | `2` | `[0, 0, 0]` | `1` | `2` | - |
| 19 | Before line 6: if mask & (1 << i): | `[[1, 1, 1], [1, 2, 1]]` | `[2, 2, 2]` | `0` | `2` | `2` | `[0, 0, 0]` | `0` | `2` | - |
| 20 | Before line 5: for i in range(n): | `[[1, 1, 1], [1, 2, 1]]` | `[2, 2, 2]` | `0` | `2` | `2` | `[0, 0, 0]` | `0` | `2` | - |
| 21 | Before line 6: if mask & (1 << i): | `[[1, 1, 1], [1, 2, 1]]` | `[2, 2, 2]` | `0` | `2` | `2` | `[0, 0, 0]` | `1` | `2` | - |
| 22 | Before line 7: for j in range(3): | `[[1, 1, 1], [1, 2, 1]]` | `[2, 2, 2]` | `0` | `2` | `2` | `[0, 0, 0]` | `1` | `2` | - |
| 23 | Before line 8: merged[j] = max(merged[j], triplets[i][j]) | `[[1, 1, 1], [1, 2, 1]]` | `[2, 2, 2]` | `0` | `2` | `2` | `[0, 0, 0]` | `1` | `0` | - |
| 24 | Before line 7: for j in range(3): | `[[1, 1, 1], [1, 2, 1]]` | `[2, 2, 2]` | `0` | `2` | `2` | `[1, 0, 0]` | `1` | `0` | - |
| 25 | Before line 8: merged[j] = max(merged[j], triplets[i][j]) | `[[1, 1, 1], [1, 2, 1]]` | `[2, 2, 2]` | `0` | `2` | `2` | `[1, 0, 0]` | `1` | `1` | - |
| 26 | Before line 7: for j in range(3): | `[[1, 1, 1], [1, 2, 1]]` | `[2, 2, 2]` | `0` | `2` | `2` | `[1, 2, 0]` | `1` | `1` | - |
| 27 | Before line 8: merged[j] = max(merged[j], triplets[i][j]) | `[[1, 1, 1], [1, 2, 1]]` | `[2, 2, 2]` | `0` | `2` | `2` | `[1, 2, 0]` | `1` | `2` | - |
| 28 | Before line 7: for j in range(3): | `[[1, 1, 1], [1, 2, 1]]` | `[2, 2, 2]` | `0` | `2` | `2` | `[1, 2, 1]` | `1` | `2` | - |
| 29 | Before line 5: for i in range(n): | `[[1, 1, 1], [1, 2, 1]]` | `[2, 2, 2]` | `0` | `2` | `2` | `[1, 2, 1]` | `1` | `2` | - |
| 30 | Before line 9: if merged == target: | `[[1, 1, 1], [1, 2, 1]]` | `[2, 2, 2]` | `0` | `2` | `2` | `[1, 2, 1]` | `1` | `2` | - |
| 31 | Before line 3: for mask in range(1, 1 << n): | `[[1, 1, 1], [1, 2, 1]]` | `[2, 2, 2]` | `0` | `2` | `2` | `[1, 2, 1]` | `1` | `2` | - |
| 32 | Before line 4: merged = [0, 0, 0] | `[[1, 1, 1], [1, 2, 1]]` | `[2, 2, 2]` | `0` | `2` | `3` | `[1, 2, 1]` | `1` | `2` | - |
| 33 | Before line 5: for i in range(n): | `[[1, 1, 1], [1, 2, 1]]` | `[2, 2, 2]` | `0` | `2` | `3` | `[0, 0, 0]` | `1` | `2` | - |
| 34 | Before line 6: if mask & (1 << i): | `[[1, 1, 1], [1, 2, 1]]` | `[2, 2, 2]` | `0` | `2` | `3` | `[0, 0, 0]` | `0` | `2` | - |
| 35 | Before line 7: for j in range(3): | `[[1, 1, 1], [1, 2, 1]]` | `[2, 2, 2]` | `0` | `2` | `3` | `[0, 0, 0]` | `0` | `2` | - |
| 36 | Before line 8: merged[j] = max(merged[j], triplets[i][j]) | `[[1, 1, 1], [1, 2, 1]]` | `[2, 2, 2]` | `0` | `2` | `3` | `[0, 0, 0]` | `0` | `0` | - |
| 37 | Before line 7: for j in range(3): | `[[1, 1, 1], [1, 2, 1]]` | `[2, 2, 2]` | `0` | `2` | `3` | `[1, 0, 0]` | `0` | `0` | - |
| 38 | Before line 8: merged[j] = max(merged[j], triplets[i][j]) | `[[1, 1, 1], [1, 2, 1]]` | `[2, 2, 2]` | `0` | `2` | `3` | `[1, 0, 0]` | `0` | `1` | - |
| 39 | Before line 7: for j in range(3): | `[[1, 1, 1], [1, 2, 1]]` | `[2, 2, 2]` | `0` | `2` | `3` | `[1, 1, 0]` | `0` | `1` | - |
| 40 | Before line 8: merged[j] = max(merged[j], triplets[i][j]) | `[[1, 1, 1], [1, 2, 1]]` | `[2, 2, 2]` | `0` | `2` | `3` | `[1, 1, 0]` | `0` | `2` | - |
| 41 | Before line 7: for j in range(3): | `[[1, 1, 1], [1, 2, 1]]` | `[2, 2, 2]` | `0` | `2` | `3` | `[1, 1, 1]` | `0` | `2` | - |
| 42 | Before line 5: for i in range(n): | `[[1, 1, 1], [1, 2, 1]]` | `[2, 2, 2]` | `0` | `2` | `3` | `[1, 1, 1]` | `0` | `2` | - |
| 43 | Before line 6: if mask & (1 << i): | `[[1, 1, 1], [1, 2, 1]]` | `[2, 2, 2]` | `0` | `2` | `3` | `[1, 1, 1]` | `1` | `2` | - |
| 44 | Before line 7: for j in range(3): | `[[1, 1, 1], [1, 2, 1]]` | `[2, 2, 2]` | `0` | `2` | `3` | `[1, 1, 1]` | `1` | `2` | - |
| 45 | Before line 8: merged[j] = max(merged[j], triplets[i][j]) | `[[1, 1, 1], [1, 2, 1]]` | `[2, 2, 2]` | `0` | `2` | `3` | `[1, 1, 1]` | `1` | `0` | - |
| 46 | Before line 7: for j in range(3): | `[[1, 1, 1], [1, 2, 1]]` | `[2, 2, 2]` | `0` | `2` | `3` | `[1, 1, 1]` | `1` | `0` | - |
| 47 | Before line 8: merged[j] = max(merged[j], triplets[i][j]) | `[[1, 1, 1], [1, 2, 1]]` | `[2, 2, 2]` | `0` | `2` | `3` | `[1, 1, 1]` | `1` | `1` | - |
| 48 | Before line 7: for j in range(3): | `[[1, 1, 1], [1, 2, 1]]` | `[2, 2, 2]` | `0` | `2` | `3` | `[1, 2, 1]` | `1` | `1` | - |
| 49 | Before line 8: merged[j] = max(merged[j], triplets[i][j]) | `[[1, 1, 1], [1, 2, 1]]` | `[2, 2, 2]` | `0` | `2` | `3` | `[1, 2, 1]` | `1` | `2` | - |
| 50 | Before line 7: for j in range(3): | `[[1, 1, 1], [1, 2, 1]]` | `[2, 2, 2]` | `0` | `2` | `3` | `[1, 2, 1]` | `1` | `2` | - |
| 51 | Before line 5: for i in range(n): | `[[1, 1, 1], [1, 2, 1]]` | `[2, 2, 2]` | `0` | `2` | `3` | `[1, 2, 1]` | `1` | `2` | - |
| 52 | Before line 9: if merged == target: | `[[1, 1, 1], [1, 2, 1]]` | `[2, 2, 2]` | `0` | `2` | `3` | `[1, 2, 1]` | `1` | `2` | - |
| 53 | Before line 3: for mask in range(1, 1 << n): | `[[1, 1, 1], [1, 2, 1]]` | `[2, 2, 2]` | `0` | `2` | `3` | `[1, 2, 1]` | `1` | `2` | - |
| 54 | Before line 11: return False | `[[1, 1, 1], [1, 2, 1]]` | `[2, 2, 2]` | `0` | `2` | `3` | `[1, 2, 1]` | `1` | `2` | - |
| 55 | Return False. | `[[1, 1, 1], [1, 2, 1]]` | `[2, 2, 2]` | `0` | `2` | `3` | `[1, 2, 1]` | `1` | `2` | `False` |

The outer call returns `False`, matching the notebook case. O(n * 2**n) selected-element visits for the small demonstration masks. Auxiliary storage is O(n) bits for the mask and O(1) coordinate state. Arbitrary-width Python bit operations add cost beyond a machine-word mask.

### Mental model

- The current merged value is the coordinatewise maximum of the selected triplets.
- Discard any triplet that exceeds even one target coordinate.
- A target coordinate must be equalled by some eligible triplet, not only approached from below.

## Track eligible coverage

Reject an overshooting triplet. Record equalities from every eligible one.

```python
def merge_triplets_coverage(triplets: list[list[int]], target: list[int]) -> bool:
    covered = [False, False, False]
    for triplet in triplets:
        if any(triplet[j] > target[j] for j in range(3)):
            continue
        for j in range(3):
            covered[j] = covered[j] or triplet[j] == target[j]
    return all(covered)
```

| Line / code | What it does |
|---|---|
| 1: `def merge_triplets_coverage(triplets: list[list[int]], target: list[int]) -> bool:` | Define the function or nested helper with its named inputs. |
| 2: `covered = [False, False, False]` | Update covered as shown. The trace records the values before this update. |
| 3: `for triplet in triplets:` | Advance through the states selected by this loop. |
| 4: `if any(triplet[j] > target[j] for j in range(3)):` | Choose the branch using the displayed condition. |
| 5: `continue` | Update continue as shown. The trace records the values before this update. |
| 6: `for j in range(3):` | Advance through the states selected by this loop. |
| 7: `covered[j] = covered[j] or triplet[j] == target[j]` | Update covered[j] as shown. The trace records the values before this update. |
| 8: `return all(covered)` | Return the computed value to this call's caller. |

### Reject one overshoot

Arguments: `[[[2, 5, 3], [1, 8, 4], [1, 7, 5]], [2, 7, 5]]`.

| Step | Next operation or return | `triplets` | `target` | `call_depth` | `covered` | `triplet` | `j` | Output |
|---|---|---|---|---|---|---|---|---|
| 0 | Before line 2: covered = [False, False, False] | `[[2, 5, 3], [1, 8, 4], [1, 7, 5]]` | `[2, 7, 5]` | `0` | `'-'` | `'-'` | `'-'` | - |
| 1 | Before line 3: for triplet in triplets: | `[[2, 5, 3], [1, 8, 4], [1, 7, 5]]` | `[2, 7, 5]` | `0` | `[False, False, False]` | `'-'` | `'-'` | - |
| 2 | Before line 4: if any(triplet[j] > target[j] for j in range(3)): | `[[2, 5, 3], [1, 8, 4], [1, 7, 5]]` | `[2, 7, 5]` | `0` | `[False, False, False]` | `[2, 5, 3]` | `'-'` | - |
| 3 | Before line 4: if any(triplet[j] > target[j] for j in range(3)): | `'-'` | `[2, 7, 5]` | `1` | `'-'` | `[2, 5, 3]` | `'-'` | - |
| 4 | Return False. | `'-'` | `[2, 7, 5]` | `1` | `'-'` | `[2, 5, 3]` | `0` | - |
| 5 | Before line 4: if any(triplet[j] > target[j] for j in range(3)): | `'-'` | `[2, 7, 5]` | `1` | `'-'` | `[2, 5, 3]` | `0` | - |
| 6 | Return False. | `'-'` | `[2, 7, 5]` | `1` | `'-'` | `[2, 5, 3]` | `1` | - |
| 7 | Before line 4: if any(triplet[j] > target[j] for j in range(3)): | `'-'` | `[2, 7, 5]` | `1` | `'-'` | `[2, 5, 3]` | `1` | - |
| 8 | Return False. | `'-'` | `[2, 7, 5]` | `1` | `'-'` | `[2, 5, 3]` | `2` | - |
| 9 | Before line 4: if any(triplet[j] > target[j] for j in range(3)): | `'-'` | `[2, 7, 5]` | `1` | `'-'` | `[2, 5, 3]` | `2` | - |
| 10 | Return None. | `'-'` | `[2, 7, 5]` | `1` | `'-'` | `[2, 5, 3]` | `2` | - |
| 11 | Before line 6: for j in range(3): | `[[2, 5, 3], [1, 8, 4], [1, 7, 5]]` | `[2, 7, 5]` | `0` | `[False, False, False]` | `[2, 5, 3]` | `'-'` | - |
| 12 | Before line 7: covered[j] = covered[j] or triplet[j] == target[j] | `[[2, 5, 3], [1, 8, 4], [1, 7, 5]]` | `[2, 7, 5]` | `0` | `[False, False, False]` | `[2, 5, 3]` | `0` | - |
| 13 | Before line 6: for j in range(3): | `[[2, 5, 3], [1, 8, 4], [1, 7, 5]]` | `[2, 7, 5]` | `0` | `[True, False, False]` | `[2, 5, 3]` | `0` | - |
| 14 | Before line 7: covered[j] = covered[j] or triplet[j] == target[j] | `[[2, 5, 3], [1, 8, 4], [1, 7, 5]]` | `[2, 7, 5]` | `0` | `[True, False, False]` | `[2, 5, 3]` | `1` | - |
| 15 | Before line 6: for j in range(3): | `[[2, 5, 3], [1, 8, 4], [1, 7, 5]]` | `[2, 7, 5]` | `0` | `[True, False, False]` | `[2, 5, 3]` | `1` | - |
| 16 | Before line 7: covered[j] = covered[j] or triplet[j] == target[j] | `[[2, 5, 3], [1, 8, 4], [1, 7, 5]]` | `[2, 7, 5]` | `0` | `[True, False, False]` | `[2, 5, 3]` | `2` | - |
| 17 | Before line 6: for j in range(3): | `[[2, 5, 3], [1, 8, 4], [1, 7, 5]]` | `[2, 7, 5]` | `0` | `[True, False, False]` | `[2, 5, 3]` | `2` | - |
| 18 | Before line 3: for triplet in triplets: | `[[2, 5, 3], [1, 8, 4], [1, 7, 5]]` | `[2, 7, 5]` | `0` | `[True, False, False]` | `[2, 5, 3]` | `2` | - |
| 19 | Before line 4: if any(triplet[j] > target[j] for j in range(3)): | `[[2, 5, 3], [1, 8, 4], [1, 7, 5]]` | `[2, 7, 5]` | `0` | `[True, False, False]` | `[1, 8, 4]` | `2` | - |
| 20 | Before line 4: if any(triplet[j] > target[j] for j in range(3)): | `'-'` | `[2, 7, 5]` | `1` | `'-'` | `[1, 8, 4]` | `'-'` | - |
| 21 | Return False. | `'-'` | `[2, 7, 5]` | `1` | `'-'` | `[1, 8, 4]` | `0` | - |
| 22 | Before line 4: if any(triplet[j] > target[j] for j in range(3)): | `'-'` | `[2, 7, 5]` | `1` | `'-'` | `[1, 8, 4]` | `0` | - |
| 23 | Return True. | `'-'` | `[2, 7, 5]` | `1` | `'-'` | `[1, 8, 4]` | `1` | - |
| 24 | Return None. | `'-'` | `[2, 7, 5]` | `1` | `'-'` | `[1, 8, 4]` | `1` | - |
| 25 | Before line 5: continue | `[[2, 5, 3], [1, 8, 4], [1, 7, 5]]` | `[2, 7, 5]` | `0` | `[True, False, False]` | `[1, 8, 4]` | `2` | - |
| 26 | Before line 3: for triplet in triplets: | `[[2, 5, 3], [1, 8, 4], [1, 7, 5]]` | `[2, 7, 5]` | `0` | `[True, False, False]` | `[1, 8, 4]` | `2` | - |
| 27 | Before line 4: if any(triplet[j] > target[j] for j in range(3)): | `[[2, 5, 3], [1, 8, 4], [1, 7, 5]]` | `[2, 7, 5]` | `0` | `[True, False, False]` | `[1, 7, 5]` | `2` | - |
| 28 | Before line 4: if any(triplet[j] > target[j] for j in range(3)): | `'-'` | `[2, 7, 5]` | `1` | `'-'` | `[1, 7, 5]` | `'-'` | - |
| 29 | Return False. | `'-'` | `[2, 7, 5]` | `1` | `'-'` | `[1, 7, 5]` | `0` | - |
| 30 | Before line 4: if any(triplet[j] > target[j] for j in range(3)): | `'-'` | `[2, 7, 5]` | `1` | `'-'` | `[1, 7, 5]` | `0` | - |
| 31 | Return False. | `'-'` | `[2, 7, 5]` | `1` | `'-'` | `[1, 7, 5]` | `1` | - |
| 32 | Before line 4: if any(triplet[j] > target[j] for j in range(3)): | `'-'` | `[2, 7, 5]` | `1` | `'-'` | `[1, 7, 5]` | `1` | - |
| 33 | Return False. | `'-'` | `[2, 7, 5]` | `1` | `'-'` | `[1, 7, 5]` | `2` | - |
| 34 | Before line 4: if any(triplet[j] > target[j] for j in range(3)): | `'-'` | `[2, 7, 5]` | `1` | `'-'` | `[1, 7, 5]` | `2` | - |
| 35 | Return None. | `'-'` | `[2, 7, 5]` | `1` | `'-'` | `[1, 7, 5]` | `2` | - |
| 36 | Before line 6: for j in range(3): | `[[2, 5, 3], [1, 8, 4], [1, 7, 5]]` | `[2, 7, 5]` | `0` | `[True, False, False]` | `[1, 7, 5]` | `2` | - |
| 37 | Before line 7: covered[j] = covered[j] or triplet[j] == target[j] | `[[2, 5, 3], [1, 8, 4], [1, 7, 5]]` | `[2, 7, 5]` | `0` | `[True, False, False]` | `[1, 7, 5]` | `0` | - |
| 38 | Before line 6: for j in range(3): | `[[2, 5, 3], [1, 8, 4], [1, 7, 5]]` | `[2, 7, 5]` | `0` | `[True, False, False]` | `[1, 7, 5]` | `0` | - |
| 39 | Before line 7: covered[j] = covered[j] or triplet[j] == target[j] | `[[2, 5, 3], [1, 8, 4], [1, 7, 5]]` | `[2, 7, 5]` | `0` | `[True, False, False]` | `[1, 7, 5]` | `1` | - |
| 40 | Before line 6: for j in range(3): | `[[2, 5, 3], [1, 8, 4], [1, 7, 5]]` | `[2, 7, 5]` | `0` | `[True, True, False]` | `[1, 7, 5]` | `1` | - |
| 41 | Before line 7: covered[j] = covered[j] or triplet[j] == target[j] | `[[2, 5, 3], [1, 8, 4], [1, 7, 5]]` | `[2, 7, 5]` | `0` | `[True, True, False]` | `[1, 7, 5]` | `2` | - |
| 42 | Before line 6: for j in range(3): | `[[2, 5, 3], [1, 8, 4], [1, 7, 5]]` | `[2, 7, 5]` | `0` | `[True, True, True]` | `[1, 7, 5]` | `2` | - |
| 43 | Before line 3: for triplet in triplets: | `[[2, 5, 3], [1, 8, 4], [1, 7, 5]]` | `[2, 7, 5]` | `0` | `[True, True, True]` | `[1, 7, 5]` | `2` | - |
| 44 | Before line 8: return all(covered) | `[[2, 5, 3], [1, 8, 4], [1, 7, 5]]` | `[2, 7, 5]` | `0` | `[True, True, True]` | `[1, 7, 5]` | `2` | - |
| 45 | Return True. | `[[2, 5, 3], [1, 8, 4], [1, 7, 5]]` | `[2, 7, 5]` | `0` | `[True, True, True]` | `[1, 7, 5]` | `2` | `True` |

The outer call returns `True`, matching the notebook case. Time O(n); auxiliary space O(1).

### Missing coordinate

Arguments: `[[[1, 1, 1], [1, 2, 1]], [2, 2, 2]]`.

| Step | Next operation or return | `triplets` | `target` | `call_depth` | `covered` | `triplet` | `j` | Output |
|---|---|---|---|---|---|---|---|---|
| 0 | Before line 2: covered = [False, False, False] | `[[1, 1, 1], [1, 2, 1]]` | `[2, 2, 2]` | `0` | `'-'` | `'-'` | `'-'` | - |
| 1 | Before line 3: for triplet in triplets: | `[[1, 1, 1], [1, 2, 1]]` | `[2, 2, 2]` | `0` | `[False, False, False]` | `'-'` | `'-'` | - |
| 2 | Before line 4: if any(triplet[j] > target[j] for j in range(3)): | `[[1, 1, 1], [1, 2, 1]]` | `[2, 2, 2]` | `0` | `[False, False, False]` | `[1, 1, 1]` | `'-'` | - |
| 3 | Before line 4: if any(triplet[j] > target[j] for j in range(3)): | `'-'` | `[2, 2, 2]` | `1` | `'-'` | `[1, 1, 1]` | `'-'` | - |
| 4 | Return False. | `'-'` | `[2, 2, 2]` | `1` | `'-'` | `[1, 1, 1]` | `0` | - |
| 5 | Before line 4: if any(triplet[j] > target[j] for j in range(3)): | `'-'` | `[2, 2, 2]` | `1` | `'-'` | `[1, 1, 1]` | `0` | - |
| 6 | Return False. | `'-'` | `[2, 2, 2]` | `1` | `'-'` | `[1, 1, 1]` | `1` | - |
| 7 | Before line 4: if any(triplet[j] > target[j] for j in range(3)): | `'-'` | `[2, 2, 2]` | `1` | `'-'` | `[1, 1, 1]` | `1` | - |
| 8 | Return False. | `'-'` | `[2, 2, 2]` | `1` | `'-'` | `[1, 1, 1]` | `2` | - |
| 9 | Before line 4: if any(triplet[j] > target[j] for j in range(3)): | `'-'` | `[2, 2, 2]` | `1` | `'-'` | `[1, 1, 1]` | `2` | - |
| 10 | Return None. | `'-'` | `[2, 2, 2]` | `1` | `'-'` | `[1, 1, 1]` | `2` | - |
| 11 | Before line 6: for j in range(3): | `[[1, 1, 1], [1, 2, 1]]` | `[2, 2, 2]` | `0` | `[False, False, False]` | `[1, 1, 1]` | `'-'` | - |
| 12 | Before line 7: covered[j] = covered[j] or triplet[j] == target[j] | `[[1, 1, 1], [1, 2, 1]]` | `[2, 2, 2]` | `0` | `[False, False, False]` | `[1, 1, 1]` | `0` | - |
| 13 | Before line 6: for j in range(3): | `[[1, 1, 1], [1, 2, 1]]` | `[2, 2, 2]` | `0` | `[False, False, False]` | `[1, 1, 1]` | `0` | - |
| 14 | Before line 7: covered[j] = covered[j] or triplet[j] == target[j] | `[[1, 1, 1], [1, 2, 1]]` | `[2, 2, 2]` | `0` | `[False, False, False]` | `[1, 1, 1]` | `1` | - |
| 15 | Before line 6: for j in range(3): | `[[1, 1, 1], [1, 2, 1]]` | `[2, 2, 2]` | `0` | `[False, False, False]` | `[1, 1, 1]` | `1` | - |
| 16 | Before line 7: covered[j] = covered[j] or triplet[j] == target[j] | `[[1, 1, 1], [1, 2, 1]]` | `[2, 2, 2]` | `0` | `[False, False, False]` | `[1, 1, 1]` | `2` | - |
| 17 | Before line 6: for j in range(3): | `[[1, 1, 1], [1, 2, 1]]` | `[2, 2, 2]` | `0` | `[False, False, False]` | `[1, 1, 1]` | `2` | - |
| 18 | Before line 3: for triplet in triplets: | `[[1, 1, 1], [1, 2, 1]]` | `[2, 2, 2]` | `0` | `[False, False, False]` | `[1, 1, 1]` | `2` | - |
| 19 | Before line 4: if any(triplet[j] > target[j] for j in range(3)): | `[[1, 1, 1], [1, 2, 1]]` | `[2, 2, 2]` | `0` | `[False, False, False]` | `[1, 2, 1]` | `2` | - |
| 20 | Before line 4: if any(triplet[j] > target[j] for j in range(3)): | `'-'` | `[2, 2, 2]` | `1` | `'-'` | `[1, 2, 1]` | `'-'` | - |
| 21 | Return False. | `'-'` | `[2, 2, 2]` | `1` | `'-'` | `[1, 2, 1]` | `0` | - |
| 22 | Before line 4: if any(triplet[j] > target[j] for j in range(3)): | `'-'` | `[2, 2, 2]` | `1` | `'-'` | `[1, 2, 1]` | `0` | - |
| 23 | Return False. | `'-'` | `[2, 2, 2]` | `1` | `'-'` | `[1, 2, 1]` | `1` | - |
| 24 | Before line 4: if any(triplet[j] > target[j] for j in range(3)): | `'-'` | `[2, 2, 2]` | `1` | `'-'` | `[1, 2, 1]` | `1` | - |
| 25 | Return False. | `'-'` | `[2, 2, 2]` | `1` | `'-'` | `[1, 2, 1]` | `2` | - |
| 26 | Before line 4: if any(triplet[j] > target[j] for j in range(3)): | `'-'` | `[2, 2, 2]` | `1` | `'-'` | `[1, 2, 1]` | `2` | - |
| 27 | Return None. | `'-'` | `[2, 2, 2]` | `1` | `'-'` | `[1, 2, 1]` | `2` | - |
| 28 | Before line 6: for j in range(3): | `[[1, 1, 1], [1, 2, 1]]` | `[2, 2, 2]` | `0` | `[False, False, False]` | `[1, 2, 1]` | `2` | - |
| 29 | Before line 7: covered[j] = covered[j] or triplet[j] == target[j] | `[[1, 1, 1], [1, 2, 1]]` | `[2, 2, 2]` | `0` | `[False, False, False]` | `[1, 2, 1]` | `0` | - |
| 30 | Before line 6: for j in range(3): | `[[1, 1, 1], [1, 2, 1]]` | `[2, 2, 2]` | `0` | `[False, False, False]` | `[1, 2, 1]` | `0` | - |
| 31 | Before line 7: covered[j] = covered[j] or triplet[j] == target[j] | `[[1, 1, 1], [1, 2, 1]]` | `[2, 2, 2]` | `0` | `[False, False, False]` | `[1, 2, 1]` | `1` | - |
| 32 | Before line 6: for j in range(3): | `[[1, 1, 1], [1, 2, 1]]` | `[2, 2, 2]` | `0` | `[False, True, False]` | `[1, 2, 1]` | `1` | - |
| 33 | Before line 7: covered[j] = covered[j] or triplet[j] == target[j] | `[[1, 1, 1], [1, 2, 1]]` | `[2, 2, 2]` | `0` | `[False, True, False]` | `[1, 2, 1]` | `2` | - |
| 34 | Before line 6: for j in range(3): | `[[1, 1, 1], [1, 2, 1]]` | `[2, 2, 2]` | `0` | `[False, True, False]` | `[1, 2, 1]` | `2` | - |
| 35 | Before line 3: for triplet in triplets: | `[[1, 1, 1], [1, 2, 1]]` | `[2, 2, 2]` | `0` | `[False, True, False]` | `[1, 2, 1]` | `2` | - |
| 36 | Before line 8: return all(covered) | `[[1, 1, 1], [1, 2, 1]]` | `[2, 2, 2]` | `0` | `[False, True, False]` | `[1, 2, 1]` | `2` | - |
| 37 | Return False. | `[[1, 1, 1], [1, 2, 1]]` | `[2, 2, 2]` | `0` | `[False, True, False]` | `[1, 2, 1]` | `2` | `False` |

The outer call returns `False`, matching the notebook case. Time O(n); auxiliary space O(1).

### Mental model

- Each covered coordinate is attained by a triplet that exceeds no target coordinate.
- Discard any triplet that exceeds even one target coordinate.
- A target coordinate must be equalled by some eligible triplet, not only approached from below.
