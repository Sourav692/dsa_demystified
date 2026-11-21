# Reconstruct Itinerary: execution traces

[Notebook](reconstruct_itinerary.ipynb) | [Interactive walkthrough](reconstruct_itinerary.html)

Each row records state before the named line executes. A final return row records the output. These are the same snapshots used by the interactive player.

## Try lexical ticket choices

Try tickets in lexical order. Mark each ticket by its input index and undo it if the remaining tickets cannot be consumed.

```python
def itinerary_backtrack(tickets: list[list[str]]) -> list[str]:
    order = sorted(range(len(tickets)), key=lambda i: (tickets[i][1], i))
    used = [False] * len(tickets)
    route = ["JFK"]
    def visit(airport: str) -> bool:
        if len(route) == len(tickets) + 1:
            return True
        for index in order:
            start, end = tickets[index]
            if start == airport and not used[index]:
                used[index] = True
                route.append(end)
                if visit(end):
                    return True
                route.pop()
                used[index] = False
        return False
    if not visit("JFK"):
        raise ValueError("No complete itinerary starts at JFK.")
    return route
```

| Line / code | What it does |
|---|---|
| 1: `def itinerary_backtrack(tickets: list[list[str]]) -> list[str]:` | Perform the named operation with the state shown in the next trace. |
| 2: `order = sorted(range(len(tickets)), key=lambda i: (tickets[i][1], i))` | Perform the named operation with the state shown in the next trace. |
| 3: `used = [False] * len(tickets)` | Perform the named operation with the state shown in the next trace. |
| 4: `route = ["JFK"]` | Perform the named operation with the state shown in the next trace. |
| 5: `def visit(airport: str) -> bool:` | Perform the named operation with the state shown in the next trace. |
| 6: `if len(route) == len(tickets) + 1:` | Perform the named operation with the state shown in the next trace. |
| 7: `return True` | Return the current result. |
| 8: `for index in order:` | Perform the named operation with the state shown in the next trace. |
| 9: `start, end = tickets[index]` | Perform the named operation with the state shown in the next trace. |
| 10: `if start == airport and not used[index]:` | Perform the named operation with the state shown in the next trace. |
| 11: `used[index] = True` | Perform the named operation with the state shown in the next trace. |
| 12: `route.append(end)` | Perform the named operation with the state shown in the next trace. |
| 13: `if visit(end):` | Perform the named operation with the state shown in the next trace. |
| 14: `return True` | Return the current result. |
| 15: `route.pop()` | Perform the named operation with the state shown in the next trace. |
| 16: `used[index] = False` | Perform the named operation with the state shown in the next trace. |
| 17: `return False` | Return the current result. |
| 18: `if not visit("JFK"):` | Perform the named operation with the state shown in the next trace. |
| 19: `raise ValueError("No complete itinerary starts at JFK.")` | Perform the named operation with the state shown in the next trace. |
| 20: `return route` | Return the current result. |

### Arguments `[[['JFK', 'KUL'], ['JFK', 'NRT'], ['NRT', 'JFK']]]`

```text
Input: [[['JFK', 'KUL'], ['JFK', 'NRT'], ['NRT', 'JFK']]]
Expected output: ['JFK', 'NRT', 'JFK', 'KUL']
```

