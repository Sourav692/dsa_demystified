# Partition Labels: execution traces

[Notebook](partition_labels.ipynb) | [Walkthrough](partition_labels.html)

Snapshots record state immediately before the named Python line executes. Return rows record the value returned by that call. Call depth distinguishes nested calls.

```text
s: ababcbacadefegdehijhklij
parts: ababcbaca | defegde | hijhklij
lengths: 9, 7, 8
```

## Test each possible boundary

Choose the earliest boundary whose part letters do not occur in the remaining suffix.

```python
def partition_labels_sets(s: str) -> list[int]:
    result = []
    start = 0
    while start < len(s):
        for end in range(start, len(s)):
            if set(s[start:end + 1]).isdisjoint(s[end + 1:]):
                result.append(end - start + 1)
                start = end + 1
                break
    return result
```

| Line / code | What it does |
|---|---|
| 1: `def partition_labels_sets(s: str) -> list[int]:` | Define the function or nested helper with its named inputs. |
| 2: `result = []` | Update result as shown. The trace records the values before this update. |
| 3: `start = 0` | Update start as shown. The trace records the values before this update. |
| 4: `while start < len(s):` | Advance through the states selected by this loop. |
| 5: `for end in range(start, len(s)):` | Advance through the states selected by this loop. |
| 6: `if set(s[start:end + 1]).isdisjoint(s[end + 1:]):` | Choose the branch using the displayed condition. |
| 7: `result.append(end - start + 1)` | Update result.append(end - start + 1) as shown. The trace records the values before this update. |
| 8: `start = end + 1` | Update start as shown. The trace records the values before this update. |
| 9: `break` | Update break as shown. The trace records the values before this update. |
| 10: `return result` | Return the computed value to this call's caller. |

### Three parts

Arguments: `['ababcbacadefegdehijhklij']`.

| Step | Next operation or return | `s` | `call_depth` | `result` | `start` | `end` | Output |
|---|---|---|---|---|---|---|---|
| 0 | Before line 2: result = [] | `'ababcbacadefegdehijhklij'` | `0` | `'-'` | `'-'` | `'-'` | - |
| 1 | Before line 3: start = 0 | `'ababcbacadefegdehijhklij'` | `0` | `[]` | `'-'` | `'-'` | - |
| 2 | Before line 4: while start < len(s): | `'ababcbacadefegdehijhklij'` | `0` | `[]` | `0` | `'-'` | - |
| 3 | Before line 5: for end in range(start, len(s)): | `'ababcbacadefegdehijhklij'` | `0` | `[]` | `0` | `'-'` | - |
| 4 | Before line 6: if set(s[start:end + 1]).isdisjoint(s[end + 1:]): | `'ababcbacadefegdehijhklij'` | `0` | `[]` | `0` | `0` | - |
| 5 | Before line 5: for end in range(start, len(s)): | `'ababcbacadefegdehijhklij'` | `0` | `[]` | `0` | `0` | - |
| 6 | Before line 6: if set(s[start:end + 1]).isdisjoint(s[end + 1:]): | `'ababcbacadefegdehijhklij'` | `0` | `[]` | `0` | `1` | - |
| 7 | Before line 5: for end in range(start, len(s)): | `'ababcbacadefegdehijhklij'` | `0` | `[]` | `0` | `1` | - |
| 8 | Before line 6: if set(s[start:end + 1]).isdisjoint(s[end + 1:]): | `'ababcbacadefegdehijhklij'` | `0` | `[]` | `0` | `2` | - |
| 9 | Before line 5: for end in range(start, len(s)): | `'ababcbacadefegdehijhklij'` | `0` | `[]` | `0` | `2` | - |
| 10 | Before line 6: if set(s[start:end + 1]).isdisjoint(s[end + 1:]): | `'ababcbacadefegdehijhklij'` | `0` | `[]` | `0` | `3` | - |
| 11 | Before line 5: for end in range(start, len(s)): | `'ababcbacadefegdehijhklij'` | `0` | `[]` | `0` | `3` | - |
| 12 | Before line 6: if set(s[start:end + 1]).isdisjoint(s[end + 1:]): | `'ababcbacadefegdehijhklij'` | `0` | `[]` | `0` | `4` | - |
| 13 | Before line 5: for end in range(start, len(s)): | `'ababcbacadefegdehijhklij'` | `0` | `[]` | `0` | `4` | - |
| 14 | Before line 6: if set(s[start:end + 1]).isdisjoint(s[end + 1:]): | `'ababcbacadefegdehijhklij'` | `0` | `[]` | `0` | `5` | - |
| 15 | Before line 5: for end in range(start, len(s)): | `'ababcbacadefegdehijhklij'` | `0` | `[]` | `0` | `5` | - |
| 16 | Before line 6: if set(s[start:end + 1]).isdisjoint(s[end + 1:]): | `'ababcbacadefegdehijhklij'` | `0` | `[]` | `0` | `6` | - |
| 17 | Before line 5: for end in range(start, len(s)): | `'ababcbacadefegdehijhklij'` | `0` | `[]` | `0` | `6` | - |
| 18 | Before line 6: if set(s[start:end + 1]).isdisjoint(s[end + 1:]): | `'ababcbacadefegdehijhklij'` | `0` | `[]` | `0` | `7` | - |
| 19 | Before line 5: for end in range(start, len(s)): | `'ababcbacadefegdehijhklij'` | `0` | `[]` | `0` | `7` | - |
| 20 | Before line 6: if set(s[start:end + 1]).isdisjoint(s[end + 1:]): | `'ababcbacadefegdehijhklij'` | `0` | `[]` | `0` | `8` | - |
| 21 | Before line 7: result.append(end - start + 1) | `'ababcbacadefegdehijhklij'` | `0` | `[]` | `0` | `8` | - |
| 22 | Before line 8: start = end + 1 | `'ababcbacadefegdehijhklij'` | `0` | `[9]` | `0` | `8` | - |
| 23 | Before line 9: break | `'ababcbacadefegdehijhklij'` | `0` | `[9]` | `9` | `8` | - |
| 24 | Before line 4: while start < len(s): | `'ababcbacadefegdehijhklij'` | `0` | `[9]` | `9` | `8` | - |
| 25 | Before line 5: for end in range(start, len(s)): | `'ababcbacadefegdehijhklij'` | `0` | `[9]` | `9` | `8` | - |
| 26 | Before line 6: if set(s[start:end + 1]).isdisjoint(s[end + 1:]): | `'ababcbacadefegdehijhklij'` | `0` | `[9]` | `9` | `9` | - |
| 27 | Before line 5: for end in range(start, len(s)): | `'ababcbacadefegdehijhklij'` | `0` | `[9]` | `9` | `9` | - |
| 28 | Before line 6: if set(s[start:end + 1]).isdisjoint(s[end + 1:]): | `'ababcbacadefegdehijhklij'` | `0` | `[9]` | `9` | `10` | - |
| 29 | Before line 5: for end in range(start, len(s)): | `'ababcbacadefegdehijhklij'` | `0` | `[9]` | `9` | `10` | - |
| 30 | Before line 6: if set(s[start:end + 1]).isdisjoint(s[end + 1:]): | `'ababcbacadefegdehijhklij'` | `0` | `[9]` | `9` | `11` | - |
| 31 | Before line 5: for end in range(start, len(s)): | `'ababcbacadefegdehijhklij'` | `0` | `[9]` | `9` | `11` | - |
| 32 | Before line 6: if set(s[start:end + 1]).isdisjoint(s[end + 1:]): | `'ababcbacadefegdehijhklij'` | `0` | `[9]` | `9` | `12` | - |
| 33 | Before line 5: for end in range(start, len(s)): | `'ababcbacadefegdehijhklij'` | `0` | `[9]` | `9` | `12` | - |
| 34 | Before line 6: if set(s[start:end + 1]).isdisjoint(s[end + 1:]): | `'ababcbacadefegdehijhklij'` | `0` | `[9]` | `9` | `13` | - |
| 35 | Before line 5: for end in range(start, len(s)): | `'ababcbacadefegdehijhklij'` | `0` | `[9]` | `9` | `13` | - |
| 36 | Before line 6: if set(s[start:end + 1]).isdisjoint(s[end + 1:]): | `'ababcbacadefegdehijhklij'` | `0` | `[9]` | `9` | `14` | - |
| 37 | Before line 5: for end in range(start, len(s)): | `'ababcbacadefegdehijhklij'` | `0` | `[9]` | `9` | `14` | - |
| 38 | Before line 6: if set(s[start:end + 1]).isdisjoint(s[end + 1:]): | `'ababcbacadefegdehijhklij'` | `0` | `[9]` | `9` | `15` | - |
| 39 | Before line 7: result.append(end - start + 1) | `'ababcbacadefegdehijhklij'` | `0` | `[9]` | `9` | `15` | - |
| 40 | Before line 8: start = end + 1 | `'ababcbacadefegdehijhklij'` | `0` | `[9, 7]` | `9` | `15` | - |
| 41 | Before line 9: break | `'ababcbacadefegdehijhklij'` | `0` | `[9, 7]` | `16` | `15` | - |
| 42 | Before line 4: while start < len(s): | `'ababcbacadefegdehijhklij'` | `0` | `[9, 7]` | `16` | `15` | - |
| 43 | Before line 5: for end in range(start, len(s)): | `'ababcbacadefegdehijhklij'` | `0` | `[9, 7]` | `16` | `15` | - |
| 44 | Before line 6: if set(s[start:end + 1]).isdisjoint(s[end + 1:]): | `'ababcbacadefegdehijhklij'` | `0` | `[9, 7]` | `16` | `16` | - |
| 45 | Before line 5: for end in range(start, len(s)): | `'ababcbacadefegdehijhklij'` | `0` | `[9, 7]` | `16` | `16` | - |
| 46 | Before line 6: if set(s[start:end + 1]).isdisjoint(s[end + 1:]): | `'ababcbacadefegdehijhklij'` | `0` | `[9, 7]` | `16` | `17` | - |
| 47 | Before line 5: for end in range(start, len(s)): | `'ababcbacadefegdehijhklij'` | `0` | `[9, 7]` | `16` | `17` | - |
| 48 | Before line 6: if set(s[start:end + 1]).isdisjoint(s[end + 1:]): | `'ababcbacadefegdehijhklij'` | `0` | `[9, 7]` | `16` | `18` | - |
| 49 | Before line 5: for end in range(start, len(s)): | `'ababcbacadefegdehijhklij'` | `0` | `[9, 7]` | `16` | `18` | - |
| 50 | Before line 6: if set(s[start:end + 1]).isdisjoint(s[end + 1:]): | `'ababcbacadefegdehijhklij'` | `0` | `[9, 7]` | `16` | `19` | - |
| 51 | Before line 5: for end in range(start, len(s)): | `'ababcbacadefegdehijhklij'` | `0` | `[9, 7]` | `16` | `19` | - |
| 52 | Before line 6: if set(s[start:end + 1]).isdisjoint(s[end + 1:]): | `'ababcbacadefegdehijhklij'` | `0` | `[9, 7]` | `16` | `20` | - |
| 53 | Before line 5: for end in range(start, len(s)): | `'ababcbacadefegdehijhklij'` | `0` | `[9, 7]` | `16` | `20` | - |
| 54 | Before line 6: if set(s[start:end + 1]).isdisjoint(s[end + 1:]): | `'ababcbacadefegdehijhklij'` | `0` | `[9, 7]` | `16` | `21` | - |
| 55 | Before line 5: for end in range(start, len(s)): | `'ababcbacadefegdehijhklij'` | `0` | `[9, 7]` | `16` | `21` | - |
| 56 | Before line 6: if set(s[start:end + 1]).isdisjoint(s[end + 1:]): | `'ababcbacadefegdehijhklij'` | `0` | `[9, 7]` | `16` | `22` | - |
| 57 | Before line 5: for end in range(start, len(s)): | `'ababcbacadefegdehijhklij'` | `0` | `[9, 7]` | `16` | `22` | - |
| 58 | Before line 6: if set(s[start:end + 1]).isdisjoint(s[end + 1:]): | `'ababcbacadefegdehijhklij'` | `0` | `[9, 7]` | `16` | `23` | - |
| 59 | Before line 7: result.append(end - start + 1) | `'ababcbacadefegdehijhklij'` | `0` | `[9, 7]` | `16` | `23` | - |
| 60 | Before line 8: start = end + 1 | `'ababcbacadefegdehijhklij'` | `0` | `[9, 7, 8]` | `16` | `23` | - |
| 61 | Before line 9: break | `'ababcbacadefegdehijhklij'` | `0` | `[9, 7, 8]` | `24` | `23` | - |
| 62 | Before line 4: while start < len(s): | `'ababcbacadefegdehijhklij'` | `0` | `[9, 7, 8]` | `24` | `23` | - |
| 63 | Before line 10: return result | `'ababcbacadefegdehijhklij'` | `0` | `[9, 7, 8]` | `24` | `23` | - |
| 64 | Return [9, 7, 8]. | `'ababcbacadefegdehijhklij'` | `0` | `[9, 7, 8]` | `24` | `23` | `[9, 7, 8]` |

