# Burst Balloons: execution traces

[Notebook](burst_balloons.ipynb) | [Walkthrough](burst_balloons.html)

Snapshots record state immediately before the named Python line executes. Return rows record the value returned by that call. Call depth distinguishes nested calls.

```text
nums: [3,1,5,8] -> padded [1,3,1,5,8,1]
burst 1, 5, 3, 8: 15 + 120 + 24 + 8
answer: 167
```

## Memoize the last balloon per interval

For each open interval, try every balloon as the last one and add the two solved sides.

```python
def burst_balloons_memo(nums: list[int]) -> int:
    from functools import lru_cache
    padded = [1] + nums + [1]
    @lru_cache(None)
    def best(left: int, right: int) -> int:
        top = 0
        for last in range(left + 1, right):
            gain = padded[left] * padded[last] * padded[right]
            top = max(top, best(left, last) + gain + best(last, right))
        return top
    return best(0, len(padded) - 1)
```

| Line / code | What it does |
|---|---|
| 1: `def burst_balloons_memo(nums: list[int]) -> int:` | Define the function or nested helper with its named inputs. |
| 2: `from functools import lru_cache` | Load the standard-library structure used by this method. |
| 3: `padded = [1] + nums + [1]` | Update padded as shown. The trace records the values before this update. |
| 4: `@lru_cache(None)` | Cache helper results by their argument values. |
| 5: `def best(left: int, right: int) -> int:` | Define the function or nested helper with its named inputs. |
| 6: `top = 0` | Update top as shown. The trace records the values before this update. |
| 7: `for last in range(left + 1, right):` | Advance through the states selected by this loop. |
| 8: `gain = padded[left] * padded[last] * padded[right]` | Update gain as shown. The trace records the values before this update. |
| 9: `top = max(top, best(left, last) + gain + best(last, right))` | Update top as shown. The trace records the values before this update. |
| 10: `return top` | Return the computed value to this call's caller. |
| 11: `return best(0, len(padded) - 1)` | Return the computed value to this call's caller. |

### Four balloons

Arguments: `[[3, 1, 5, 8]]`.