| Step | Action | Runtime state before operation | Output |
|---|---|---|---|
| 0 | Before: order = sorted(range(len(tickets)), key=lambda i: (tickets[i][1], i)) | `{"tickets": [["JFK", "KUL"], ["JFK", "NRT"], ["NRT", "JFK"]]}` | - |
| 1 | Before: used = [False] * len(tickets) | `{"tickets": [["JFK", "KUL"], ["JFK", "NRT"], ["NRT", "JFK"]], "order": [2, 0, 1]}` | - |
| 2 | Before: route = ["JFK"] | `{"tickets": [["JFK", "KUL"], ["JFK", "NRT"], ["NRT", "JFK"]], "order": [2, 0, 1], "used": [false, false, false]}` | - |
| 3 | Before: def visit(airport: str) -> bool: | `{"tickets": [["JFK", "KUL"], ["JFK", "NRT"], ["NRT", "JFK"]], "order": [2, 0, 1], "used": [false, false, false], "route": ["JFK"]}` | - |
| 4 | Before: if not visit("JFK"): | `{"tickets": [["JFK", "KUL"], ["JFK", "NRT"], ["NRT", "JFK"]], "order": [2, 0, 1], "used": [false, false, false], "route": ["JFK"]}` | - |
| 5 | Before: if len(route) == len(tickets) + 1: | `{"airport": "JFK", "order": [2, 0, 1], "route": ["JFK"], "tickets": [["JFK", "KUL"], ["JFK", "NRT"], ["NRT", "JFK"]], "used": [false, false, false]}` | - |
| 6 | Before: for index in order: | `{"airport": "JFK", "order": [2, 0, 1], "route": ["JFK"], "tickets": [["JFK", "KUL"], ["JFK", "NRT"], ["NRT", "JFK"]], "used": [false, false, false]}` | - |
| 7 | Before: start, end = tickets[index] | `{"airport": "JFK", "order": [2, 0, 1], "route": ["JFK"], "tickets": [["JFK", "KUL"], ["JFK", "NRT"], ["NRT", "JFK"]], "used": [false, false, false], "index": 2}` | - |
| 8 | Before: if start == airport and not used[index]: | `{"airport": "JFK", "order": [2, 0, 1], "route": ["JFK"], "tickets": [["JFK", "KUL"], ["JFK", "NRT"], ["NRT", "JFK"]], "used": [false, false, false], "index": 2, "start": "NRT", "end": "JFK"}` | - |
| 9 | Before: for index in order: | `{"airport": "JFK", "order": [2, 0, 1], "route": ["JFK"], "tickets": [["JFK", "KUL"], ["JFK", "NRT"], ["NRT", "JFK"]], "used": [false, false, false], "index": 2, "start": "NRT", "end": "JFK"}` | - |
| 10 | Before: start, end = tickets[index] | `{"airport": "JFK", "order": [2, 0, 1], "route": ["JFK"], "tickets": [["JFK", "KUL"], ["JFK", "NRT"], ["NRT", "JFK"]], "used": [false, false, false], "index": 0, "start": "NRT", "end": "JFK"}` | - |
| 11 | Before: if start == airport and not used[index]: | `{"airport": "JFK", "order": [2, 0, 1], "route": ["JFK"], "tickets": [["JFK", "KUL"], ["JFK", "NRT"], ["NRT", "JFK"]], "used": [false, false, false], "index": 0, "start": "JFK", "end": "KUL"}` | - |
| 12 | Before: used[index] = True | `{"airport": "JFK", "order": [2, 0, 1], "route": ["JFK"], "tickets": [["JFK", "KUL"], ["JFK", "NRT"], ["NRT", "JFK"]], "used": [false, false, false], "index": 0, "start": "JFK", "end": "KUL"}` | - |
| 13 | Before: route.append(end) | `{"airport": "JFK", "order": [2, 0, 1], "route": ["JFK"], "tickets": [["JFK", "KUL"], ["JFK", "NRT"], ["NRT", "JFK"]], "used": [true, false, false], "index": 0, "start": "JFK", "end": "KUL"}` | - |
| 14 | Before: if visit(end): | `{"airport": "JFK", "order": [2, 0, 1], "route": ["JFK", "KUL"], "tickets": [["JFK", "KUL"], ["JFK", "NRT"], ["NRT", "JFK"]], "used": [true, false, false], "index": 0, "start": "JFK", "end": "KUL"}` | - |
| 15 | Before: if len(route) == len(tickets) + 1: | `{"airport": "KUL", "order": [2, 0, 1], "route": ["JFK", "KUL"], "tickets": [["JFK", "KUL"], ["JFK", "NRT"], ["NRT", "JFK"]], "used": [true, false, false]}` | - |
| 16 | Before: for index in order: | `{"airport": "KUL", "order": [2, 0, 1], "route": ["JFK", "KUL"], "tickets": [["JFK", "KUL"], ["JFK", "NRT"], ["NRT", "JFK"]], "used": [true, false, false]}` | - |
| 17 | Before: start, end = tickets[index] | `{"airport": "KUL", "order": [2, 0, 1], "route": ["JFK", "KUL"], "tickets": [["JFK", "KUL"], ["JFK", "NRT"], ["NRT", "JFK"]], "used": [true, false, false], "index": 2}` | - |
| 18 | Before: if start == airport and not used[index]: | `{"airport": "KUL", "order": [2, 0, 1], "route": ["JFK", "KUL"], "tickets": [["JFK", "KUL"], ["JFK", "NRT"], ["NRT", "JFK"]], "used": [true, false, false], "index": 2, "start": "NRT", "end": "JFK"}` | - |
| 19 | Before: for index in order: | `{"airport": "KUL", "order": [2, 0, 1], "route": ["JFK", "KUL"], "tickets": [["JFK", "KUL"], ["JFK", "NRT"], ["NRT", "JFK"]], "used": [true, false, false], "index": 2, "start": "NRT", "end": "JFK"}` | - |
| 20 | Before: start, end = tickets[index] | `{"airport": "KUL", "order": [2, 0, 1], "route": ["JFK", "KUL"], "tickets": [["JFK", "KUL"], ["JFK", "NRT"], ["NRT", "JFK"]], "used": [true, false, false], "index": 0, "start": "NRT", "end": "JFK"}` | - |
| 21 | Before: if start == airport and not used[index]: | `{"airport": "KUL", "order": [2, 0, 1], "route": ["JFK", "KUL"], "tickets": [["JFK", "KUL"], ["JFK", "NRT"], ["NRT", "JFK"]], "used": [true, false, false], "index": 0, "start": "JFK", "end": "KUL"}` | - |
| 22 | Before: for index in order: | `{"airport": "KUL", "order": [2, 0, 1], "route": ["JFK", "KUL"], "tickets": [["JFK", "KUL"], ["JFK", "NRT"], ["NRT", "JFK"]], "used": [true, false, false], "index": 0, "start": "JFK", "end": "KUL"}` | - |
| 23 | Before: start, end = tickets[index] | `{"airport": "KUL", "order": [2, 0, 1], "route": ["JFK", "KUL"], "tickets": [["JFK", "KUL"], ["JFK", "NRT"], ["NRT", "JFK"]], "used": [true, false, false], "index": 1, "start": "JFK", "end": "KUL"}` | - |
| 24 | Before: if start == airport and not used[index]: | `{"airport": "KUL", "order": [2, 0, 1], "route": ["JFK", "KUL"], "tickets": [["JFK", "KUL"], ["JFK", "NRT"], ["NRT", "JFK"]], "used": [true, false, false], "index": 1, "start": "JFK", "end": "NRT"}` | - |
| 25 | Before: for index in order: | `{"airport": "KUL", "order": [2, 0, 1], "route": ["JFK", "KUL"], "tickets": [["JFK", "KUL"], ["JFK", "NRT"], ["NRT", "JFK"]], "used": [true, false, false], "index": 1, "start": "JFK", "end": "NRT"}` | - |
| 26 | Before: return False | `{"airport": "KUL", "order": [2, 0, 1], "route": ["JFK", "KUL"], "tickets": [["JFK", "KUL"], ["JFK", "NRT"], ["NRT", "JFK"]], "used": [true, false, false], "index": 1, "start": "JFK", "end": "NRT"}` | - |
| 27 | Return from visit. | `{"airport": "KUL", "order": [2, 0, 1], "route": ["JFK", "KUL"], "tickets": [["JFK", "KUL"], ["JFK", "NRT"], ["NRT", "JFK"]], "used": [true, false, false], "index": 1, "start": "JFK", "end": "NRT"}` | - |
| 28 | Before: route.pop() | `{"airport": "JFK", "order": [2, 0, 1], "route": ["JFK", "KUL"], "tickets": [["JFK", "KUL"], ["JFK", "NRT"], ["NRT", "JFK"]], "used": [true, false, false], "index": 0, "start": "JFK", "end": "KUL"}` | - |
| 29 | Before: used[index] = False | `{"airport": "JFK", "order": [2, 0, 1], "route": ["JFK"], "tickets": [["JFK", "KUL"], ["JFK", "NRT"], ["NRT", "JFK"]], "used": [true, false, false], "index": 0, "start": "JFK", "end": "KUL"}` | - |
| 30 | Before: for index in order: | `{"airport": "JFK", "order": [2, 0, 1], "route": ["JFK"], "tickets": [["JFK", "KUL"], ["JFK", "NRT"], ["NRT", "JFK"]], "used": [false, false, false], "index": 0, "start": "JFK", "end": "KUL"}` | - |
| 31 | Before: start, end = tickets[index] | `{"airport": "JFK", "order": [2, 0, 1], "route": ["JFK"], "tickets": [["JFK", "KUL"], ["JFK", "NRT"], ["NRT", "JFK"]], "used": [false, false, false], "index": 1, "start": "JFK", "end": "KUL"}` | - |
| 32 | Before: if start == airport and not used[index]: | `{"airport": "JFK", "order": [2, 0, 1], "route": ["JFK"], "tickets": [["JFK", "KUL"], ["JFK", "NRT"], ["NRT", "JFK"]], "used": [false, false, false], "index": 1, "start": "JFK", "end": "NRT"}` | - |
| 33 | Before: used[index] = True | `{"airport": "JFK", "order": [2, 0, 1], "route": ["JFK"], "tickets": [["JFK", "KUL"], ["JFK", "NRT"], ["NRT", "JFK"]], "used": [false, false, false], "index": 1, "start": "JFK", "end": "NRT"}` | - |
| 34 | Before: route.append(end) | `{"airport": "JFK", "order": [2, 0, 1], "route": ["JFK"], "tickets": [["JFK", "KUL"], ["JFK", "NRT"], ["NRT", "JFK"]], "used": [false, true, false], "index": 1, "start": "JFK", "end": "NRT"}` | - |
| 35 | Before: if visit(end): | `{"airport": "JFK", "order": [2, 0, 1], "route": ["JFK", "NRT"], "tickets": [["JFK", "KUL"], ["JFK", "NRT"], ["NRT", "JFK"]], "used": [false, true, false], "index": 1, "start": "JFK", "end": "NRT"}` | - |
| 36 | Before: if len(route) == len(tickets) + 1: | `{"airport": "NRT", "order": [2, 0, 1], "route": ["JFK", "NRT"], "tickets": [["JFK", "KUL"], ["JFK", "NRT"], ["NRT", "JFK"]], "used": [false, true, false]}` | - |
| 37 | Before: for index in order: | `{"airport": "NRT", "order": [2, 0, 1], "route": ["JFK", "NRT"], "tickets": [["JFK", "KUL"], ["JFK", "NRT"], ["NRT", "JFK"]], "used": [false, true, false]}` | - |
| 38 | Before: start, end = tickets[index] | `{"airport": "NRT", "order": [2, 0, 1], "route": ["JFK", "NRT"], "tickets": [["JFK", "KUL"], ["JFK", "NRT"], ["NRT", "JFK"]], "used": [false, true, false], "index": 2}` | - |
| 39 | Before: if start == airport and not used[index]: | `{"airport": "NRT", "order": [2, 0, 1], "route": ["JFK", "NRT"], "tickets": [["JFK", "KUL"], ["JFK", "NRT"], ["NRT", "JFK"]], "used": [false, true, false], "index": 2, "start": "NRT", "end": "JFK"}` | - |
| 40 | Before: used[index] = True | `{"airport": "NRT", "order": [2, 0, 1], "route": ["JFK", "NRT"], "tickets": [["JFK", "KUL"], ["JFK", "NRT"], ["NRT", "JFK"]], "used": [false, true, false], "index": 2, "start": "NRT", "end": "JFK"}` | - |
| 41 | Before: route.append(end) | `{"airport": "NRT", "order": [2, 0, 1], "route": ["JFK", "NRT"], "tickets": [["JFK", "KUL"], ["JFK", "NRT"], ["NRT", "JFK"]], "used": [false, true, true], "index": 2, "start": "NRT", "end": "JFK"}` | - |
| 42 | Before: if visit(end): | `{"airport": "NRT", "order": [2, 0, 1], "route": ["JFK", "NRT", "JFK"], "tickets": [["JFK", "KUL"], ["JFK", "NRT"], ["NRT", "JFK"]], "used": [false, true, true], "index": 2, "start": "NRT", "end": "JFK"}` | - |
| 43 | Before: if len(route) == len(tickets) + 1: | `{"airport": "JFK", "order": [2, 0, 1], "route": ["JFK", "NRT", "JFK"], "tickets": [["JFK", "KUL"], ["JFK", "NRT"], ["NRT", "JFK"]], "used": [false, true, true]}` | - |
| 44 | Before: for index in order: | `{"airport": "JFK", "order": [2, 0, 1], "route": ["JFK", "NRT", "JFK"], "tickets": [["JFK", "KUL"], ["JFK", "NRT"], ["NRT", "JFK"]], "used": [false, true, true]}` | - |
| 45 | Before: start, end = tickets[index] | `{"airport": "JFK", "order": [2, 0, 1], "route": ["JFK", "NRT", "JFK"], "tickets": [["JFK", "KUL"], ["JFK", "NRT"], ["NRT", "JFK"]], "used": [false, true, true], "index": 2}` | - |
| 46 | Before: if start == airport and not used[index]: | `{"airport": "JFK", "order": [2, 0, 1], "route": ["JFK", "NRT", "JFK"], "tickets": [["JFK", "KUL"], ["JFK", "NRT"], ["NRT", "JFK"]], "used": [false, true, true], "index": 2, "start": "NRT", "end": "JFK"}` | - |
| 47 | Before: for index in order: | `{"airport": "JFK", "order": [2, 0, 1], "route": ["JFK", "NRT", "JFK"], "tickets": [["JFK", "KUL"], ["JFK", "NRT"], ["NRT", "JFK"]], "used": [false, true, true], "index": 2, "start": "NRT", "end": "JFK"}` | - |
| 48 | Before: start, end = tickets[index] | `{"airport": "JFK", "order": [2, 0, 1], "route": ["JFK", "NRT", "JFK"], "tickets": [["JFK", "KUL"], ["JFK", "NRT"], ["NRT", "JFK"]], "used": [false, true, true], "index": 0, "start": "NRT", "end": "JFK"}` | - |
| 49 | Before: if start == airport and not used[index]: | `{"airport": "JFK", "order": [2, 0, 1], "route": ["JFK", "NRT", "JFK"], "tickets": [["JFK", "KUL"], ["JFK", "NRT"], ["NRT", "JFK"]], "used": [false, true, true], "index": 0, "start": "JFK", "end": "KUL"}` | - |
| 50 | Before: used[index] = True | `{"airport": "JFK", "order": [2, 0, 1], "route": ["JFK", "NRT", "JFK"], "tickets": [["JFK", "KUL"], ["JFK", "NRT"], ["NRT", "JFK"]], "used": [false, true, true], "index": 0, "start": "JFK", "end": "KUL"}` | - |
| 51 | Before: route.append(end) | `{"airport": "JFK", "order": [2, 0, 1], "route": ["JFK", "NRT", "JFK"], "tickets": [["JFK", "KUL"], ["JFK", "NRT"], ["NRT", "JFK"]], "used": [true, true, true], "index": 0, "start": "JFK", "end": "KUL"}` | - |
| 52 | Before: if visit(end): | `{"airport": "JFK", "order": [2, 0, 1], "route": ["JFK", "NRT", "JFK", "KUL"], "tickets": [["JFK", "KUL"], ["JFK", "NRT"], ["NRT", "JFK"]], "used": [true, true, true], "index": 0, "start": "JFK", "end": "KUL"}` | - |
| 53 | Before: if len(route) == len(tickets) + 1: | `{"airport": "KUL", "order": [2, 0, 1], "route": ["JFK", "NRT", "JFK", "KUL"], "tickets": [["JFK", "KUL"], ["JFK", "NRT"], ["NRT", "JFK"]], "used": [true, true, true]}` | - |
| 54 | Before: return True | `{"airport": "KUL", "order": [2, 0, 1], "route": ["JFK", "NRT", "JFK", "KUL"], "tickets": [["JFK", "KUL"], ["JFK", "NRT"], ["NRT", "JFK"]], "used": [true, true, true]}` | - |
| 55 | Return from visit. | `{"airport": "KUL", "order": [2, 0, 1], "route": ["JFK", "NRT", "JFK", "KUL"], "tickets": [["JFK", "KUL"], ["JFK", "NRT"], ["NRT", "JFK"]], "used": [true, true, true]}` | - |
| 56 | Before: return True | `{"airport": "JFK", "order": [2, 0, 1], "route": ["JFK", "NRT", "JFK", "KUL"], "tickets": [["JFK", "KUL"], ["JFK", "NRT"], ["NRT", "JFK"]], "used": [true, true, true], "index": 0, "start": "JFK", "end": "KUL"}` | - |
| 57 | Return from visit. | `{"airport": "JFK", "order": [2, 0, 1], "route": ["JFK", "NRT", "JFK", "KUL"], "tickets": [["JFK", "KUL"], ["JFK", "NRT"], ["NRT", "JFK"]], "used": [true, true, true], "index": 0, "start": "JFK", "end": "KUL"}` | - |
| 58 | Before: return True | `{"airport": "NRT", "order": [2, 0, 1], "route": ["JFK", "NRT", "JFK", "KUL"], "tickets": [["JFK", "KUL"], ["JFK", "NRT"], ["NRT", "JFK"]], "used": [true, true, true], "index": 2, "start": "NRT", "end": "JFK"}` | - |
| 59 | Return from visit. | `{"airport": "NRT", "order": [2, 0, 1], "route": ["JFK", "NRT", "JFK", "KUL"], "tickets": [["JFK", "KUL"], ["JFK", "NRT"], ["NRT", "JFK"]], "used": [true, true, true], "index": 2, "start": "NRT", "end": "JFK"}` | - |
| 60 | Before: return True | `{"airport": "JFK", "order": [2, 0, 1], "route": ["JFK", "NRT", "JFK", "KUL"], "tickets": [["JFK", "KUL"], ["JFK", "NRT"], ["NRT", "JFK"]], "used": [true, true, true], "index": 1, "start": "JFK", "end": "NRT"}` | - |
| 61 | Return from visit. | `{"airport": "JFK", "order": [2, 0, 1], "route": ["JFK", "NRT", "JFK", "KUL"], "tickets": [["JFK", "KUL"], ["JFK", "NRT"], ["NRT", "JFK"]], "used": [true, true, true], "index": 1, "start": "JFK", "end": "NRT"}` | - |
| 62 | Before: return route | `{"tickets": [["JFK", "KUL"], ["JFK", "NRT"], ["NRT", "JFK"]], "order": [2, 0, 1], "used": [true, true, true], "route": ["JFK", "NRT", "JFK", "KUL"]}` | - |
| 63 | Return ['JFK', 'NRT', 'JFK', 'KUL']. | `{"tickets": [["JFK", "KUL"], ["JFK", "NRT"], ["NRT", "JFK"]], "order": [2, 0, 1], "used": [true, true, true], "route": ["JFK", "NRT", "JFK", "KUL"]}` | `['JFK', 'NRT', 'JFK', 'KUL']` |