The outer call returns `[9, 7, 8]`, matching the notebook case. Time O(n²) worst case; O(n) auxiliary space for temporary slices and sets, plus output.

### One connected part

Arguments: `['eccbbbbdec']`.

| Step | Next operation or return | `s` | `call_depth` | `result` | `start` | `end` | Output |
|---|---|---|---|---|---|---|---|
| 0 | Before line 2: result = [] | `'eccbbbbdec'` | `0` | `'-'` | `'-'` | `'-'` | - |
| 1 | Before line 3: start = 0 | `'eccbbbbdec'` | `0` | `[]` | `'-'` | `'-'` | - |
| 2 | Before line 4: while start < len(s): | `'eccbbbbdec'` | `0` | `[]` | `0` | `'-'` | - |
| 3 | Before line 5: for end in range(start, len(s)): | `'eccbbbbdec'` | `0` | `[]` | `0` | `'-'` | - |
| 4 | Before line 6: if set(s[start:end + 1]).isdisjoint(s[end + 1:]): | `'eccbbbbdec'` | `0` | `[]` | `0` | `0` | - |
| 5 | Before line 5: for end in range(start, len(s)): | `'eccbbbbdec'` | `0` | `[]` | `0` | `0` | - |
| 6 | Before line 6: if set(s[start:end + 1]).isdisjoint(s[end + 1:]): | `'eccbbbbdec'` | `0` | `[]` | `0` | `1` | - |
| 7 | Before line 5: for end in range(start, len(s)): | `'eccbbbbdec'` | `0` | `[]` | `0` | `1` | - |
| 8 | Before line 6: if set(s[start:end + 1]).isdisjoint(s[end + 1:]): | `'eccbbbbdec'` | `0` | `[]` | `0` | `2` | - |
| 9 | Before line 5: for end in range(start, len(s)): | `'eccbbbbdec'` | `0` | `[]` | `0` | `2` | - |
| 10 | Before line 6: if set(s[start:end + 1]).isdisjoint(s[end + 1:]): | `'eccbbbbdec'` | `0` | `[]` | `0` | `3` | - |
| 11 | Before line 5: for end in range(start, len(s)): | `'eccbbbbdec'` | `0` | `[]` | `0` | `3` | - |
| 12 | Before line 6: if set(s[start:end + 1]).isdisjoint(s[end + 1:]): | `'eccbbbbdec'` | `0` | `[]` | `0` | `4` | - |
| 13 | Before line 5: for end in range(start, len(s)): | `'eccbbbbdec'` | `0` | `[]` | `0` | `4` | - |
| 14 | Before line 6: if set(s[start:end + 1]).isdisjoint(s[end + 1:]): | `'eccbbbbdec'` | `0` | `[]` | `0` | `5` | - |
| 15 | Before line 5: for end in range(start, len(s)): | `'eccbbbbdec'` | `0` | `[]` | `0` | `5` | - |
| 16 | Before line 6: if set(s[start:end + 1]).isdisjoint(s[end + 1:]): | `'eccbbbbdec'` | `0` | `[]` | `0` | `6` | - |
| 17 | Before line 5: for end in range(start, len(s)): | `'eccbbbbdec'` | `0` | `[]` | `0` | `6` | - |
| 18 | Before line 6: if set(s[start:end + 1]).isdisjoint(s[end + 1:]): | `'eccbbbbdec'` | `0` | `[]` | `0` | `7` | - |
| 19 | Before line 5: for end in range(start, len(s)): | `'eccbbbbdec'` | `0` | `[]` | `0` | `7` | - |
| 20 | Before line 6: if set(s[start:end + 1]).isdisjoint(s[end + 1:]): | `'eccbbbbdec'` | `0` | `[]` | `0` | `8` | - |
| 21 | Before line 5: for end in range(start, len(s)): | `'eccbbbbdec'` | `0` | `[]` | `0` | `8` | - |
| 22 | Before line 6: if set(s[start:end + 1]).isdisjoint(s[end + 1:]): | `'eccbbbbdec'` | `0` | `[]` | `0` | `9` | - |
| 23 | Before line 7: result.append(end - start + 1) | `'eccbbbbdec'` | `0` | `[]` | `0` | `9` | - |
| 24 | Before line 8: start = end + 1 | `'eccbbbbdec'` | `0` | `[10]` | `0` | `9` | - |
| 25 | Before line 9: break | `'eccbbbbdec'` | `0` | `[10]` | `10` | `9` | - |
| 26 | Before line 4: while start < len(s): | `'eccbbbbdec'` | `0` | `[10]` | `10` | `9` | - |
| 27 | Before line 10: return result | `'eccbbbbdec'` | `0` | `[10]` | `10` | `9` | - |
| 28 | Return [10]. | `'eccbbbbdec'` | `0` | `[10]` | `10` | `9` | `[10]` |

