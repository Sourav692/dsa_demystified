# Word Ladder: execution traces

[Notebook](word_ladder.ipynb) | [Walkthrough](word_ladder.html)

Snapshots below record the state before each named state-changing Python line. Unchanged loop guards and failed neighbor probes are omitted. Every push, pop, enqueue, visited update, and output update is retained. The final row records the return value.

BFS counts unweighted edges, but the required answer counts words. Start the queue distance at one. Dictionary membership alone does not guarantee a route.

## Build every pairwise edge

Compare every pair of dictionary words and keep edges between one-letter neighbors, then run BFS.

```python
def ladder_pairwise(begin: str, end: str, words: list[str]) -> int:
    if end not in words:
        return 0
    vocabulary = sorted(set(words) | {begin})
    neighbors = {word: [] for word in vocabulary}
    for i, a in enumerate(vocabulary):
        for b in vocabulary[i + 1:]:
            if sum(x != y for x, y in zip(a, b)) == 1:
                neighbors[a].append(b)
                neighbors[b].append(a)
    queue = deque([(begin, 1)])
    seen = {begin}
    while queue:
        word, length = queue.popleft()
        if word == end:
            return length
        for candidate in neighbors[word]:
            if candidate not in seen:
                seen.add(candidate)
                queue.append((candidate, length + 1))
    return 0
```

| Line / code | What it does |
|---|---|
| 1: `def ladder_pairwise(begin: str, end: str, words: list[str]) -> int:` | Update the named runtime state; its values appear in the trace below. |
| 2: `if end not in words:` | Check the next traversal condition. |
| 3: `return 0` | Return the result for this component or traversal. |
| 4: `vocabulary = sorted(set(words) | {begin})` | Update the named runtime state; its values appear in the trace below. |
| 5: `neighbors = {word: [] for word in vocabulary}` | Update the named runtime state; its values appear in the trace below. |
| 6: `for i, a in enumerate(vocabulary):` | Check the next traversal condition. |
| 7: `for b in vocabulary[i + 1:]:` | Check the next traversal condition. |
| 8: `if sum(x != y for x, y in zip(a, b)) == 1:` | Check the next traversal condition. |
| 9: `neighbors[a].append(b)` | Update the named runtime state; its values appear in the trace below. |
| 10: `neighbors[b].append(a)` | Update the named runtime state; its values appear in the trace below. |
| 11: `queue = deque([(begin, 1)])` | Update the named runtime state; its values appear in the trace below. |
| 12: `seen = {begin}` | Update the named runtime state; its values appear in the trace below. |
| 13: `while queue:` | Check the next traversal condition. |
| 14: `word, length = queue.popleft()` | Update the named runtime state; its values appear in the trace below. |
| 15: `if word == end:` | Check the next traversal condition. |
| 16: `return length` | Return the result for this component or traversal. |
| 17: `for candidate in neighbors[word]:` | Check the next traversal condition. |
| 18: `if candidate not in seen:` | Check the next traversal condition. |
| 19: `seen.add(candidate)` | Update the named runtime state; its values appear in the trace below. |
| 20: `queue.append((candidate, length + 1))` | Update the named runtime state; its values appear in the trace below. |
| 21: `return 0` | Return the result for this component or traversal. |

### Arguments `['a', 'c', ['a', 'b', 'c']]`