| Step | Next operation or return | `nums` | `call_depth` | `padded` | `left` | `right` | `top` | `last` | `gain` | Output |
|---|---|---|---|---|---|---|---|---|---|---|
| 0 | Before line 2: from functools import lru_cache | `[3, 1, 5, 8]` | `0` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 1 | Before line 3: padded = [1] + nums + [1] | `[3, 1, 5, 8]` | `0` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 2 | Before line 4: @lru_cache(None) | `[3, 1, 5, 8]` | `0` | `[1, 3, 1, 5, 8, 1]` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 3 | Before line 5: def best(left: int, right: int) -> int: | `[3, 1, 5, 8]` | `0` | `[1, 3, 1, 5, 8, 1]` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 4 | Before line 11: return best(0, len(padded) - 1) | `[3, 1, 5, 8]` | `0` | `[1, 3, 1, 5, 8, 1]` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 5 | Before line 6: top = 0 | `'-'` | `1` | `[1, 3, 1, 5, 8, 1]` | `0` | `5` | `'-'` | `'-'` | `'-'` | - |
| 6 | Before line 7: for last in range(left + 1, right): | `'-'` | `1` | `[1, 3, 1, 5, 8, 1]` | `0` | `5` | `0` | `'-'` | `'-'` | - |
| 7 | Before line 8: gain = padded[left] * padded[last] * padded[right] | `'-'` | `1` | `[1, 3, 1, 5, 8, 1]` | `0` | `5` | `0` | `1` | `'-'` | - |
| 8 | Before line 9: top = max(top, best(left, last) + gain + best(last, right)) | `'-'` | `1` | `[1, 3, 1, 5, 8, 1]` | `0` | `5` | `0` | `1` | `3` | - |
| 9 | Before line 6: top = 0 | `'-'` | `2` | `[1, 3, 1, 5, 8, 1]` | `0` | `1` | `'-'` | `'-'` | `'-'` | - |
| 10 | Before line 7: for last in range(left + 1, right): | `'-'` | `2` | `[1, 3, 1, 5, 8, 1]` | `0` | `1` | `0` | `'-'` | `'-'` | - |
| 11 | Before line 10: return top | `'-'` | `2` | `[1, 3, 1, 5, 8, 1]` | `0` | `1` | `0` | `'-'` | `'-'` | - |
| 12 | Return 0. | `'-'` | `2` | `[1, 3, 1, 5, 8, 1]` | `0` | `1` | `0` | `'-'` | `'-'` | - |
| 13 | Before line 6: top = 0 | `'-'` | `2` | `[1, 3, 1, 5, 8, 1]` | `1` | `5` | `'-'` | `'-'` | `'-'` | - |
| 14 | Before line 7: for last in range(left + 1, right): | `'-'` | `2` | `[1, 3, 1, 5, 8, 1]` | `1` | `5` | `0` | `'-'` | `'-'` | - |
| 15 | Before line 8: gain = padded[left] * padded[last] * padded[right] | `'-'` | `2` | `[1, 3, 1, 5, 8, 1]` | `1` | `5` | `0` | `2` | `'-'` | - |
| 16 | Before line 9: top = max(top, best(left, last) + gain + best(last, right)) | `'-'` | `2` | `[1, 3, 1, 5, 8, 1]` | `1` | `5` | `0` | `2` | `3` | - |
| 17 | Before line 6: top = 0 | `'-'` | `3` | `[1, 3, 1, 5, 8, 1]` | `1` | `2` | `'-'` | `'-'` | `'-'` | - |
| 18 | Before line 7: for last in range(left + 1, right): | `'-'` | `3` | `[1, 3, 1, 5, 8, 1]` | `1` | `2` | `0` | `'-'` | `'-'` | - |
| 19 | Before line 10: return top | `'-'` | `3` | `[1, 3, 1, 5, 8, 1]` | `1` | `2` | `0` | `'-'` | `'-'` | - |
| 20 | Return 0. | `'-'` | `3` | `[1, 3, 1, 5, 8, 1]` | `1` | `2` | `0` | `'-'` | `'-'` | - |
| 21 | Before line 6: top = 0 | `'-'` | `3` | `[1, 3, 1, 5, 8, 1]` | `2` | `5` | `'-'` | `'-'` | `'-'` | - |
| 22 | Before line 7: for last in range(left + 1, right): | `'-'` | `3` | `[1, 3, 1, 5, 8, 1]` | `2` | `5` | `0` | `'-'` | `'-'` | - |
| 23 | Before line 8: gain = padded[left] * padded[last] * padded[right] | `'-'` | `3` | `[1, 3, 1, 5, 8, 1]` | `2` | `5` | `0` | `3` | `'-'` | - |
| 24 | Before line 9: top = max(top, best(left, last) + gain + best(last, right)) | `'-'` | `3` | `[1, 3, 1, 5, 8, 1]` | `2` | `5` | `0` | `3` | `5` | - |
| 25 | Before line 6: top = 0 | `'-'` | `4` | `[1, 3, 1, 5, 8, 1]` | `2` | `3` | `'-'` | `'-'` | `'-'` | - |
| 26 | Before line 7: for last in range(left + 1, right): | `'-'` | `4` | `[1, 3, 1, 5, 8, 1]` | `2` | `3` | `0` | `'-'` | `'-'` | - |
| 27 | Before line 10: return top | `'-'` | `4` | `[1, 3, 1, 5, 8, 1]` | `2` | `3` | `0` | `'-'` | `'-'` | - |
| 28 | Return 0. | `'-'` | `4` | `[1, 3, 1, 5, 8, 1]` | `2` | `3` | `0` | `'-'` | `'-'` | - |
| 29 | Before line 6: top = 0 | `'-'` | `4` | `[1, 3, 1, 5, 8, 1]` | `3` | `5` | `'-'` | `'-'` | `'-'` | - |
| 30 | Before line 7: for last in range(left + 1, right): | `'-'` | `4` | `[1, 3, 1, 5, 8, 1]` | `3` | `5` | `0` | `'-'` | `'-'` | - |
| 31 | Before line 8: gain = padded[left] * padded[last] * padded[right] | `'-'` | `4` | `[1, 3, 1, 5, 8, 1]` | `3` | `5` | `0` | `4` | `'-'` | - |
| 32 | Before line 9: top = max(top, best(left, last) + gain + best(last, right)) | `'-'` | `4` | `[1, 3, 1, 5, 8, 1]` | `3` | `5` | `0` | `4` | `40` | - |
| 33 | Before line 6: top = 0 | `'-'` | `5` | `[1, 3, 1, 5, 8, 1]` | `3` | `4` | `'-'` | `'-'` | `'-'` | - |
| 34 | Before line 7: for last in range(left + 1, right): | `'-'` | `5` | `[1, 3, 1, 5, 8, 1]` | `3` | `4` | `0` | `'-'` | `'-'` | - |
| 35 | Before line 10: return top | `'-'` | `5` | `[1, 3, 1, 5, 8, 1]` | `3` | `4` | `0` | `'-'` | `'-'` | - |
| 36 | Return 0. | `'-'` | `5` | `[1, 3, 1, 5, 8, 1]` | `3` | `4` | `0` | `'-'` | `'-'` | - |
| 37 | Before line 6: top = 0 | `'-'` | `5` | `[1, 3, 1, 5, 8, 1]` | `4` | `5` | `'-'` | `'-'` | `'-'` | - |
| 38 | Before line 7: for last in range(left + 1, right): | `'-'` | `5` | `[1, 3, 1, 5, 8, 1]` | `4` | `5` | `0` | `'-'` | `'-'` | - |
| 39 | Before line 10: return top | `'-'` | `5` | `[1, 3, 1, 5, 8, 1]` | `4` | `5` | `0` | `'-'` | `'-'` | - |
| 40 | Return 0. | `'-'` | `5` | `[1, 3, 1, 5, 8, 1]` | `4` | `5` | `0` | `'-'` | `'-'` | - |
| 41 | Before line 7: for last in range(left + 1, right): | `'-'` | `4` | `[1, 3, 1, 5, 8, 1]` | `3` | `5` | `40` | `4` | `40` | - |
| 42 | Before line 10: return top | `'-'` | `4` | `[1, 3, 1, 5, 8, 1]` | `3` | `5` | `40` | `4` | `40` | - |
| 43 | Return 40. | `'-'` | `4` | `[1, 3, 1, 5, 8, 1]` | `3` | `5` | `40` | `4` | `40` | - |
| 44 | Before line 7: for last in range(left + 1, right): | `'-'` | `3` | `[1, 3, 1, 5, 8, 1]` | `2` | `5` | `45` | `3` | `5` | - |
| 45 | Before line 8: gain = padded[left] * padded[last] * padded[right] | `'-'` | `3` | `[1, 3, 1, 5, 8, 1]` | `2` | `5` | `45` | `4` | `5` | - |
| 46 | Before line 9: top = max(top, best(left, last) + gain + best(last, right)) | `'-'` | `3` | `[1, 3, 1, 5, 8, 1]` | `2` | `5` | `45` | `4` | `8` | - |
| 47 | Before line 6: top = 0 | `'-'` | `4` | `[1, 3, 1, 5, 8, 1]` | `2` | `4` | `'-'` | `'-'` | `'-'` | - |
| 48 | Before line 7: for last in range(left + 1, right): | `'-'` | `4` | `[1, 3, 1, 5, 8, 1]` | `2` | `4` | `0` | `'-'` | `'-'` | - |
| 49 | Before line 8: gain = padded[left] * padded[last] * padded[right] | `'-'` | `4` | `[1, 3, 1, 5, 8, 1]` | `2` | `4` | `0` | `3` | `'-'` | - |
| 50 | Before line 9: top = max(top, best(left, last) + gain + best(last, right)) | `'-'` | `4` | `[1, 3, 1, 5, 8, 1]` | `2` | `4` | `0` | `3` | `40` | - |
| 51 | Before line 7: for last in range(left + 1, right): | `'-'` | `4` | `[1, 3, 1, 5, 8, 1]` | `2` | `4` | `40` | `3` | `40` | - |
| 52 | Before line 10: return top | `'-'` | `4` | `[1, 3, 1, 5, 8, 1]` | `2` | `4` | `40` | `3` | `40` | - |
| 53 | Return 40. | `'-'` | `4` | `[1, 3, 1, 5, 8, 1]` | `2` | `4` | `40` | `3` | `40` | - |
| 54 | Before line 7: for last in range(left + 1, right): | `'-'` | `3` | `[1, 3, 1, 5, 8, 1]` | `2` | `5` | `48` | `4` | `8` | - |
| 55 | Before line 10: return top | `'-'` | `3` | `[1, 3, 1, 5, 8, 1]` | `2` | `5` | `48` | `4` | `8` | - |
| 56 | Return 48. | `'-'` | `3` | `[1, 3, 1, 5, 8, 1]` | `2` | `5` | `48` | `4` | `8` | - |
| 57 | Before line 7: for last in range(left + 1, right): | `'-'` | `2` | `[1, 3, 1, 5, 8, 1]` | `1` | `5` | `51` | `2` | `3` | - |
| 58 | Before line 8: gain = padded[left] * padded[last] * padded[right] | `'-'` | `2` | `[1, 3, 1, 5, 8, 1]` | `1` | `5` | `51` | `3` | `3` | - |
| 59 | Before line 9: top = max(top, best(left, last) + gain + best(last, right)) | `'-'` | `2` | `[1, 3, 1, 5, 8, 1]` | `1` | `5` | `51` | `3` | `15` | - |
| 60 | Before line 6: top = 0 | `'-'` | `3` | `[1, 3, 1, 5, 8, 1]` | `1` | `3` | `'-'` | `'-'` | `'-'` | - |
| 61 | Before line 7: for last in range(left + 1, right): | `'-'` | `3` | `[1, 3, 1, 5, 8, 1]` | `1` | `3` | `0` | `'-'` | `'-'` | - |
| 62 | Before line 8: gain = padded[left] * padded[last] * padded[right] | `'-'` | `3` | `[1, 3, 1, 5, 8, 1]` | `1` | `3` | `0` | `2` | `'-'` | - |
| 63 | Before line 9: top = max(top, best(left, last) + gain + best(last, right)) | `'-'` | `3` | `[1, 3, 1, 5, 8, 1]` | `1` | `3` | `0` | `2` | `15` | - |
| 64 | Before line 7: for last in range(left + 1, right): | `'-'` | `3` | `[1, 3, 1, 5, 8, 1]` | `1` | `3` | `15` | `2` | `15` | - |
| 65 | Before line 10: return top | `'-'` | `3` | `[1, 3, 1, 5, 8, 1]` | `1` | `3` | `15` | `2` | `15` | - |
| 66 | Return 15. | `'-'` | `3` | `[1, 3, 1, 5, 8, 1]` | `1` | `3` | `15` | `2` | `15` | - |
| 67 | Before line 7: for last in range(left + 1, right): | `'-'` | `2` | `[1, 3, 1, 5, 8, 1]` | `1` | `5` | `70` | `3` | `15` | - |
| 68 | Before line 8: gain = padded[left] * padded[last] * padded[right] | `'-'` | `2` | `[1, 3, 1, 5, 8, 1]` | `1` | `5` | `70` | `4` | `15` | - |
| 69 | Before line 9: top = max(top, best(left, last) + gain + best(last, right)) | `'-'` | `2` | `[1, 3, 1, 5, 8, 1]` | `1` | `5` | `70` | `4` | `24` | - |
| 70 | Before line 6: top = 0 | `'-'` | `3` | `[1, 3, 1, 5, 8, 1]` | `1` | `4` | `'-'` | `'-'` | `'-'` | - |
| 71 | Before line 7: for last in range(left + 1, right): | `'-'` | `3` | `[1, 3, 1, 5, 8, 1]` | `1` | `4` | `0` | `'-'` | `'-'` | - |
| 72 | Before line 8: gain = padded[left] * padded[last] * padded[right] | `'-'` | `3` | `[1, 3, 1, 5, 8, 1]` | `1` | `4` | `0` | `2` | `'-'` | - |
| 73 | Before line 9: top = max(top, best(left, last) + gain + best(last, right)) | `'-'` | `3` | `[1, 3, 1, 5, 8, 1]` | `1` | `4` | `0` | `2` | `24` | - |
| 74 | Before line 7: for last in range(left + 1, right): | `'-'` | `3` | `[1, 3, 1, 5, 8, 1]` | `1` | `4` | `64` | `2` | `24` | - |
| 75 | Before line 8: gain = padded[left] * padded[last] * padded[right] | `'-'` | `3` | `[1, 3, 1, 5, 8, 1]` | `1` | `4` | `64` | `3` | `24` | - |
| 76 | Before line 9: top = max(top, best(left, last) + gain + best(last, right)) | `'-'` | `3` | `[1, 3, 1, 5, 8, 1]` | `1` | `4` | `64` | `3` | `120` | - |
| 77 | Before line 7: for last in range(left + 1, right): | `'-'` | `3` | `[1, 3, 1, 5, 8, 1]` | `1` | `4` | `135` | `3` | `120` | - |
| 78 | Before line 10: return top | `'-'` | `3` | `[1, 3, 1, 5, 8, 1]` | `1` | `4` | `135` | `3` | `120` | - |
| 79 | Return 135. | `'-'` | `3` | `[1, 3, 1, 5, 8, 1]` | `1` | `4` | `135` | `3` | `120` | - |
| 80 | Before line 7: for last in range(left + 1, right): | `'-'` | `2` | `[1, 3, 1, 5, 8, 1]` | `1` | `5` | `159` | `4` | `24` | - |
| 81 | Before line 10: return top | `'-'` | `2` | `[1, 3, 1, 5, 8, 1]` | `1` | `5` | `159` | `4` | `24` | - |
| 82 | Return 159. | `'-'` | `2` | `[1, 3, 1, 5, 8, 1]` | `1` | `5` | `159` | `4` | `24` | - |
| 83 | Before line 7: for last in range(left + 1, right): | `'-'` | `1` | `[1, 3, 1, 5, 8, 1]` | `0` | `5` | `162` | `1` | `3` | - |
| 84 | Before line 8: gain = padded[left] * padded[last] * padded[right] | `'-'` | `1` | `[1, 3, 1, 5, 8, 1]` | `0` | `5` | `162` | `2` | `3` | - |
| 85 | Before line 9: top = max(top, best(left, last) + gain + best(last, right)) | `'-'` | `1` | `[1, 3, 1, 5, 8, 1]` | `0` | `5` | `162` | `2` | `1` | - |
| 86 | Before line 6: top = 0 | `'-'` | `2` | `[1, 3, 1, 5, 8, 1]` | `0` | `2` | `'-'` | `'-'` | `'-'` | - |
| 87 | Before line 7: for last in range(left + 1, right): | `'-'` | `2` | `[1, 3, 1, 5, 8, 1]` | `0` | `2` | `0` | `'-'` | `'-'` | - |
| 88 | Before line 8: gain = padded[left] * padded[last] * padded[right] | `'-'` | `2` | `[1, 3, 1, 5, 8, 1]` | `0` | `2` | `0` | `1` | `'-'` | - |
| 89 | Before line 9: top = max(top, best(left, last) + gain + best(last, right)) | `'-'` | `2` | `[1, 3, 1, 5, 8, 1]` | `0` | `2` | `0` | `1` | `3` | - |
| 90 | Before line 7: for last in range(left + 1, right): | `'-'` | `2` | `[1, 3, 1, 5, 8, 1]` | `0` | `2` | `3` | `1` | `3` | - |
| 91 | Before line 10: return top | `'-'` | `2` | `[1, 3, 1, 5, 8, 1]` | `0` | `2` | `3` | `1` | `3` | - |
| 92 | Return 3. | `'-'` | `2` | `[1, 3, 1, 5, 8, 1]` | `0` | `2` | `3` | `1` | `3` | - |
| 93 | Before line 7: for last in range(left + 1, right): | `'-'` | `1` | `[1, 3, 1, 5, 8, 1]` | `0` | `5` | `162` | `2` | `1` | - |
| 94 | Before line 8: gain = padded[left] * padded[last] * padded[right] | `'-'` | `1` | `[1, 3, 1, 5, 8, 1]` | `0` | `5` | `162` | `3` | `1` | - |
| 95 | Before line 9: top = max(top, best(left, last) + gain + best(last, right)) | `'-'` | `1` | `[1, 3, 1, 5, 8, 1]` | `0` | `5` | `162` | `3` | `5` | - |
| 96 | Before line 6: top = 0 | `'-'` | `2` | `[1, 3, 1, 5, 8, 1]` | `0` | `3` | `'-'` | `'-'` | `'-'` | - |
| 97 | Before line 7: for last in range(left + 1, right): | `'-'` | `2` | `[1, 3, 1, 5, 8, 1]` | `0` | `3` | `0` | `'-'` | `'-'` | - |
| 98 | Before line 8: gain = padded[left] * padded[last] * padded[right] | `'-'` | `2` | `[1, 3, 1, 5, 8, 1]` | `0` | `3` | `0` | `1` | `'-'` | - |
| 99 | Before line 9: top = max(top, best(left, last) + gain + best(last, right)) | `'-'` | `2` | `[1, 3, 1, 5, 8, 1]` | `0` | `3` | `0` | `1` | `15` | - |
| 100 | Before line 7: for last in range(left + 1, right): | `'-'` | `2` | `[1, 3, 1, 5, 8, 1]` | `0` | `3` | `30` | `1` | `15` | - |
| 101 | Before line 8: gain = padded[left] * padded[last] * padded[right] | `'-'` | `2` | `[1, 3, 1, 5, 8, 1]` | `0` | `3` | `30` | `2` | `15` | - |
| 102 | Before line 9: top = max(top, best(left, last) + gain + best(last, right)) | `'-'` | `2` | `[1, 3, 1, 5, 8, 1]` | `0` | `3` | `30` | `2` | `5` | - |
| 103 | Before line 7: for last in range(left + 1, right): | `'-'` | `2` | `[1, 3, 1, 5, 8, 1]` | `0` | `3` | `30` | `2` | `5` | - |
| 104 | Before line 10: return top | `'-'` | `2` | `[1, 3, 1, 5, 8, 1]` | `0` | `3` | `30` | `2` | `5` | - |
| 105 | Return 30. | `'-'` | `2` | `[1, 3, 1, 5, 8, 1]` | `0` | `3` | `30` | `2` | `5` | - |
| 106 | Before line 7: for last in range(left + 1, right): | `'-'` | `1` | `[1, 3, 1, 5, 8, 1]` | `0` | `5` | `162` | `3` | `5` | - |
| 107 | Before line 8: gain = padded[left] * padded[last] * padded[right] | `'-'` | `1` | `[1, 3, 1, 5, 8, 1]` | `0` | `5` | `162` | `4` | `5` | - |
| 108 | Before line 9: top = max(top, best(left, last) + gain + best(last, right)) | `'-'` | `1` | `[1, 3, 1, 5, 8, 1]` | `0` | `5` | `162` | `4` | `8` | - |
| 109 | Before line 6: top = 0 | `'-'` | `2` | `[1, 3, 1, 5, 8, 1]` | `0` | `4` | `'-'` | `'-'` | `'-'` | - |
| 110 | Before line 7: for last in range(left + 1, right): | `'-'` | `2` | `[1, 3, 1, 5, 8, 1]` | `0` | `4` | `0` | `'-'` | `'-'` | - |
| 111 | Before line 8: gain = padded[left] * padded[last] * padded[right] | `'-'` | `2` | `[1, 3, 1, 5, 8, 1]` | `0` | `4` | `0` | `1` | `'-'` | - |
| 112 | Before line 9: top = max(top, best(left, last) + gain + best(last, right)) | `'-'` | `2` | `[1, 3, 1, 5, 8, 1]` | `0` | `4` | `0` | `1` | `24` | - |
| 113 | Before line 7: for last in range(left + 1, right): | `'-'` | `2` | `[1, 3, 1, 5, 8, 1]` | `0` | `4` | `159` | `1` | `24` | - |
| 114 | Before line 8: gain = padded[left] * padded[last] * padded[right] | `'-'` | `2` | `[1, 3, 1, 5, 8, 1]` | `0` | `4` | `159` | `2` | `24` | - |
| 115 | Before line 9: top = max(top, best(left, last) + gain + best(last, right)) | `'-'` | `2` | `[1, 3, 1, 5, 8, 1]` | `0` | `4` | `159` | `2` | `8` | - |
| 116 | Before line 7: for last in range(left + 1, right): | `'-'` | `2` | `[1, 3, 1, 5, 8, 1]` | `0` | `4` | `159` | `2` | `8` | - |
| 117 | Before line 8: gain = padded[left] * padded[last] * padded[right] | `'-'` | `2` | `[1, 3, 1, 5, 8, 1]` | `0` | `4` | `159` | `3` | `8` | - |
| 118 | Before line 9: top = max(top, best(left, last) + gain + best(last, right)) | `'-'` | `2` | `[1, 3, 1, 5, 8, 1]` | `0` | `4` | `159` | `3` | `40` | - |
| 119 | Before line 7: for last in range(left + 1, right): | `'-'` | `2` | `[1, 3, 1, 5, 8, 1]` | `0` | `4` | `159` | `3` | `40` | - |
| 120 | Before line 10: return top | `'-'` | `2` | `[1, 3, 1, 5, 8, 1]` | `0` | `4` | `159` | `3` | `40` | - |
| 121 | Return 159. | `'-'` | `2` | `[1, 3, 1, 5, 8, 1]` | `0` | `4` | `159` | `3` | `40` | - |
| 122 | Before line 7: for last in range(left + 1, right): | `'-'` | `1` | `[1, 3, 1, 5, 8, 1]` | `0` | `5` | `167` | `4` | `8` | - |
| 123 | Before line 10: return top | `'-'` | `1` | `[1, 3, 1, 5, 8, 1]` | `0` | `5` | `167` | `4` | `8` | - |
| 124 | Return 167. | `'-'` | `1` | `[1, 3, 1, 5, 8, 1]` | `0` | `5` | `167` | `4` | `8` | - |
| 125 | Return 167. | `[3, 1, 5, 8]` | `0` | `[1, 3, 1, 5, 8, 1]` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `167` |