Returned `['JFK', 'NRT', 'JFK', 'KUL']`, matching the notebook assertions. O(E·E!) time as a loose worst-case bound; O(E) auxiliary graph order, used flags, and recursion state.

### Arguments `[[['JFK', 'AAA']]]`

```text
Input: [[['JFK', 'AAA']]]
Expected output: ['JFK', 'AAA']
```

| Step | Action | Runtime state before operation | Output |
|---|---|---|---|
| 0 | Before: order = sorted(range(len(tickets)), key=lambda i: (tickets[i][1], i)) | `{"tickets": [["JFK", "AAA"]]}` | - |
| 1 | Before: used = [False] * len(tickets) | `{"tickets": [["JFK", "AAA"]], "order": [0]}` | - |
| 2 | Before: route = ["JFK"] | `{"tickets": [["JFK", "AAA"]], "order": [0], "used": [false]}` | - |
| 3 | Before: def visit(airport: str) -> bool: | `{"tickets": [["JFK", "AAA"]], "order": [0], "used": [false], "route": ["JFK"]}` | - |
| 4 | Before: if not visit("JFK"): | `{"tickets": [["JFK", "AAA"]], "order": [0], "used": [false], "route": ["JFK"]}` | - |
| 5 | Before: if len(route) == len(tickets) + 1: | `{"airport": "JFK", "order": [0], "route": ["JFK"], "tickets": [["JFK", "AAA"]], "used": [false]}` | - |
| 6 | Before: for index in order: | `{"airport": "JFK", "order": [0], "route": ["JFK"], "tickets": [["JFK", "AAA"]], "used": [false]}` | - |
| 7 | Before: start, end = tickets[index] | `{"airport": "JFK", "order": [0], "route": ["JFK"], "tickets": [["JFK", "AAA"]], "used": [false], "index": 0}` | - |
| 8 | Before: if start == airport and not used[index]: | `{"airport": "JFK", "order": [0], "route": ["JFK"], "tickets": [["JFK", "AAA"]], "used": [false], "index": 0, "start": "JFK", "end": "AAA"}` | - |
| 9 | Before: used[index] = True | `{"airport": "JFK", "order": [0], "route": ["JFK"], "tickets": [["JFK", "AAA"]], "used": [false], "index": 0, "start": "JFK", "end": "AAA"}` | - |
| 10 | Before: route.append(end) | `{"airport": "JFK", "order": [0], "route": ["JFK"], "tickets": [["JFK", "AAA"]], "used": [true], "index": 0, "start": "JFK", "end": "AAA"}` | - |
| 11 | Before: if visit(end): | `{"airport": "JFK", "order": [0], "route": ["JFK", "AAA"], "tickets": [["JFK", "AAA"]], "used": [true], "index": 0, "start": "JFK", "end": "AAA"}` | - |
| 12 | Before: if len(route) == len(tickets) + 1: | `{"airport": "AAA", "order": [0], "route": ["JFK", "AAA"], "tickets": [["JFK", "AAA"]], "used": [true]}` | - |
| 13 | Before: return True | `{"airport": "AAA", "order": [0], "route": ["JFK", "AAA"], "tickets": [["JFK", "AAA"]], "used": [true]}` | - |
| 14 | Return from visit. | `{"airport": "AAA", "order": [0], "route": ["JFK", "AAA"], "tickets": [["JFK", "AAA"]], "used": [true]}` | - |
| 15 | Before: return True | `{"airport": "JFK", "order": [0], "route": ["JFK", "AAA"], "tickets": [["JFK", "AAA"]], "used": [true], "index": 0, "start": "JFK", "end": "AAA"}` | - |
| 16 | Return from visit. | `{"airport": "JFK", "order": [0], "route": ["JFK", "AAA"], "tickets": [["JFK", "AAA"]], "used": [true], "index": 0, "start": "JFK", "end": "AAA"}` | - |
| 17 | Before: return route | `{"tickets": [["JFK", "AAA"]], "order": [0], "used": [true], "route": ["JFK", "AAA"]}` | - |
| 18 | Return ['JFK', 'AAA']. | `{"tickets": [["JFK", "AAA"]], "order": [0], "used": [true], "route": ["JFK", "AAA"]}` | `['JFK', 'AAA']` |