| Step | Next operation | Runtime state | Output |
|---|---|---|---|
| 0 | `Before: vocabulary = sorted(set(words) | {begin})` | `{"begin": "a", "end": "c", "words": ["a", "b", "c"]}` | - |
| 1 | `Before: neighbors = {word: [] for word in vocabulary}` | `{"begin": "a", "end": "c", "words": ["a", "b", "c"], "vocabulary": ["a", "b", "c"]}` | - |
| 2 | `Before: neighbors[a].append(b)` | `{"begin": "a", "end": "c", "words": ["a", "b", "c"], "vocabulary": ["a", "b", "c"], "neighbors": {"a": [], "b": [], "c": []}, "i": 0, "a": "a", "b": "b"}` | - |
| 3 | `Before: neighbors[b].append(a)` | `{"begin": "a", "end": "c", "words": ["a", "b", "c"], "vocabulary": ["a", "b", "c"], "neighbors": {"a": ["b"], "b": [], "c": []}, "i": 0, "a": "a", "b": "b"}` | - |
| 4 | `Before: neighbors[a].append(b)` | `{"begin": "a", "end": "c", "words": ["a", "b", "c"], "vocabulary": ["a", "b", "c"], "neighbors": {"a": ["b"], "b": ["a"], "c": []}, "i": 0, "a": "a", "b": "c"}` | - |
| 5 | `Before: neighbors[b].append(a)` | `{"begin": "a", "end": "c", "words": ["a", "b", "c"], "vocabulary": ["a", "b", "c"], "neighbors": {"a": ["b", "c"], "b": ["a"], "c": []}, "i": 0, "a": "a", "b": "c"}` | - |
| 6 | `Before: neighbors[a].append(b)` | `{"begin": "a", "end": "c", "words": ["a", "b", "c"], "vocabulary": ["a", "b", "c"], "neighbors": {"a": ["b", "c"], "b": ["a"], "c": ["a"]}, "i": 1, "a": "b", "b": "c"}` | - |
| 7 | `Before: neighbors[b].append(a)` | `{"begin": "a", "end": "c", "words": ["a", "b", "c"], "vocabulary": ["a", "b", "c"], "neighbors": {"a": ["b", "c"], "b": ["a", "c"], "c": ["a"]}, "i": 1, "a": "b", "b": "c"}` | - |
| 8 | `Before: queue = deque([(begin, 1)])` | `{"begin": "a", "end": "c", "words": ["a", "b", "c"], "vocabulary": ["a", "b", "c"], "neighbors": {"a": ["b", "c"], "b": ["a", "c"], "c": ["a", "b"]}, "i": 2, "a": "c", "b": "c"}` | - |
| 9 | `Before: seen = {begin}` | `{"begin": "a", "end": "c", "words": ["a", "b", "c"], "vocabulary": ["a", "b", "c"], "neighbors": {"a": ["b", "c"], "b": ["a", "c"], "c": ["a", "b"]}, "i": 2, "a": "c", "b": "c", "queue": [["a", 1]]}` | - |
| 10 | `Before: word, length = queue.popleft()` | `{"begin": "a", "end": "c", "words": ["a", "b", "c"], "vocabulary": ["a", "b", "c"], "neighbors": {"a": ["b", "c"], "b": ["a", "c"], "c": ["a", "b"]}, "i": 2, "a": "c", "b": "c", "queue": [["a", 1]], "seen": ["a"]}` | - |
| 11 | `Before: seen.add(candidate)` | `{"begin": "a", "end": "c", "words": ["a", "b", "c"], "vocabulary": ["a", "b", "c"], "neighbors": {"a": ["b", "c"], "b": ["a", "c"], "c": ["a", "b"]}, "i": 2, "a": "c", "b": "c", "queue": [], "seen": ["a"], "word": "a", "length": 1, "candidate": "b"}` | - |
| 12 | `Before: queue.append((candidate, length + 1))` | `{"begin": "a", "end": "c", "words": ["a", "b", "c"], "vocabulary": ["a", "b", "c"], "neighbors": {"a": ["b", "c"], "b": ["a", "c"], "c": ["a", "b"]}, "i": 2, "a": "c", "b": "c", "queue": [], "seen": ["a", "b"], "word": "a", "length": 1, "candidate": "b"}` | - |
| 13 | `Before: seen.add(candidate)` | `{"begin": "a", "end": "c", "words": ["a", "b", "c"], "vocabulary": ["a", "b", "c"], "neighbors": {"a": ["b", "c"], "b": ["a", "c"], "c": ["a", "b"]}, "i": 2, "a": "c", "b": "c", "queue": [["b", 2]], "seen": ["a", "b"], "word": "a", "length": 1, "candidate": "c"}` | - |
| 14 | `Before: queue.append((candidate, length + 1))` | `{"begin": "a", "end": "c", "words": ["a", "b", "c"], "vocabulary": ["a", "b", "c"], "neighbors": {"a": ["b", "c"], "b": ["a", "c"], "c": ["a", "b"]}, "i": 2, "a": "c", "b": "c", "queue": [["b", 2]], "seen": ["a", "b", "c"], "word": "a", "length": 1, "candidate": "c"}` | - |
| 15 | `Before: word, length = queue.popleft()` | `{"begin": "a", "end": "c", "words": ["a", "b", "c"], "vocabulary": ["a", "b", "c"], "neighbors": {"a": ["b", "c"], "b": ["a", "c"], "c": ["a", "b"]}, "i": 2, "a": "c", "b": "c", "queue": [["b", 2], ["c", 2]], "seen": ["a", "b", "c"], "word": "a", "length": 1, "candidate": "c"}` | - |
| 16 | `Before: word, length = queue.popleft()` | `{"begin": "a", "end": "c", "words": ["a", "b", "c"], "vocabulary": ["a", "b", "c"], "neighbors": {"a": ["b", "c"], "b": ["a", "c"], "c": ["a", "b"]}, "i": 2, "a": "c", "b": "c", "queue": [["c", 2]], "seen": ["a", "b", "c"], "word": "b", "length": 2, "candidate": "c"}` | - |
| 17 | `Before: return length` | `{"begin": "a", "end": "c", "words": ["a", "b", "c"], "vocabulary": ["a", "b", "c"], "neighbors": {"a": ["b", "c"], "b": ["a", "c"], "c": ["a", "b"]}, "i": 2, "a": "c", "b": "c", "queue": [], "seen": ["a", "b", "c"], "word": "c", "length": 2, "candidate": "c"}` | - |
| 18 | `Return 2.` | `{"begin": "a", "end": "c", "words": ["a", "b", "c"], "vocabulary": ["a", "b", "c"], "neighbors": {"a": ["b", "c"], "b": ["a", "c"], "c": ["a", "b"]}, "i": 2, "a": "c", "b": "c", "queue": [], "seen": ["a", "b", "c"], "word": "c", "length": 2, "candidate": "c"}` | `2` |

Returned `2`, matching the notebook example. O(N²L) time and O(N² + NL) auxiliary storage in the coarse worst case, with N words of length L.

### Arguments `['hit', 'cog', ['hot', 'dot', 'dog', 'lot', 'log', 'cog']]`