The outer call returns `167`, matching the notebook case. Time O(n^3); auxiliary space O(n^2) memo entries plus O(n) call stack.

### Two balloons

Arguments: `[[1, 5]]`.

| Step | Next operation or return | `nums` | `call_depth` | `padded` | `left` | `right` | `top` | `last` | `gain` | Output |
|---|---|---|---|---|---|---|---|---|---|---|
| 0 | Before line 2: from functools import lru_cache | `[1, 5]` | `0` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 1 | Before line 3: padded = [1] + nums + [1] | `[1, 5]` | `0` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 2 | Before line 4: @lru_cache(None) | `[1, 5]` | `0` | `[1, 1, 5, 1]` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 3 | Before line 5: def best(left: int, right: int) -> int: | `[1, 5]` | `0` | `[1, 1, 5, 1]` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 4 | Before line 11: return best(0, len(padded) - 1) | `[1, 5]` | `0` | `[1, 1, 5, 1]` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 5 | Before line 6: top = 0 | `'-'` | `1` | `[1, 1, 5, 1]` | `0` | `3` | `'-'` | `'-'` | `'-'` | - |
| 6 | Before line 7: for last in range(left + 1, right): | `'-'` | `1` | `[1, 1, 5, 1]` | `0` | `3` | `0` | `'-'` | `'-'` | - |
| 7 | Before line 8: gain = padded[left] * padded[last] * padded[right] | `'-'` | `1` | `[1, 1, 5, 1]` | `0` | `3` | `0` | `1` | `'-'` | - |
| 8 | Before line 9: top = max(top, best(left, last) + gain + best(last, right)) | `'-'` | `1` | `[1, 1, 5, 1]` | `0` | `3` | `0` | `1` | `1` | - |
| 9 | Before line 6: top = 0 | `'-'` | `2` | `[1, 1, 5, 1]` | `0` | `1` | `'-'` | `'-'` | `'-'` | - |
| 10 | Before line 7: for last in range(left + 1, right): | `'-'` | `2` | `[1, 1, 5, 1]` | `0` | `1` | `0` | `'-'` | `'-'` | - |
| 11 | Before line 10: return top | `'-'` | `2` | `[1, 1, 5, 1]` | `0` | `1` | `0` | `'-'` | `'-'` | - |
| 12 | Return 0. | `'-'` | `2` | `[1, 1, 5, 1]` | `0` | `1` | `0` | `'-'` | `'-'` | - |
| 13 | Before line 6: top = 0 | `'-'` | `2` | `[1, 1, 5, 1]` | `1` | `3` | `'-'` | `'-'` | `'-'` | - |
| 14 | Before line 7: for last in range(left + 1, right): | `'-'` | `2` | `[1, 1, 5, 1]` | `1` | `3` | `0` | `'-'` | `'-'` | - |
| 15 | Before line 8: gain = padded[left] * padded[last] * padded[right] | `'-'` | `2` | `[1, 1, 5, 1]` | `1` | `3` | `0` | `2` | `'-'` | - |
| 16 | Before line 9: top = max(top, best(left, last) + gain + best(last, right)) | `'-'` | `2` | `[1, 1, 5, 1]` | `1` | `3` | `0` | `2` | `5` | - |
| 17 | Before line 6: top = 0 | `'-'` | `3` | `[1, 1, 5, 1]` | `1` | `2` | `'-'` | `'-'` | `'-'` | - |
| 18 | Before line 7: for last in range(left + 1, right): | `'-'` | `3` | `[1, 1, 5, 1]` | `1` | `2` | `0` | `'-'` | `'-'` | - |
| 19 | Before line 10: return top | `'-'` | `3` | `[1, 1, 5, 1]` | `1` | `2` | `0` | `'-'` | `'-'` | - |
| 20 | Return 0. | `'-'` | `3` | `[1, 1, 5, 1]` | `1` | `2` | `0` | `'-'` | `'-'` | - |
| 21 | Before line 6: top = 0 | `'-'` | `3` | `[1, 1, 5, 1]` | `2` | `3` | `'-'` | `'-'` | `'-'` | - |
| 22 | Before line 7: for last in range(left + 1, right): | `'-'` | `3` | `[1, 1, 5, 1]` | `2` | `3` | `0` | `'-'` | `'-'` | - |
| 23 | Before line 10: return top | `'-'` | `3` | `[1, 1, 5, 1]` | `2` | `3` | `0` | `'-'` | `'-'` | - |
| 24 | Return 0. | `'-'` | `3` | `[1, 1, 5, 1]` | `2` | `3` | `0` | `'-'` | `'-'` | - |
| 25 | Before line 7: for last in range(left + 1, right): | `'-'` | `2` | `[1, 1, 5, 1]` | `1` | `3` | `5` | `2` | `5` | - |
| 26 | Before line 10: return top | `'-'` | `2` | `[1, 1, 5, 1]` | `1` | `3` | `5` | `2` | `5` | - |
| 27 | Return 5. | `'-'` | `2` | `[1, 1, 5, 1]` | `1` | `3` | `5` | `2` | `5` | - |
| 28 | Before line 7: for last in range(left + 1, right): | `'-'` | `1` | `[1, 1, 5, 1]` | `0` | `3` | `6` | `1` | `1` | - |
| 29 | Before line 8: gain = padded[left] * padded[last] * padded[right] | `'-'` | `1` | `[1, 1, 5, 1]` | `0` | `3` | `6` | `2` | `1` | - |
| 30 | Before line 9: top = max(top, best(left, last) + gain + best(last, right)) | `'-'` | `1` | `[1, 1, 5, 1]` | `0` | `3` | `6` | `2` | `5` | - |
| 31 | Before line 6: top = 0 | `'-'` | `2` | `[1, 1, 5, 1]` | `0` | `2` | `'-'` | `'-'` | `'-'` | - |
| 32 | Before line 7: for last in range(left + 1, right): | `'-'` | `2` | `[1, 1, 5, 1]` | `0` | `2` | `0` | `'-'` | `'-'` | - |
| 33 | Before line 8: gain = padded[left] * padded[last] * padded[right] | `'-'` | `2` | `[1, 1, 5, 1]` | `0` | `2` | `0` | `1` | `'-'` | - |
| 34 | Before line 9: top = max(top, best(left, last) + gain + best(last, right)) | `'-'` | `2` | `[1, 1, 5, 1]` | `0` | `2` | `0` | `1` | `5` | - |
| 35 | Before line 7: for last in range(left + 1, right): | `'-'` | `2` | `[1, 1, 5, 1]` | `0` | `2` | `5` | `1` | `5` | - |
| 36 | Before line 10: return top | `'-'` | `2` | `[1, 1, 5, 1]` | `0` | `2` | `5` | `1` | `5` | - |
| 37 | Return 5. | `'-'` | `2` | `[1, 1, 5, 1]` | `0` | `2` | `5` | `1` | `5` | - |
| 38 | Before line 7: for last in range(left + 1, right): | `'-'` | `1` | `[1, 1, 5, 1]` | `0` | `3` | `10` | `2` | `5` | - |
| 39 | Before line 10: return top | `'-'` | `1` | `[1, 1, 5, 1]` | `0` | `3` | `10` | `2` | `5` | - |
| 40 | Return 10. | `'-'` | `1` | `[1, 1, 5, 1]` | `0` | `3` | `10` | `2` | `5` | - |
| 41 | Return 10. | `[1, 5]` | `0` | `[1, 1, 5, 1]` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `10` |

