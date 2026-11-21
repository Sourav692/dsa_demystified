# Minimum Interval to Include Each Query: execution traces

[Notebook](minimum_interval_to_include_each_query.ipynb) | [Walkthrough](minimum_interval_to_include_each_query.html)

Snapshots record state immediately before the named Python line executes. Return rows record the value returned by that call. Call depth distinguishes nested calls.

```text
intervals: [1,4], [2,4], [3,6], [4,4]
queries:   2, 3, 4, 5
answers:   3, 3, 1, 4
```

## Scan intervals for every query

Check every interval independently for each point.

```python
def minimum_interval_scan(intervals: list[list[int]], queries: list[int]) -> list[int]:
    answer = []
    for query in queries:
        best = float('inf')
        for left, right in intervals:
            if left <= query <= right:
                best = min(best, right - left + 1)
        answer.append(-1 if best == float('inf') else best)
    return answer
```

| Line / code | What it does |
|---|---|
| 1: `def minimum_interval_scan(intervals: list[list[int]], queries: list[int]) -> list[int]:` | Define the function or nested helper with its named inputs. |
| 2: `answer = []` | Update answer as shown. The trace records the values before this update. |
| 3: `for query in queries:` | Advance through the states selected by this loop. |
| 4: `best = float('inf')` | Update best as shown. The trace records the values before this update. |
| 5: `for left, right in intervals:` | Advance through the states selected by this loop. |
| 6: `if left <= query <= right:` | Choose the branch using the displayed condition. |
| 7: `best = min(best, right - left + 1)` | Update best as shown. The trace records the values before this update. |
| 8: `answer.append(-1 if best == float('inf') else best)` | Update answer.append(-1 if best as shown. The trace records the values before this update. |
| 9: `return answer` | Return the computed value to this call's caller. |

### Overlapping intervals

Arguments: `[[[1, 4], [2, 4], [3, 6], [4, 4]], [2, 3, 4, 5]]`.

| Step | Next operation or return | `intervals` | `queries` | `call_depth` | `answer` | `query` | `best` | `left` | `right` | Output |
|---|---|---|---|---|---|---|---|---|---|---|
| 0 | Before line 2: answer = [] | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `[2, 3, 4, 5]` | `0` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 1 | Before line 3: for query in queries: | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `[2, 3, 4, 5]` | `0` | `[]` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 2 | Before line 4: best = float('inf') | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `[2, 3, 4, 5]` | `0` | `[]` | `2` | `'-'` | `'-'` | `'-'` | - |
| 3 | Before line 5: for left, right in intervals: | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `[2, 3, 4, 5]` | `0` | `[]` | `2` | `'inf'` | `'-'` | `'-'` | - |
| 4 | Before line 6: if left <= query <= right: | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `[2, 3, 4, 5]` | `0` | `[]` | `2` | `'inf'` | `1` | `4` | - |
| 5 | Before line 7: best = min(best, right - left + 1) | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `[2, 3, 4, 5]` | `0` | `[]` | `2` | `'inf'` | `1` | `4` | - |
| 6 | Before line 5: for left, right in intervals: | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `[2, 3, 4, 5]` | `0` | `[]` | `2` | `4` | `1` | `4` | - |
| 7 | Before line 6: if left <= query <= right: | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `[2, 3, 4, 5]` | `0` | `[]` | `2` | `4` | `2` | `4` | - |
| 8 | Before line 7: best = min(best, right - left + 1) | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `[2, 3, 4, 5]` | `0` | `[]` | `2` | `4` | `2` | `4` | - |
| 9 | Before line 5: for left, right in intervals: | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `[2, 3, 4, 5]` | `0` | `[]` | `2` | `3` | `2` | `4` | - |
| 10 | Before line 6: if left <= query <= right: | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `[2, 3, 4, 5]` | `0` | `[]` | `2` | `3` | `3` | `6` | - |
| 11 | Before line 5: for left, right in intervals: | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `[2, 3, 4, 5]` | `0` | `[]` | `2` | `3` | `3` | `6` | - |
| 12 | Before line 6: if left <= query <= right: | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `[2, 3, 4, 5]` | `0` | `[]` | `2` | `3` | `4` | `4` | - |
| 13 | Before line 5: for left, right in intervals: | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `[2, 3, 4, 5]` | `0` | `[]` | `2` | `3` | `4` | `4` | - |
| 14 | Before line 8: answer.append(-1 if best == float('inf') else best) | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `[2, 3, 4, 5]` | `0` | `[]` | `2` | `3` | `4` | `4` | - |
| 15 | Before line 3: for query in queries: | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `[2, 3, 4, 5]` | `0` | `[3]` | `2` | `3` | `4` | `4` | - |
| 16 | Before line 4: best = float('inf') | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `[2, 3, 4, 5]` | `0` | `[3]` | `3` | `3` | `4` | `4` | - |
| 17 | Before line 5: for left, right in intervals: | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `[2, 3, 4, 5]` | `0` | `[3]` | `3` | `'inf'` | `4` | `4` | - |
| 18 | Before line 6: if left <= query <= right: | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `[2, 3, 4, 5]` | `0` | `[3]` | `3` | `'inf'` | `1` | `4` | - |
| 19 | Before line 7: best = min(best, right - left + 1) | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `[2, 3, 4, 5]` | `0` | `[3]` | `3` | `'inf'` | `1` | `4` | - |
| 20 | Before line 5: for left, right in intervals: | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `[2, 3, 4, 5]` | `0` | `[3]` | `3` | `4` | `1` | `4` | - |
| 21 | Before line 6: if left <= query <= right: | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `[2, 3, 4, 5]` | `0` | `[3]` | `3` | `4` | `2` | `4` | - |
| 22 | Before line 7: best = min(best, right - left + 1) | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `[2, 3, 4, 5]` | `0` | `[3]` | `3` | `4` | `2` | `4` | - |
| 23 | Before line 5: for left, right in intervals: | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `[2, 3, 4, 5]` | `0` | `[3]` | `3` | `3` | `2` | `4` | - |
| 24 | Before line 6: if left <= query <= right: | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `[2, 3, 4, 5]` | `0` | `[3]` | `3` | `3` | `3` | `6` | - |
| 25 | Before line 7: best = min(best, right - left + 1) | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `[2, 3, 4, 5]` | `0` | `[3]` | `3` | `3` | `3` | `6` | - |
| 26 | Before line 5: for left, right in intervals: | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `[2, 3, 4, 5]` | `0` | `[3]` | `3` | `3` | `3` | `6` | - |
| 27 | Before line 6: if left <= query <= right: | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `[2, 3, 4, 5]` | `0` | `[3]` | `3` | `3` | `4` | `4` | - |
| 28 | Before line 5: for left, right in intervals: | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `[2, 3, 4, 5]` | `0` | `[3]` | `3` | `3` | `4` | `4` | - |
| 29 | Before line 8: answer.append(-1 if best == float('inf') else best) | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `[2, 3, 4, 5]` | `0` | `[3]` | `3` | `3` | `4` | `4` | - |
| 30 | Before line 3: for query in queries: | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `[2, 3, 4, 5]` | `0` | `[3, 3]` | `3` | `3` | `4` | `4` | - |
| 31 | Before line 4: best = float('inf') | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `[2, 3, 4, 5]` | `0` | `[3, 3]` | `4` | `3` | `4` | `4` | - |
| 32 | Before line 5: for left, right in intervals: | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `[2, 3, 4, 5]` | `0` | `[3, 3]` | `4` | `'inf'` | `4` | `4` | - |
| 33 | Before line 6: if left <= query <= right: | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `[2, 3, 4, 5]` | `0` | `[3, 3]` | `4` | `'inf'` | `1` | `4` | - |
| 34 | Before line 7: best = min(best, right - left + 1) | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `[2, 3, 4, 5]` | `0` | `[3, 3]` | `4` | `'inf'` | `1` | `4` | - |
| 35 | Before line 5: for left, right in intervals: | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `[2, 3, 4, 5]` | `0` | `[3, 3]` | `4` | `4` | `1` | `4` | - |
| 36 | Before line 6: if left <= query <= right: | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `[2, 3, 4, 5]` | `0` | `[3, 3]` | `4` | `4` | `2` | `4` | - |
| 37 | Before line 7: best = min(best, right - left + 1) | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `[2, 3, 4, 5]` | `0` | `[3, 3]` | `4` | `4` | `2` | `4` | - |
| 38 | Before line 5: for left, right in intervals: | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `[2, 3, 4, 5]` | `0` | `[3, 3]` | `4` | `3` | `2` | `4` | - |
| 39 | Before line 6: if left <= query <= right: | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `[2, 3, 4, 5]` | `0` | `[3, 3]` | `4` | `3` | `3` | `6` | - |
| 40 | Before line 7: best = min(best, right - left + 1) | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `[2, 3, 4, 5]` | `0` | `[3, 3]` | `4` | `3` | `3` | `6` | - |
| 41 | Before line 5: for left, right in intervals: | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `[2, 3, 4, 5]` | `0` | `[3, 3]` | `4` | `3` | `3` | `6` | - |
| 42 | Before line 6: if left <= query <= right: | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `[2, 3, 4, 5]` | `0` | `[3, 3]` | `4` | `3` | `4` | `4` | - |
| 43 | Before line 7: best = min(best, right - left + 1) | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `[2, 3, 4, 5]` | `0` | `[3, 3]` | `4` | `3` | `4` | `4` | - |
| 44 | Before line 5: for left, right in intervals: | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `[2, 3, 4, 5]` | `0` | `[3, 3]` | `4` | `1` | `4` | `4` | - |
| 45 | Before line 8: answer.append(-1 if best == float('inf') else best) | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `[2, 3, 4, 5]` | `0` | `[3, 3]` | `4` | `1` | `4` | `4` | - |
| 46 | Before line 3: for query in queries: | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `[2, 3, 4, 5]` | `0` | `[3, 3, 1]` | `4` | `1` | `4` | `4` | - |
| 47 | Before line 4: best = float('inf') | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `[2, 3, 4, 5]` | `0` | `[3, 3, 1]` | `5` | `1` | `4` | `4` | - |
| 48 | Before line 5: for left, right in intervals: | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `[2, 3, 4, 5]` | `0` | `[3, 3, 1]` | `5` | `'inf'` | `4` | `4` | - |
| 49 | Before line 6: if left <= query <= right: | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `[2, 3, 4, 5]` | `0` | `[3, 3, 1]` | `5` | `'inf'` | `1` | `4` | - |
| 50 | Before line 5: for left, right in intervals: | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `[2, 3, 4, 5]` | `0` | `[3, 3, 1]` | `5` | `'inf'` | `1` | `4` | - |
| 51 | Before line 6: if left <= query <= right: | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `[2, 3, 4, 5]` | `0` | `[3, 3, 1]` | `5` | `'inf'` | `2` | `4` | - |
| 52 | Before line 5: for left, right in intervals: | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `[2, 3, 4, 5]` | `0` | `[3, 3, 1]` | `5` | `'inf'` | `2` | `4` | - |
| 53 | Before line 6: if left <= query <= right: | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `[2, 3, 4, 5]` | `0` | `[3, 3, 1]` | `5` | `'inf'` | `3` | `6` | - |
| 54 | Before line 7: best = min(best, right - left + 1) | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `[2, 3, 4, 5]` | `0` | `[3, 3, 1]` | `5` | `'inf'` | `3` | `6` | - |
| 55 | Before line 5: for left, right in intervals: | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `[2, 3, 4, 5]` | `0` | `[3, 3, 1]` | `5` | `4` | `3` | `6` | - |
| 56 | Before line 6: if left <= query <= right: | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `[2, 3, 4, 5]` | `0` | `[3, 3, 1]` | `5` | `4` | `4` | `4` | - |
| 57 | Before line 5: for left, right in intervals: | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `[2, 3, 4, 5]` | `0` | `[3, 3, 1]` | `5` | `4` | `4` | `4` | - |
| 58 | Before line 8: answer.append(-1 if best == float('inf') else best) | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `[2, 3, 4, 5]` | `0` | `[3, 3, 1]` | `5` | `4` | `4` | `4` | - |
| 59 | Before line 3: for query in queries: | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `[2, 3, 4, 5]` | `0` | `[3, 3, 1, 4]` | `5` | `4` | `4` | `4` | - |
| 60 | Before line 9: return answer | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `[2, 3, 4, 5]` | `0` | `[3, 3, 1, 4]` | `5` | `4` | `4` | `4` | - |
| 61 | Return [3, 3, 1, 4]. | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `[2, 3, 4, 5]` | `0` | `[3, 3, 1, 4]` | `5` | `4` | `4` | `4` | `[3, 3, 1, 4]` |

The outer call returns `[3, 3, 1, 4]`, matching the notebook case. Time O(nq); auxiliary space O(1), plus O(q) output.

### Duplicate and unsorted queries

Arguments: `[[[2, 3], [5, 5]], [5, 1, 2, 5]]`.

| Step | Next operation or return | `intervals` | `queries` | `call_depth` | `answer` | `query` | `best` | `left` | `right` | Output |
|---|---|---|---|---|---|---|---|---|---|---|
| 0 | Before line 2: answer = [] | `[[2, 3], [5, 5]]` | `[5, 1, 2, 5]` | `0` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 1 | Before line 3: for query in queries: | `[[2, 3], [5, 5]]` | `[5, 1, 2, 5]` | `0` | `[]` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 2 | Before line 4: best = float('inf') | `[[2, 3], [5, 5]]` | `[5, 1, 2, 5]` | `0` | `[]` | `5` | `'-'` | `'-'` | `'-'` | - |
| 3 | Before line 5: for left, right in intervals: | `[[2, 3], [5, 5]]` | `[5, 1, 2, 5]` | `0` | `[]` | `5` | `'inf'` | `'-'` | `'-'` | - |
| 4 | Before line 6: if left <= query <= right: | `[[2, 3], [5, 5]]` | `[5, 1, 2, 5]` | `0` | `[]` | `5` | `'inf'` | `2` | `3` | - |
| 5 | Before line 5: for left, right in intervals: | `[[2, 3], [5, 5]]` | `[5, 1, 2, 5]` | `0` | `[]` | `5` | `'inf'` | `2` | `3` | - |
| 6 | Before line 6: if left <= query <= right: | `[[2, 3], [5, 5]]` | `[5, 1, 2, 5]` | `0` | `[]` | `5` | `'inf'` | `5` | `5` | - |
| 7 | Before line 7: best = min(best, right - left + 1) | `[[2, 3], [5, 5]]` | `[5, 1, 2, 5]` | `0` | `[]` | `5` | `'inf'` | `5` | `5` | - |
| 8 | Before line 5: for left, right in intervals: | `[[2, 3], [5, 5]]` | `[5, 1, 2, 5]` | `0` | `[]` | `5` | `1` | `5` | `5` | - |
| 9 | Before line 8: answer.append(-1 if best == float('inf') else best) | `[[2, 3], [5, 5]]` | `[5, 1, 2, 5]` | `0` | `[]` | `5` | `1` | `5` | `5` | - |
| 10 | Before line 3: for query in queries: | `[[2, 3], [5, 5]]` | `[5, 1, 2, 5]` | `0` | `[1]` | `5` | `1` | `5` | `5` | - |
| 11 | Before line 4: best = float('inf') | `[[2, 3], [5, 5]]` | `[5, 1, 2, 5]` | `0` | `[1]` | `1` | `1` | `5` | `5` | - |
| 12 | Before line 5: for left, right in intervals: | `[[2, 3], [5, 5]]` | `[5, 1, 2, 5]` | `0` | `[1]` | `1` | `'inf'` | `5` | `5` | - |
| 13 | Before line 6: if left <= query <= right: | `[[2, 3], [5, 5]]` | `[5, 1, 2, 5]` | `0` | `[1]` | `1` | `'inf'` | `2` | `3` | - |
| 14 | Before line 5: for left, right in intervals: | `[[2, 3], [5, 5]]` | `[5, 1, 2, 5]` | `0` | `[1]` | `1` | `'inf'` | `2` | `3` | - |
| 15 | Before line 6: if left <= query <= right: | `[[2, 3], [5, 5]]` | `[5, 1, 2, 5]` | `0` | `[1]` | `1` | `'inf'` | `5` | `5` | - |
| 16 | Before line 5: for left, right in intervals: | `[[2, 3], [5, 5]]` | `[5, 1, 2, 5]` | `0` | `[1]` | `1` | `'inf'` | `5` | `5` | - |
| 17 | Before line 8: answer.append(-1 if best == float('inf') else best) | `[[2, 3], [5, 5]]` | `[5, 1, 2, 5]` | `0` | `[1]` | `1` | `'inf'` | `5` | `5` | - |
| 18 | Before line 3: for query in queries: | `[[2, 3], [5, 5]]` | `[5, 1, 2, 5]` | `0` | `[1, -1]` | `1` | `'inf'` | `5` | `5` | - |
| 19 | Before line 4: best = float('inf') | `[[2, 3], [5, 5]]` | `[5, 1, 2, 5]` | `0` | `[1, -1]` | `2` | `'inf'` | `5` | `5` | - |
| 20 | Before line 5: for left, right in intervals: | `[[2, 3], [5, 5]]` | `[5, 1, 2, 5]` | `0` | `[1, -1]` | `2` | `'inf'` | `5` | `5` | - |
| 21 | Before line 6: if left <= query <= right: | `[[2, 3], [5, 5]]` | `[5, 1, 2, 5]` | `0` | `[1, -1]` | `2` | `'inf'` | `2` | `3` | - |
| 22 | Before line 7: best = min(best, right - left + 1) | `[[2, 3], [5, 5]]` | `[5, 1, 2, 5]` | `0` | `[1, -1]` | `2` | `'inf'` | `2` | `3` | - |
| 23 | Before line 5: for left, right in intervals: | `[[2, 3], [5, 5]]` | `[5, 1, 2, 5]` | `0` | `[1, -1]` | `2` | `2` | `2` | `3` | - |
| 24 | Before line 6: if left <= query <= right: | `[[2, 3], [5, 5]]` | `[5, 1, 2, 5]` | `0` | `[1, -1]` | `2` | `2` | `5` | `5` | - |
| 25 | Before line 5: for left, right in intervals: | `[[2, 3], [5, 5]]` | `[5, 1, 2, 5]` | `0` | `[1, -1]` | `2` | `2` | `5` | `5` | - |
| 26 | Before line 8: answer.append(-1 if best == float('inf') else best) | `[[2, 3], [5, 5]]` | `[5, 1, 2, 5]` | `0` | `[1, -1]` | `2` | `2` | `5` | `5` | - |
| 27 | Before line 3: for query in queries: | `[[2, 3], [5, 5]]` | `[5, 1, 2, 5]` | `0` | `[1, -1, 2]` | `2` | `2` | `5` | `5` | - |
| 28 | Before line 4: best = float('inf') | `[[2, 3], [5, 5]]` | `[5, 1, 2, 5]` | `0` | `[1, -1, 2]` | `5` | `2` | `5` | `5` | - |
| 29 | Before line 5: for left, right in intervals: | `[[2, 3], [5, 5]]` | `[5, 1, 2, 5]` | `0` | `[1, -1, 2]` | `5` | `'inf'` | `5` | `5` | - |
| 30 | Before line 6: if left <= query <= right: | `[[2, 3], [5, 5]]` | `[5, 1, 2, 5]` | `0` | `[1, -1, 2]` | `5` | `'inf'` | `2` | `3` | - |
| 31 | Before line 5: for left, right in intervals: | `[[2, 3], [5, 5]]` | `[5, 1, 2, 5]` | `0` | `[1, -1, 2]` | `5` | `'inf'` | `2` | `3` | - |
| 32 | Before line 6: if left <= query <= right: | `[[2, 3], [5, 5]]` | `[5, 1, 2, 5]` | `0` | `[1, -1, 2]` | `5` | `'inf'` | `5` | `5` | - |
| 33 | Before line 7: best = min(best, right - left + 1) | `[[2, 3], [5, 5]]` | `[5, 1, 2, 5]` | `0` | `[1, -1, 2]` | `5` | `'inf'` | `5` | `5` | - |
| 34 | Before line 5: for left, right in intervals: | `[[2, 3], [5, 5]]` | `[5, 1, 2, 5]` | `0` | `[1, -1, 2]` | `5` | `1` | `5` | `5` | - |
| 35 | Before line 8: answer.append(-1 if best == float('inf') else best) | `[[2, 3], [5, 5]]` | `[5, 1, 2, 5]` | `0` | `[1, -1, 2]` | `5` | `1` | `5` | `5` | - |
| 36 | Before line 3: for query in queries: | `[[2, 3], [5, 5]]` | `[5, 1, 2, 5]` | `0` | `[1, -1, 2, 1]` | `5` | `1` | `5` | `5` | - |
| 37 | Before line 9: return answer | `[[2, 3], [5, 5]]` | `[5, 1, 2, 5]` | `0` | `[1, -1, 2, 1]` | `5` | `1` | `5` | `5` | - |
| 38 | Return [1, -1, 2, 1]. | `[[2, 3], [5, 5]]` | `[5, 1, 2, 5]` | `0` | `[1, -1, 2, 1]` | `5` | `1` | `5` | `5` | `[1, -1, 2, 1]` |

The outer call returns `[1, -1, 2, 1]`, matching the notebook case. Time O(nq); auxiliary space O(1), plus O(q) output.

### Mental model

- best is the shortest interval found so far that contains the current query.
- Sort queries with their original indices to restore output order.
- An expired interval below the heap top is harmless until it rises to the top.

## Sweep sorted queries

Add intervals whose left endpoint has arrived and remove expired heap tops.

```python
def minimum_interval_heap(intervals: list[list[int]], queries: list[int]) -> list[int]:
    import heapq
    ordered = sorted(intervals)
    indexed_queries = sorted((query, i) for i, query in enumerate(queries))
    answer = [-1] * len(queries)
    heap = []
    j = 0
    for query, index in indexed_queries:
        while j < len(ordered) and ordered[j][0] <= query:
            left, right = ordered[j]
            heapq.heappush(heap, (right - left + 1, right))
            j += 1
        while heap and heap[0][1] < query:
            heapq.heappop(heap)
        if heap:
            answer[index] = heap[0][0]
    return answer
```

| Line / code | What it does |
|---|---|
| 1: `def minimum_interval_heap(intervals: list[list[int]], queries: list[int]) -> list[int]:` | Define the function or nested helper with its named inputs. |
| 2: `import heapq` | Load the standard-library structure used by this method. |
| 3: `ordered = sorted(intervals)` | Update ordered as shown. The trace records the values before this update. |
| 4: `indexed_queries = sorted((query, i) for i, query in enumerate(queries))` | Update indexed_queries as shown. The trace records the values before this update. |
| 5: `answer = [-1] * len(queries)` | Update answer as shown. The trace records the values before this update. |
| 6: `heap = []` | Update heap as shown. The trace records the values before this update. |
| 7: `j = 0` | Update j as shown. The trace records the values before this update. |
| 8: `for query, index in indexed_queries:` | Advance through the states selected by this loop. |
| 9: `while j < len(ordered) and ordered[j][0] <= query:` | Advance through the states selected by this loop. |
| 10: `left, right = ordered[j]` | Update left, right as shown. The trace records the values before this update. |
| 11: `heapq.heappush(heap, (right - left + 1, right))` | Update heapq.heappush(heap, (right - left + 1, right)) as shown. The trace records the values before this update. |
| 12: `j += 1` | Update j  as shown. The trace records the values before this update. |
| 13: `while heap and heap[0][1] < query:` | Advance through the states selected by this loop. |
| 14: `heapq.heappop(heap)` | Update heapq.heappop(heap) as shown. The trace records the values before this update. |
| 15: `if heap:` | Choose the branch using the displayed condition. |
| 16: `answer[index] = heap[0][0]` | Update answer[index] as shown. The trace records the values before this update. |
| 17: `return answer` | Return the computed value to this call's caller. |

### Overlapping intervals

Arguments: `[[[1, 4], [2, 4], [3, 6], [4, 4]], [2, 3, 4, 5]]`.

| Step | Next operation or return | `intervals` | `queries` | `call_depth` | `ordered` | `i` | `query` | `indexed_queries` | `answer` | `heap` | `j` | `index` | `left` | `right` | Output |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 0 | Before line 2: import heapq | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `[2, 3, 4, 5]` | `0` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 1 | Before line 3: ordered = sorted(intervals) | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `[2, 3, 4, 5]` | `0` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 2 | Before line 4: indexed_queries = sorted((query, i) for i, query in enumerate(queries)) | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `[2, 3, 4, 5]` | `0` | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 3 | Before line 4: indexed_queries = sorted((query, i) for i, query in enumerate(queries)) | `'-'` | `'-'` | `1` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 4 | Return (2, 0). | `'-'` | `'-'` | `1` | `'-'` | `0` | `2` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 5 | Before line 4: indexed_queries = sorted((query, i) for i, query in enumerate(queries)) | `'-'` | `'-'` | `1` | `'-'` | `0` | `2` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 6 | Return (3, 1). | `'-'` | `'-'` | `1` | `'-'` | `1` | `3` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 7 | Before line 4: indexed_queries = sorted((query, i) for i, query in enumerate(queries)) | `'-'` | `'-'` | `1` | `'-'` | `1` | `3` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 8 | Return (4, 2). | `'-'` | `'-'` | `1` | `'-'` | `2` | `4` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 9 | Before line 4: indexed_queries = sorted((query, i) for i, query in enumerate(queries)) | `'-'` | `'-'` | `1` | `'-'` | `2` | `4` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 10 | Return (5, 3). | `'-'` | `'-'` | `1` | `'-'` | `3` | `5` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 11 | Before line 4: indexed_queries = sorted((query, i) for i, query in enumerate(queries)) | `'-'` | `'-'` | `1` | `'-'` | `3` | `5` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 12 | Return None. | `'-'` | `'-'` | `1` | `'-'` | `3` | `5` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 13 | Before line 5: answer = [-1] * len(queries) | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `[2, 3, 4, 5]` | `0` | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `'-'` | `'-'` | `[[2, 0], [3, 1], [4, 2], [5, 3]]` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 14 | Before line 6: heap = [] | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `[2, 3, 4, 5]` | `0` | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `'-'` | `'-'` | `[[2, 0], [3, 1], [4, 2], [5, 3]]` | `[-1, -1, -1, -1]` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 15 | Before line 7: j = 0 | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `[2, 3, 4, 5]` | `0` | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `'-'` | `'-'` | `[[2, 0], [3, 1], [4, 2], [5, 3]]` | `[-1, -1, -1, -1]` | `[]` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 16 | Before line 8: for query, index in indexed_queries: | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `[2, 3, 4, 5]` | `0` | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `'-'` | `'-'` | `[[2, 0], [3, 1], [4, 2], [5, 3]]` | `[-1, -1, -1, -1]` | `[]` | `0` | `'-'` | `'-'` | `'-'` | - |
| 17 | Before line 9: while j < len(ordered) and ordered[j][0] <= query: | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `[2, 3, 4, 5]` | `0` | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `'-'` | `2` | `[[2, 0], [3, 1], [4, 2], [5, 3]]` | `[-1, -1, -1, -1]` | `[]` | `0` | `0` | `'-'` | `'-'` | - |
| 18 | Before line 10: left, right = ordered[j] | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `[2, 3, 4, 5]` | `0` | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `'-'` | `2` | `[[2, 0], [3, 1], [4, 2], [5, 3]]` | `[-1, -1, -1, -1]` | `[]` | `0` | `0` | `'-'` | `'-'` | - |
| 19 | Before line 11: heapq.heappush(heap, (right - left + 1, right)) | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `[2, 3, 4, 5]` | `0` | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `'-'` | `2` | `[[2, 0], [3, 1], [4, 2], [5, 3]]` | `[-1, -1, -1, -1]` | `[]` | `0` | `0` | `1` | `4` | - |
| 20 | Before line 12: j += 1 | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `[2, 3, 4, 5]` | `0` | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `'-'` | `2` | `[[2, 0], [3, 1], [4, 2], [5, 3]]` | `[-1, -1, -1, -1]` | `[[4, 4]]` | `0` | `0` | `1` | `4` | - |
| 21 | Before line 9: while j < len(ordered) and ordered[j][0] <= query: | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `[2, 3, 4, 5]` | `0` | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `'-'` | `2` | `[[2, 0], [3, 1], [4, 2], [5, 3]]` | `[-1, -1, -1, -1]` | `[[4, 4]]` | `1` | `0` | `1` | `4` | - |
| 22 | Before line 10: left, right = ordered[j] | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `[2, 3, 4, 5]` | `0` | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `'-'` | `2` | `[[2, 0], [3, 1], [4, 2], [5, 3]]` | `[-1, -1, -1, -1]` | `[[4, 4]]` | `1` | `0` | `1` | `4` | - |
| 23 | Before line 11: heapq.heappush(heap, (right - left + 1, right)) | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `[2, 3, 4, 5]` | `0` | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `'-'` | `2` | `[[2, 0], [3, 1], [4, 2], [5, 3]]` | `[-1, -1, -1, -1]` | `[[4, 4]]` | `1` | `0` | `2` | `4` | - |
| 24 | Before line 12: j += 1 | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `[2, 3, 4, 5]` | `0` | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `'-'` | `2` | `[[2, 0], [3, 1], [4, 2], [5, 3]]` | `[-1, -1, -1, -1]` | `[[3, 4], [4, 4]]` | `1` | `0` | `2` | `4` | - |
| 25 | Before line 9: while j < len(ordered) and ordered[j][0] <= query: | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `[2, 3, 4, 5]` | `0` | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `'-'` | `2` | `[[2, 0], [3, 1], [4, 2], [5, 3]]` | `[-1, -1, -1, -1]` | `[[3, 4], [4, 4]]` | `2` | `0` | `2` | `4` | - |
| 26 | Before line 13: while heap and heap[0][1] < query: | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `[2, 3, 4, 5]` | `0` | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `'-'` | `2` | `[[2, 0], [3, 1], [4, 2], [5, 3]]` | `[-1, -1, -1, -1]` | `[[3, 4], [4, 4]]` | `2` | `0` | `2` | `4` | - |
| 27 | Before line 15: if heap: | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `[2, 3, 4, 5]` | `0` | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `'-'` | `2` | `[[2, 0], [3, 1], [4, 2], [5, 3]]` | `[-1, -1, -1, -1]` | `[[3, 4], [4, 4]]` | `2` | `0` | `2` | `4` | - |
| 28 | Before line 16: answer[index] = heap[0][0] | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `[2, 3, 4, 5]` | `0` | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `'-'` | `2` | `[[2, 0], [3, 1], [4, 2], [5, 3]]` | `[-1, -1, -1, -1]` | `[[3, 4], [4, 4]]` | `2` | `0` | `2` | `4` | - |
| 29 | Before line 8: for query, index in indexed_queries: | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `[2, 3, 4, 5]` | `0` | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `'-'` | `2` | `[[2, 0], [3, 1], [4, 2], [5, 3]]` | `[3, -1, -1, -1]` | `[[3, 4], [4, 4]]` | `2` | `0` | `2` | `4` | - |
| 30 | Before line 9: while j < len(ordered) and ordered[j][0] <= query: | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `[2, 3, 4, 5]` | `0` | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `'-'` | `3` | `[[2, 0], [3, 1], [4, 2], [5, 3]]` | `[3, -1, -1, -1]` | `[[3, 4], [4, 4]]` | `2` | `1` | `2` | `4` | - |
| 31 | Before line 10: left, right = ordered[j] | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `[2, 3, 4, 5]` | `0` | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `'-'` | `3` | `[[2, 0], [3, 1], [4, 2], [5, 3]]` | `[3, -1, -1, -1]` | `[[3, 4], [4, 4]]` | `2` | `1` | `2` | `4` | - |
| 32 | Before line 11: heapq.heappush(heap, (right - left + 1, right)) | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `[2, 3, 4, 5]` | `0` | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `'-'` | `3` | `[[2, 0], [3, 1], [4, 2], [5, 3]]` | `[3, -1, -1, -1]` | `[[3, 4], [4, 4]]` | `2` | `1` | `3` | `6` | - |
| 33 | Before line 12: j += 1 | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `[2, 3, 4, 5]` | `0` | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `'-'` | `3` | `[[2, 0], [3, 1], [4, 2], [5, 3]]` | `[3, -1, -1, -1]` | `[[3, 4], [4, 4], [4, 6]]` | `2` | `1` | `3` | `6` | - |
| 34 | Before line 9: while j < len(ordered) and ordered[j][0] <= query: | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `[2, 3, 4, 5]` | `0` | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `'-'` | `3` | `[[2, 0], [3, 1], [4, 2], [5, 3]]` | `[3, -1, -1, -1]` | `[[3, 4], [4, 4], [4, 6]]` | `3` | `1` | `3` | `6` | - |
| 35 | Before line 13: while heap and heap[0][1] < query: | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `[2, 3, 4, 5]` | `0` | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `'-'` | `3` | `[[2, 0], [3, 1], [4, 2], [5, 3]]` | `[3, -1, -1, -1]` | `[[3, 4], [4, 4], [4, 6]]` | `3` | `1` | `3` | `6` | - |
| 36 | Before line 15: if heap: | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `[2, 3, 4, 5]` | `0` | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `'-'` | `3` | `[[2, 0], [3, 1], [4, 2], [5, 3]]` | `[3, -1, -1, -1]` | `[[3, 4], [4, 4], [4, 6]]` | `3` | `1` | `3` | `6` | - |
| 37 | Before line 16: answer[index] = heap[0][0] | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `[2, 3, 4, 5]` | `0` | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `'-'` | `3` | `[[2, 0], [3, 1], [4, 2], [5, 3]]` | `[3, -1, -1, -1]` | `[[3, 4], [4, 4], [4, 6]]` | `3` | `1` | `3` | `6` | - |
| 38 | Before line 8: for query, index in indexed_queries: | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `[2, 3, 4, 5]` | `0` | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `'-'` | `3` | `[[2, 0], [3, 1], [4, 2], [5, 3]]` | `[3, 3, -1, -1]` | `[[3, 4], [4, 4], [4, 6]]` | `3` | `1` | `3` | `6` | - |
| 39 | Before line 9: while j < len(ordered) and ordered[j][0] <= query: | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `[2, 3, 4, 5]` | `0` | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `'-'` | `4` | `[[2, 0], [3, 1], [4, 2], [5, 3]]` | `[3, 3, -1, -1]` | `[[3, 4], [4, 4], [4, 6]]` | `3` | `2` | `3` | `6` | - |
| 40 | Before line 10: left, right = ordered[j] | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `[2, 3, 4, 5]` | `0` | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `'-'` | `4` | `[[2, 0], [3, 1], [4, 2], [5, 3]]` | `[3, 3, -1, -1]` | `[[3, 4], [4, 4], [4, 6]]` | `3` | `2` | `3` | `6` | - |
| 41 | Before line 11: heapq.heappush(heap, (right - left + 1, right)) | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `[2, 3, 4, 5]` | `0` | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `'-'` | `4` | `[[2, 0], [3, 1], [4, 2], [5, 3]]` | `[3, 3, -1, -1]` | `[[3, 4], [4, 4], [4, 6]]` | `3` | `2` | `4` | `4` | - |
| 42 | Before line 12: j += 1 | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `[2, 3, 4, 5]` | `0` | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `'-'` | `4` | `[[2, 0], [3, 1], [4, 2], [5, 3]]` | `[3, 3, -1, -1]` | `[[1, 4], [3, 4], [4, 6], [4, 4]]` | `3` | `2` | `4` | `4` | - |
| 43 | Before line 9: while j < len(ordered) and ordered[j][0] <= query: | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `[2, 3, 4, 5]` | `0` | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `'-'` | `4` | `[[2, 0], [3, 1], [4, 2], [5, 3]]` | `[3, 3, -1, -1]` | `[[1, 4], [3, 4], [4, 6], [4, 4]]` | `4` | `2` | `4` | `4` | - |
| 44 | Before line 13: while heap and heap[0][1] < query: | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `[2, 3, 4, 5]` | `0` | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `'-'` | `4` | `[[2, 0], [3, 1], [4, 2], [5, 3]]` | `[3, 3, -1, -1]` | `[[1, 4], [3, 4], [4, 6], [4, 4]]` | `4` | `2` | `4` | `4` | - |
| 45 | Before line 15: if heap: | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `[2, 3, 4, 5]` | `0` | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `'-'` | `4` | `[[2, 0], [3, 1], [4, 2], [5, 3]]` | `[3, 3, -1, -1]` | `[[1, 4], [3, 4], [4, 6], [4, 4]]` | `4` | `2` | `4` | `4` | - |
| 46 | Before line 16: answer[index] = heap[0][0] | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `[2, 3, 4, 5]` | `0` | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `'-'` | `4` | `[[2, 0], [3, 1], [4, 2], [5, 3]]` | `[3, 3, -1, -1]` | `[[1, 4], [3, 4], [4, 6], [4, 4]]` | `4` | `2` | `4` | `4` | - |
| 47 | Before line 8: for query, index in indexed_queries: | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `[2, 3, 4, 5]` | `0` | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `'-'` | `4` | `[[2, 0], [3, 1], [4, 2], [5, 3]]` | `[3, 3, 1, -1]` | `[[1, 4], [3, 4], [4, 6], [4, 4]]` | `4` | `2` | `4` | `4` | - |
| 48 | Before line 9: while j < len(ordered) and ordered[j][0] <= query: | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `[2, 3, 4, 5]` | `0` | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `'-'` | `5` | `[[2, 0], [3, 1], [4, 2], [5, 3]]` | `[3, 3, 1, -1]` | `[[1, 4], [3, 4], [4, 6], [4, 4]]` | `4` | `3` | `4` | `4` | - |
| 49 | Before line 13: while heap and heap[0][1] < query: | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `[2, 3, 4, 5]` | `0` | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `'-'` | `5` | `[[2, 0], [3, 1], [4, 2], [5, 3]]` | `[3, 3, 1, -1]` | `[[1, 4], [3, 4], [4, 6], [4, 4]]` | `4` | `3` | `4` | `4` | - |
| 50 | Before line 14: heapq.heappop(heap) | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `[2, 3, 4, 5]` | `0` | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `'-'` | `5` | `[[2, 0], [3, 1], [4, 2], [5, 3]]` | `[3, 3, 1, -1]` | `[[1, 4], [3, 4], [4, 6], [4, 4]]` | `4` | `3` | `4` | `4` | - |
| 51 | Before line 13: while heap and heap[0][1] < query: | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `[2, 3, 4, 5]` | `0` | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `'-'` | `5` | `[[2, 0], [3, 1], [4, 2], [5, 3]]` | `[3, 3, 1, -1]` | `[[3, 4], [4, 4], [4, 6]]` | `4` | `3` | `4` | `4` | - |
| 52 | Before line 14: heapq.heappop(heap) | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `[2, 3, 4, 5]` | `0` | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `'-'` | `5` | `[[2, 0], [3, 1], [4, 2], [5, 3]]` | `[3, 3, 1, -1]` | `[[3, 4], [4, 4], [4, 6]]` | `4` | `3` | `4` | `4` | - |
| 53 | Before line 13: while heap and heap[0][1] < query: | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `[2, 3, 4, 5]` | `0` | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `'-'` | `5` | `[[2, 0], [3, 1], [4, 2], [5, 3]]` | `[3, 3, 1, -1]` | `[[4, 4], [4, 6]]` | `4` | `3` | `4` | `4` | - |
| 54 | Before line 14: heapq.heappop(heap) | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `[2, 3, 4, 5]` | `0` | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `'-'` | `5` | `[[2, 0], [3, 1], [4, 2], [5, 3]]` | `[3, 3, 1, -1]` | `[[4, 4], [4, 6]]` | `4` | `3` | `4` | `4` | - |
| 55 | Before line 13: while heap and heap[0][1] < query: | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `[2, 3, 4, 5]` | `0` | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `'-'` | `5` | `[[2, 0], [3, 1], [4, 2], [5, 3]]` | `[3, 3, 1, -1]` | `[[4, 6]]` | `4` | `3` | `4` | `4` | - |
| 56 | Before line 15: if heap: | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `[2, 3, 4, 5]` | `0` | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `'-'` | `5` | `[[2, 0], [3, 1], [4, 2], [5, 3]]` | `[3, 3, 1, -1]` | `[[4, 6]]` | `4` | `3` | `4` | `4` | - |
| 57 | Before line 16: answer[index] = heap[0][0] | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `[2, 3, 4, 5]` | `0` | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `'-'` | `5` | `[[2, 0], [3, 1], [4, 2], [5, 3]]` | `[3, 3, 1, -1]` | `[[4, 6]]` | `4` | `3` | `4` | `4` | - |
| 58 | Before line 8: for query, index in indexed_queries: | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `[2, 3, 4, 5]` | `0` | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `'-'` | `5` | `[[2, 0], [3, 1], [4, 2], [5, 3]]` | `[3, 3, 1, 4]` | `[[4, 6]]` | `4` | `3` | `4` | `4` | - |
| 59 | Before line 17: return answer | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `[2, 3, 4, 5]` | `0` | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `'-'` | `5` | `[[2, 0], [3, 1], [4, 2], [5, 3]]` | `[3, 3, 1, 4]` | `[[4, 6]]` | `4` | `3` | `4` | `4` | - |
| 60 | Return [3, 3, 1, 4]. | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `[2, 3, 4, 5]` | `0` | `[[1, 4], [2, 4], [3, 6], [4, 4]]` | `'-'` | `5` | `[[2, 0], [3, 1], [4, 2], [5, 3]]` | `[3, 3, 1, 4]` | `[[4, 6]]` | `4` | `3` | `4` | `4` | `[3, 3, 1, 4]` |

The outer call returns `[3, 3, 1, 4]`, matching the notebook case. Time O(n log n + q log q + n log n), usually written O((n+q) log(n+q)); auxiliary space O(n+q), including sorted copies, plus output.

### Duplicate and unsorted queries

Arguments: `[[[2, 3], [5, 5]], [5, 1, 2, 5]]`.

| Step | Next operation or return | `intervals` | `queries` | `call_depth` | `ordered` | `i` | `query` | `indexed_queries` | `answer` | `heap` | `j` | `index` | `left` | `right` | Output |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 0 | Before line 2: import heapq | `[[2, 3], [5, 5]]` | `[5, 1, 2, 5]` | `0` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 1 | Before line 3: ordered = sorted(intervals) | `[[2, 3], [5, 5]]` | `[5, 1, 2, 5]` | `0` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 2 | Before line 4: indexed_queries = sorted((query, i) for i, query in enumerate(queries)) | `[[2, 3], [5, 5]]` | `[5, 1, 2, 5]` | `0` | `[[2, 3], [5, 5]]` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 3 | Before line 4: indexed_queries = sorted((query, i) for i, query in enumerate(queries)) | `'-'` | `'-'` | `1` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 4 | Return (5, 0). | `'-'` | `'-'` | `1` | `'-'` | `0` | `5` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 5 | Before line 4: indexed_queries = sorted((query, i) for i, query in enumerate(queries)) | `'-'` | `'-'` | `1` | `'-'` | `0` | `5` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 6 | Return (1, 1). | `'-'` | `'-'` | `1` | `'-'` | `1` | `1` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 7 | Before line 4: indexed_queries = sorted((query, i) for i, query in enumerate(queries)) | `'-'` | `'-'` | `1` | `'-'` | `1` | `1` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 8 | Return (2, 2). | `'-'` | `'-'` | `1` | `'-'` | `2` | `2` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 9 | Before line 4: indexed_queries = sorted((query, i) for i, query in enumerate(queries)) | `'-'` | `'-'` | `1` | `'-'` | `2` | `2` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 10 | Return (5, 3). | `'-'` | `'-'` | `1` | `'-'` | `3` | `5` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 11 | Before line 4: indexed_queries = sorted((query, i) for i, query in enumerate(queries)) | `'-'` | `'-'` | `1` | `'-'` | `3` | `5` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 12 | Return None. | `'-'` | `'-'` | `1` | `'-'` | `3` | `5` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 13 | Before line 5: answer = [-1] * len(queries) | `[[2, 3], [5, 5]]` | `[5, 1, 2, 5]` | `0` | `[[2, 3], [5, 5]]` | `'-'` | `'-'` | `[[1, 1], [2, 2], [5, 0], [5, 3]]` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 14 | Before line 6: heap = [] | `[[2, 3], [5, 5]]` | `[5, 1, 2, 5]` | `0` | `[[2, 3], [5, 5]]` | `'-'` | `'-'` | `[[1, 1], [2, 2], [5, 0], [5, 3]]` | `[-1, -1, -1, -1]` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 15 | Before line 7: j = 0 | `[[2, 3], [5, 5]]` | `[5, 1, 2, 5]` | `0` | `[[2, 3], [5, 5]]` | `'-'` | `'-'` | `[[1, 1], [2, 2], [5, 0], [5, 3]]` | `[-1, -1, -1, -1]` | `[]` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 16 | Before line 8: for query, index in indexed_queries: | `[[2, 3], [5, 5]]` | `[5, 1, 2, 5]` | `0` | `[[2, 3], [5, 5]]` | `'-'` | `'-'` | `[[1, 1], [2, 2], [5, 0], [5, 3]]` | `[-1, -1, -1, -1]` | `[]` | `0` | `'-'` | `'-'` | `'-'` | - |
| 17 | Before line 9: while j < len(ordered) and ordered[j][0] <= query: | `[[2, 3], [5, 5]]` | `[5, 1, 2, 5]` | `0` | `[[2, 3], [5, 5]]` | `'-'` | `1` | `[[1, 1], [2, 2], [5, 0], [5, 3]]` | `[-1, -1, -1, -1]` | `[]` | `0` | `1` | `'-'` | `'-'` | - |
| 18 | Before line 13: while heap and heap[0][1] < query: | `[[2, 3], [5, 5]]` | `[5, 1, 2, 5]` | `0` | `[[2, 3], [5, 5]]` | `'-'` | `1` | `[[1, 1], [2, 2], [5, 0], [5, 3]]` | `[-1, -1, -1, -1]` | `[]` | `0` | `1` | `'-'` | `'-'` | - |
| 19 | Before line 15: if heap: | `[[2, 3], [5, 5]]` | `[5, 1, 2, 5]` | `0` | `[[2, 3], [5, 5]]` | `'-'` | `1` | `[[1, 1], [2, 2], [5, 0], [5, 3]]` | `[-1, -1, -1, -1]` | `[]` | `0` | `1` | `'-'` | `'-'` | - |
| 20 | Before line 8: for query, index in indexed_queries: | `[[2, 3], [5, 5]]` | `[5, 1, 2, 5]` | `0` | `[[2, 3], [5, 5]]` | `'-'` | `1` | `[[1, 1], [2, 2], [5, 0], [5, 3]]` | `[-1, -1, -1, -1]` | `[]` | `0` | `1` | `'-'` | `'-'` | - |
| 21 | Before line 9: while j < len(ordered) and ordered[j][0] <= query: | `[[2, 3], [5, 5]]` | `[5, 1, 2, 5]` | `0` | `[[2, 3], [5, 5]]` | `'-'` | `2` | `[[1, 1], [2, 2], [5, 0], [5, 3]]` | `[-1, -1, -1, -1]` | `[]` | `0` | `2` | `'-'` | `'-'` | - |
| 22 | Before line 10: left, right = ordered[j] | `[[2, 3], [5, 5]]` | `[5, 1, 2, 5]` | `0` | `[[2, 3], [5, 5]]` | `'-'` | `2` | `[[1, 1], [2, 2], [5, 0], [5, 3]]` | `[-1, -1, -1, -1]` | `[]` | `0` | `2` | `'-'` | `'-'` | - |
| 23 | Before line 11: heapq.heappush(heap, (right - left + 1, right)) | `[[2, 3], [5, 5]]` | `[5, 1, 2, 5]` | `0` | `[[2, 3], [5, 5]]` | `'-'` | `2` | `[[1, 1], [2, 2], [5, 0], [5, 3]]` | `[-1, -1, -1, -1]` | `[]` | `0` | `2` | `2` | `3` | - |
| 24 | Before line 12: j += 1 | `[[2, 3], [5, 5]]` | `[5, 1, 2, 5]` | `0` | `[[2, 3], [5, 5]]` | `'-'` | `2` | `[[1, 1], [2, 2], [5, 0], [5, 3]]` | `[-1, -1, -1, -1]` | `[[2, 3]]` | `0` | `2` | `2` | `3` | - |
| 25 | Before line 9: while j < len(ordered) and ordered[j][0] <= query: | `[[2, 3], [5, 5]]` | `[5, 1, 2, 5]` | `0` | `[[2, 3], [5, 5]]` | `'-'` | `2` | `[[1, 1], [2, 2], [5, 0], [5, 3]]` | `[-1, -1, -1, -1]` | `[[2, 3]]` | `1` | `2` | `2` | `3` | - |
| 26 | Before line 13: while heap and heap[0][1] < query: | `[[2, 3], [5, 5]]` | `[5, 1, 2, 5]` | `0` | `[[2, 3], [5, 5]]` | `'-'` | `2` | `[[1, 1], [2, 2], [5, 0], [5, 3]]` | `[-1, -1, -1, -1]` | `[[2, 3]]` | `1` | `2` | `2` | `3` | - |
| 27 | Before line 15: if heap: | `[[2, 3], [5, 5]]` | `[5, 1, 2, 5]` | `0` | `[[2, 3], [5, 5]]` | `'-'` | `2` | `[[1, 1], [2, 2], [5, 0], [5, 3]]` | `[-1, -1, -1, -1]` | `[[2, 3]]` | `1` | `2` | `2` | `3` | - |
| 28 | Before line 16: answer[index] = heap[0][0] | `[[2, 3], [5, 5]]` | `[5, 1, 2, 5]` | `0` | `[[2, 3], [5, 5]]` | `'-'` | `2` | `[[1, 1], [2, 2], [5, 0], [5, 3]]` | `[-1, -1, -1, -1]` | `[[2, 3]]` | `1` | `2` | `2` | `3` | - |
| 29 | Before line 8: for query, index in indexed_queries: | `[[2, 3], [5, 5]]` | `[5, 1, 2, 5]` | `0` | `[[2, 3], [5, 5]]` | `'-'` | `2` | `[[1, 1], [2, 2], [5, 0], [5, 3]]` | `[-1, -1, 2, -1]` | `[[2, 3]]` | `1` | `2` | `2` | `3` | - |
| 30 | Before line 9: while j < len(ordered) and ordered[j][0] <= query: | `[[2, 3], [5, 5]]` | `[5, 1, 2, 5]` | `0` | `[[2, 3], [5, 5]]` | `'-'` | `5` | `[[1, 1], [2, 2], [5, 0], [5, 3]]` | `[-1, -1, 2, -1]` | `[[2, 3]]` | `1` | `0` | `2` | `3` | - |
| 31 | Before line 10: left, right = ordered[j] | `[[2, 3], [5, 5]]` | `[5, 1, 2, 5]` | `0` | `[[2, 3], [5, 5]]` | `'-'` | `5` | `[[1, 1], [2, 2], [5, 0], [5, 3]]` | `[-1, -1, 2, -1]` | `[[2, 3]]` | `1` | `0` | `2` | `3` | - |
| 32 | Before line 11: heapq.heappush(heap, (right - left + 1, right)) | `[[2, 3], [5, 5]]` | `[5, 1, 2, 5]` | `0` | `[[2, 3], [5, 5]]` | `'-'` | `5` | `[[1, 1], [2, 2], [5, 0], [5, 3]]` | `[-1, -1, 2, -1]` | `[[2, 3]]` | `1` | `0` | `5` | `5` | - |
| 33 | Before line 12: j += 1 | `[[2, 3], [5, 5]]` | `[5, 1, 2, 5]` | `0` | `[[2, 3], [5, 5]]` | `'-'` | `5` | `[[1, 1], [2, 2], [5, 0], [5, 3]]` | `[-1, -1, 2, -1]` | `[[1, 5], [2, 3]]` | `1` | `0` | `5` | `5` | - |
| 34 | Before line 9: while j < len(ordered) and ordered[j][0] <= query: | `[[2, 3], [5, 5]]` | `[5, 1, 2, 5]` | `0` | `[[2, 3], [5, 5]]` | `'-'` | `5` | `[[1, 1], [2, 2], [5, 0], [5, 3]]` | `[-1, -1, 2, -1]` | `[[1, 5], [2, 3]]` | `2` | `0` | `5` | `5` | - |
| 35 | Before line 13: while heap and heap[0][1] < query: | `[[2, 3], [5, 5]]` | `[5, 1, 2, 5]` | `0` | `[[2, 3], [5, 5]]` | `'-'` | `5` | `[[1, 1], [2, 2], [5, 0], [5, 3]]` | `[-1, -1, 2, -1]` | `[[1, 5], [2, 3]]` | `2` | `0` | `5` | `5` | - |
| 36 | Before line 15: if heap: | `[[2, 3], [5, 5]]` | `[5, 1, 2, 5]` | `0` | `[[2, 3], [5, 5]]` | `'-'` | `5` | `[[1, 1], [2, 2], [5, 0], [5, 3]]` | `[-1, -1, 2, -1]` | `[[1, 5], [2, 3]]` | `2` | `0` | `5` | `5` | - |
| 37 | Before line 16: answer[index] = heap[0][0] | `[[2, 3], [5, 5]]` | `[5, 1, 2, 5]` | `0` | `[[2, 3], [5, 5]]` | `'-'` | `5` | `[[1, 1], [2, 2], [5, 0], [5, 3]]` | `[-1, -1, 2, -1]` | `[[1, 5], [2, 3]]` | `2` | `0` | `5` | `5` | - |
| 38 | Before line 8: for query, index in indexed_queries: | `[[2, 3], [5, 5]]` | `[5, 1, 2, 5]` | `0` | `[[2, 3], [5, 5]]` | `'-'` | `5` | `[[1, 1], [2, 2], [5, 0], [5, 3]]` | `[1, -1, 2, -1]` | `[[1, 5], [2, 3]]` | `2` | `0` | `5` | `5` | - |
| 39 | Before line 9: while j < len(ordered) and ordered[j][0] <= query: | `[[2, 3], [5, 5]]` | `[5, 1, 2, 5]` | `0` | `[[2, 3], [5, 5]]` | `'-'` | `5` | `[[1, 1], [2, 2], [5, 0], [5, 3]]` | `[1, -1, 2, -1]` | `[[1, 5], [2, 3]]` | `2` | `3` | `5` | `5` | - |
| 40 | Before line 13: while heap and heap[0][1] < query: | `[[2, 3], [5, 5]]` | `[5, 1, 2, 5]` | `0` | `[[2, 3], [5, 5]]` | `'-'` | `5` | `[[1, 1], [2, 2], [5, 0], [5, 3]]` | `[1, -1, 2, -1]` | `[[1, 5], [2, 3]]` | `2` | `3` | `5` | `5` | - |
| 41 | Before line 15: if heap: | `[[2, 3], [5, 5]]` | `[5, 1, 2, 5]` | `0` | `[[2, 3], [5, 5]]` | `'-'` | `5` | `[[1, 1], [2, 2], [5, 0], [5, 3]]` | `[1, -1, 2, -1]` | `[[1, 5], [2, 3]]` | `2` | `3` | `5` | `5` | - |
| 42 | Before line 16: answer[index] = heap[0][0] | `[[2, 3], [5, 5]]` | `[5, 1, 2, 5]` | `0` | `[[2, 3], [5, 5]]` | `'-'` | `5` | `[[1, 1], [2, 2], [5, 0], [5, 3]]` | `[1, -1, 2, -1]` | `[[1, 5], [2, 3]]` | `2` | `3` | `5` | `5` | - |
| 43 | Before line 8: for query, index in indexed_queries: | `[[2, 3], [5, 5]]` | `[5, 1, 2, 5]` | `0` | `[[2, 3], [5, 5]]` | `'-'` | `5` | `[[1, 1], [2, 2], [5, 0], [5, 3]]` | `[1, -1, 2, 1]` | `[[1, 5], [2, 3]]` | `2` | `3` | `5` | `5` | - |
| 44 | Before line 17: return answer | `[[2, 3], [5, 5]]` | `[5, 1, 2, 5]` | `0` | `[[2, 3], [5, 5]]` | `'-'` | `5` | `[[1, 1], [2, 2], [5, 0], [5, 3]]` | `[1, -1, 2, 1]` | `[[1, 5], [2, 3]]` | `2` | `3` | `5` | `5` | - |
| 45 | Return [1, -1, 2, 1]. | `[[2, 3], [5, 5]]` | `[5, 1, 2, 5]` | `0` | `[[2, 3], [5, 5]]` | `'-'` | `5` | `[[1, 1], [2, 2], [5, 0], [5, 3]]` | `[1, -1, 2, 1]` | `[[1, 5], [2, 3]]` | `2` | `3` | `5` | `5` | `[1, -1, 2, 1]` |

The outer call returns `[1, -1, 2, 1]`, matching the notebook case. Time O(n log n + q log q + n log n), usually written O((n+q) log(n+q)); auxiliary space O(n+q), including sorted copies, plus output.

### Mental model

- Before answering a query, the heap top is the shortest currently covering interval.
- Sort queries with their original indices to restore output order.
- An expired interval below the heap top is harmless until it rises to the top.