| Step | Next operation | Runtime state | Output |
|---|---|---|---|
| 0 | `Before: vocabulary = sorted(set(words) | {begin})` | `{"begin": "hit", "end": "cog", "words": ["hot", "dot", "dog", "lot", "log", "cog"]}` | - |
| 1 | `Before: neighbors = {word: [] for word in vocabulary}` | `{"begin": "hit", "end": "cog", "words": ["hot", "dot", "dog", "lot", "log", "cog"], "vocabulary": ["cog", "dog", "dot", "hit", "hot", "log", "lot"]}` | - |
| 2 | `Before: neighbors[a].append(b)` | `{"begin": "hit", "end": "cog", "words": ["hot", "dot", "dog", "lot", "log", "cog"], "vocabulary": ["cog", "dog", "dot", "hit", "hot", "log", "lot"], "neighbors": {"cog": [], "dog": [], "dot": [], "hit": [], "hot": [], "log": [], "lot": []}, "i": 0, "a": "cog", "b": "dog"}` | - |
| 3 | `Before: neighbors[b].append(a)` | `{"begin": "hit", "end": "cog", "words": ["hot", "dot", "dog", "lot", "log", "cog"], "vocabulary": ["cog", "dog", "dot", "hit", "hot", "log", "lot"], "neighbors": {"cog": ["dog"], "dog": [], "dot": [], "hit": [], "hot": [], "log": [], "lot": []}, "i": 0, "a": "cog", "b": "dog"}` | - |
| 4 | `Before: neighbors[a].append(b)` | `{"begin": "hit", "end": "cog", "words": ["hot", "dot", "dog", "lot", "log", "cog"], "vocabulary": ["cog", "dog", "dot", "hit", "hot", "log", "lot"], "neighbors": {"cog": ["dog"], "dog": ["cog"], "dot": [], "hit": [], "hot": [], "log": [], "lot": []}, "i": 0, "a": "cog", "b": "log"}` | - |
| 5 | `Before: neighbors[b].append(a)` | `{"begin": "hit", "end": "cog", "words": ["hot", "dot", "dog", "lot", "log", "cog"], "vocabulary": ["cog", "dog", "dot", "hit", "hot", "log", "lot"], "neighbors": {"cog": ["dog", "log"], "dog": ["cog"], "dot": [], "hit": [], "hot": [], "log": [], "lot": []}, "i": 0, "a": "cog", "b": "log"}` | - |
| 6 | `Before: neighbors[a].append(b)` | `{"begin": "hit", "end": "cog", "words": ["hot", "dot", "dog", "lot", "log", "cog"], "vocabulary": ["cog", "dog", "dot", "hit", "hot", "log", "lot"], "neighbors": {"cog": ["dog", "log"], "dog": ["cog"], "dot": [], "hit": [], "hot": [], "log": ["cog"], "lot": []}, "i": 1, "a": "dog", "b": "dot"}` | - |
| 7 | `Before: neighbors[b].append(a)` | `{"begin": "hit", "end": "cog", "words": ["hot", "dot", "dog", "lot", "log", "cog"], "vocabulary": ["cog", "dog", "dot", "hit", "hot", "log", "lot"], "neighbors": {"cog": ["dog", "log"], "dog": ["cog", "dot"], "dot": [], "hit": [], "hot": [], "log": ["cog"], "lot": []}, "i": 1, "a": "dog", "b": "dot"}` | - |
| 8 | `Before: neighbors[a].append(b)` | `{"begin": "hit", "end": "cog", "words": ["hot", "dot", "dog", "lot", "log", "cog"], "vocabulary": ["cog", "dog", "dot", "hit", "hot", "log", "lot"], "neighbors": {"cog": ["dog", "log"], "dog": ["cog", "dot"], "dot": ["dog"], "hit": [], "hot": [], "log": ["cog"], "lot": []}, "i": 1, "a": "dog", "b": "log"}` | - |
| 9 | `Before: neighbors[b].append(a)` | `{"begin": "hit", "end": "cog", "words": ["hot", "dot", "dog", "lot", "log", "cog"], "vocabulary": ["cog", "dog", "dot", "hit", "hot", "log", "lot"], "neighbors": {"cog": ["dog", "log"], "dog": ["cog", "dot", "log"], "dot": ["dog"], "hit": [], "hot": [], "log": ["cog"], "lot": []}, "i": 1, "a": "dog", "b": "log"}` | - |
| 10 | `Before: neighbors[a].append(b)` | `{"begin": "hit", "end": "cog", "words": ["hot", "dot", "dog", "lot", "log", "cog"], "vocabulary": ["cog", "dog", "dot", "hit", "hot", "log", "lot"], "neighbors": {"cog": ["dog", "log"], "dog": ["cog", "dot", "log"], "dot": ["dog"], "hit": [], "hot": [], "log": ["cog", "dog"], "lot": []}, "i": 2, "a": "dot", "b": "hot"}` | - |
| 11 | `Before: neighbors[b].append(a)` | `{"begin": "hit", "end": "cog", "words": ["hot", "dot", "dog", "lot", "log", "cog"], "vocabulary": ["cog", "dog", "dot", "hit", "hot", "log", "lot"], "neighbors": {"cog": ["dog", "log"], "dog": ["cog", "dot", "log"], "dot": ["dog", "hot"], "hit": [], "hot": [], "log": ["cog", "dog"], "lot": []}, "i": 2, "a": "dot", "b": "hot"}` | - |
| 12 | `Before: neighbors[a].append(b)` | `{"begin": "hit", "end": "cog", "words": ["hot", "dot", "dog", "lot", "log", "cog"], "vocabulary": ["cog", "dog", "dot", "hit", "hot", "log", "lot"], "neighbors": {"cog": ["dog", "log"], "dog": ["cog", "dot", "log"], "dot": ["dog", "hot"], "hit": [], "hot": ["dot"], "log": ["cog", "dog"], "lot": []}, "i": 2, "a": "dot", "b": "lot"}` | - |
| 13 | `Before: neighbors[b].append(a)` | `{"begin": "hit", "end": "cog", "words": ["hot", "dot", "dog", "lot", "log", "cog"], "vocabulary": ["cog", "dog", "dot", "hit", "hot", "log", "lot"], "neighbors": {"cog": ["dog", "log"], "dog": ["cog", "dot", "log"], "dot": ["dog", "hot", "lot"], "hit": [], "hot": ["dot"], "log": ["cog", "dog"], "lot": []}, "i": 2, "a": "dot", "b": "lot"}` | - |
| 14 | `Before: neighbors[a].append(b)` | `{"begin": "hit", "end": "cog", "words": ["hot", "dot", "dog", "lot", "log", "cog"], "vocabulary": ["cog", "dog", "dot", "hit", "hot", "log", "lot"], "neighbors": {"cog": ["dog", "log"], "dog": ["cog", "dot", "log"], "dot": ["dog", "hot", "lot"], "hit": [], "hot": ["dot"], "log": ["cog", "dog"], "lot": ["dot"]}, "i": 3, "a": "hit", "b": "hot"}` | - |
| 15 | `Before: neighbors[b].append(a)` | `{"begin": "hit", "end": "cog", "words": ["hot", "dot", "dog", "lot", "log", "cog"], "vocabulary": ["cog", "dog", "dot", "hit", "hot", "log", "lot"], "neighbors": {"cog": ["dog", "log"], "dog": ["cog", "dot", "log"], "dot": ["dog", "hot", "lot"], "hit": ["hot"], "hot": ["dot"], "log": ["cog", "dog"], "lot": ["dot"]}, "i": 3, "a": "hit", "b": "hot"}` | - |
| 16 | `Before: neighbors[a].append(b)` | `{"begin": "hit", "end": "cog", "words": ["hot", "dot", "dog", "lot", "log", "cog"], "vocabulary": ["cog", "dog", "dot", "hit", "hot", "log", "lot"], "neighbors": {"cog": ["dog", "log"], "dog": ["cog", "dot", "log"], "dot": ["dog", "hot", "lot"], "hit": ["hot"], "hot": ["dot", "hit"], "log": ["cog", "dog"], "lot": ["dot"]}, "i": 4, "a": "hot", "b": "lot"}` | - |
| 17 | `Before: neighbors[b].append(a)` | `{"begin": "hit", "end": "cog", "words": ["hot", "dot", "dog", "lot", "log", "cog"], "vocabulary": ["cog", "dog", "dot", "hit", "hot", "log", "lot"], "neighbors": {"cog": ["dog", "log"], "dog": ["cog", "dot", "log"], "dot": ["dog", "hot", "lot"], "hit": ["hot"], "hot": ["dot", "hit", "lot"], "log": ["cog", "dog"], "lot": ["dot"]}, "i": 4, "a": "hot", "b": "lot"}` | - |
| 18 | `Before: neighbors[a].append(b)` | `{"begin": "hit", "end": "cog", "words": ["hot", "dot", "dog", "lot", "log", "cog"], "vocabulary": ["cog", "dog", "dot", "hit", "hot", "log", "lot"], "neighbors": {"cog": ["dog", "log"], "dog": ["cog", "dot", "log"], "dot": ["dog", "hot", "lot"], "hit": ["hot"], "hot": ["dot", "hit", "lot"], "log": ["cog", "dog"], "lot": ["dot", "hot"]}, "i": 5, "a": "log", "b": "lot"}` | - |
| 19 | `Before: neighbors[b].append(a)` | `{"begin": "hit", "end": "cog", "words": ["hot", "dot", "dog", "lot", "log", "cog"], "vocabulary": ["cog", "dog", "dot", "hit", "hot", "log", "lot"], "neighbors": {"cog": ["dog", "log"], "dog": ["cog", "dot", "log"], "dot": ["dog", "hot", "lot"], "hit": ["hot"], "hot": ["dot", "hit", "lot"], "log": ["cog", "dog", "lot"], "lot": ["dot", "hot"]}, "i": 5, "a": "log", "b": "lot"}` | - |
| 20 | `Before: queue = deque([(begin, 1)])` | `{"begin": "hit", "end": "cog", "words": ["hot", "dot", "dog", "lot", "log", "cog"], "vocabulary": ["cog", "dog", "dot", "hit", "hot", "log", "lot"], "neighbors": {"cog": ["dog", "log"], "dog": ["cog", "dot", "log"], "dot": ["dog", "hot", "lot"], "hit": ["hot"], "hot": ["dot", "hit", "lot"], "log": ["cog", "dog", "lot"], "lot": ["dot", "hot", "log"]}, "i": 6, "a": "lot", "b": "lot"}` | - |
| 21 | `Before: seen = {begin}` | `{"begin": "hit", "end": "cog", "words": ["hot", "dot", "dog", "lot", "log", "cog"], "vocabulary": ["cog", "dog", "dot", "hit", "hot", "log", "lot"], "neighbors": {"cog": ["dog", "log"], "dog": ["cog", "dot", "log"], "dot": ["dog", "hot", "lot"], "hit": ["hot"], "hot": ["dot", "hit", "lot"], "log": ["cog", "dog", "lot"], "lot": ["dot", "hot", "log"]}, "i": 6, "a": "lot", "b": "lot", "queue": [["hit", 1]]}` | - |
| 22 | `Before: word, length = queue.popleft()` | `{"begin": "hit", "end": "cog", "words": ["hot", "dot", "dog", "lot", "log", "cog"], "vocabulary": ["cog", "dog", "dot", "hit", "hot", "log", "lot"], "neighbors": {"cog": ["dog", "log"], "dog": ["cog", "dot", "log"], "dot": ["dog", "hot", "lot"], "hit": ["hot"], "hot": ["dot", "hit", "lot"], "log": ["cog", "dog", "lot"], "lot": ["dot", "hot", "log"]}, "i": 6, "a": "lot", "b": "lot", "queue": [["hit", 1]], "seen": ["hit"]}` | - |
| 23 | `Before: seen.add(candidate)` | `{"begin": "hit", "end": "cog", "words": ["hot", "dot", "dog", "lot", "log", "cog"], "vocabulary": ["cog", "dog", "dot", "hit", "hot", "log", "lot"], "neighbors": {"cog": ["dog", "log"], "dog": ["cog", "dot", "log"], "dot": ["dog", "hot", "lot"], "hit": ["hot"], "hot": ["dot", "hit", "lot"], "log": ["cog", "dog", "lot"], "lot": ["dot", "hot", "log"]}, "i": 6, "a": "lot", "b": "lot", "queue": [], "seen": ["hit"], "word": "hit", "length": 1, "candidate": "hot"}` | - |
| 24 | `Before: queue.append((candidate, length + 1))` | `{"begin": "hit", "end": "cog", "words": ["hot", "dot", "dog", "lot", "log", "cog"], "vocabulary": ["cog", "dog", "dot", "hit", "hot", "log", "lot"], "neighbors": {"cog": ["dog", "log"], "dog": ["cog", "dot", "log"], "dot": ["dog", "hot", "lot"], "hit": ["hot"], "hot": ["dot", "hit", "lot"], "log": ["cog", "dog", "lot"], "lot": ["dot", "hot", "log"]}, "i": 6, "a": "lot", "b": "lot", "queue": [], "seen": ["hit", "hot"], "word": "hit", "length": 1, "candidate": "hot"}` | - |
| 25 | `Before: word, length = queue.popleft()` | `{"begin": "hit", "end": "cog", "words": ["hot", "dot", "dog", "lot", "log", "cog"], "vocabulary": ["cog", "dog", "dot", "hit", "hot", "log", "lot"], "neighbors": {"cog": ["dog", "log"], "dog": ["cog", "dot", "log"], "dot": ["dog", "hot", "lot"], "hit": ["hot"], "hot": ["dot", "hit", "lot"], "log": ["cog", "dog", "lot"], "lot": ["dot", "hot", "log"]}, "i": 6, "a": "lot", "b": "lot", "queue": [["hot", 2]], "seen": ["hit", "hot"], "word": "hit", "length": 1, "candidate": "hot"}` | - |
| 26 | `Before: seen.add(candidate)` | `{"begin": "hit", "end": "cog", "words": ["hot", "dot", "dog", "lot", "log", "cog"], "vocabulary": ["cog", "dog", "dot", "hit", "hot", "log", "lot"], "neighbors": {"cog": ["dog", "log"], "dog": ["cog", "dot", "log"], "dot": ["dog", "hot", "lot"], "hit": ["hot"], "hot": ["dot", "hit", "lot"], "log": ["cog", "dog", "lot"], "lot": ["dot", "hot", "log"]}, "i": 6, "a": "lot", "b": "lot", "queue": [], "seen": ["hit", "hot"], "word": "hot", "length": 2, "candidate": "dot"}` | - |
| 27 | `Before: queue.append((candidate, length + 1))` | `{"begin": "hit", "end": "cog", "words": ["hot", "dot", "dog", "lot", "log", "cog"], "vocabulary": ["cog", "dog", "dot", "hit", "hot", "log", "lot"], "neighbors": {"cog": ["dog", "log"], "dog": ["cog", "dot", "log"], "dot": ["dog", "hot", "lot"], "hit": ["hot"], "hot": ["dot", "hit", "lot"], "log": ["cog", "dog", "lot"], "lot": ["dot", "hot", "log"]}, "i": 6, "a": "lot", "b": "lot", "queue": [], "seen": ["dot", "hit", "hot"], "word": "hot", "length": 2, "candidate": "dot"}` | - |
| 28 | `Before: seen.add(candidate)` | `{"begin": "hit", "end": "cog", "words": ["hot", "dot", "dog", "lot", "log", "cog"], "vocabulary": ["cog", "dog", "dot", "hit", "hot", "log", "lot"], "neighbors": {"cog": ["dog", "log"], "dog": ["cog", "dot", "log"], "dot": ["dog", "hot", "lot"], "hit": ["hot"], "hot": ["dot", "hit", "lot"], "log": ["cog", "dog", "lot"], "lot": ["dot", "hot", "log"]}, "i": 6, "a": "lot", "b": "lot", "queue": [["dot", 3]], "seen": ["dot", "hit", "hot"], "word": "hot", "length": 2, "candidate": "lot"}` | - |
| 29 | `Before: queue.append((candidate, length + 1))` | `{"begin": "hit", "end": "cog", "words": ["hot", "dot", "dog", "lot", "log", "cog"], "vocabulary": ["cog", "dog", "dot", "hit", "hot", "log", "lot"], "neighbors": {"cog": ["dog", "log"], "dog": ["cog", "dot", "log"], "dot": ["dog", "hot", "lot"], "hit": ["hot"], "hot": ["dot", "hit", "lot"], "log": ["cog", "dog", "lot"], "lot": ["dot", "hot", "log"]}, "i": 6, "a": "lot", "b": "lot", "queue": [["dot", 3]], "seen": ["dot", "hit", "hot", "lot"], "word": "hot", "length": 2, "candidate": "lot"}` | - |
| 30 | `Before: word, length = queue.popleft()` | `{"begin": "hit", "end": "cog", "words": ["hot", "dot", "dog", "lot", "log", "cog"], "vocabulary": ["cog", "dog", "dot", "hit", "hot", "log", "lot"], "neighbors": {"cog": ["dog", "log"], "dog": ["cog", "dot", "log"], "dot": ["dog", "hot", "lot"], "hit": ["hot"], "hot": ["dot", "hit", "lot"], "log": ["cog", "dog", "lot"], "lot": ["dot", "hot", "log"]}, "i": 6, "a": "lot", "b": "lot", "queue": [["dot", 3], ["lot", 3]], "seen": ["dot", "hit", "hot", "lot"], "word": "hot", "length": 2, "candidate": "lot"}` | - |
| 31 | `Before: seen.add(candidate)` | `{"begin": "hit", "end": "cog", "words": ["hot", "dot", "dog", "lot", "log", "cog"], "vocabulary": ["cog", "dog", "dot", "hit", "hot", "log", "lot"], "neighbors": {"cog": ["dog", "log"], "dog": ["cog", "dot", "log"], "dot": ["dog", "hot", "lot"], "hit": ["hot"], "hot": ["dot", "hit", "lot"], "log": ["cog", "dog", "lot"], "lot": ["dot", "hot", "log"]}, "i": 6, "a": "lot", "b": "lot", "queue": [["lot", 3]], "seen": ["dot", "hit", "hot", "lot"], "word": "dot", "length": 3, "candidate": "dog"}` | - |
| 32 | `Before: queue.append((candidate, length + 1))` | `{"begin": "hit", "end": "cog", "words": ["hot", "dot", "dog", "lot", "log", "cog"], "vocabulary": ["cog", "dog", "dot", "hit", "hot", "log", "lot"], "neighbors": {"cog": ["dog", "log"], "dog": ["cog", "dot", "log"], "dot": ["dog", "hot", "lot"], "hit": ["hot"], "hot": ["dot", "hit", "lot"], "log": ["cog", "dog", "lot"], "lot": ["dot", "hot", "log"]}, "i": 6, "a": "lot", "b": "lot", "queue": [["lot", 3]], "seen": ["dog", "dot", "hit", "hot", "lot"], "word": "dot", "length": 3, "candidate": "dog"}` | - |
| 33 | `Before: word, length = queue.popleft()` | `{"begin": "hit", "end": "cog", "words": ["hot", "dot", "dog", "lot", "log", "cog"], "vocabulary": ["cog", "dog", "dot", "hit", "hot", "log", "lot"], "neighbors": {"cog": ["dog", "log"], "dog": ["cog", "dot", "log"], "dot": ["dog", "hot", "lot"], "hit": ["hot"], "hot": ["dot", "hit", "lot"], "log": ["cog", "dog", "lot"], "lot": ["dot", "hot", "log"]}, "i": 6, "a": "lot", "b": "lot", "queue": [["lot", 3], ["dog", 4]], "seen": ["dog", "dot", "hit", "hot", "lot"], "word": "dot", "length": 3, "candidate": "lot"}` | - |
| 34 | `Before: seen.add(candidate)` | `{"begin": "hit", "end": "cog", "words": ["hot", "dot", "dog", "lot", "log", "cog"], "vocabulary": ["cog", "dog", "dot", "hit", "hot", "log", "lot"], "neighbors": {"cog": ["dog", "log"], "dog": ["cog", "dot", "log"], "dot": ["dog", "hot", "lot"], "hit": ["hot"], "hot": ["dot", "hit", "lot"], "log": ["cog", "dog", "lot"], "lot": ["dot", "hot", "log"]}, "i": 6, "a": "lot", "b": "lot", "queue": [["dog", 4]], "seen": ["dog", "dot", "hit", "hot", "lot"], "word": "lot", "length": 3, "candidate": "log"}` | - |
| 35 | `Before: queue.append((candidate, length + 1))` | `{"begin": "hit", "end": "cog", "words": ["hot", "dot", "dog", "lot", "log", "cog"], "vocabulary": ["cog", "dog", "dot", "hit", "hot", "log", "lot"], "neighbors": {"cog": ["dog", "log"], "dog": ["cog", "dot", "log"], "dot": ["dog", "hot", "lot"], "hit": ["hot"], "hot": ["dot", "hit", "lot"], "log": ["cog", "dog", "lot"], "lot": ["dot", "hot", "log"]}, "i": 6, "a": "lot", "b": "lot", "queue": [["dog", 4]], "seen": ["dog", "dot", "hit", "hot", "log", "lot"], "word": "lot", "length": 3, "candidate": "log"}` | - |
| 36 | `Before: word, length = queue.popleft()` | `{"begin": "hit", "end": "cog", "words": ["hot", "dot", "dog", "lot", "log", "cog"], "vocabulary": ["cog", "dog", "dot", "hit", "hot", "log", "lot"], "neighbors": {"cog": ["dog", "log"], "dog": ["cog", "dot", "log"], "dot": ["dog", "hot", "lot"], "hit": ["hot"], "hot": ["dot", "hit", "lot"], "log": ["cog", "dog", "lot"], "lot": ["dot", "hot", "log"]}, "i": 6, "a": "lot", "b": "lot", "queue": [["dog", 4], ["log", 4]], "seen": ["dog", "dot", "hit", "hot", "log", "lot"], "word": "lot", "length": 3, "candidate": "log"}` | - |
| 37 | `Before: seen.add(candidate)` | `{"begin": "hit", "end": "cog", "words": ["hot", "dot", "dog", "lot", "log", "cog"], "vocabulary": ["cog", "dog", "dot", "hit", "hot", "log", "lot"], "neighbors": {"cog": ["dog", "log"], "dog": ["cog", "dot", "log"], "dot": ["dog", "hot", "lot"], "hit": ["hot"], "hot": ["dot", "hit", "lot"], "log": ["cog", "dog", "lot"], "lot": ["dot", "hot", "log"]}, "i": 6, "a": "lot", "b": "lot", "queue": [["log", 4]], "seen": ["dog", "dot", "hit", "hot", "log", "lot"], "word": "dog", "length": 4, "candidate": "cog"}` | - |
| 38 | `Before: queue.append((candidate, length + 1))` | `{"begin": "hit", "end": "cog", "words": ["hot", "dot", "dog", "lot", "log", "cog"], "vocabulary": ["cog", "dog", "dot", "hit", "hot", "log", "lot"], "neighbors": {"cog": ["dog", "log"], "dog": ["cog", "dot", "log"], "dot": ["dog", "hot", "lot"], "hit": ["hot"], "hot": ["dot", "hit", "lot"], "log": ["cog", "dog", "lot"], "lot": ["dot", "hot", "log"]}, "i": 6, "a": "lot", "b": "lot", "queue": [["log", 4]], "seen": ["cog", "dog", "dot", "hit", "hot", "log", "lot"], "word": "dog", "length": 4, "candidate": "cog"}` | - |
| 39 | `Before: word, length = queue.popleft()` | `{"begin": "hit", "end": "cog", "words": ["hot", "dot", "dog", "lot", "log", "cog"], "vocabulary": ["cog", "dog", "dot", "hit", "hot", "log", "lot"], "neighbors": {"cog": ["dog", "log"], "dog": ["cog", "dot", "log"], "dot": ["dog", "hot", "lot"], "hit": ["hot"], "hot": ["dot", "hit", "lot"], "log": ["cog", "dog", "lot"], "lot": ["dot", "hot", "log"]}, "i": 6, "a": "lot", "b": "lot", "queue": [["log", 4], ["cog", 5]], "seen": ["cog", "dog", "dot", "hit", "hot", "log", "lot"], "word": "dog", "length": 4, "candidate": "log"}` | - |
| 40 | `Before: word, length = queue.popleft()` | `{"begin": "hit", "end": "cog", "words": ["hot", "dot", "dog", "lot", "log", "cog"], "vocabulary": ["cog", "dog", "dot", "hit", "hot", "log", "lot"], "neighbors": {"cog": ["dog", "log"], "dog": ["cog", "dot", "log"], "dot": ["dog", "hot", "lot"], "hit": ["hot"], "hot": ["dot", "hit", "lot"], "log": ["cog", "dog", "lot"], "lot": ["dot", "hot", "log"]}, "i": 6, "a": "lot", "b": "lot", "queue": [["cog", 5]], "seen": ["cog", "dog", "dot", "hit", "hot", "log", "lot"], "word": "log", "length": 4, "candidate": "lot"}` | - |
| 41 | `Before: return length` | `{"begin": "hit", "end": "cog", "words": ["hot", "dot", "dog", "lot", "log", "cog"], "vocabulary": ["cog", "dog", "dot", "hit", "hot", "log", "lot"], "neighbors": {"cog": ["dog", "log"], "dog": ["cog", "dot", "log"], "dot": ["dog", "hot", "lot"], "hit": ["hot"], "hot": ["dot", "hit", "lot"], "log": ["cog", "dog", "lot"], "lot": ["dot", "hot", "log"]}, "i": 6, "a": "lot", "b": "lot", "queue": [], "seen": ["cog", "dog", "dot", "hit", "hot", "log", "lot"], "word": "cog", "length": 5, "candidate": "lot"}` | - |
| 42 | `Return 5.` | `{"begin": "hit", "end": "cog", "words": ["hot", "dot", "dog", "lot", "log", "cog"], "vocabulary": ["cog", "dog", "dot", "hit", "hot", "log", "lot"], "neighbors": {"cog": ["dog", "log"], "dog": ["cog", "dot", "log"], "dot": ["dog", "hot", "lot"], "hit": ["hot"], "hot": ["dot", "hit", "lot"], "log": ["cog", "dog", "lot"], "lot": ["dot", "hot", "log"]}, "i": 6, "a": "lot", "b": "lot", "queue": [], "seen": ["cog", "dog", "dot", "hit", "hot", "log", "lot"], "word": "cog", "length": 5, "candidate": "lot"}` | `5` |