Returned `['JFK', 'AAA']`, matching the notebook assertions. O(E·E!) time as a loose worst-case bound; O(E) auxiliary graph order, used flags, and recursion state.

### Mental model

- Tickets are edges. Preserve duplicate occurrences instead of deduplicating destinations.
- A lexical outgoing choice may lead to a temporary dead end. Postorder insertion repairs its final placement.
- Reverse the finished route exactly once.
- Related practice: Course Schedule orders vertices by dependency, Word Ladder minimizes hop count, and Network Delay minimizes travel time.

## Lexical Hierholzer traversal

Follow the smallest unused destination. Append airports only after they have no unused outgoing tickets, then reverse the route.

```python
def itinerary_hierholzer(tickets: list[list[str]]) -> list[str]:
    graph = {}
    for start, end in sorted(tickets, reverse=True):
        graph.setdefault(start, []).append(end)
    stack = ["JFK"]
    reverse_route = []
    while stack:
        airport = stack[-1]
        if graph.get(airport):
            stack.append(graph[airport].pop())  # Smallest remaining destination.
        else:
            reverse_route.append(stack.pop())  # Finish a vertex only after its edges.
    return reverse_route[::-1]
```

| Line / code | What it does |
|---|---|
| 1: `def itinerary_hierholzer(tickets: list[list[str]]) -> list[str]:` | Perform the named operation with the state shown in the next trace. |
| 2: `graph = {}` | Perform the named operation with the state shown in the next trace. |
| 3: `for start, end in sorted(tickets, reverse=True):` | Perform the named operation with the state shown in the next trace. |
| 4: `graph.setdefault(start, []).append(end)` | Perform the named operation with the state shown in the next trace. |
| 5: `stack = ["JFK"]` | Perform the named operation with the state shown in the next trace. |
| 6: `reverse_route = []` | Perform the named operation with the state shown in the next trace. |
| 7: `while stack:` | Perform the named operation with the state shown in the next trace. |
| 8: `airport = stack[-1]` | Perform the named operation with the state shown in the next trace. |
| 9: `if graph.get(airport):` | Perform the named operation with the state shown in the next trace. |
| 10: `stack.append(graph[airport].pop())  # Smallest remaining destination.` | Perform the named operation with the state shown in the next trace. |
| 11: `else:` | Perform the named operation with the state shown in the next trace. |
| 12: `reverse_route.append(stack.pop())  # Finish a vertex only after its edges.` | Perform the named operation with the state shown in the next trace. |
| 13: `return reverse_route[::-1]` | Return the current result. |