The outer call returns `10`, matching the notebook case. Time O(n^3); auxiliary space O(n^2) memo entries plus O(n) call stack.

### Mental model

- best(left, right) is the most coins from bursting all balloons strictly between left and right of the padded list.
- Choose the last action inside an interval when the first action would couple the two sides.
- Fill intervals by length so each split reads only finished shorter intervals.

## Fill intervals by increasing gap

Compute every open interval from shorter ones, ending with the whole padded range.

```python
def burst_balloons_table(nums: list[int]) -> int:
    padded = [1] + nums + [1]
    n = len(padded)
    dp = [[0] * n for _ in range(n)]
    for gap in range(2, n):
        for left in range(n - gap):
            right = left + gap
            for last in range(left + 1, right):
                gain = padded[left] * padded[last] * padded[right]
                dp[left][right] = max(dp[left][right], dp[left][last] + gain + dp[last][right])
    return dp[0][n - 1]
```

| Line / code | What it does |
|---|---|
| 1: `def burst_balloons_table(nums: list[int]) -> int:` | Define the function or nested helper with its named inputs. |
| 2: `padded = [1] + nums + [1]` | Update padded as shown. The trace records the values before this update. |
| 3: `n = len(padded)` | Update n as shown. The trace records the values before this update. |
| 4: `dp = [[0] * n for _ in range(n)]` | Update dp as shown. The trace records the values before this update. |
| 5: `for gap in range(2, n):` | Advance through the states selected by this loop. |
| 6: `for left in range(n - gap):` | Advance through the states selected by this loop. |
| 7: `right = left + gap` | Update right as shown. The trace records the values before this update. |
| 8: `for last in range(left + 1, right):` | Advance through the states selected by this loop. |
| 9: `gain = padded[left] * padded[last] * padded[right]` | Update gain as shown. The trace records the values before this update. |
| 10: `dp[left][right] = max(dp[left][right], dp[left][last] + gain + dp[last][right])` | Update dp[left][right] as shown. The trace records the values before this update. |
| 11: `return dp[0][n - 1]` | Return the computed value to this call's caller. |

### Four balloons

Arguments: `[[3, 1, 5, 8]]`.