Returned `5`, matching the notebook example. O(N²L) time and O(N² + NL) auxiliary storage in the coarse worst case, with N words of length L.

### Mental model

- BFS counts unweighted edges, but the required answer counts words. Start the queue distance at one. Dictionary membership alone does not guarantee a route.
- Compare every pair of dictionary words and keep edges between one-letter neighbors, then run BFS.
- O(N²L) time and O(N² + NL) auxiliary storage in the coarse worst case, with N words of length L.

## Generate letter mutations

For each dequeued word, try its single-letter replacements. Remove a dictionary word as soon as it enters the queue.

```python
def ladder_mutations(begin: str, end: str, words: list[str]) -> int:
    remaining = set(words)
    if end not in remaining:
        return 0
    remaining.discard(begin)
    queue = deque([(begin, 1)])
    while queue:
        word, length = queue.popleft()
        if word == end:
            return length
        for i in range(len(word)):
            for letter in 'abcdefghijklmnopqrstuvwxyz':
                if letter == word[i]:
                    continue
                candidate = word[:i] + letter + word[i + 1:]
                if candidate in remaining:
                    remaining.remove(candidate)  # Remove on enqueue, not on dequeue.
                    queue.append((candidate, length + 1))
    return 0
```

| Line / code | What it does |
|---|---|
| 1: `def ladder_mutations(begin: str, end: str, words: list[str]) -> int:` | Update the named runtime state; its values appear in the trace below. |
| 2: `remaining = set(words)` | Update the named runtime state; its values appear in the trace below. |
| 3: `if end not in remaining:` | Check the next traversal condition. |
| 4: `return 0` | Return the result for this component or traversal. |
| 5: `remaining.discard(begin)` | Update the named runtime state; its values appear in the trace below. |
| 6: `queue = deque([(begin, 1)])` | Update the named runtime state; its values appear in the trace below. |
| 7: `while queue:` | Check the next traversal condition. |
| 8: `word, length = queue.popleft()` | Update the named runtime state; its values appear in the trace below. |
| 9: `if word == end:` | Check the next traversal condition. |
| 10: `return length` | Return the result for this component or traversal. |
| 11: `for i in range(len(word)):` | Check the next traversal condition. |
| 12: `for letter in 'abcdefghijklmnopqrstuvwxyz':` | Check the next traversal condition. |
| 13: `if letter == word[i]:` | Check the next traversal condition. |
| 14: `continue` | Update the named runtime state; its values appear in the trace below. |
| 15: `candidate = word[:i] + letter + word[i + 1:]` | Update the named runtime state; its values appear in the trace below. |
| 16: `if candidate in remaining:` | Check the next traversal condition. |
| 17: `remaining.remove(candidate)  # Remove on enqueue, not on dequeue.` | Update the named runtime state; its values appear in the trace below. |
| 18: `queue.append((candidate, length + 1))` | Update the named runtime state; its values appear in the trace below. |
| 19: `return 0` | Return the result for this component or traversal. |