The outer call returns `[10]`, matching the notebook case. Time O(n²) worst case; O(n) auxiliary space for temporary slices and sets, plus output.

### Mental model

- Every completed part has no letter in any later part.
- A partition cannot end before the last occurrence of any letter it contains.
- Lengths are measured from the current start, not from the beginning of the string.

## Track the last required index

Extend the current boundary to include the last occurrence of every letter seen.

```python
def partition_labels_last(s: str) -> list[int]:
    last = {letter: i for i, letter in enumerate(s)}
    result = []
    start = 0
    end = 0
    for i, letter in enumerate(s):
        end = max(end, last[letter])
        if i == end:
            result.append(i - start + 1)
            start = i + 1
    return result
```

| Line / code | What it does |
|---|---|
| 1: `def partition_labels_last(s: str) -> list[int]:` | Define the function or nested helper with its named inputs. |
| 2: `last = {letter: i for i, letter in enumerate(s)}` | Update last as shown. The trace records the values before this update. |
| 3: `result = []` | Update result as shown. The trace records the values before this update. |
| 4: `start = 0` | Update start as shown. The trace records the values before this update. |
| 5: `end = 0` | Update end as shown. The trace records the values before this update. |
| 6: `for i, letter in enumerate(s):` | Advance through the states selected by this loop. |
| 7: `end = max(end, last[letter])` | Update end as shown. The trace records the values before this update. |
| 8: `if i == end:` | Choose the branch using the displayed condition. |
| 9: `result.append(i - start + 1)` | Update result.append(i - start + 1) as shown. The trace records the values before this update. |
| 10: `start = i + 1` | Update start as shown. The trace records the values before this update. |
| 11: `return result` | Return the computed value to this call's caller. |

### Three parts

Arguments: `['ababcbacadefegdehijhklij']`.