| Step | Next operation or return | `nums` | `call_depth` | `padded` | `n` | `_` | `dp` | `gap` | `left` | `right` | `last` | `gain` | Output |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 0 | Before line 2: padded = [1] + nums + [1] | `[3, 1, 5, 8]` | `0` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 1 | Before line 3: n = len(padded) | `[3, 1, 5, 8]` | `0` | `[1, 3, 1, 5, 8, 1]` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 2 | Before line 4: dp = [[0] * n for _ in range(n)] | `[3, 1, 5, 8]` | `0` | `[1, 3, 1, 5, 8, 1]` | `6` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 3 | Before line 4: dp = [[0] * n for _ in range(n)] | `'-'` | `1` | `'-'` | `6` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 4 | Before line 4: dp = [[0] * n for _ in range(n)] | `'-'` | `1` | `'-'` | `6` | `0` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 5 | Before line 4: dp = [[0] * n for _ in range(n)] | `'-'` | `1` | `'-'` | `6` | `1` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 6 | Before line 4: dp = [[0] * n for _ in range(n)] | `'-'` | `1` | `'-'` | `6` | `2` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 7 | Before line 4: dp = [[0] * n for _ in range(n)] | `'-'` | `1` | `'-'` | `6` | `3` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 8 | Before line 4: dp = [[0] * n for _ in range(n)] | `'-'` | `1` | `'-'` | `6` | `4` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 9 | Before line 4: dp = [[0] * n for _ in range(n)] | `'-'` | `1` | `'-'` | `6` | `5` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 10 | Return [[0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0]]. | `'-'` | `1` | `'-'` | `6` | `5` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 11 | Before line 5: for gap in range(2, n): | `[3, 1, 5, 8]` | `0` | `[1, 3, 1, 5, 8, 1]` | `6` | `'-'` | `[[0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0]]` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 12 | Before line 6: for left in range(n - gap): | `[3, 1, 5, 8]` | `0` | `[1, 3, 1, 5, 8, 1]` | `6` | `'-'` | `[[0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0]]` | `2` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 13 | Before line 7: right = left + gap | `[3, 1, 5, 8]` | `0` | `[1, 3, 1, 5, 8, 1]` | `6` | `'-'` | `[[0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0]]` | `2` | `0` | `'-'` | `'-'` | `'-'` | - |
| 14 | Before line 8: for last in range(left + 1, right): | `[3, 1, 5, 8]` | `0` | `[1, 3, 1, 5, 8, 1]` | `6` | `'-'` | `[[0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0]]` | `2` | `0` | `2` | `'-'` | `'-'` | - |
| 15 | Before line 9: gain = padded[left] * padded[last] * padded[right] | `[3, 1, 5, 8]` | `0` | `[1, 3, 1, 5, 8, 1]` | `6` | `'-'` | `[[0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0]]` | `2` | `0` | `2` | `1` | `'-'` | - |
| 16 | Before line 10: dp[left][right] = max(dp[left][right], dp[left][last] + gain + dp[last][right]) | `[3, 1, 5, 8]` | `0` | `[1, 3, 1, 5, 8, 1]` | `6` | `'-'` | `[[0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0]]` | `2` | `0` | `2` | `1` | `3` | - |
| 17 | Before line 8: for last in range(left + 1, right): | `[3, 1, 5, 8]` | `0` | `[1, 3, 1, 5, 8, 1]` | `6` | `'-'` | `[[0, 0, 3, 0, 0, 0], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0]]` | `2` | `0` | `2` | `1` | `3` | - |
| 18 | Before line 6: for left in range(n - gap): | `[3, 1, 5, 8]` | `0` | `[1, 3, 1, 5, 8, 1]` | `6` | `'-'` | `[[0, 0, 3, 0, 0, 0], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0]]` | `2` | `0` | `2` | `1` | `3` | - |
| 19 | Before line 7: right = left + gap | `[3, 1, 5, 8]` | `0` | `[1, 3, 1, 5, 8, 1]` | `6` | `'-'` | `[[0, 0, 3, 0, 0, 0], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0]]` | `2` | `1` | `2` | `1` | `3` | - |
| 20 | Before line 8: for last in range(left + 1, right): | `[3, 1, 5, 8]` | `0` | `[1, 3, 1, 5, 8, 1]` | `6` | `'-'` | `[[0, 0, 3, 0, 0, 0], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0]]` | `2` | `1` | `3` | `1` | `3` | - |
| 21 | Before line 9: gain = padded[left] * padded[last] * padded[right] | `[3, 1, 5, 8]` | `0` | `[1, 3, 1, 5, 8, 1]` | `6` | `'-'` | `[[0, 0, 3, 0, 0, 0], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0]]` | `2` | `1` | `3` | `2` | `3` | - |
| 22 | Before line 10: dp[left][right] = max(dp[left][right], dp[left][last] + gain + dp[last][right]) | `[3, 1, 5, 8]` | `0` | `[1, 3, 1, 5, 8, 1]` | `6` | `'-'` | `[[0, 0, 3, 0, 0, 0], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0]]` | `2` | `1` | `3` | `2` | `15` | - |
| 23 | Before line 8: for last in range(left + 1, right): | `[3, 1, 5, 8]` | `0` | `[1, 3, 1, 5, 8, 1]` | `6` | `'-'` | `[[0, 0, 3, 0, 0, 0], [0, 0, 0, 15, 0, 0], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0]]` | `2` | `1` | `3` | `2` | `15` | - |
| 24 | Before line 6: for left in range(n - gap): | `[3, 1, 5, 8]` | `0` | `[1, 3, 1, 5, 8, 1]` | `6` | `'-'` | `[[0, 0, 3, 0, 0, 0], [0, 0, 0, 15, 0, 0], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0]]` | `2` | `1` | `3` | `2` | `15` | - |
| 25 | Before line 7: right = left + gap | `[3, 1, 5, 8]` | `0` | `[1, 3, 1, 5, 8, 1]` | `6` | `'-'` | `[[0, 0, 3, 0, 0, 0], [0, 0, 0, 15, 0, 0], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0]]` | `2` | `2` | `3` | `2` | `15` | - |
| 26 | Before line 8: for last in range(left + 1, right): | `[3, 1, 5, 8]` | `0` | `[1, 3, 1, 5, 8, 1]` | `6` | `'-'` | `[[0, 0, 3, 0, 0, 0], [0, 0, 0, 15, 0, 0], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0]]` | `2` | `2` | `4` | `2` | `15` | - |
| 27 | Before line 9: gain = padded[left] * padded[last] * padded[right] | `[3, 1, 5, 8]` | `0` | `[1, 3, 1, 5, 8, 1]` | `6` | `'-'` | `[[0, 0, 3, 0, 0, 0], [0, 0, 0, 15, 0, 0], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0]]` | `2` | `2` | `4` | `3` | `15` | - |
| 28 | Before line 10: dp[left][right] = max(dp[left][right], dp[left][last] + gain + dp[last][right]) | `[3, 1, 5, 8]` | `0` | `[1, 3, 1, 5, 8, 1]` | `6` | `'-'` | `[[0, 0, 3, 0, 0, 0], [0, 0, 0, 15, 0, 0], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0]]` | `2` | `2` | `4` | `3` | `40` | - |
| 29 | Before line 8: for last in range(left + 1, right): | `[3, 1, 5, 8]` | `0` | `[1, 3, 1, 5, 8, 1]` | `6` | `'-'` | `[[0, 0, 3, 0, 0, 0], [0, 0, 0, 15, 0, 0], [0, 0, 0, 0, 40, 0], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0]]` | `2` | `2` | `4` | `3` | `40` | - |
| 30 | Before line 6: for left in range(n - gap): | `[3, 1, 5, 8]` | `0` | `[1, 3, 1, 5, 8, 1]` | `6` | `'-'` | `[[0, 0, 3, 0, 0, 0], [0, 0, 0, 15, 0, 0], [0, 0, 0, 0, 40, 0], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0]]` | `2` | `2` | `4` | `3` | `40` | - |
| 31 | Before line 7: right = left + gap | `[3, 1, 5, 8]` | `0` | `[1, 3, 1, 5, 8, 1]` | `6` | `'-'` | `[[0, 0, 3, 0, 0, 0], [0, 0, 0, 15, 0, 0], [0, 0, 0, 0, 40, 0], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0]]` | `2` | `3` | `4` | `3` | `40` | - |
| 32 | Before line 8: for last in range(left + 1, right): | `[3, 1, 5, 8]` | `0` | `[1, 3, 1, 5, 8, 1]` | `6` | `'-'` | `[[0, 0, 3, 0, 0, 0], [0, 0, 0, 15, 0, 0], [0, 0, 0, 0, 40, 0], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0]]` | `2` | `3` | `5` | `3` | `40` | - |
| 33 | Before line 9: gain = padded[left] * padded[last] * padded[right] | `[3, 1, 5, 8]` | `0` | `[1, 3, 1, 5, 8, 1]` | `6` | `'-'` | `[[0, 0, 3, 0, 0, 0], [0, 0, 0, 15, 0, 0], [0, 0, 0, 0, 40, 0], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0]]` | `2` | `3` | `5` | `4` | `40` | - |
| 34 | Before line 10: dp[left][right] = max(dp[left][right], dp[left][last] + gain + dp[last][right]) | `[3, 1, 5, 8]` | `0` | `[1, 3, 1, 5, 8, 1]` | `6` | `'-'` | `[[0, 0, 3, 0, 0, 0], [0, 0, 0, 15, 0, 0], [0, 0, 0, 0, 40, 0], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0]]` | `2` | `3` | `5` | `4` | `40` | - |
| 35 | Before line 8: for last in range(left + 1, right): | `[3, 1, 5, 8]` | `0` | `[1, 3, 1, 5, 8, 1]` | `6` | `'-'` | `[[0, 0, 3, 0, 0, 0], [0, 0, 0, 15, 0, 0], [0, 0, 0, 0, 40, 0], [0, 0, 0, 0, 0, 40], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0]]` | `2` | `3` | `5` | `4` | `40` | - |
| 36 | Before line 6: for left in range(n - gap): | `[3, 1, 5, 8]` | `0` | `[1, 3, 1, 5, 8, 1]` | `6` | `'-'` | `[[0, 0, 3, 0, 0, 0], [0, 0, 0, 15, 0, 0], [0, 0, 0, 0, 40, 0], [0, 0, 0, 0, 0, 40], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0]]` | `2` | `3` | `5` | `4` | `40` | - |
| 37 | Before line 5: for gap in range(2, n): | `[3, 1, 5, 8]` | `0` | `[1, 3, 1, 5, 8, 1]` | `6` | `'-'` | `[[0, 0, 3, 0, 0, 0], [0, 0, 0, 15, 0, 0], [0, 0, 0, 0, 40, 0], [0, 0, 0, 0, 0, 40], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0]]` | `2` | `3` | `5` | `4` | `40` | - |
| 38 | Before line 6: for left in range(n - gap): | `[3, 1, 5, 8]` | `0` | `[1, 3, 1, 5, 8, 1]` | `6` | `'-'` | `[[0, 0, 3, 0, 0, 0], [0, 0, 0, 15, 0, 0], [0, 0, 0, 0, 40, 0], [0, 0, 0, 0, 0, 40], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0]]` | `3` | `3` | `5` | `4` | `40` | - |
| 39 | Before line 7: right = left + gap | `[3, 1, 5, 8]` | `0` | `[1, 3, 1, 5, 8, 1]` | `6` | `'-'` | `[[0, 0, 3, 0, 0, 0], [0, 0, 0, 15, 0, 0], [0, 0, 0, 0, 40, 0], [0, 0, 0, 0, 0, 40], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0]]` | `3` | `0` | `5` | `4` | `40` | - |
| 40 | Before line 8: for last in range(left + 1, right): | `[3, 1, 5, 8]` | `0` | `[1, 3, 1, 5, 8, 1]` | `6` | `'-'` | `[[0, 0, 3, 0, 0, 0], [0, 0, 0, 15, 0, 0], [0, 0, 0, 0, 40, 0], [0, 0, 0, 0, 0, 40], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0]]` | `3` | `0` | `3` | `4` | `40` | - |
| 41 | Before line 9: gain = padded[left] * padded[last] * padded[right] | `[3, 1, 5, 8]` | `0` | `[1, 3, 1, 5, 8, 1]` | `6` | `'-'` | `[[0, 0, 3, 0, 0, 0], [0, 0, 0, 15, 0, 0], [0, 0, 0, 0, 40, 0], [0, 0, 0, 0, 0, 40], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0]]` | `3` | `0` | `3` | `1` | `40` | - |
| 42 | Before line 10: dp[left][right] = max(dp[left][right], dp[left][last] + gain + dp[last][right]) | `[3, 1, 5, 8]` | `0` | `[1, 3, 1, 5, 8, 1]` | `6` | `'-'` | `[[0, 0, 3, 0, 0, 0], [0, 0, 0, 15, 0, 0], [0, 0, 0, 0, 40, 0], [0, 0, 0, 0, 0, 40], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0]]` | `3` | `0` | `3` | `1` | `15` | - |
| 43 | Before line 8: for last in range(left + 1, right): | `[3, 1, 5, 8]` | `0` | `[1, 3, 1, 5, 8, 1]` | `6` | `'-'` | `[[0, 0, 3, 30, 0, 0], [0, 0, 0, 15, 0, 0], [0, 0, 0, 0, 40, 0], [0, 0, 0, 0, 0, 40], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0]]` | `3` | `0` | `3` | `1` | `15` | - |
| 44 | Before line 9: gain = padded[left] * padded[last] * padded[right] | `[3, 1, 5, 8]` | `0` | `[1, 3, 1, 5, 8, 1]` | `6` | `'-'` | `[[0, 0, 3, 30, 0, 0], [0, 0, 0, 15, 0, 0], [0, 0, 0, 0, 40, 0], [0, 0, 0, 0, 0, 40], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0]]` | `3` | `0` | `3` | `2` | `15` | - |
| 45 | Before line 10: dp[left][right] = max(dp[left][right], dp[left][last] + gain + dp[last][right]) | `[3, 1, 5, 8]` | `0` | `[1, 3, 1, 5, 8, 1]` | `6` | `'-'` | `[[0, 0, 3, 30, 0, 0], [0, 0, 0, 15, 0, 0], [0, 0, 0, 0, 40, 0], [0, 0, 0, 0, 0, 40], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0]]` | `3` | `0` | `3` | `2` | `5` | - |
| 46 | Before line 8: for last in range(left + 1, right): | `[3, 1, 5, 8]` | `0` | `[1, 3, 1, 5, 8, 1]` | `6` | `'-'` | `[[0, 0, 3, 30, 0, 0], [0, 0, 0, 15, 0, 0], [0, 0, 0, 0, 40, 0], [0, 0, 0, 0, 0, 40], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0]]` | `3` | `0` | `3` | `2` | `5` | - |
| 47 | Before line 6: for left in range(n - gap): | `[3, 1, 5, 8]` | `0` | `[1, 3, 1, 5, 8, 1]` | `6` | `'-'` | `[[0, 0, 3, 30, 0, 0], [0, 0, 0, 15, 0, 0], [0, 0, 0, 0, 40, 0], [0, 0, 0, 0, 0, 40], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0]]` | `3` | `0` | `3` | `2` | `5` | - |
| 48 | Before line 7: right = left + gap | `[3, 1, 5, 8]` | `0` | `[1, 3, 1, 5, 8, 1]` | `6` | `'-'` | `[[0, 0, 3, 30, 0, 0], [0, 0, 0, 15, 0, 0], [0, 0, 0, 0, 40, 0], [0, 0, 0, 0, 0, 40], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0]]` | `3` | `1` | `3` | `2` | `5` | - |
| 49 | Before line 8: for last in range(left + 1, right): | `[3, 1, 5, 8]` | `0` | `[1, 3, 1, 5, 8, 1]` | `6` | `'-'` | `[[0, 0, 3, 30, 0, 0], [0, 0, 0, 15, 0, 0], [0, 0, 0, 0, 40, 0], [0, 0, 0, 0, 0, 40], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0]]` | `3` | `1` | `4` | `2` | `5` | - |
| 50 | Before line 9: gain = padded[left] * padded[last] * padded[right] | `[3, 1, 5, 8]` | `0` | `[1, 3, 1, 5, 8, 1]` | `6` | `'-'` | `[[0, 0, 3, 30, 0, 0], [0, 0, 0, 15, 0, 0], [0, 0, 0, 0, 40, 0], [0, 0, 0, 0, 0, 40], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0]]` | `3` | `1` | `4` | `2` | `5` | - |
| 51 | Before line 10: dp[left][right] = max(dp[left][right], dp[left][last] + gain + dp[last][right]) | `[3, 1, 5, 8]` | `0` | `[1, 3, 1, 5, 8, 1]` | `6` | `'-'` | `[[0, 0, 3, 30, 0, 0], [0, 0, 0, 15, 0, 0], [0, 0, 0, 0, 40, 0], [0, 0, 0, 0, 0, 40], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0]]` | `3` | `1` | `4` | `2` | `24` | - |
| 52 | Before line 8: for last in range(left + 1, right): | `[3, 1, 5, 8]` | `0` | `[1, 3, 1, 5, 8, 1]` | `6` | `'-'` | `[[0, 0, 3, 30, 0, 0], [0, 0, 0, 15, 64, 0], [0, 0, 0, 0, 40, 0], [0, 0, 0, 0, 0, 40], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0]]` | `3` | `1` | `4` | `2` | `24` | - |
| 53 | Before line 9: gain = padded[left] * padded[last] * padded[right] | `[3, 1, 5, 8]` | `0` | `[1, 3, 1, 5, 8, 1]` | `6` | `'-'` | `[[0, 0, 3, 30, 0, 0], [0, 0, 0, 15, 64, 0], [0, 0, 0, 0, 40, 0], [0, 0, 0, 0, 0, 40], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0]]` | `3` | `1` | `4` | `3` | `24` | - |
| 54 | Before line 10: dp[left][right] = max(dp[left][right], dp[left][last] + gain + dp[last][right]) | `[3, 1, 5, 8]` | `0` | `[1, 3, 1, 5, 8, 1]` | `6` | `'-'` | `[[0, 0, 3, 30, 0, 0], [0, 0, 0, 15, 64, 0], [0, 0, 0, 0, 40, 0], [0, 0, 0, 0, 0, 40], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0]]` | `3` | `1` | `4` | `3` | `120` | - |
| 55 | Before line 8: for last in range(left + 1, right): | `[3, 1, 5, 8]` | `0` | `[1, 3, 1, 5, 8, 1]` | `6` | `'-'` | `[[0, 0, 3, 30, 0, 0], [0, 0, 0, 15, 135, 0], [0, 0, 0, 0, 40, 0], [0, 0, 0, 0, 0, 40], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0]]` | `3` | `1` | `4` | `3` | `120` | - |
| 56 | Before line 6: for left in range(n - gap): | `[3, 1, 5, 8]` | `0` | `[1, 3, 1, 5, 8, 1]` | `6` | `'-'` | `[[0, 0, 3, 30, 0, 0], [0, 0, 0, 15, 135, 0], [0, 0, 0, 0, 40, 0], [0, 0, 0, 0, 0, 40], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0]]` | `3` | `1` | `4` | `3` | `120` | - |
| 57 | Before line 7: right = left + gap | `[3, 1, 5, 8]` | `0` | `[1, 3, 1, 5, 8, 1]` | `6` | `'-'` | `[[0, 0, 3, 30, 0, 0], [0, 0, 0, 15, 135, 0], [0, 0, 0, 0, 40, 0], [0, 0, 0, 0, 0, 40], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0]]` | `3` | `2` | `4` | `3` | `120` | - |
| 58 | Before line 8: for last in range(left + 1, right): | `[3, 1, 5, 8]` | `0` | `[1, 3, 1, 5, 8, 1]` | `6` | `'-'` | `[[0, 0, 3, 30, 0, 0], [0, 0, 0, 15, 135, 0], [0, 0, 0, 0, 40, 0], [0, 0, 0, 0, 0, 40], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0]]` | `3` | `2` | `5` | `3` | `120` | - |
| 59 | Before line 9: gain = padded[left] * padded[last] * padded[right] | `[3, 1, 5, 8]` | `0` | `[1, 3, 1, 5, 8, 1]` | `6` | `'-'` | `[[0, 0, 3, 30, 0, 0], [0, 0, 0, 15, 135, 0], [0, 0, 0, 0, 40, 0], [0, 0, 0, 0, 0, 40], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0]]` | `3` | `2` | `5` | `3` | `120` | - |
| 60 | Before line 10: dp[left][right] = max(dp[left][right], dp[left][last] + gain + dp[last][right]) | `[3, 1, 5, 8]` | `0` | `[1, 3, 1, 5, 8, 1]` | `6` | `'-'` | `[[0, 0, 3, 30, 0, 0], [0, 0, 0, 15, 135, 0], [0, 0, 0, 0, 40, 0], [0, 0, 0, 0, 0, 40], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0]]` | `3` | `2` | `5` | `3` | `5` | - |
| 61 | Before line 8: for last in range(left + 1, right): | `[3, 1, 5, 8]` | `0` | `[1, 3, 1, 5, 8, 1]` | `6` | `'-'` | `[[0, 0, 3, 30, 0, 0], [0, 0, 0, 15, 135, 0], [0, 0, 0, 0, 40, 45], [0, 0, 0, 0, 0, 40], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0]]` | `3` | `2` | `5` | `3` | `5` | - |
| 62 | Before line 9: gain = padded[left] * padded[last] * padded[right] | `[3, 1, 5, 8]` | `0` | `[1, 3, 1, 5, 8, 1]` | `6` | `'-'` | `[[0, 0, 3, 30, 0, 0], [0, 0, 0, 15, 135, 0], [0, 0, 0, 0, 40, 45], [0, 0, 0, 0, 0, 40], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0]]` | `3` | `2` | `5` | `4` | `5` | - |
| 63 | Before line 10: dp[left][right] = max(dp[left][right], dp[left][last] + gain + dp[last][right]) | `[3, 1, 5, 8]` | `0` | `[1, 3, 1, 5, 8, 1]` | `6` | `'-'` | `[[0, 0, 3, 30, 0, 0], [0, 0, 0, 15, 135, 0], [0, 0, 0, 0, 40, 45], [0, 0, 0, 0, 0, 40], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0]]` | `3` | `2` | `5` | `4` | `8` | - |
| 64 | Before line 8: for last in range(left + 1, right): | `[3, 1, 5, 8]` | `0` | `[1, 3, 1, 5, 8, 1]` | `6` | `'-'` | `[[0, 0, 3, 30, 0, 0], [0, 0, 0, 15, 135, 0], [0, 0, 0, 0, 40, 48], [0, 0, 0, 0, 0, 40], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0]]` | `3` | `2` | `5` | `4` | `8` | - |
| 65 | Before line 6: for left in range(n - gap): | `[3, 1, 5, 8]` | `0` | `[1, 3, 1, 5, 8, 1]` | `6` | `'-'` | `[[0, 0, 3, 30, 0, 0], [0, 0, 0, 15, 135, 0], [0, 0, 0, 0, 40, 48], [0, 0, 0, 0, 0, 40], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0]]` | `3` | `2` | `5` | `4` | `8` | - |
| 66 | Before line 5: for gap in range(2, n): | `[3, 1, 5, 8]` | `0` | `[1, 3, 1, 5, 8, 1]` | `6` | `'-'` | `[[0, 0, 3, 30, 0, 0], [0, 0, 0, 15, 135, 0], [0, 0, 0, 0, 40, 48], [0, 0, 0, 0, 0, 40], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0]]` | `3` | `2` | `5` | `4` | `8` | - |
| 67 | Before line 6: for left in range(n - gap): | `[3, 1, 5, 8]` | `0` | `[1, 3, 1, 5, 8, 1]` | `6` | `'-'` | `[[0, 0, 3, 30, 0, 0], [0, 0, 0, 15, 135, 0], [0, 0, 0, 0, 40, 48], [0, 0, 0, 0, 0, 40], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0]]` | `4` | `2` | `5` | `4` | `8` | - |
| 68 | Before line 7: right = left + gap | `[3, 1, 5, 8]` | `0` | `[1, 3, 1, 5, 8, 1]` | `6` | `'-'` | `[[0, 0, 3, 30, 0, 0], [0, 0, 0, 15, 135, 0], [0, 0, 0, 0, 40, 48], [0, 0, 0, 0, 0, 40], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0]]` | `4` | `0` | `5` | `4` | `8` | - |
| 69 | Before line 8: for last in range(left + 1, right): | `[3, 1, 5, 8]` | `0` | `[1, 3, 1, 5, 8, 1]` | `6` | `'-'` | `[[0, 0, 3, 30, 0, 0], [0, 0, 0, 15, 135, 0], [0, 0, 0, 0, 40, 48], [0, 0, 0, 0, 0, 40], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0]]` | `4` | `0` | `4` | `4` | `8` | - |
| 70 | Before line 9: gain = padded[left] * padded[last] * padded[right] | `[3, 1, 5, 8]` | `0` | `[1, 3, 1, 5, 8, 1]` | `6` | `'-'` | `[[0, 0, 3, 30, 0, 0], [0, 0, 0, 15, 135, 0], [0, 0, 0, 0, 40, 48], [0, 0, 0, 0, 0, 40], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0]]` | `4` | `0` | `4` | `1` | `8` | - |
| 71 | Before line 10: dp[left][right] = max(dp[left][right], dp[left][last] + gain + dp[last][right]) | `[3, 1, 5, 8]` | `0` | `[1, 3, 1, 5, 8, 1]` | `6` | `'-'` | `[[0, 0, 3, 30, 0, 0], [0, 0, 0, 15, 135, 0], [0, 0, 0, 0, 40, 48], [0, 0, 0, 0, 0, 40], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0]]` | `4` | `0` | `4` | `1` | `24` | - |
| 72 | Before line 8: for last in range(left + 1, right): | `[3, 1, 5, 8]` | `0` | `[1, 3, 1, 5, 8, 1]` | `6` | `'-'` | `[[0, 0, 3, 30, 159, 0], [0, 0, 0, 15, 135, 0], [0, 0, 0, 0, 40, 48], [0, 0, 0, 0, 0, 40], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0]]` | `4` | `0` | `4` | `1` | `24` | - |
| 73 | Before line 9: gain = padded[left] * padded[last] * padded[right] | `[3, 1, 5, 8]` | `0` | `[1, 3, 1, 5, 8, 1]` | `6` | `'-'` | `[[0, 0, 3, 30, 159, 0], [0, 0, 0, 15, 135, 0], [0, 0, 0, 0, 40, 48], [0, 0, 0, 0, 0, 40], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0]]` | `4` | `0` | `4` | `2` | `24` | - |
| 74 | Before line 10: dp[left][right] = max(dp[left][right], dp[left][last] + gain + dp[last][right]) | `[3, 1, 5, 8]` | `0` | `[1, 3, 1, 5, 8, 1]` | `6` | `'-'` | `[[0, 0, 3, 30, 159, 0], [0, 0, 0, 15, 135, 0], [0, 0, 0, 0, 40, 48], [0, 0, 0, 0, 0, 40], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0]]` | `4` | `0` | `4` | `2` | `8` | - |
| 75 | Before line 8: for last in range(left + 1, right): | `[3, 1, 5, 8]` | `0` | `[1, 3, 1, 5, 8, 1]` | `6` | `'-'` | `[[0, 0, 3, 30, 159, 0], [0, 0, 0, 15, 135, 0], [0, 0, 0, 0, 40, 48], [0, 0, 0, 0, 0, 40], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0]]` | `4` | `0` | `4` | `2` | `8` | - |
| 76 | Before line 9: gain = padded[left] * padded[last] * padded[right] | `[3, 1, 5, 8]` | `0` | `[1, 3, 1, 5, 8, 1]` | `6` | `'-'` | `[[0, 0, 3, 30, 159, 0], [0, 0, 0, 15, 135, 0], [0, 0, 0, 0, 40, 48], [0, 0, 0, 0, 0, 40], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0]]` | `4` | `0` | `4` | `3` | `8` | - |
| 77 | Before line 10: dp[left][right] = max(dp[left][right], dp[left][last] + gain + dp[last][right]) | `[3, 1, 5, 8]` | `0` | `[1, 3, 1, 5, 8, 1]` | `6` | `'-'` | `[[0, 0, 3, 30, 159, 0], [0, 0, 0, 15, 135, 0], [0, 0, 0, 0, 40, 48], [0, 0, 0, 0, 0, 40], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0]]` | `4` | `0` | `4` | `3` | `40` | - |
| 78 | Before line 8: for last in range(left + 1, right): | `[3, 1, 5, 8]` | `0` | `[1, 3, 1, 5, 8, 1]` | `6` | `'-'` | `[[0, 0, 3, 30, 159, 0], [0, 0, 0, 15, 135, 0], [0, 0, 0, 0, 40, 48], [0, 0, 0, 0, 0, 40], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0]]` | `4` | `0` | `4` | `3` | `40` | - |
| 79 | Before line 6: for left in range(n - gap): | `[3, 1, 5, 8]` | `0` | `[1, 3, 1, 5, 8, 1]` | `6` | `'-'` | `[[0, 0, 3, 30, 159, 0], [0, 0, 0, 15, 135, 0], [0, 0, 0, 0, 40, 48], [0, 0, 0, 0, 0, 40], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0]]` | `4` | `0` | `4` | `3` | `40` | - |
| 80 | Before line 7: right = left + gap | `[3, 1, 5, 8]` | `0` | `[1, 3, 1, 5, 8, 1]` | `6` | `'-'` | `[[0, 0, 3, 30, 159, 0], [0, 0, 0, 15, 135, 0], [0, 0, 0, 0, 40, 48], [0, 0, 0, 0, 0, 40], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0]]` | `4` | `1` | `4` | `3` | `40` | - |
| 81 | Before line 8: for last in range(left + 1, right): | `[3, 1, 5, 8]` | `0` | `[1, 3, 1, 5, 8, 1]` | `6` | `'-'` | `[[0, 0, 3, 30, 159, 0], [0, 0, 0, 15, 135, 0], [0, 0, 0, 0, 40, 48], [0, 0, 0, 0, 0, 40], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0]]` | `4` | `1` | `5` | `3` | `40` | - |
| 82 | Before line 9: gain = padded[left] * padded[last] * padded[right] | `[3, 1, 5, 8]` | `0` | `[1, 3, 1, 5, 8, 1]` | `6` | `'-'` | `[[0, 0, 3, 30, 159, 0], [0, 0, 0, 15, 135, 0], [0, 0, 0, 0, 40, 48], [0, 0, 0, 0, 0, 40], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0]]` | `4` | `1` | `5` | `2` | `40` | - |
| 83 | Before line 10: dp[left][right] = max(dp[left][right], dp[left][last] + gain + dp[last][right]) | `[3, 1, 5, 8]` | `0` | `[1, 3, 1, 5, 8, 1]` | `6` | `'-'` | `[[0, 0, 3, 30, 159, 0], [0, 0, 0, 15, 135, 0], [0, 0, 0, 0, 40, 48], [0, 0, 0, 0, 0, 40], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0]]` | `4` | `1` | `5` | `2` | `3` | - |
| 84 | Before line 8: for last in range(left + 1, right): | `[3, 1, 5, 8]` | `0` | `[1, 3, 1, 5, 8, 1]` | `6` | `'-'` | `[[0, 0, 3, 30, 159, 0], [0, 0, 0, 15, 135, 51], [0, 0, 0, 0, 40, 48], [0, 0, 0, 0, 0, 40], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0]]` | `4` | `1` | `5` | `2` | `3` | - |
| 85 | Before line 9: gain = padded[left] * padded[last] * padded[right] | `[3, 1, 5, 8]` | `0` | `[1, 3, 1, 5, 8, 1]` | `6` | `'-'` | `[[0, 0, 3, 30, 159, 0], [0, 0, 0, 15, 135, 51], [0, 0, 0, 0, 40, 48], [0, 0, 0, 0, 0, 40], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0]]` | `4` | `1` | `5` | `3` | `3` | - |
| 86 | Before line 10: dp[left][right] = max(dp[left][right], dp[left][last] + gain + dp[last][right]) | `[3, 1, 5, 8]` | `0` | `[1, 3, 1, 5, 8, 1]` | `6` | `'-'` | `[[0, 0, 3, 30, 159, 0], [0, 0, 0, 15, 135, 51], [0, 0, 0, 0, 40, 48], [0, 0, 0, 0, 0, 40], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0]]` | `4` | `1` | `5` | `3` | `15` | - |
| 87 | Before line 8: for last in range(left + 1, right): | `[3, 1, 5, 8]` | `0` | `[1, 3, 1, 5, 8, 1]` | `6` | `'-'` | `[[0, 0, 3, 30, 159, 0], [0, 0, 0, 15, 135, 70], [0, 0, 0, 0, 40, 48], [0, 0, 0, 0, 0, 40], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0]]` | `4` | `1` | `5` | `3` | `15` | - |
| 88 | Before line 9: gain = padded[left] * padded[last] * padded[right] | `[3, 1, 5, 8]` | `0` | `[1, 3, 1, 5, 8, 1]` | `6` | `'-'` | `[[0, 0, 3, 30, 159, 0], [0, 0, 0, 15, 135, 70], [0, 0, 0, 0, 40, 48], [0, 0, 0, 0, 0, 40], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0]]` | `4` | `1` | `5` | `4` | `15` | - |
| 89 | Before line 10: dp[left][right] = max(dp[left][right], dp[left][last] + gain + dp[last][right]) | `[3, 1, 5, 8]` | `0` | `[1, 3, 1, 5, 8, 1]` | `6` | `'-'` | `[[0, 0, 3, 30, 159, 0], [0, 0, 0, 15, 135, 70], [0, 0, 0, 0, 40, 48], [0, 0, 0, 0, 0, 40], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0]]` | `4` | `1` | `5` | `4` | `24` | - |
| 90 | Before line 8: for last in range(left + 1, right): | `[3, 1, 5, 8]` | `0` | `[1, 3, 1, 5, 8, 1]` | `6` | `'-'` | `[[0, 0, 3, 30, 159, 0], [0, 0, 0, 15, 135, 159], [0, 0, 0, 0, 40, 48], [0, 0, 0, 0, 0, 40], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0]]` | `4` | `1` | `5` | `4` | `24` | - |
| 91 | Before line 6: for left in range(n - gap): | `[3, 1, 5, 8]` | `0` | `[1, 3, 1, 5, 8, 1]` | `6` | `'-'` | `[[0, 0, 3, 30, 159, 0], [0, 0, 0, 15, 135, 159], [0, 0, 0, 0, 40, 48], [0, 0, 0, 0, 0, 40], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0]]` | `4` | `1` | `5` | `4` | `24` | - |
| 92 | Before line 5: for gap in range(2, n): | `[3, 1, 5, 8]` | `0` | `[1, 3, 1, 5, 8, 1]` | `6` | `'-'` | `[[0, 0, 3, 30, 159, 0], [0, 0, 0, 15, 135, 159], [0, 0, 0, 0, 40, 48], [0, 0, 0, 0, 0, 40], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0]]` | `4` | `1` | `5` | `4` | `24` | - |
| 93 | Before line 6: for left in range(n - gap): | `[3, 1, 5, 8]` | `0` | `[1, 3, 1, 5, 8, 1]` | `6` | `'-'` | `[[0, 0, 3, 30, 159, 0], [0, 0, 0, 15, 135, 159], [0, 0, 0, 0, 40, 48], [0, 0, 0, 0, 0, 40], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0]]` | `5` | `1` | `5` | `4` | `24` | - |
| 94 | Before line 7: right = left + gap | `[3, 1, 5, 8]` | `0` | `[1, 3, 1, 5, 8, 1]` | `6` | `'-'` | `[[0, 0, 3, 30, 159, 0], [0, 0, 0, 15, 135, 159], [0, 0, 0, 0, 40, 48], [0, 0, 0, 0, 0, 40], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0]]` | `5` | `0` | `5` | `4` | `24` | - |
| 95 | Before line 8: for last in range(left + 1, right): | `[3, 1, 5, 8]` | `0` | `[1, 3, 1, 5, 8, 1]` | `6` | `'-'` | `[[0, 0, 3, 30, 159, 0], [0, 0, 0, 15, 135, 159], [0, 0, 0, 0, 40, 48], [0, 0, 0, 0, 0, 40], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0]]` | `5` | `0` | `5` | `4` | `24` | - |
| 96 | Before line 9: gain = padded[left] * padded[last] * padded[right] | `[3, 1, 5, 8]` | `0` | `[1, 3, 1, 5, 8, 1]` | `6` | `'-'` | `[[0, 0, 3, 30, 159, 0], [0, 0, 0, 15, 135, 159], [0, 0, 0, 0, 40, 48], [0, 0, 0, 0, 0, 40], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0]]` | `5` | `0` | `5` | `1` | `24` | - |
| 97 | Before line 10: dp[left][right] = max(dp[left][right], dp[left][last] + gain + dp[last][right]) | `[3, 1, 5, 8]` | `0` | `[1, 3, 1, 5, 8, 1]` | `6` | `'-'` | `[[0, 0, 3, 30, 159, 0], [0, 0, 0, 15, 135, 159], [0, 0, 0, 0, 40, 48], [0, 0, 0, 0, 0, 40], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0]]` | `5` | `0` | `5` | `1` | `3` | - |
| 98 | Before line 8: for last in range(left + 1, right): | `[3, 1, 5, 8]` | `0` | `[1, 3, 1, 5, 8, 1]` | `6` | `'-'` | `[[0, 0, 3, 30, 159, 162], [0, 0, 0, 15, 135, 159], [0, 0, 0, 0, 40, 48], [0, 0, 0, 0, 0, 40], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0]]` | `5` | `0` | `5` | `1` | `3` | - |
| 99 | Before line 9: gain = padded[left] * padded[last] * padded[right] | `[3, 1, 5, 8]` | `0` | `[1, 3, 1, 5, 8, 1]` | `6` | `'-'` | `[[0, 0, 3, 30, 159, 162], [0, 0, 0, 15, 135, 159], [0, 0, 0, 0, 40, 48], [0, 0, 0, 0, 0, 40], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0]]` | `5` | `0` | `5` | `2` | `3` | - |
| 100 | Before line 10: dp[left][right] = max(dp[left][right], dp[left][last] + gain + dp[last][right]) | `[3, 1, 5, 8]` | `0` | `[1, 3, 1, 5, 8, 1]` | `6` | `'-'` | `[[0, 0, 3, 30, 159, 162], [0, 0, 0, 15, 135, 159], [0, 0, 0, 0, 40, 48], [0, 0, 0, 0, 0, 40], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0]]` | `5` | `0` | `5` | `2` | `1` | - |
| 101 | Before line 8: for last in range(left + 1, right): | `[3, 1, 5, 8]` | `0` | `[1, 3, 1, 5, 8, 1]` | `6` | `'-'` | `[[0, 0, 3, 30, 159, 162], [0, 0, 0, 15, 135, 159], [0, 0, 0, 0, 40, 48], [0, 0, 0, 0, 0, 40], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0]]` | `5` | `0` | `5` | `2` | `1` | - |
| 102 | Before line 9: gain = padded[left] * padded[last] * padded[right] | `[3, 1, 5, 8]` | `0` | `[1, 3, 1, 5, 8, 1]` | `6` | `'-'` | `[[0, 0, 3, 30, 159, 162], [0, 0, 0, 15, 135, 159], [0, 0, 0, 0, 40, 48], [0, 0, 0, 0, 0, 40], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0]]` | `5` | `0` | `5` | `3` | `1` | - |
| 103 | Before line 10: dp[left][right] = max(dp[left][right], dp[left][last] + gain + dp[last][right]) | `[3, 1, 5, 8]` | `0` | `[1, 3, 1, 5, 8, 1]` | `6` | `'-'` | `[[0, 0, 3, 30, 159, 162], [0, 0, 0, 15, 135, 159], [0, 0, 0, 0, 40, 48], [0, 0, 0, 0, 0, 40], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0]]` | `5` | `0` | `5` | `3` | `5` | - |
| 104 | Before line 8: for last in range(left + 1, right): | `[3, 1, 5, 8]` | `0` | `[1, 3, 1, 5, 8, 1]` | `6` | `'-'` | `[[0, 0, 3, 30, 159, 162], [0, 0, 0, 15, 135, 159], [0, 0, 0, 0, 40, 48], [0, 0, 0, 0, 0, 40], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0]]` | `5` | `0` | `5` | `3` | `5` | - |
| 105 | Before line 9: gain = padded[left] * padded[last] * padded[right] | `[3, 1, 5, 8]` | `0` | `[1, 3, 1, 5, 8, 1]` | `6` | `'-'` | `[[0, 0, 3, 30, 159, 162], [0, 0, 0, 15, 135, 159], [0, 0, 0, 0, 40, 48], [0, 0, 0, 0, 0, 40], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0]]` | `5` | `0` | `5` | `4` | `5` | - |
| 106 | Before line 10: dp[left][right] = max(dp[left][right], dp[left][last] + gain + dp[last][right]) | `[3, 1, 5, 8]` | `0` | `[1, 3, 1, 5, 8, 1]` | `6` | `'-'` | `[[0, 0, 3, 30, 159, 162], [0, 0, 0, 15, 135, 159], [0, 0, 0, 0, 40, 48], [0, 0, 0, 0, 0, 40], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0]]` | `5` | `0` | `5` | `4` | `8` | - |
| 107 | Before line 8: for last in range(left + 1, right): | `[3, 1, 5, 8]` | `0` | `[1, 3, 1, 5, 8, 1]` | `6` | `'-'` | `[[0, 0, 3, 30, 159, 167], [0, 0, 0, 15, 135, 159], [0, 0, 0, 0, 40, 48], [0, 0, 0, 0, 0, 40], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0]]` | `5` | `0` | `5` | `4` | `8` | - |
| 108 | Before line 6: for left in range(n - gap): | `[3, 1, 5, 8]` | `0` | `[1, 3, 1, 5, 8, 1]` | `6` | `'-'` | `[[0, 0, 3, 30, 159, 167], [0, 0, 0, 15, 135, 159], [0, 0, 0, 0, 40, 48], [0, 0, 0, 0, 0, 40], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0]]` | `5` | `0` | `5` | `4` | `8` | - |
| 109 | Before line 5: for gap in range(2, n): | `[3, 1, 5, 8]` | `0` | `[1, 3, 1, 5, 8, 1]` | `6` | `'-'` | `[[0, 0, 3, 30, 159, 167], [0, 0, 0, 15, 135, 159], [0, 0, 0, 0, 40, 48], [0, 0, 0, 0, 0, 40], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0]]` | `5` | `0` | `5` | `4` | `8` | - |
| 110 | Before line 11: return dp[0][n - 1] | `[3, 1, 5, 8]` | `0` | `[1, 3, 1, 5, 8, 1]` | `6` | `'-'` | `[[0, 0, 3, 30, 159, 167], [0, 0, 0, 15, 135, 159], [0, 0, 0, 0, 40, 48], [0, 0, 0, 0, 0, 40], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0]]` | `5` | `0` | `5` | `4` | `8` | - |
| 111 | Return 167. | `[3, 1, 5, 8]` | `0` | `[1, 3, 1, 5, 8, 1]` | `6` | `'-'` | `[[0, 0, 3, 30, 159, 167], [0, 0, 0, 15, 135, 159], [0, 0, 0, 0, 40, 48], [0, 0, 0, 0, 0, 40], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0]]` | `5` | `0` | `5` | `4` | `8` | `167` |