### Arguments `['a', 'c', ['a', 'b', 'c']]`

| Step | Next operation | Runtime state | Output |
|---|---|---|---|
| 0 | `Before: remaining = set(words)` | `{"begin": "a", "end": "c", "words": ["a", "b", "c"]}` | - |
| 1 | `Before: remaining.discard(begin)` | `{"begin": "a", "end": "c", "words": ["a", "b", "c"], "remaining": ["a", "b", "c"]}` | - |
| 2 | `Before: queue = deque([(begin, 1)])` | `{"begin": "a", "end": "c", "words": ["a", "b", "c"], "remaining": ["b", "c"]}` | - |
| 3 | `Before: word, length = queue.popleft()` | `{"begin": "a", "end": "c", "words": ["a", "b", "c"], "remaining": ["b", "c"], "queue": [["a", 1]]}` | - |
| 4 | `Before: remaining.remove(candidate)` | `{"begin": "a", "end": "c", "words": ["a", "b", "c"], "remaining": ["b", "c"], "queue": [], "word": "a", "length": 1, "i": 0, "candidate": "b"}` | - |
| 5 | `Before: queue.append((candidate, length + 1))` | `{"begin": "a", "end": "c", "words": ["a", "b", "c"], "remaining": ["c"], "queue": [], "word": "a", "length": 1, "i": 0, "candidate": "b"}` | - |
| 6 | `Before: remaining.remove(candidate)` | `{"begin": "a", "end": "c", "words": ["a", "b", "c"], "remaining": ["c"], "queue": [["b", 2]], "word": "a", "length": 1, "i": 0, "candidate": "c"}` | - |
| 7 | `Before: queue.append((candidate, length + 1))` | `{"begin": "a", "end": "c", "words": ["a", "b", "c"], "remaining": [], "queue": [["b", 2]], "word": "a", "length": 1, "i": 0, "candidate": "c"}` | - |
| 8 | `Before: word, length = queue.popleft()` | `{"begin": "a", "end": "c", "words": ["a", "b", "c"], "remaining": [], "queue": [["b", 2], ["c", 2]], "word": "a", "length": 1, "i": 0, "candidate": "z"}` | - |
| 9 | `Before: word, length = queue.popleft()` | `{"begin": "a", "end": "c", "words": ["a", "b", "c"], "remaining": [], "queue": [["c", 2]], "word": "b", "length": 2, "i": 0, "candidate": "z"}` | - |
| 10 | `Before: return length` | `{"begin": "a", "end": "c", "words": ["a", "b", "c"], "remaining": [], "queue": [], "word": "c", "length": 2, "i": 0, "candidate": "z"}` | - |
| 11 | `Return 2.` | `{"begin": "a", "end": "c", "words": ["a", "b", "c"], "remaining": [], "queue": [], "word": "c", "length": 2, "i": 0, "candidate": "z"}` | `2` |