### Arguments `[[['JFK', 'KUL'], ['JFK', 'NRT'], ['NRT', 'JFK']]]`

```text
Input: [[['JFK', 'KUL'], ['JFK', 'NRT'], ['NRT', 'JFK']]]
Expected output: ['JFK', 'NRT', 'JFK', 'KUL']
```

| Step | Action | Runtime state before operation | Output |
|---|---|---|---|
| 0 | Before: graph = {} | `{"tickets": [["JFK", "KUL"], ["JFK", "NRT"], ["NRT", "JFK"]]}` | - |
| 1 | Before: for start, end in sorted(tickets, reverse=True): | `{"tickets": [["JFK", "KUL"], ["JFK", "NRT"], ["NRT", "JFK"]], "graph": {}}` | - |
| 2 | Before: graph.setdefault(start, []).append(end) | `{"tickets": [["JFK", "KUL"], ["JFK", "NRT"], ["NRT", "JFK"]], "graph": {}, "start": "NRT", "end": "JFK"}` | - |
| 3 | Before: for start, end in sorted(tickets, reverse=True): | `{"tickets": [["JFK", "KUL"], ["JFK", "NRT"], ["NRT", "JFK"]], "graph": {"NRT": ["JFK"]}, "start": "NRT", "end": "JFK"}` | - |
| 4 | Before: graph.setdefault(start, []).append(end) | `{"tickets": [["JFK", "KUL"], ["JFK", "NRT"], ["NRT", "JFK"]], "graph": {"NRT": ["JFK"]}, "start": "JFK", "end": "NRT"}` | - |
| 5 | Before: for start, end in sorted(tickets, reverse=True): | `{"tickets": [["JFK", "KUL"], ["JFK", "NRT"], ["NRT", "JFK"]], "graph": {"NRT": ["JFK"], "JFK": ["NRT"]}, "start": "JFK", "end": "NRT"}` | - |
| 6 | Before: graph.setdefault(start, []).append(end) | `{"tickets": [["JFK", "KUL"], ["JFK", "NRT"], ["NRT", "JFK"]], "graph": {"NRT": ["JFK"], "JFK": ["NRT"]}, "start": "JFK", "end": "KUL"}` | - |
| 7 | Before: for start, end in sorted(tickets, reverse=True): | `{"tickets": [["JFK", "KUL"], ["JFK", "NRT"], ["NRT", "JFK"]], "graph": {"NRT": ["JFK"], "JFK": ["NRT", "KUL"]}, "start": "JFK", "end": "KUL"}` | - |
| 8 | Before: stack = ["JFK"] | `{"tickets": [["JFK", "KUL"], ["JFK", "NRT"], ["NRT", "JFK"]], "graph": {"NRT": ["JFK"], "JFK": ["NRT", "KUL"]}, "start": "JFK", "end": "KUL"}` | - |
| 9 | Before: reverse_route = [] | `{"tickets": [["JFK", "KUL"], ["JFK", "NRT"], ["NRT", "JFK"]], "graph": {"NRT": ["JFK"], "JFK": ["NRT", "KUL"]}, "start": "JFK", "end": "KUL", "stack": ["JFK"]}` | - |
| 10 | Before: while stack: | `{"tickets": [["JFK", "KUL"], ["JFK", "NRT"], ["NRT", "JFK"]], "graph": {"NRT": ["JFK"], "JFK": ["NRT", "KUL"]}, "start": "JFK", "end": "KUL", "stack": ["JFK"], "reverse_route": []}` | - |
| 11 | Before: airport = stack[-1] | `{"tickets": [["JFK", "KUL"], ["JFK", "NRT"], ["NRT", "JFK"]], "graph": {"NRT": ["JFK"], "JFK": ["NRT", "KUL"]}, "start": "JFK", "end": "KUL", "stack": ["JFK"], "reverse_route": []}` | - |
| 12 | Before: if graph.get(airport): | `{"tickets": [["JFK", "KUL"], ["JFK", "NRT"], ["NRT", "JFK"]], "graph": {"NRT": ["JFK"], "JFK": ["NRT", "KUL"]}, "start": "JFK", "end": "KUL", "stack": ["JFK"], "reverse_route": [], "airport": "JFK"}` | - |
| 13 | Before: stack.append(graph[airport].pop())  | `{"tickets": [["JFK", "KUL"], ["JFK", "NRT"], ["NRT", "JFK"]], "graph": {"NRT": ["JFK"], "JFK": ["NRT", "KUL"]}, "start": "JFK", "end": "KUL", "stack": ["JFK"], "reverse_route": [], "airport": "JFK"}` | - |
| 14 | Before: while stack: | `{"tickets": [["JFK", "KUL"], ["JFK", "NRT"], ["NRT", "JFK"]], "graph": {"NRT": ["JFK"], "JFK": ["NRT"]}, "start": "JFK", "end": "KUL", "stack": ["JFK", "KUL"], "reverse_route": [], "airport": "JFK"}` | - |
| 15 | Before: airport = stack[-1] | `{"tickets": [["JFK", "KUL"], ["JFK", "NRT"], ["NRT", "JFK"]], "graph": {"NRT": ["JFK"], "JFK": ["NRT"]}, "start": "JFK", "end": "KUL", "stack": ["JFK", "KUL"], "reverse_route": [], "airport": "JFK"}` | - |
| 16 | Before: if graph.get(airport): | `{"tickets": [["JFK", "KUL"], ["JFK", "NRT"], ["NRT", "JFK"]], "graph": {"NRT": ["JFK"], "JFK": ["NRT"]}, "start": "JFK", "end": "KUL", "stack": ["JFK", "KUL"], "reverse_route": [], "airport": "KUL"}` | - |
| 17 | Before: reverse_route.append(stack.pop())  | `{"tickets": [["JFK", "KUL"], ["JFK", "NRT"], ["NRT", "JFK"]], "graph": {"NRT": ["JFK"], "JFK": ["NRT"]}, "start": "JFK", "end": "KUL", "stack": ["JFK", "KUL"], "reverse_route": [], "airport": "KUL"}` | - |
| 18 | Before: while stack: | `{"tickets": [["JFK", "KUL"], ["JFK", "NRT"], ["NRT", "JFK"]], "graph": {"NRT": ["JFK"], "JFK": ["NRT"]}, "start": "JFK", "end": "KUL", "stack": ["JFK"], "reverse_route": ["KUL"], "airport": "KUL"}` | - |
| 19 | Before: airport = stack[-1] | `{"tickets": [["JFK", "KUL"], ["JFK", "NRT"], ["NRT", "JFK"]], "graph": {"NRT": ["JFK"], "JFK": ["NRT"]}, "start": "JFK", "end": "KUL", "stack": ["JFK"], "reverse_route": ["KUL"], "airport": "KUL"}` | - |
| 20 | Before: if graph.get(airport): | `{"tickets": [["JFK", "KUL"], ["JFK", "NRT"], ["NRT", "JFK"]], "graph": {"NRT": ["JFK"], "JFK": ["NRT"]}, "start": "JFK", "end": "KUL", "stack": ["JFK"], "reverse_route": ["KUL"], "airport": "JFK"}` | - |
| 21 | Before: stack.append(graph[airport].pop())  | `{"tickets": [["JFK", "KUL"], ["JFK", "NRT"], ["NRT", "JFK"]], "graph": {"NRT": ["JFK"], "JFK": ["NRT"]}, "start": "JFK", "end": "KUL", "stack": ["JFK"], "reverse_route": ["KUL"], "airport": "JFK"}` | - |
| 22 | Before: while stack: | `{"tickets": [["JFK", "KUL"], ["JFK", "NRT"], ["NRT", "JFK"]], "graph": {"NRT": ["JFK"], "JFK": []}, "start": "JFK", "end": "KUL", "stack": ["JFK", "NRT"], "reverse_route": ["KUL"], "airport": "JFK"}` | - |
| 23 | Before: airport = stack[-1] | `{"tickets": [["JFK", "KUL"], ["JFK", "NRT"], ["NRT", "JFK"]], "graph": {"NRT": ["JFK"], "JFK": []}, "start": "JFK", "end": "KUL", "stack": ["JFK", "NRT"], "reverse_route": ["KUL"], "airport": "JFK"}` | - |
| 24 | Before: if graph.get(airport): | `{"tickets": [["JFK", "KUL"], ["JFK", "NRT"], ["NRT", "JFK"]], "graph": {"NRT": ["JFK"], "JFK": []}, "start": "JFK", "end": "KUL", "stack": ["JFK", "NRT"], "reverse_route": ["KUL"], "airport": "NRT"}` | - |
| 25 | Before: stack.append(graph[airport].pop())  | `{"tickets": [["JFK", "KUL"], ["JFK", "NRT"], ["NRT", "JFK"]], "graph": {"NRT": ["JFK"], "JFK": []}, "start": "JFK", "end": "KUL", "stack": ["JFK", "NRT"], "reverse_route": ["KUL"], "airport": "NRT"}` | - |
| 26 | Before: while stack: | `{"tickets": [["JFK", "KUL"], ["JFK", "NRT"], ["NRT", "JFK"]], "graph": {"NRT": [], "JFK": []}, "start": "JFK", "end": "KUL", "stack": ["JFK", "NRT", "JFK"], "reverse_route": ["KUL"], "airport": "NRT"}` | - |
| 27 | Before: airport = stack[-1] | `{"tickets": [["JFK", "KUL"], ["JFK", "NRT"], ["NRT", "JFK"]], "graph": {"NRT": [], "JFK": []}, "start": "JFK", "end": "KUL", "stack": ["JFK", "NRT", "JFK"], "reverse_route": ["KUL"], "airport": "NRT"}` | - |
| 28 | Before: if graph.get(airport): | `{"tickets": [["JFK", "KUL"], ["JFK", "NRT"], ["NRT", "JFK"]], "graph": {"NRT": [], "JFK": []}, "start": "JFK", "end": "KUL", "stack": ["JFK", "NRT", "JFK"], "reverse_route": ["KUL"], "airport": "JFK"}` | - |
| 29 | Before: reverse_route.append(stack.pop())  | `{"tickets": [["JFK", "KUL"], ["JFK", "NRT"], ["NRT", "JFK"]], "graph": {"NRT": [], "JFK": []}, "start": "JFK", "end": "KUL", "stack": ["JFK", "NRT", "JFK"], "reverse_route": ["KUL"], "airport": "JFK"}` | - |
| 30 | Before: while stack: | `{"tickets": [["JFK", "KUL"], ["JFK", "NRT"], ["NRT", "JFK"]], "graph": {"NRT": [], "JFK": []}, "start": "JFK", "end": "KUL", "stack": ["JFK", "NRT"], "reverse_route": ["KUL", "JFK"], "airport": "JFK"}` | - |
| 31 | Before: airport = stack[-1] | `{"tickets": [["JFK", "KUL"], ["JFK", "NRT"], ["NRT", "JFK"]], "graph": {"NRT": [], "JFK": []}, "start": "JFK", "end": "KUL", "stack": ["JFK", "NRT"], "reverse_route": ["KUL", "JFK"], "airport": "JFK"}` | - |
| 32 | Before: if graph.get(airport): | `{"tickets": [["JFK", "KUL"], ["JFK", "NRT"], ["NRT", "JFK"]], "graph": {"NRT": [], "JFK": []}, "start": "JFK", "end": "KUL", "stack": ["JFK", "NRT"], "reverse_route": ["KUL", "JFK"], "airport": "NRT"}` | - |
| 33 | Before: reverse_route.append(stack.pop())  | `{"tickets": [["JFK", "KUL"], ["JFK", "NRT"], ["NRT", "JFK"]], "graph": {"NRT": [], "JFK": []}, "start": "JFK", "end": "KUL", "stack": ["JFK", "NRT"], "reverse_route": ["KUL", "JFK"], "airport": "NRT"}` | - |
| 34 | Before: while stack: | `{"tickets": [["JFK", "KUL"], ["JFK", "NRT"], ["NRT", "JFK"]], "graph": {"NRT": [], "JFK": []}, "start": "JFK", "end": "KUL", "stack": ["JFK"], "reverse_route": ["KUL", "JFK", "NRT"], "airport": "NRT"}` | - |
| 35 | Before: airport = stack[-1] | `{"tickets": [["JFK", "KUL"], ["JFK", "NRT"], ["NRT", "JFK"]], "graph": {"NRT": [], "JFK": []}, "start": "JFK", "end": "KUL", "stack": ["JFK"], "reverse_route": ["KUL", "JFK", "NRT"], "airport": "NRT"}` | - |
| 36 | Before: if graph.get(airport): | `{"tickets": [["JFK", "KUL"], ["JFK", "NRT"], ["NRT", "JFK"]], "graph": {"NRT": [], "JFK": []}, "start": "JFK", "end": "KUL", "stack": ["JFK"], "reverse_route": ["KUL", "JFK", "NRT"], "airport": "JFK"}` | - |
| 37 | Before: reverse_route.append(stack.pop())  | `{"tickets": [["JFK", "KUL"], ["JFK", "NRT"], ["NRT", "JFK"]], "graph": {"NRT": [], "JFK": []}, "start": "JFK", "end": "KUL", "stack": ["JFK"], "reverse_route": ["KUL", "JFK", "NRT"], "airport": "JFK"}` | - |
| 38 | Before: while stack: | `{"tickets": [["JFK", "KUL"], ["JFK", "NRT"], ["NRT", "JFK"]], "graph": {"NRT": [], "JFK": []}, "start": "JFK", "end": "KUL", "stack": [], "reverse_route": ["KUL", "JFK", "NRT", "JFK"], "airport": "JFK"}` | - |
| 39 | Before: return reverse_route[::-1] | `{"tickets": [["JFK", "KUL"], ["JFK", "NRT"], ["NRT", "JFK"]], "graph": {"NRT": [], "JFK": []}, "start": "JFK", "end": "KUL", "stack": [], "reverse_route": ["KUL", "JFK", "NRT", "JFK"], "airport": "JFK"}` | - |
| 40 | Return ['JFK', 'NRT', 'JFK', 'KUL']. | `{"tickets": [["JFK", "KUL"], ["JFK", "NRT"], ["NRT", "JFK"]], "graph": {"NRT": [], "JFK": []}, "start": "JFK", "end": "KUL", "stack": [], "reverse_route": ["KUL", "JFK", "NRT", "JFK"], "airport": "JFK"}` | `['JFK', 'NRT', 'JFK', 'KUL']` |