The outer call returns `167`, matching the notebook case. Time O(n^3); auxiliary space O(n^2).

### Two balloons

Arguments: `[[1, 5]]`.

| Step | Next operation or return | `nums` | `call_depth` | `padded` | `n` | `_` | `dp` | `gap` | `left` | `right` | `last` | `gain` | Output |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 0 | Before line 2: padded = [1] + nums + [1] | `[1, 5]` | `0` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 1 | Before line 3: n = len(padded) | `[1, 5]` | `0` | `[1, 1, 5, 1]` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 2 | Before line 4: dp = [[0] * n for _ in range(n)] | `[1, 5]` | `0` | `[1, 1, 5, 1]` | `4` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 3 | Before line 4: dp = [[0] * n for _ in range(n)] | `'-'` | `1` | `'-'` | `4` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 4 | Before line 4: dp = [[0] * n for _ in range(n)] | `'-'` | `1` | `'-'` | `4` | `0` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 5 | Before line 4: dp = [[0] * n for _ in range(n)] | `'-'` | `1` | `'-'` | `4` | `1` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 6 | Before line 4: dp = [[0] * n for _ in range(n)] | `'-'` | `1` | `'-'` | `4` | `2` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 7 | Before line 4: dp = [[0] * n for _ in range(n)] | `'-'` | `1` | `'-'` | `4` | `3` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 8 | Return [[0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]]. | `'-'` | `1` | `'-'` | `4` | `3` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 9 | Before line 5: for gap in range(2, n): | `[1, 5]` | `0` | `[1, 1, 5, 1]` | `4` | `'-'` | `[[0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]]` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 10 | Before line 6: for left in range(n - gap): | `[1, 5]` | `0` | `[1, 1, 5, 1]` | `4` | `'-'` | `[[0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]]` | `2` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 11 | Before line 7: right = left + gap | `[1, 5]` | `0` | `[1, 1, 5, 1]` | `4` | `'-'` | `[[0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]]` | `2` | `0` | `'-'` | `'-'` | `'-'` | - |
| 12 | Before line 8: for last in range(left + 1, right): | `[1, 5]` | `0` | `[1, 1, 5, 1]` | `4` | `'-'` | `[[0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]]` | `2` | `0` | `2` | `'-'` | `'-'` | - |
| 13 | Before line 9: gain = padded[left] * padded[last] * padded[right] | `[1, 5]` | `0` | `[1, 1, 5, 1]` | `4` | `'-'` | `[[0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]]` | `2` | `0` | `2` | `1` | `'-'` | - |
| 14 | Before line 10: dp[left][right] = max(dp[left][right], dp[left][last] + gain + dp[last][right]) | `[1, 5]` | `0` | `[1, 1, 5, 1]` | `4` | `'-'` | `[[0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]]` | `2` | `0` | `2` | `1` | `5` | - |
| 15 | Before line 8: for last in range(left + 1, right): | `[1, 5]` | `0` | `[1, 1, 5, 1]` | `4` | `'-'` | `[[0, 0, 5, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]]` | `2` | `0` | `2` | `1` | `5` | - |
| 16 | Before line 6: for left in range(n - gap): | `[1, 5]` | `0` | `[1, 1, 5, 1]` | `4` | `'-'` | `[[0, 0, 5, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]]` | `2` | `0` | `2` | `1` | `5` | - |
| 17 | Before line 7: right = left + gap | `[1, 5]` | `0` | `[1, 1, 5, 1]` | `4` | `'-'` | `[[0, 0, 5, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]]` | `2` | `1` | `2` | `1` | `5` | - |
| 18 | Before line 8: for last in range(left + 1, right): | `[1, 5]` | `0` | `[1, 1, 5, 1]` | `4` | `'-'` | `[[0, 0, 5, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]]` | `2` | `1` | `3` | `1` | `5` | - |
| 19 | Before line 9: gain = padded[left] * padded[last] * padded[right] | `[1, 5]` | `0` | `[1, 1, 5, 1]` | `4` | `'-'` | `[[0, 0, 5, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]]` | `2` | `1` | `3` | `2` | `5` | - |
| 20 | Before line 10: dp[left][right] = max(dp[left][right], dp[left][last] + gain + dp[last][right]) | `[1, 5]` | `0` | `[1, 1, 5, 1]` | `4` | `'-'` | `[[0, 0, 5, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]]` | `2` | `1` | `3` | `2` | `5` | - |
| 21 | Before line 8: for last in range(left + 1, right): | `[1, 5]` | `0` | `[1, 1, 5, 1]` | `4` | `'-'` | `[[0, 0, 5, 0], [0, 0, 0, 5], [0, 0, 0, 0], [0, 0, 0, 0]]` | `2` | `1` | `3` | `2` | `5` | - |
| 22 | Before line 6: for left in range(n - gap): | `[1, 5]` | `0` | `[1, 1, 5, 1]` | `4` | `'-'` | `[[0, 0, 5, 0], [0, 0, 0, 5], [0, 0, 0, 0], [0, 0, 0, 0]]` | `2` | `1` | `3` | `2` | `5` | - |
| 23 | Before line 5: for gap in range(2, n): | `[1, 5]` | `0` | `[1, 1, 5, 1]` | `4` | `'-'` | `[[0, 0, 5, 0], [0, 0, 0, 5], [0, 0, 0, 0], [0, 0, 0, 0]]` | `2` | `1` | `3` | `2` | `5` | - |
| 24 | Before line 6: for left in range(n - gap): | `[1, 5]` | `0` | `[1, 1, 5, 1]` | `4` | `'-'` | `[[0, 0, 5, 0], [0, 0, 0, 5], [0, 0, 0, 0], [0, 0, 0, 0]]` | `3` | `1` | `3` | `2` | `5` | - |
| 25 | Before line 7: right = left + gap | `[1, 5]` | `0` | `[1, 1, 5, 1]` | `4` | `'-'` | `[[0, 0, 5, 0], [0, 0, 0, 5], [0, 0, 0, 0], [0, 0, 0, 0]]` | `3` | `0` | `3` | `2` | `5` | - |
| 26 | Before line 8: for last in range(left + 1, right): | `[1, 5]` | `0` | `[1, 1, 5, 1]` | `4` | `'-'` | `[[0, 0, 5, 0], [0, 0, 0, 5], [0, 0, 0, 0], [0, 0, 0, 0]]` | `3` | `0` | `3` | `2` | `5` | - |
| 27 | Before line 9: gain = padded[left] * padded[last] * padded[right] | `[1, 5]` | `0` | `[1, 1, 5, 1]` | `4` | `'-'` | `[[0, 0, 5, 0], [0, 0, 0, 5], [0, 0, 0, 0], [0, 0, 0, 0]]` | `3` | `0` | `3` | `1` | `5` | - |
| 28 | Before line 10: dp[left][right] = max(dp[left][right], dp[left][last] + gain + dp[last][right]) | `[1, 5]` | `0` | `[1, 1, 5, 1]` | `4` | `'-'` | `[[0, 0, 5, 0], [0, 0, 0, 5], [0, 0, 0, 0], [0, 0, 0, 0]]` | `3` | `0` | `3` | `1` | `1` | - |
| 29 | Before line 8: for last in range(left + 1, right): | `[1, 5]` | `0` | `[1, 1, 5, 1]` | `4` | `'-'` | `[[0, 0, 5, 6], [0, 0, 0, 5], [0, 0, 0, 0], [0, 0, 0, 0]]` | `3` | `0` | `3` | `1` | `1` | - |
| 30 | Before line 9: gain = padded[left] * padded[last] * padded[right] | `[1, 5]` | `0` | `[1, 1, 5, 1]` | `4` | `'-'` | `[[0, 0, 5, 6], [0, 0, 0, 5], [0, 0, 0, 0], [0, 0, 0, 0]]` | `3` | `0` | `3` | `2` | `1` | - |
| 31 | Before line 10: dp[left][right] = max(dp[left][right], dp[left][last] + gain + dp[last][right]) | `[1, 5]` | `0` | `[1, 1, 5, 1]` | `4` | `'-'` | `[[0, 0, 5, 6], [0, 0, 0, 5], [0, 0, 0, 0], [0, 0, 0, 0]]` | `3` | `0` | `3` | `2` | `5` | - |
| 32 | Before line 8: for last in range(left + 1, right): | `[1, 5]` | `0` | `[1, 1, 5, 1]` | `4` | `'-'` | `[[0, 0, 5, 10], [0, 0, 0, 5], [0, 0, 0, 0], [0, 0, 0, 0]]` | `3` | `0` | `3` | `2` | `5` | - |
| 33 | Before line 6: for left in range(n - gap): | `[1, 5]` | `0` | `[1, 1, 5, 1]` | `4` | `'-'` | `[[0, 0, 5, 10], [0, 0, 0, 5], [0, 0, 0, 0], [0, 0, 0, 0]]` | `3` | `0` | `3` | `2` | `5` | - |
| 34 | Before line 5: for gap in range(2, n): | `[1, 5]` | `0` | `[1, 1, 5, 1]` | `4` | `'-'` | `[[0, 0, 5, 10], [0, 0, 0, 5], [0, 0, 0, 0], [0, 0, 0, 0]]` | `3` | `0` | `3` | `2` | `5` | - |
| 35 | Before line 11: return dp[0][n - 1] | `[1, 5]` | `0` | `[1, 1, 5, 1]` | `4` | `'-'` | `[[0, 0, 5, 10], [0, 0, 0, 5], [0, 0, 0, 0], [0, 0, 0, 0]]` | `3` | `0` | `3` | `2` | `5` | - |
| 36 | Return 10. | `[1, 5]` | `0` | `[1, 1, 5, 1]` | `4` | `'-'` | `[[0, 0, 5, 10], [0, 0, 0, 5], [0, 0, 0, 0], [0, 0, 0, 0]]` | `3` | `0` | `3` | `2` | `5` | `10` |

The outer call returns `10`, matching the notebook case. Time O(n^3); auxiliary space O(n^2).

### Mental model

- When gap g is processed, dp[left][right] is final for every interval shorter than g.
- Choose the last action inside an interval when the first action would couple the two sides.
- Fill intervals by length so each split reads only finished shorter intervals.