Returned `2`, matching the notebook example. O(26 NL²) time in Python, including length-L string creation and hashing. Auxiliary storage is O(NL).

### Arguments `['hit', 'cog', ['hot', 'dot', 'dog', 'lot', 'log', 'cog']]`

| Step | Next operation | Runtime state | Output |
|---|---|---|---|
| 0 | `Before: remaining = set(words)` | `{"begin": "hit", "end": "cog", "words": ["hot", "dot", "dog", "lot", "log", "cog"]}` | - |
| 1 | `Before: remaining.discard(begin)` | `{"begin": "hit", "end": "cog", "words": ["hot", "dot", "dog", "lot", "log", "cog"], "remaining": ["cog", "dog", "dot", "hot", "log", "lot"]}` | - |
| 2 | `Before: queue = deque([(begin, 1)])` | `{"begin": "hit", "end": "cog", "words": ["hot", "dot", "dog", "lot", "log", "cog"], "remaining": ["cog", "dog", "dot", "hot", "log", "lot"]}` | - |
| 3 | `Before: word, length = queue.popleft()` | `{"begin": "hit", "end": "cog", "words": ["hot", "dot", "dog", "lot", "log", "cog"], "remaining": ["cog", "dog", "dot", "hot", "log", "lot"], "queue": [["hit", 1]]}` | - |
| 4 | `Before: remaining.remove(candidate)` | `{"begin": "hit", "end": "cog", "words": ["hot", "dot", "dog", "lot", "log", "cog"], "remaining": ["cog", "dog", "dot", "hot", "log", "lot"], "queue": [], "word": "hit", "length": 1, "i": 1, "candidate": "hot"}` | - |
| 5 | `Before: queue.append((candidate, length + 1))` | `{"begin": "hit", "end": "cog", "words": ["hot", "dot", "dog", "lot", "log", "cog"], "remaining": ["cog", "dog", "dot", "log", "lot"], "queue": [], "word": "hit", "length": 1, "i": 1, "candidate": "hot"}` | - |
| 6 | `Before: word, length = queue.popleft()` | `{"begin": "hit", "end": "cog", "words": ["hot", "dot", "dog", "lot", "log", "cog"], "remaining": ["cog", "dog", "dot", "log", "lot"], "queue": [["hot", 2]], "word": "hit", "length": 1, "i": 2, "candidate": "hiz"}` | - |
| 7 | `Before: remaining.remove(candidate)` | `{"begin": "hit", "end": "cog", "words": ["hot", "dot", "dog", "lot", "log", "cog"], "remaining": ["cog", "dog", "dot", "log", "lot"], "queue": [], "word": "hot", "length": 2, "i": 0, "candidate": "dot"}` | - |
| 8 | `Before: queue.append((candidate, length + 1))` | `{"begin": "hit", "end": "cog", "words": ["hot", "dot", "dog", "lot", "log", "cog"], "remaining": ["cog", "dog", "log", "lot"], "queue": [], "word": "hot", "length": 2, "i": 0, "candidate": "dot"}` | - |
| 9 | `Before: remaining.remove(candidate)` | `{"begin": "hit", "end": "cog", "words": ["hot", "dot", "dog", "lot", "log", "cog"], "remaining": ["cog", "dog", "log", "lot"], "queue": [["dot", 3]], "word": "hot", "length": 2, "i": 0, "candidate": "lot"}` | - |
| 10 | `Before: queue.append((candidate, length + 1))` | `{"begin": "hit", "end": "cog", "words": ["hot", "dot", "dog", "lot", "log", "cog"], "remaining": ["cog", "dog", "log"], "queue": [["dot", 3]], "word": "hot", "length": 2, "i": 0, "candidate": "lot"}` | - |
| 11 | `Before: word, length = queue.popleft()` | `{"begin": "hit", "end": "cog", "words": ["hot", "dot", "dog", "lot", "log", "cog"], "remaining": ["cog", "dog", "log"], "queue": [["dot", 3], ["lot", 3]], "word": "hot", "length": 2, "i": 2, "candidate": "hoz"}` | - |
| 12 | `Before: remaining.remove(candidate)` | `{"begin": "hit", "end": "cog", "words": ["hot", "dot", "dog", "lot", "log", "cog"], "remaining": ["cog", "dog", "log"], "queue": [["lot", 3]], "word": "dot", "length": 3, "i": 2, "candidate": "dog"}` | - |
| 13 | `Before: queue.append((candidate, length + 1))` | `{"begin": "hit", "end": "cog", "words": ["hot", "dot", "dog", "lot", "log", "cog"], "remaining": ["cog", "log"], "queue": [["lot", 3]], "word": "dot", "length": 3, "i": 2, "candidate": "dog"}` | - |
| 14 | `Before: word, length = queue.popleft()` | `{"begin": "hit", "end": "cog", "words": ["hot", "dot", "dog", "lot", "log", "cog"], "remaining": ["cog", "log"], "queue": [["lot", 3], ["dog", 4]], "word": "dot", "length": 3, "i": 2, "candidate": "doz"}` | - |
| 15 | `Before: remaining.remove(candidate)` | `{"begin": "hit", "end": "cog", "words": ["hot", "dot", "dog", "lot", "log", "cog"], "remaining": ["cog", "log"], "queue": [["dog", 4]], "word": "lot", "length": 3, "i": 2, "candidate": "log"}` | - |
| 16 | `Before: queue.append((candidate, length + 1))` | `{"begin": "hit", "end": "cog", "words": ["hot", "dot", "dog", "lot", "log", "cog"], "remaining": ["cog"], "queue": [["dog", 4]], "word": "lot", "length": 3, "i": 2, "candidate": "log"}` | - |
| 17 | `Before: word, length = queue.popleft()` | `{"begin": "hit", "end": "cog", "words": ["hot", "dot", "dog", "lot", "log", "cog"], "remaining": ["cog"], "queue": [["dog", 4], ["log", 4]], "word": "lot", "length": 3, "i": 2, "candidate": "loz"}` | - |
| 18 | `Before: remaining.remove(candidate)` | `{"begin": "hit", "end": "cog", "words": ["hot", "dot", "dog", "lot", "log", "cog"], "remaining": ["cog"], "queue": [["log", 4]], "word": "dog", "length": 4, "i": 0, "candidate": "cog"}` | - |
| 19 | `Before: queue.append((candidate, length + 1))` | `{"begin": "hit", "end": "cog", "words": ["hot", "dot", "dog", "lot", "log", "cog"], "remaining": [], "queue": [["log", 4]], "word": "dog", "length": 4, "i": 0, "candidate": "cog"}` | - |
| 20 | `Before: word, length = queue.popleft()` | `{"begin": "hit", "end": "cog", "words": ["hot", "dot", "dog", "lot", "log", "cog"], "remaining": [], "queue": [["log", 4], ["cog", 5]], "word": "dog", "length": 4, "i": 2, "candidate": "doz"}` | - |
| 21 | `Before: word, length = queue.popleft()` | `{"begin": "hit", "end": "cog", "words": ["hot", "dot", "dog", "lot", "log", "cog"], "remaining": [], "queue": [["cog", 5]], "word": "log", "length": 4, "i": 2, "candidate": "loz"}` | - |
| 22 | `Before: return length` | `{"begin": "hit", "end": "cog", "words": ["hot", "dot", "dog", "lot", "log", "cog"], "remaining": [], "queue": [], "word": "cog", "length": 5, "i": 2, "candidate": "loz"}` | - |
| 23 | `Return 5.` | `{"begin": "hit", "end": "cog", "words": ["hot", "dot", "dog", "lot", "log", "cog"], "remaining": [], "queue": [], "word": "cog", "length": 5, "i": 2, "candidate": "loz"}` | `5` |

Returned `5`, matching the notebook example. O(26 NL²) time in Python, including length-L string creation and hashing. Auxiliary storage is O(NL).

### Mental model

- BFS counts unweighted edges, but the required answer counts words. Start the queue distance at one. Dictionary membership alone does not guarantee a route.
- For each dequeued word, try its single-letter replacements. Remove a dictionary word as soon as it enters the queue.
- O(26 NL²) time in Python, including length-L string creation and hashing. Auxiliary storage is O(NL).