Returned `['JFK', 'NRT', 'JFK', 'KUL']`, matching the notebook assertions. O(E log E) sorting time and O(E) traversal time; O(E) auxiliary graph, stack, and route storage.

### Arguments `[[['JFK', 'AAA']]]`

```text
Input: [[['JFK', 'AAA']]]
Expected output: ['JFK', 'AAA']
```

| Step | Action | Runtime state before operation | Output |
|---|---|---|---|
| 0 | Before: graph = {} | `{"tickets": [["JFK", "AAA"]]}` | - |
| 1 | Before: for start, end in sorted(tickets, reverse=True): | `{"tickets": [["JFK", "AAA"]], "graph": {}}` | - |
| 2 | Before: graph.setdefault(start, []).append(end) | `{"tickets": [["JFK", "AAA"]], "graph": {}, "start": "JFK", "end": "AAA"}` | - |
| 3 | Before: for start, end in sorted(tickets, reverse=True): | `{"tickets": [["JFK", "AAA"]], "graph": {"JFK": ["AAA"]}, "start": "JFK", "end": "AAA"}` | - |
| 4 | Before: stack = ["JFK"] | `{"tickets": [["JFK", "AAA"]], "graph": {"JFK": ["AAA"]}, "start": "JFK", "end": "AAA"}` | - |
| 5 | Before: reverse_route = [] | `{"tickets": [["JFK", "AAA"]], "graph": {"JFK": ["AAA"]}, "start": "JFK", "end": "AAA", "stack": ["JFK"]}` | - |
| 6 | Before: while stack: | `{"tickets": [["JFK", "AAA"]], "graph": {"JFK": ["AAA"]}, "start": "JFK", "end": "AAA", "stack": ["JFK"], "reverse_route": []}` | - |
| 7 | Before: airport = stack[-1] | `{"tickets": [["JFK", "AAA"]], "graph": {"JFK": ["AAA"]}, "start": "JFK", "end": "AAA", "stack": ["JFK"], "reverse_route": []}` | - |
| 8 | Before: if graph.get(airport): | `{"tickets": [["JFK", "AAA"]], "graph": {"JFK": ["AAA"]}, "start": "JFK", "end": "AAA", "stack": ["JFK"], "reverse_route": [], "airport": "JFK"}` | - |
| 9 | Before: stack.append(graph[airport].pop())  | `{"tickets": [["JFK", "AAA"]], "graph": {"JFK": ["AAA"]}, "start": "JFK", "end": "AAA", "stack": ["JFK"], "reverse_route": [], "airport": "JFK"}` | - |
| 10 | Before: while stack: | `{"tickets": [["JFK", "AAA"]], "graph": {"JFK": []}, "start": "JFK", "end": "AAA", "stack": ["JFK", "AAA"], "reverse_route": [], "airport": "JFK"}` | - |
| 11 | Before: airport = stack[-1] | `{"tickets": [["JFK", "AAA"]], "graph": {"JFK": []}, "start": "JFK", "end": "AAA", "stack": ["JFK", "AAA"], "reverse_route": [], "airport": "JFK"}` | - |
| 12 | Before: if graph.get(airport): | `{"tickets": [["JFK", "AAA"]], "graph": {"JFK": []}, "start": "JFK", "end": "AAA", "stack": ["JFK", "AAA"], "reverse_route": [], "airport": "AAA"}` | - |
| 13 | Before: reverse_route.append(stack.pop())  | `{"tickets": [["JFK", "AAA"]], "graph": {"JFK": []}, "start": "JFK", "end": "AAA", "stack": ["JFK", "AAA"], "reverse_route": [], "airport": "AAA"}` | - |
| 14 | Before: while stack: | `{"tickets": [["JFK", "AAA"]], "graph": {"JFK": []}, "start": "JFK", "end": "AAA", "stack": ["JFK"], "reverse_route": ["AAA"], "airport": "AAA"}` | - |
| 15 | Before: airport = stack[-1] | `{"tickets": [["JFK", "AAA"]], "graph": {"JFK": []}, "start": "JFK", "end": "AAA", "stack": ["JFK"], "reverse_route": ["AAA"], "airport": "AAA"}` | - |
| 16 | Before: if graph.get(airport): | `{"tickets": [["JFK", "AAA"]], "graph": {"JFK": []}, "start": "JFK", "end": "AAA", "stack": ["JFK"], "reverse_route": ["AAA"], "airport": "JFK"}` | - |
| 17 | Before: reverse_route.append(stack.pop())  | `{"tickets": [["JFK", "AAA"]], "graph": {"JFK": []}, "start": "JFK", "end": "AAA", "stack": ["JFK"], "reverse_route": ["AAA"], "airport": "JFK"}` | - |
| 18 | Before: while stack: | `{"tickets": [["JFK", "AAA"]], "graph": {"JFK": []}, "start": "JFK", "end": "AAA", "stack": [], "reverse_route": ["AAA", "JFK"], "airport": "JFK"}` | - |
| 19 | Before: return reverse_route[::-1] | `{"tickets": [["JFK", "AAA"]], "graph": {"JFK": []}, "start": "JFK", "end": "AAA", "stack": [], "reverse_route": ["AAA", "JFK"], "airport": "JFK"}` | - |
| 20 | Return ['JFK', 'AAA']. | `{"tickets": [["JFK", "AAA"]], "graph": {"JFK": []}, "start": "JFK", "end": "AAA", "stack": [], "reverse_route": ["AAA", "JFK"], "airport": "JFK"}` | `['JFK', 'AAA']` |

Returned `['JFK', 'AAA']`, matching the notebook assertions. O(E log E) sorting time and O(E) traversal time; O(E) auxiliary graph, stack, and route storage.

### Mental model

- Tickets are edges. Preserve duplicate occurrences instead of deduplicating destinations.
- A lexical outgoing choice may lead to a temporary dead end. Postorder insertion repairs its final placement.
- Reverse the finished route exactly once.
- Related practice: Course Schedule orders vertices by dependency, Word Ladder minimizes hop count, and Network Delay minimizes travel time.