| Step | Next operation or return | `s` | `call_depth` | `i` | `letter` | `last` | `result` | `start` | `end` | Output |
|---|---|---|---|---|---|---|---|---|---|---|
| 0 | Before line 2: last = {letter: i for i, letter in enumerate(s)} | `'ababcbacadefegdehijhklij'` | `0` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 1 | Before line 2: last = {letter: i for i, letter in enumerate(s)} | `'-'` | `1` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 2 | Before line 2: last = {letter: i for i, letter in enumerate(s)} | `'-'` | `1` | `0` | `'a'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 3 | Before line 2: last = {letter: i for i, letter in enumerate(s)} | `'-'` | `1` | `1` | `'b'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 4 | Before line 2: last = {letter: i for i, letter in enumerate(s)} | `'-'` | `1` | `2` | `'a'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 5 | Before line 2: last = {letter: i for i, letter in enumerate(s)} | `'-'` | `1` | `3` | `'b'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 6 | Before line 2: last = {letter: i for i, letter in enumerate(s)} | `'-'` | `1` | `4` | `'c'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 7 | Before line 2: last = {letter: i for i, letter in enumerate(s)} | `'-'` | `1` | `5` | `'b'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 8 | Before line 2: last = {letter: i for i, letter in enumerate(s)} | `'-'` | `1` | `6` | `'a'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 9 | Before line 2: last = {letter: i for i, letter in enumerate(s)} | `'-'` | `1` | `7` | `'c'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 10 | Before line 2: last = {letter: i for i, letter in enumerate(s)} | `'-'` | `1` | `8` | `'a'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 11 | Before line 2: last = {letter: i for i, letter in enumerate(s)} | `'-'` | `1` | `9` | `'d'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 12 | Before line 2: last = {letter: i for i, letter in enumerate(s)} | `'-'` | `1` | `10` | `'e'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 13 | Before line 2: last = {letter: i for i, letter in enumerate(s)} | `'-'` | `1` | `11` | `'f'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 14 | Before line 2: last = {letter: i for i, letter in enumerate(s)} | `'-'` | `1` | `12` | `'e'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 15 | Before line 2: last = {letter: i for i, letter in enumerate(s)} | `'-'` | `1` | `13` | `'g'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 16 | Before line 2: last = {letter: i for i, letter in enumerate(s)} | `'-'` | `1` | `14` | `'d'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 17 | Before line 2: last = {letter: i for i, letter in enumerate(s)} | `'-'` | `1` | `15` | `'e'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 18 | Before line 2: last = {letter: i for i, letter in enumerate(s)} | `'-'` | `1` | `16` | `'h'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 19 | Before line 2: last = {letter: i for i, letter in enumerate(s)} | `'-'` | `1` | `17` | `'i'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 20 | Before line 2: last = {letter: i for i, letter in enumerate(s)} | `'-'` | `1` | `18` | `'j'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 21 | Before line 2: last = {letter: i for i, letter in enumerate(s)} | `'-'` | `1` | `19` | `'h'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 22 | Before line 2: last = {letter: i for i, letter in enumerate(s)} | `'-'` | `1` | `20` | `'k'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 23 | Before line 2: last = {letter: i for i, letter in enumerate(s)} | `'-'` | `1` | `21` | `'l'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 24 | Before line 2: last = {letter: i for i, letter in enumerate(s)} | `'-'` | `1` | `22` | `'i'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 25 | Before line 2: last = {letter: i for i, letter in enumerate(s)} | `'-'` | `1` | `23` | `'j'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 26 | Return {'a': 8, 'b': 5, 'c': 7, 'd': 14, 'e': 15, 'f': 11, 'g': 13, 'h': 19, 'i': 22, 'j': 23, 'k': 20, 'l': 21}. | `'-'` | `1` | `23` | `'j'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 27 | Before line 3: result = [] | `'ababcbacadefegdehijhklij'` | `0` | `'-'` | `'-'` | `{'a': 8, 'b': 5, 'c': 7, 'd': 14, 'e': 15, 'f': 11, 'g': 13, 'h': 19, 'i': 22, 'j': 23, 'k': 20, 'l': 21}` | `'-'` | `'-'` | `'-'` | - |
| 28 | Before line 4: start = 0 | `'ababcbacadefegdehijhklij'` | `0` | `'-'` | `'-'` | `{'a': 8, 'b': 5, 'c': 7, 'd': 14, 'e': 15, 'f': 11, 'g': 13, 'h': 19, 'i': 22, 'j': 23, 'k': 20, 'l': 21}` | `[]` | `'-'` | `'-'` | - |
| 29 | Before line 5: end = 0 | `'ababcbacadefegdehijhklij'` | `0` | `'-'` | `'-'` | `{'a': 8, 'b': 5, 'c': 7, 'd': 14, 'e': 15, 'f': 11, 'g': 13, 'h': 19, 'i': 22, 'j': 23, 'k': 20, 'l': 21}` | `[]` | `0` | `'-'` | - |
| 30 | Before line 6: for i, letter in enumerate(s): | `'ababcbacadefegdehijhklij'` | `0` | `'-'` | `'-'` | `{'a': 8, 'b': 5, 'c': 7, 'd': 14, 'e': 15, 'f': 11, 'g': 13, 'h': 19, 'i': 22, 'j': 23, 'k': 20, 'l': 21}` | `[]` | `0` | `0` | - |
| 31 | Before line 7: end = max(end, last[letter]) | `'ababcbacadefegdehijhklij'` | `0` | `0` | `'a'` | `{'a': 8, 'b': 5, 'c': 7, 'd': 14, 'e': 15, 'f': 11, 'g': 13, 'h': 19, 'i': 22, 'j': 23, 'k': 20, 'l': 21}` | `[]` | `0` | `0` | - |
| 32 | Before line 8: if i == end: | `'ababcbacadefegdehijhklij'` | `0` | `0` | `'a'` | `{'a': 8, 'b': 5, 'c': 7, 'd': 14, 'e': 15, 'f': 11, 'g': 13, 'h': 19, 'i': 22, 'j': 23, 'k': 20, 'l': 21}` | `[]` | `0` | `8` | - |
| 33 | Before line 6: for i, letter in enumerate(s): | `'ababcbacadefegdehijhklij'` | `0` | `0` | `'a'` | `{'a': 8, 'b': 5, 'c': 7, 'd': 14, 'e': 15, 'f': 11, 'g': 13, 'h': 19, 'i': 22, 'j': 23, 'k': 20, 'l': 21}` | `[]` | `0` | `8` | - |
| 34 | Before line 7: end = max(end, last[letter]) | `'ababcbacadefegdehijhklij'` | `0` | `1` | `'b'` | `{'a': 8, 'b': 5, 'c': 7, 'd': 14, 'e': 15, 'f': 11, 'g': 13, 'h': 19, 'i': 22, 'j': 23, 'k': 20, 'l': 21}` | `[]` | `0` | `8` | - |
| 35 | Before line 8: if i == end: | `'ababcbacadefegdehijhklij'` | `0` | `1` | `'b'` | `{'a': 8, 'b': 5, 'c': 7, 'd': 14, 'e': 15, 'f': 11, 'g': 13, 'h': 19, 'i': 22, 'j': 23, 'k': 20, 'l': 21}` | `[]` | `0` | `8` | - |
| 36 | Before line 6: for i, letter in enumerate(s): | `'ababcbacadefegdehijhklij'` | `0` | `1` | `'b'` | `{'a': 8, 'b': 5, 'c': 7, 'd': 14, 'e': 15, 'f': 11, 'g': 13, 'h': 19, 'i': 22, 'j': 23, 'k': 20, 'l': 21}` | `[]` | `0` | `8` | - |
| 37 | Before line 7: end = max(end, last[letter]) | `'ababcbacadefegdehijhklij'` | `0` | `2` | `'a'` | `{'a': 8, 'b': 5, 'c': 7, 'd': 14, 'e': 15, 'f': 11, 'g': 13, 'h': 19, 'i': 22, 'j': 23, 'k': 20, 'l': 21}` | `[]` | `0` | `8` | - |
| 38 | Before line 8: if i == end: | `'ababcbacadefegdehijhklij'` | `0` | `2` | `'a'` | `{'a': 8, 'b': 5, 'c': 7, 'd': 14, 'e': 15, 'f': 11, 'g': 13, 'h': 19, 'i': 22, 'j': 23, 'k': 20, 'l': 21}` | `[]` | `0` | `8` | - |
| 39 | Before line 6: for i, letter in enumerate(s): | `'ababcbacadefegdehijhklij'` | `0` | `2` | `'a'` | `{'a': 8, 'b': 5, 'c': 7, 'd': 14, 'e': 15, 'f': 11, 'g': 13, 'h': 19, 'i': 22, 'j': 23, 'k': 20, 'l': 21}` | `[]` | `0` | `8` | - |
| 40 | Before line 7: end = max(end, last[letter]) | `'ababcbacadefegdehijhklij'` | `0` | `3` | `'b'` | `{'a': 8, 'b': 5, 'c': 7, 'd': 14, 'e': 15, 'f': 11, 'g': 13, 'h': 19, 'i': 22, 'j': 23, 'k': 20, 'l': 21}` | `[]` | `0` | `8` | - |
| 41 | Before line 8: if i == end: | `'ababcbacadefegdehijhklij'` | `0` | `3` | `'b'` | `{'a': 8, 'b': 5, 'c': 7, 'd': 14, 'e': 15, 'f': 11, 'g': 13, 'h': 19, 'i': 22, 'j': 23, 'k': 20, 'l': 21}` | `[]` | `0` | `8` | - |
| 42 | Before line 6: for i, letter in enumerate(s): | `'ababcbacadefegdehijhklij'` | `0` | `3` | `'b'` | `{'a': 8, 'b': 5, 'c': 7, 'd': 14, 'e': 15, 'f': 11, 'g': 13, 'h': 19, 'i': 22, 'j': 23, 'k': 20, 'l': 21}` | `[]` | `0` | `8` | - |
| 43 | Before line 7: end = max(end, last[letter]) | `'ababcbacadefegdehijhklij'` | `0` | `4` | `'c'` | `{'a': 8, 'b': 5, 'c': 7, 'd': 14, 'e': 15, 'f': 11, 'g': 13, 'h': 19, 'i': 22, 'j': 23, 'k': 20, 'l': 21}` | `[]` | `0` | `8` | - |
| 44 | Before line 8: if i == end: | `'ababcbacadefegdehijhklij'` | `0` | `4` | `'c'` | `{'a': 8, 'b': 5, 'c': 7, 'd': 14, 'e': 15, 'f': 11, 'g': 13, 'h': 19, 'i': 22, 'j': 23, 'k': 20, 'l': 21}` | `[]` | `0` | `8` | - |
| 45 | Before line 6: for i, letter in enumerate(s): | `'ababcbacadefegdehijhklij'` | `0` | `4` | `'c'` | `{'a': 8, 'b': 5, 'c': 7, 'd': 14, 'e': 15, 'f': 11, 'g': 13, 'h': 19, 'i': 22, 'j': 23, 'k': 20, 'l': 21}` | `[]` | `0` | `8` | - |
| 46 | Before line 7: end = max(end, last[letter]) | `'ababcbacadefegdehijhklij'` | `0` | `5` | `'b'` | `{'a': 8, 'b': 5, 'c': 7, 'd': 14, 'e': 15, 'f': 11, 'g': 13, 'h': 19, 'i': 22, 'j': 23, 'k': 20, 'l': 21}` | `[]` | `0` | `8` | - |
| 47 | Before line 8: if i == end: | `'ababcbacadefegdehijhklij'` | `0` | `5` | `'b'` | `{'a': 8, 'b': 5, 'c': 7, 'd': 14, 'e': 15, 'f': 11, 'g': 13, 'h': 19, 'i': 22, 'j': 23, 'k': 20, 'l': 21}` | `[]` | `0` | `8` | - |
| 48 | Before line 6: for i, letter in enumerate(s): | `'ababcbacadefegdehijhklij'` | `0` | `5` | `'b'` | `{'a': 8, 'b': 5, 'c': 7, 'd': 14, 'e': 15, 'f': 11, 'g': 13, 'h': 19, 'i': 22, 'j': 23, 'k': 20, 'l': 21}` | `[]` | `0` | `8` | - |
| 49 | Before line 7: end = max(end, last[letter]) | `'ababcbacadefegdehijhklij'` | `0` | `6` | `'a'` | `{'a': 8, 'b': 5, 'c': 7, 'd': 14, 'e': 15, 'f': 11, 'g': 13, 'h': 19, 'i': 22, 'j': 23, 'k': 20, 'l': 21}` | `[]` | `0` | `8` | - |
| 50 | Before line 8: if i == end: | `'ababcbacadefegdehijhklij'` | `0` | `6` | `'a'` | `{'a': 8, 'b': 5, 'c': 7, 'd': 14, 'e': 15, 'f': 11, 'g': 13, 'h': 19, 'i': 22, 'j': 23, 'k': 20, 'l': 21}` | `[]` | `0` | `8` | - |
| 51 | Before line 6: for i, letter in enumerate(s): | `'ababcbacadefegdehijhklij'` | `0` | `6` | `'a'` | `{'a': 8, 'b': 5, 'c': 7, 'd': 14, 'e': 15, 'f': 11, 'g': 13, 'h': 19, 'i': 22, 'j': 23, 'k': 20, 'l': 21}` | `[]` | `0` | `8` | - |
| 52 | Before line 7: end = max(end, last[letter]) | `'ababcbacadefegdehijhklij'` | `0` | `7` | `'c'` | `{'a': 8, 'b': 5, 'c': 7, 'd': 14, 'e': 15, 'f': 11, 'g': 13, 'h': 19, 'i': 22, 'j': 23, 'k': 20, 'l': 21}` | `[]` | `0` | `8` | - |
| 53 | Before line 8: if i == end: | `'ababcbacadefegdehijhklij'` | `0` | `7` | `'c'` | `{'a': 8, 'b': 5, 'c': 7, 'd': 14, 'e': 15, 'f': 11, 'g': 13, 'h': 19, 'i': 22, 'j': 23, 'k': 20, 'l': 21}` | `[]` | `0` | `8` | - |
| 54 | Before line 6: for i, letter in enumerate(s): | `'ababcbacadefegdehijhklij'` | `0` | `7` | `'c'` | `{'a': 8, 'b': 5, 'c': 7, 'd': 14, 'e': 15, 'f': 11, 'g': 13, 'h': 19, 'i': 22, 'j': 23, 'k': 20, 'l': 21}` | `[]` | `0` | `8` | - |
| 55 | Before line 7: end = max(end, last[letter]) | `'ababcbacadefegdehijhklij'` | `0` | `8` | `'a'` | `{'a': 8, 'b': 5, 'c': 7, 'd': 14, 'e': 15, 'f': 11, 'g': 13, 'h': 19, 'i': 22, 'j': 23, 'k': 20, 'l': 21}` | `[]` | `0` | `8` | - |
| 56 | Before line 8: if i == end: | `'ababcbacadefegdehijhklij'` | `0` | `8` | `'a'` | `{'a': 8, 'b': 5, 'c': 7, 'd': 14, 'e': 15, 'f': 11, 'g': 13, 'h': 19, 'i': 22, 'j': 23, 'k': 20, 'l': 21}` | `[]` | `0` | `8` | - |
| 57 | Before line 9: result.append(i - start + 1) | `'ababcbacadefegdehijhklij'` | `0` | `8` | `'a'` | `{'a': 8, 'b': 5, 'c': 7, 'd': 14, 'e': 15, 'f': 11, 'g': 13, 'h': 19, 'i': 22, 'j': 23, 'k': 20, 'l': 21}` | `[]` | `0` | `8` | - |
| 58 | Before line 10: start = i + 1 | `'ababcbacadefegdehijhklij'` | `0` | `8` | `'a'` | `{'a': 8, 'b': 5, 'c': 7, 'd': 14, 'e': 15, 'f': 11, 'g': 13, 'h': 19, 'i': 22, 'j': 23, 'k': 20, 'l': 21}` | `[9]` | `0` | `8` | - |
| 59 | Before line 6: for i, letter in enumerate(s): | `'ababcbacadefegdehijhklij'` | `0` | `8` | `'a'` | `{'a': 8, 'b': 5, 'c': 7, 'd': 14, 'e': 15, 'f': 11, 'g': 13, 'h': 19, 'i': 22, 'j': 23, 'k': 20, 'l': 21}` | `[9]` | `9` | `8` | - |
| 60 | Before line 7: end = max(end, last[letter]) | `'ababcbacadefegdehijhklij'` | `0` | `9` | `'d'` | `{'a': 8, 'b': 5, 'c': 7, 'd': 14, 'e': 15, 'f': 11, 'g': 13, 'h': 19, 'i': 22, 'j': 23, 'k': 20, 'l': 21}` | `[9]` | `9` | `8` | - |
| 61 | Before line 8: if i == end: | `'ababcbacadefegdehijhklij'` | `0` | `9` | `'d'` | `{'a': 8, 'b': 5, 'c': 7, 'd': 14, 'e': 15, 'f': 11, 'g': 13, 'h': 19, 'i': 22, 'j': 23, 'k': 20, 'l': 21}` | `[9]` | `9` | `14` | - |
| 62 | Before line 6: for i, letter in enumerate(s): | `'ababcbacadefegdehijhklij'` | `0` | `9` | `'d'` | `{'a': 8, 'b': 5, 'c': 7, 'd': 14, 'e': 15, 'f': 11, 'g': 13, 'h': 19, 'i': 22, 'j': 23, 'k': 20, 'l': 21}` | `[9]` | `9` | `14` | - |
| 63 | Before line 7: end = max(end, last[letter]) | `'ababcbacadefegdehijhklij'` | `0` | `10` | `'e'` | `{'a': 8, 'b': 5, 'c': 7, 'd': 14, 'e': 15, 'f': 11, 'g': 13, 'h': 19, 'i': 22, 'j': 23, 'k': 20, 'l': 21}` | `[9]` | `9` | `14` | - |
| 64 | Before line 8: if i == end: | `'ababcbacadefegdehijhklij'` | `0` | `10` | `'e'` | `{'a': 8, 'b': 5, 'c': 7, 'd': 14, 'e': 15, 'f': 11, 'g': 13, 'h': 19, 'i': 22, 'j': 23, 'k': 20, 'l': 21}` | `[9]` | `9` | `15` | - |
| 65 | Before line 6: for i, letter in enumerate(s): | `'ababcbacadefegdehijhklij'` | `0` | `10` | `'e'` | `{'a': 8, 'b': 5, 'c': 7, 'd': 14, 'e': 15, 'f': 11, 'g': 13, 'h': 19, 'i': 22, 'j': 23, 'k': 20, 'l': 21}` | `[9]` | `9` | `15` | - |
| 66 | Before line 7: end = max(end, last[letter]) | `'ababcbacadefegdehijhklij'` | `0` | `11` | `'f'` | `{'a': 8, 'b': 5, 'c': 7, 'd': 14, 'e': 15, 'f': 11, 'g': 13, 'h': 19, 'i': 22, 'j': 23, 'k': 20, 'l': 21}` | `[9]` | `9` | `15` | - |
| 67 | Before line 8: if i == end: | `'ababcbacadefegdehijhklij'` | `0` | `11` | `'f'` | `{'a': 8, 'b': 5, 'c': 7, 'd': 14, 'e': 15, 'f': 11, 'g': 13, 'h': 19, 'i': 22, 'j': 23, 'k': 20, 'l': 21}` | `[9]` | `9` | `15` | - |
| 68 | Before line 6: for i, letter in enumerate(s): | `'ababcbacadefegdehijhklij'` | `0` | `11` | `'f'` | `{'a': 8, 'b': 5, 'c': 7, 'd': 14, 'e': 15, 'f': 11, 'g': 13, 'h': 19, 'i': 22, 'j': 23, 'k': 20, 'l': 21}` | `[9]` | `9` | `15` | - |
| 69 | Before line 7: end = max(end, last[letter]) | `'ababcbacadefegdehijhklij'` | `0` | `12` | `'e'` | `{'a': 8, 'b': 5, 'c': 7, 'd': 14, 'e': 15, 'f': 11, 'g': 13, 'h': 19, 'i': 22, 'j': 23, 'k': 20, 'l': 21}` | `[9]` | `9` | `15` | - |
| 70 | Before line 8: if i == end: | `'ababcbacadefegdehijhklij'` | `0` | `12` | `'e'` | `{'a': 8, 'b': 5, 'c': 7, 'd': 14, 'e': 15, 'f': 11, 'g': 13, 'h': 19, 'i': 22, 'j': 23, 'k': 20, 'l': 21}` | `[9]` | `9` | `15` | - |
| 71 | Before line 6: for i, letter in enumerate(s): | `'ababcbacadefegdehijhklij'` | `0` | `12` | `'e'` | `{'a': 8, 'b': 5, 'c': 7, 'd': 14, 'e': 15, 'f': 11, 'g': 13, 'h': 19, 'i': 22, 'j': 23, 'k': 20, 'l': 21}` | `[9]` | `9` | `15` | - |
| 72 | Before line 7: end = max(end, last[letter]) | `'ababcbacadefegdehijhklij'` | `0` | `13` | `'g'` | `{'a': 8, 'b': 5, 'c': 7, 'd': 14, 'e': 15, 'f': 11, 'g': 13, 'h': 19, 'i': 22, 'j': 23, 'k': 20, 'l': 21}` | `[9]` | `9` | `15` | - |
| 73 | Before line 8: if i == end: | `'ababcbacadefegdehijhklij'` | `0` | `13` | `'g'` | `{'a': 8, 'b': 5, 'c': 7, 'd': 14, 'e': 15, 'f': 11, 'g': 13, 'h': 19, 'i': 22, 'j': 23, 'k': 20, 'l': 21}` | `[9]` | `9` | `15` | - |
| 74 | Before line 6: for i, letter in enumerate(s): | `'ababcbacadefegdehijhklij'` | `0` | `13` | `'g'` | `{'a': 8, 'b': 5, 'c': 7, 'd': 14, 'e': 15, 'f': 11, 'g': 13, 'h': 19, 'i': 22, 'j': 23, 'k': 20, 'l': 21}` | `[9]` | `9` | `15` | - |
| 75 | Before line 7: end = max(end, last[letter]) | `'ababcbacadefegdehijhklij'` | `0` | `14` | `'d'` | `{'a': 8, 'b': 5, 'c': 7, 'd': 14, 'e': 15, 'f': 11, 'g': 13, 'h': 19, 'i': 22, 'j': 23, 'k': 20, 'l': 21}` | `[9]` | `9` | `15` | - |
| 76 | Before line 8: if i == end: | `'ababcbacadefegdehijhklij'` | `0` | `14` | `'d'` | `{'a': 8, 'b': 5, 'c': 7, 'd': 14, 'e': 15, 'f': 11, 'g': 13, 'h': 19, 'i': 22, 'j': 23, 'k': 20, 'l': 21}` | `[9]` | `9` | `15` | - |
| 77 | Before line 6: for i, letter in enumerate(s): | `'ababcbacadefegdehijhklij'` | `0` | `14` | `'d'` | `{'a': 8, 'b': 5, 'c': 7, 'd': 14, 'e': 15, 'f': 11, 'g': 13, 'h': 19, 'i': 22, 'j': 23, 'k': 20, 'l': 21}` | `[9]` | `9` | `15` | - |
| 78 | Before line 7: end = max(end, last[letter]) | `'ababcbacadefegdehijhklij'` | `0` | `15` | `'e'` | `{'a': 8, 'b': 5, 'c': 7, 'd': 14, 'e': 15, 'f': 11, 'g': 13, 'h': 19, 'i': 22, 'j': 23, 'k': 20, 'l': 21}` | `[9]` | `9` | `15` | - |
| 79 | Before line 8: if i == end: | `'ababcbacadefegdehijhklij'` | `0` | `15` | `'e'` | `{'a': 8, 'b': 5, 'c': 7, 'd': 14, 'e': 15, 'f': 11, 'g': 13, 'h': 19, 'i': 22, 'j': 23, 'k': 20, 'l': 21}` | `[9]` | `9` | `15` | - |
| 80 | Before line 9: result.append(i - start + 1) | `'ababcbacadefegdehijhklij'` | `0` | `15` | `'e'` | `{'a': 8, 'b': 5, 'c': 7, 'd': 14, 'e': 15, 'f': 11, 'g': 13, 'h': 19, 'i': 22, 'j': 23, 'k': 20, 'l': 21}` | `[9]` | `9` | `15` | - |
| 81 | Before line 10: start = i + 1 | `'ababcbacadefegdehijhklij'` | `0` | `15` | `'e'` | `{'a': 8, 'b': 5, 'c': 7, 'd': 14, 'e': 15, 'f': 11, 'g': 13, 'h': 19, 'i': 22, 'j': 23, 'k': 20, 'l': 21}` | `[9, 7]` | `9` | `15` | - |
| 82 | Before line 6: for i, letter in enumerate(s): | `'ababcbacadefegdehijhklij'` | `0` | `15` | `'e'` | `{'a': 8, 'b': 5, 'c': 7, 'd': 14, 'e': 15, 'f': 11, 'g': 13, 'h': 19, 'i': 22, 'j': 23, 'k': 20, 'l': 21}` | `[9, 7]` | `16` | `15` | - |
| 83 | Before line 7: end = max(end, last[letter]) | `'ababcbacadefegdehijhklij'` | `0` | `16` | `'h'` | `{'a': 8, 'b': 5, 'c': 7, 'd': 14, 'e': 15, 'f': 11, 'g': 13, 'h': 19, 'i': 22, 'j': 23, 'k': 20, 'l': 21}` | `[9, 7]` | `16` | `15` | - |
| 84 | Before line 8: if i == end: | `'ababcbacadefegdehijhklij'` | `0` | `16` | `'h'` | `{'a': 8, 'b': 5, 'c': 7, 'd': 14, 'e': 15, 'f': 11, 'g': 13, 'h': 19, 'i': 22, 'j': 23, 'k': 20, 'l': 21}` | `[9, 7]` | `16` | `19` | - |
| 85 | Before line 6: for i, letter in enumerate(s): | `'ababcbacadefegdehijhklij'` | `0` | `16` | `'h'` | `{'a': 8, 'b': 5, 'c': 7, 'd': 14, 'e': 15, 'f': 11, 'g': 13, 'h': 19, 'i': 22, 'j': 23, 'k': 20, 'l': 21}` | `[9, 7]` | `16` | `19` | - |
| 86 | Before line 7: end = max(end, last[letter]) | `'ababcbacadefegdehijhklij'` | `0` | `17` | `'i'` | `{'a': 8, 'b': 5, 'c': 7, 'd': 14, 'e': 15, 'f': 11, 'g': 13, 'h': 19, 'i': 22, 'j': 23, 'k': 20, 'l': 21}` | `[9, 7]` | `16` | `19` | - |
| 87 | Before line 8: if i == end: | `'ababcbacadefegdehijhklij'` | `0` | `17` | `'i'` | `{'a': 8, 'b': 5, 'c': 7, 'd': 14, 'e': 15, 'f': 11, 'g': 13, 'h': 19, 'i': 22, 'j': 23, 'k': 20, 'l': 21}` | `[9, 7]` | `16` | `22` | - |
| 88 | Before line 6: for i, letter in enumerate(s): | `'ababcbacadefegdehijhklij'` | `0` | `17` | `'i'` | `{'a': 8, 'b': 5, 'c': 7, 'd': 14, 'e': 15, 'f': 11, 'g': 13, 'h': 19, 'i': 22, 'j': 23, 'k': 20, 'l': 21}` | `[9, 7]` | `16` | `22` | - |
| 89 | Before line 7: end = max(end, last[letter]) | `'ababcbacadefegdehijhklij'` | `0` | `18` | `'j'` | `{'a': 8, 'b': 5, 'c': 7, 'd': 14, 'e': 15, 'f': 11, 'g': 13, 'h': 19, 'i': 22, 'j': 23, 'k': 20, 'l': 21}` | `[9, 7]` | `16` | `22` | - |
| 90 | Before line 8: if i == end: | `'ababcbacadefegdehijhklij'` | `0` | `18` | `'j'` | `{'a': 8, 'b': 5, 'c': 7, 'd': 14, 'e': 15, 'f': 11, 'g': 13, 'h': 19, 'i': 22, 'j': 23, 'k': 20, 'l': 21}` | `[9, 7]` | `16` | `23` | - |
| 91 | Before line 6: for i, letter in enumerate(s): | `'ababcbacadefegdehijhklij'` | `0` | `18` | `'j'` | `{'a': 8, 'b': 5, 'c': 7, 'd': 14, 'e': 15, 'f': 11, 'g': 13, 'h': 19, 'i': 22, 'j': 23, 'k': 20, 'l': 21}` | `[9, 7]` | `16` | `23` | - |
| 92 | Before line 7: end = max(end, last[letter]) | `'ababcbacadefegdehijhklij'` | `0` | `19` | `'h'` | `{'a': 8, 'b': 5, 'c': 7, 'd': 14, 'e': 15, 'f': 11, 'g': 13, 'h': 19, 'i': 22, 'j': 23, 'k': 20, 'l': 21}` | `[9, 7]` | `16` | `23` | - |
| 93 | Before line 8: if i == end: | `'ababcbacadefegdehijhklij'` | `0` | `19` | `'h'` | `{'a': 8, 'b': 5, 'c': 7, 'd': 14, 'e': 15, 'f': 11, 'g': 13, 'h': 19, 'i': 22, 'j': 23, 'k': 20, 'l': 21}` | `[9, 7]` | `16` | `23` | - |
| 94 | Before line 6: for i, letter in enumerate(s): | `'ababcbacadefegdehijhklij'` | `0` | `19` | `'h'` | `{'a': 8, 'b': 5, 'c': 7, 'd': 14, 'e': 15, 'f': 11, 'g': 13, 'h': 19, 'i': 22, 'j': 23, 'k': 20, 'l': 21}` | `[9, 7]` | `16` | `23` | - |
| 95 | Before line 7: end = max(end, last[letter]) | `'ababcbacadefegdehijhklij'` | `0` | `20` | `'k'` | `{'a': 8, 'b': 5, 'c': 7, 'd': 14, 'e': 15, 'f': 11, 'g': 13, 'h': 19, 'i': 22, 'j': 23, 'k': 20, 'l': 21}` | `[9, 7]` | `16` | `23` | - |
| 96 | Before line 8: if i == end: | `'ababcbacadefegdehijhklij'` | `0` | `20` | `'k'` | `{'a': 8, 'b': 5, 'c': 7, 'd': 14, 'e': 15, 'f': 11, 'g': 13, 'h': 19, 'i': 22, 'j': 23, 'k': 20, 'l': 21}` | `[9, 7]` | `16` | `23` | - |
| 97 | Before line 6: for i, letter in enumerate(s): | `'ababcbacadefegdehijhklij'` | `0` | `20` | `'k'` | `{'a': 8, 'b': 5, 'c': 7, 'd': 14, 'e': 15, 'f': 11, 'g': 13, 'h': 19, 'i': 22, 'j': 23, 'k': 20, 'l': 21}` | `[9, 7]` | `16` | `23` | - |
| 98 | Before line 7: end = max(end, last[letter]) | `'ababcbacadefegdehijhklij'` | `0` | `21` | `'l'` | `{'a': 8, 'b': 5, 'c': 7, 'd': 14, 'e': 15, 'f': 11, 'g': 13, 'h': 19, 'i': 22, 'j': 23, 'k': 20, 'l': 21}` | `[9, 7]` | `16` | `23` | - |
| 99 | Before line 8: if i == end: | `'ababcbacadefegdehijhklij'` | `0` | `21` | `'l'` | `{'a': 8, 'b': 5, 'c': 7, 'd': 14, 'e': 15, 'f': 11, 'g': 13, 'h': 19, 'i': 22, 'j': 23, 'k': 20, 'l': 21}` | `[9, 7]` | `16` | `23` | - |
| 100 | Before line 6: for i, letter in enumerate(s): | `'ababcbacadefegdehijhklij'` | `0` | `21` | `'l'` | `{'a': 8, 'b': 5, 'c': 7, 'd': 14, 'e': 15, 'f': 11, 'g': 13, 'h': 19, 'i': 22, 'j': 23, 'k': 20, 'l': 21}` | `[9, 7]` | `16` | `23` | - |
| 101 | Before line 7: end = max(end, last[letter]) | `'ababcbacadefegdehijhklij'` | `0` | `22` | `'i'` | `{'a': 8, 'b': 5, 'c': 7, 'd': 14, 'e': 15, 'f': 11, 'g': 13, 'h': 19, 'i': 22, 'j': 23, 'k': 20, 'l': 21}` | `[9, 7]` | `16` | `23` | - |
| 102 | Before line 8: if i == end: | `'ababcbacadefegdehijhklij'` | `0` | `22` | `'i'` | `{'a': 8, 'b': 5, 'c': 7, 'd': 14, 'e': 15, 'f': 11, 'g': 13, 'h': 19, 'i': 22, 'j': 23, 'k': 20, 'l': 21}` | `[9, 7]` | `16` | `23` | - |
| 103 | Before line 6: for i, letter in enumerate(s): | `'ababcbacadefegdehijhklij'` | `0` | `22` | `'i'` | `{'a': 8, 'b': 5, 'c': 7, 'd': 14, 'e': 15, 'f': 11, 'g': 13, 'h': 19, 'i': 22, 'j': 23, 'k': 20, 'l': 21}` | `[9, 7]` | `16` | `23` | - |
| 104 | Before line 7: end = max(end, last[letter]) | `'ababcbacadefegdehijhklij'` | `0` | `23` | `'j'` | `{'a': 8, 'b': 5, 'c': 7, 'd': 14, 'e': 15, 'f': 11, 'g': 13, 'h': 19, 'i': 22, 'j': 23, 'k': 20, 'l': 21}` | `[9, 7]` | `16` | `23` | - |
| 105 | Before line 8: if i == end: | `'ababcbacadefegdehijhklij'` | `0` | `23` | `'j'` | `{'a': 8, 'b': 5, 'c': 7, 'd': 14, 'e': 15, 'f': 11, 'g': 13, 'h': 19, 'i': 22, 'j': 23, 'k': 20, 'l': 21}` | `[9, 7]` | `16` | `23` | - |
| 106 | Before line 9: result.append(i - start + 1) | `'ababcbacadefegdehijhklij'` | `0` | `23` | `'j'` | `{'a': 8, 'b': 5, 'c': 7, 'd': 14, 'e': 15, 'f': 11, 'g': 13, 'h': 19, 'i': 22, 'j': 23, 'k': 20, 'l': 21}` | `[9, 7]` | `16` | `23` | - |
| 107 | Before line 10: start = i + 1 | `'ababcbacadefegdehijhklij'` | `0` | `23` | `'j'` | `{'a': 8, 'b': 5, 'c': 7, 'd': 14, 'e': 15, 'f': 11, 'g': 13, 'h': 19, 'i': 22, 'j': 23, 'k': 20, 'l': 21}` | `[9, 7, 8]` | `16` | `23` | - |
| 108 | Before line 6: for i, letter in enumerate(s): | `'ababcbacadefegdehijhklij'` | `0` | `23` | `'j'` | `{'a': 8, 'b': 5, 'c': 7, 'd': 14, 'e': 15, 'f': 11, 'g': 13, 'h': 19, 'i': 22, 'j': 23, 'k': 20, 'l': 21}` | `[9, 7, 8]` | `24` | `23` | - |
| 109 | Before line 11: return result | `'ababcbacadefegdehijhklij'` | `0` | `23` | `'j'` | `{'a': 8, 'b': 5, 'c': 7, 'd': 14, 'e': 15, 'f': 11, 'g': 13, 'h': 19, 'i': 22, 'j': 23, 'k': 20, 'l': 21}` | `[9, 7, 8]` | `24` | `23` | - |
| 110 | Return [9, 7, 8]. | `'ababcbacadefegdehijhklij'` | `0` | `23` | `'j'` | `{'a': 8, 'b': 5, 'c': 7, 'd': 14, 'e': 15, 'f': 11, 'g': 13, 'h': 19, 'i': 22, 'j': 23, 'k': 20, 'l': 21}` | `[9, 7, 8]` | `24` | `23` | `[9, 7, 8]` |

The outer call returns `[9, 7, 8]`, matching the notebook case. Time O(n); O(a) auxiliary space for a distinct letters, bounded by 26, plus output.

### One connected part

Arguments: `['eccbbbbdec']`.

| Step | Next operation or return | `s` | `call_depth` | `i` | `letter` | `last` | `result` | `start` | `end` | Output |
|---|---|---|---|---|---|---|---|---|---|---|
| 0 | Before line 2: last = {letter: i for i, letter in enumerate(s)} | `'eccbbbbdec'` | `0` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 1 | Before line 2: last = {letter: i for i, letter in enumerate(s)} | `'-'` | `1` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 2 | Before line 2: last = {letter: i for i, letter in enumerate(s)} | `'-'` | `1` | `0` | `'e'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 3 | Before line 2: last = {letter: i for i, letter in enumerate(s)} | `'-'` | `1` | `1` | `'c'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 4 | Before line 2: last = {letter: i for i, letter in enumerate(s)} | `'-'` | `1` | `2` | `'c'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 5 | Before line 2: last = {letter: i for i, letter in enumerate(s)} | `'-'` | `1` | `3` | `'b'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 6 | Before line 2: last = {letter: i for i, letter in enumerate(s)} | `'-'` | `1` | `4` | `'b'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 7 | Before line 2: last = {letter: i for i, letter in enumerate(s)} | `'-'` | `1` | `5` | `'b'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 8 | Before line 2: last = {letter: i for i, letter in enumerate(s)} | `'-'` | `1` | `6` | `'b'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 9 | Before line 2: last = {letter: i for i, letter in enumerate(s)} | `'-'` | `1` | `7` | `'d'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 10 | Before line 2: last = {letter: i for i, letter in enumerate(s)} | `'-'` | `1` | `8` | `'e'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 11 | Before line 2: last = {letter: i for i, letter in enumerate(s)} | `'-'` | `1` | `9` | `'c'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 12 | Return {'e': 8, 'c': 9, 'b': 6, 'd': 7}. | `'-'` | `1` | `9` | `'c'` | `'-'` | `'-'` | `'-'` | `'-'` | - |
| 13 | Before line 3: result = [] | `'eccbbbbdec'` | `0` | `'-'` | `'-'` | `{'e': 8, 'c': 9, 'b': 6, 'd': 7}` | `'-'` | `'-'` | `'-'` | - |
| 14 | Before line 4: start = 0 | `'eccbbbbdec'` | `0` | `'-'` | `'-'` | `{'e': 8, 'c': 9, 'b': 6, 'd': 7}` | `[]` | `'-'` | `'-'` | - |
| 15 | Before line 5: end = 0 | `'eccbbbbdec'` | `0` | `'-'` | `'-'` | `{'e': 8, 'c': 9, 'b': 6, 'd': 7}` | `[]` | `0` | `'-'` | - |
| 16 | Before line 6: for i, letter in enumerate(s): | `'eccbbbbdec'` | `0` | `'-'` | `'-'` | `{'e': 8, 'c': 9, 'b': 6, 'd': 7}` | `[]` | `0` | `0` | - |
| 17 | Before line 7: end = max(end, last[letter]) | `'eccbbbbdec'` | `0` | `0` | `'e'` | `{'e': 8, 'c': 9, 'b': 6, 'd': 7}` | `[]` | `0` | `0` | - |
| 18 | Before line 8: if i == end: | `'eccbbbbdec'` | `0` | `0` | `'e'` | `{'e': 8, 'c': 9, 'b': 6, 'd': 7}` | `[]` | `0` | `8` | - |
| 19 | Before line 6: for i, letter in enumerate(s): | `'eccbbbbdec'` | `0` | `0` | `'e'` | `{'e': 8, 'c': 9, 'b': 6, 'd': 7}` | `[]` | `0` | `8` | - |
| 20 | Before line 7: end = max(end, last[letter]) | `'eccbbbbdec'` | `0` | `1` | `'c'` | `{'e': 8, 'c': 9, 'b': 6, 'd': 7}` | `[]` | `0` | `8` | - |
| 21 | Before line 8: if i == end: | `'eccbbbbdec'` | `0` | `1` | `'c'` | `{'e': 8, 'c': 9, 'b': 6, 'd': 7}` | `[]` | `0` | `9` | - |
| 22 | Before line 6: for i, letter in enumerate(s): | `'eccbbbbdec'` | `0` | `1` | `'c'` | `{'e': 8, 'c': 9, 'b': 6, 'd': 7}` | `[]` | `0` | `9` | - |
| 23 | Before line 7: end = max(end, last[letter]) | `'eccbbbbdec'` | `0` | `2` | `'c'` | `{'e': 8, 'c': 9, 'b': 6, 'd': 7}` | `[]` | `0` | `9` | - |
| 24 | Before line 8: if i == end: | `'eccbbbbdec'` | `0` | `2` | `'c'` | `{'e': 8, 'c': 9, 'b': 6, 'd': 7}` | `[]` | `0` | `9` | - |
| 25 | Before line 6: for i, letter in enumerate(s): | `'eccbbbbdec'` | `0` | `2` | `'c'` | `{'e': 8, 'c': 9, 'b': 6, 'd': 7}` | `[]` | `0` | `9` | - |
| 26 | Before line 7: end = max(end, last[letter]) | `'eccbbbbdec'` | `0` | `3` | `'b'` | `{'e': 8, 'c': 9, 'b': 6, 'd': 7}` | `[]` | `0` | `9` | - |
| 27 | Before line 8: if i == end: | `'eccbbbbdec'` | `0` | `3` | `'b'` | `{'e': 8, 'c': 9, 'b': 6, 'd': 7}` | `[]` | `0` | `9` | - |
| 28 | Before line 6: for i, letter in enumerate(s): | `'eccbbbbdec'` | `0` | `3` | `'b'` | `{'e': 8, 'c': 9, 'b': 6, 'd': 7}` | `[]` | `0` | `9` | - |
| 29 | Before line 7: end = max(end, last[letter]) | `'eccbbbbdec'` | `0` | `4` | `'b'` | `{'e': 8, 'c': 9, 'b': 6, 'd': 7}` | `[]` | `0` | `9` | - |
| 30 | Before line 8: if i == end: | `'eccbbbbdec'` | `0` | `4` | `'b'` | `{'e': 8, 'c': 9, 'b': 6, 'd': 7}` | `[]` | `0` | `9` | - |
| 31 | Before line 6: for i, letter in enumerate(s): | `'eccbbbbdec'` | `0` | `4` | `'b'` | `{'e': 8, 'c': 9, 'b': 6, 'd': 7}` | `[]` | `0` | `9` | - |
| 32 | Before line 7: end = max(end, last[letter]) | `'eccbbbbdec'` | `0` | `5` | `'b'` | `{'e': 8, 'c': 9, 'b': 6, 'd': 7}` | `[]` | `0` | `9` | - |
| 33 | Before line 8: if i == end: | `'eccbbbbdec'` | `0` | `5` | `'b'` | `{'e': 8, 'c': 9, 'b': 6, 'd': 7}` | `[]` | `0` | `9` | - |
| 34 | Before line 6: for i, letter in enumerate(s): | `'eccbbbbdec'` | `0` | `5` | `'b'` | `{'e': 8, 'c': 9, 'b': 6, 'd': 7}` | `[]` | `0` | `9` | - |
| 35 | Before line 7: end = max(end, last[letter]) | `'eccbbbbdec'` | `0` | `6` | `'b'` | `{'e': 8, 'c': 9, 'b': 6, 'd': 7}` | `[]` | `0` | `9` | - |
| 36 | Before line 8: if i == end: | `'eccbbbbdec'` | `0` | `6` | `'b'` | `{'e': 8, 'c': 9, 'b': 6, 'd': 7}` | `[]` | `0` | `9` | - |
| 37 | Before line 6: for i, letter in enumerate(s): | `'eccbbbbdec'` | `0` | `6` | `'b'` | `{'e': 8, 'c': 9, 'b': 6, 'd': 7}` | `[]` | `0` | `9` | - |
| 38 | Before line 7: end = max(end, last[letter]) | `'eccbbbbdec'` | `0` | `7` | `'d'` | `{'e': 8, 'c': 9, 'b': 6, 'd': 7}` | `[]` | `0` | `9` | - |
| 39 | Before line 8: if i == end: | `'eccbbbbdec'` | `0` | `7` | `'d'` | `{'e': 8, 'c': 9, 'b': 6, 'd': 7}` | `[]` | `0` | `9` | - |
| 40 | Before line 6: for i, letter in enumerate(s): | `'eccbbbbdec'` | `0` | `7` | `'d'` | `{'e': 8, 'c': 9, 'b': 6, 'd': 7}` | `[]` | `0` | `9` | - |
| 41 | Before line 7: end = max(end, last[letter]) | `'eccbbbbdec'` | `0` | `8` | `'e'` | `{'e': 8, 'c': 9, 'b': 6, 'd': 7}` | `[]` | `0` | `9` | - |
| 42 | Before line 8: if i == end: | `'eccbbbbdec'` | `0` | `8` | `'e'` | `{'e': 8, 'c': 9, 'b': 6, 'd': 7}` | `[]` | `0` | `9` | - |
| 43 | Before line 6: for i, letter in enumerate(s): | `'eccbbbbdec'` | `0` | `8` | `'e'` | `{'e': 8, 'c': 9, 'b': 6, 'd': 7}` | `[]` | `0` | `9` | - |
| 44 | Before line 7: end = max(end, last[letter]) | `'eccbbbbdec'` | `0` | `9` | `'c'` | `{'e': 8, 'c': 9, 'b': 6, 'd': 7}` | `[]` | `0` | `9` | - |
| 45 | Before line 8: if i == end: | `'eccbbbbdec'` | `0` | `9` | `'c'` | `{'e': 8, 'c': 9, 'b': 6, 'd': 7}` | `[]` | `0` | `9` | - |
| 46 | Before line 9: result.append(i - start + 1) | `'eccbbbbdec'` | `0` | `9` | `'c'` | `{'e': 8, 'c': 9, 'b': 6, 'd': 7}` | `[]` | `0` | `9` | - |
| 47 | Before line 10: start = i + 1 | `'eccbbbbdec'` | `0` | `9` | `'c'` | `{'e': 8, 'c': 9, 'b': 6, 'd': 7}` | `[10]` | `0` | `9` | - |
| 48 | Before line 6: for i, letter in enumerate(s): | `'eccbbbbdec'` | `0` | `9` | `'c'` | `{'e': 8, 'c': 9, 'b': 6, 'd': 7}` | `[10]` | `10` | `9` | - |
| 49 | Before line 11: return result | `'eccbbbbdec'` | `0` | `9` | `'c'` | `{'e': 8, 'c': 9, 'b': 6, 'd': 7}` | `[10]` | `10` | `9` | - |
| 50 | Return [10]. | `'eccbbbbdec'` | `0` | `9` | `'c'` | `{'e': 8, 'c': 9, 'b': 6, 'd': 7}` | `[10]` | `10` | `9` | `[10]` |

The outer call returns `[10]`, matching the notebook case. Time O(n); O(a) auxiliary space for a distinct letters, bounded by 26, plus output.

### Mental model

- end is the farthest last occurrence among letters in the unfinished part.
- A partition cannot end before the last occurrence of any letter it contains.
- Lengths are measured from the current start, not from the beginning of the string.
