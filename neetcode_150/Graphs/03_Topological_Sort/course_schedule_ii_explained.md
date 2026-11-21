# Course Schedule II: execution traces

[Notebook](course_schedule_ii.ipynb) | [Walkthrough](course_schedule_ii.html)

Snapshots below record the state before each named state-changing Python line. Unchanged loop guards and failed neighbor probes are omitted. Every push, pop, enqueue, visited update, and output update is retained. The final row records the return value.

A topological order places every prerequisite before its dependent. Several correct orders may exist. Validate positions of edges rather than comparing against one arbitrary answer.

## Rescan prerequisites

Repeatedly scan unfinished courses and append those whose prerequisite set is already done. Stop if a whole pass adds nothing.

```python
def course_rescan(num_courses: int, prerequisites: list[list[int]]) -> list[int]:
    required = [set() for _ in range(num_courses)]
    for course, prerequisite in prerequisites:
        required[course].add(prerequisite)
    done = set()
    order = []
    while len(order) < num_courses:
        before = len(order)
        for course in range(num_courses):
            if course not in done and required[course] <= done:
                done.add(course)
                order.append(course)
        if len(order) == before:
            return []  # No remaining course is ready, so the remaining graph has a cycle.
    return order
```

| Line / code | What it does |
|---|---|
| 1: `def course_rescan(num_courses: int, prerequisites: list[list[int]]) -> list[int]:` | Update the named runtime state; its values appear in the trace below. |
| 2: `required = [set() for _ in range(num_courses)]` | Update the named runtime state; its values appear in the trace below. |
| 3: `for course, prerequisite in prerequisites:` | Check the next traversal condition. |
| 4: `required[course].add(prerequisite)` | Update the named runtime state; its values appear in the trace below. |
| 5: `done = set()` | Update the named runtime state; its values appear in the trace below. |
| 6: `order = []` | Update the named runtime state; its values appear in the trace below. |
| 7: `while len(order) < num_courses:` | Check the next traversal condition. |
| 8: `before = len(order)` | Update the named runtime state; its values appear in the trace below. |
| 9: `for course in range(num_courses):` | Check the next traversal condition. |
| 10: `if course not in done and required[course] <= done:` | Check the next traversal condition. |
| 11: `done.add(course)` | Update the named runtime state; its values appear in the trace below. |
| 12: `order.append(course)` | Update the named runtime state; its values appear in the trace below. |
| 13: `if len(order) == before:` | Check the next traversal condition. |
| 14: `return []  # No remaining course is ready, so the remaining graph has a cycle.` | Return the result for this component or traversal. |
| 15: `return order` | Return the result for this component or traversal. |

### Arguments `[3, [[0, 1], [1, 2]]]`

| Step | Next operation | Runtime state | Output |
|---|---|---|---|
| 0 | `Before: required = [set() for _ in range(num_courses)]` | `{"num_courses": 3, "prerequisites": [[0, 1], [1, 2]]}` | - |
| 1 | `Before: required[course].add(prerequisite)` | `{"num_courses": 3, "prerequisites": [[0, 1], [1, 2]], "required": [[], [], []], "course": 0, "prerequisite": 1}` | - |
| 2 | `Before: required[course].add(prerequisite)` | `{"num_courses": 3, "prerequisites": [[0, 1], [1, 2]], "required": [[1], [], []], "course": 1, "prerequisite": 2}` | - |
| 3 | `Before: done = set()` | `{"num_courses": 3, "prerequisites": [[0, 1], [1, 2]], "required": [[1], [2], []], "course": 1, "prerequisite": 2}` | - |
| 4 | `Before: order = []` | `{"num_courses": 3, "prerequisites": [[0, 1], [1, 2]], "required": [[1], [2], []], "course": 1, "prerequisite": 2, "done": []}` | - |
| 5 | `Before: before = len(order)` | `{"num_courses": 3, "prerequisites": [[0, 1], [1, 2]], "required": [[1], [2], []], "course": 1, "prerequisite": 2, "done": [], "order": []}` | - |
| 6 | `Before: done.add(course)` | `{"num_courses": 3, "prerequisites": [[0, 1], [1, 2]], "required": [[1], [2], []], "course": 2, "prerequisite": 2, "done": [], "order": [], "before": 0}` | - |
| 7 | `Before: order.append(course)` | `{"num_courses": 3, "prerequisites": [[0, 1], [1, 2]], "required": [[1], [2], []], "course": 2, "prerequisite": 2, "done": [2], "order": [], "before": 0}` | - |
| 8 | `Before: before = len(order)` | `{"num_courses": 3, "prerequisites": [[0, 1], [1, 2]], "required": [[1], [2], []], "course": 2, "prerequisite": 2, "done": [2], "order": [2], "before": 0}` | - |
| 9 | `Before: done.add(course)` | `{"num_courses": 3, "prerequisites": [[0, 1], [1, 2]], "required": [[1], [2], []], "course": 1, "prerequisite": 2, "done": [2], "order": [2], "before": 1}` | - |
| 10 | `Before: order.append(course)` | `{"num_courses": 3, "prerequisites": [[0, 1], [1, 2]], "required": [[1], [2], []], "course": 1, "prerequisite": 2, "done": [1, 2], "order": [2], "before": 1}` | - |
| 11 | `Before: before = len(order)` | `{"num_courses": 3, "prerequisites": [[0, 1], [1, 2]], "required": [[1], [2], []], "course": 2, "prerequisite": 2, "done": [1, 2], "order": [2, 1], "before": 1}` | - |
| 12 | `Before: done.add(course)` | `{"num_courses": 3, "prerequisites": [[0, 1], [1, 2]], "required": [[1], [2], []], "course": 0, "prerequisite": 2, "done": [1, 2], "order": [2, 1], "before": 2}` | - |
| 13 | `Before: order.append(course)` | `{"num_courses": 3, "prerequisites": [[0, 1], [1, 2]], "required": [[1], [2], []], "course": 0, "prerequisite": 2, "done": [0, 1, 2], "order": [2, 1], "before": 2}` | - |
| 14 | `Before: return order` | `{"num_courses": 3, "prerequisites": [[0, 1], [1, 2]], "required": [[1], [2], []], "course": 2, "prerequisite": 2, "done": [0, 1, 2], "order": [2, 1, 0], "before": 2}` | - |
| 15 | `Return [2, 1, 0].` | `{"num_courses": 3, "prerequisites": [[0, 1], [1, 2]], "required": [[1], [2], []], "course": 2, "prerequisite": 2, "done": [0, 1, 2], "order": [2, 1, 0], "before": 2}` | `[2, 1, 0]` |

Returned `[2, 1, 0]`, matching the notebook example. O(V(V + E)) coarse worst-case time and O(V + E) auxiliary space.

### Arguments `[2, [[0, 1], [1, 0]]]`

| Step | Next operation | Runtime state | Output |
|---|---|---|---|
| 0 | `Before: required = [set() for _ in range(num_courses)]` | `{"num_courses": 2, "prerequisites": [[0, 1], [1, 0]]}` | - |
| 1 | `Before: required[course].add(prerequisite)` | `{"num_courses": 2, "prerequisites": [[0, 1], [1, 0]], "required": [[], []], "course": 0, "prerequisite": 1}` | - |
| 2 | `Before: required[course].add(prerequisite)` | `{"num_courses": 2, "prerequisites": [[0, 1], [1, 0]], "required": [[1], []], "course": 1, "prerequisite": 0}` | - |
| 3 | `Before: done = set()` | `{"num_courses": 2, "prerequisites": [[0, 1], [1, 0]], "required": [[1], [0]], "course": 1, "prerequisite": 0}` | - |
| 4 | `Before: order = []` | `{"num_courses": 2, "prerequisites": [[0, 1], [1, 0]], "required": [[1], [0]], "course": 1, "prerequisite": 0, "done": []}` | - |
| 5 | `Before: before = len(order)` | `{"num_courses": 2, "prerequisites": [[0, 1], [1, 0]], "required": [[1], [0]], "course": 1, "prerequisite": 0, "done": [], "order": []}` | - |
| 6 | `Before: return []` | `{"num_courses": 2, "prerequisites": [[0, 1], [1, 0]], "required": [[1], [0]], "course": 1, "prerequisite": 0, "done": [], "order": [], "before": 0}` | - |
| 7 | `Return [].` | `{"num_courses": 2, "prerequisites": [[0, 1], [1, 0]], "required": [[1], [0]], "course": 1, "prerequisite": 0, "done": [], "order": [], "before": 0}` | `[]` |

Returned `[]`, matching the notebook example. O(V(V + E)) coarse worst-case time and O(V + E) auxiliary space.

### Mental model

- A topological order places every prerequisite before its dependent. Several correct orders may exist. Validate positions of edges rather than comparing against one arbitrary answer.
- Repeatedly scan unfinished courses and append those whose prerequisite set is already done. Stop if a whole pass adds nothing.
- O(V(V + E)) coarse worst-case time and O(V + E) auxiliary space.

## Kahn ready queue

Count each course's unmet prerequisites. Queue every zero-indegree course and decrement outgoing neighbors when it is completed.

```python
def course_kahn(num_courses: int, prerequisites: list[list[int]]) -> list[int]:
    outgoing = [[] for _ in range(num_courses)]
    indegree = [0] * num_courses
    for course, prerequisite in prerequisites:
        outgoing[prerequisite].append(course)  # Edge direction is prerequisite to course.
        indegree[course] += 1
    queue = deque(course for course in range(num_courses) if indegree[course] == 0)
    order = []
    while queue:
        prerequisite = queue.popleft()
        order.append(prerequisite)
        for course in outgoing[prerequisite]:
            indegree[course] -= 1
            if indegree[course] == 0:
                queue.append(course)
    return order if len(order) == num_courses else []
```

| Line / code | What it does |
|---|---|
| 1: `def course_kahn(num_courses: int, prerequisites: list[list[int]]) -> list[int]:` | Update the named runtime state; its values appear in the trace below. |
| 2: `outgoing = [[] for _ in range(num_courses)]` | Update the named runtime state; its values appear in the trace below. |
| 3: `indegree = [0] * num_courses` | Update the named runtime state; its values appear in the trace below. |
| 4: `for course, prerequisite in prerequisites:` | Check the next traversal condition. |
| 5: `outgoing[prerequisite].append(course)  # Edge direction is prerequisite to course.` | Update the named runtime state; its values appear in the trace below. |
| 6: `indegree[course] += 1` | Update the named runtime state; its values appear in the trace below. |
| 7: `queue = deque(course for course in range(num_courses) if indegree[course] == 0)` | Update the named runtime state; its values appear in the trace below. |
| 8: `order = []` | Update the named runtime state; its values appear in the trace below. |
| 9: `while queue:` | Check the next traversal condition. |
| 10: `prerequisite = queue.popleft()` | Update the named runtime state; its values appear in the trace below. |
| 11: `order.append(prerequisite)` | Update the named runtime state; its values appear in the trace below. |
| 12: `for course in outgoing[prerequisite]:` | Check the next traversal condition. |
| 13: `indegree[course] -= 1` | Update the named runtime state; its values appear in the trace below. |
| 14: `if indegree[course] == 0:` | Check the next traversal condition. |
| 15: `queue.append(course)` | Update the named runtime state; its values appear in the trace below. |
| 16: `return order if len(order) == num_courses else []` | Return the result for this component or traversal. |

### Arguments `[3, [[0, 1], [1, 2]]]`

| Step | Next operation | Runtime state | Output |
|---|---|---|---|
| 0 | `Before: outgoing = [[] for _ in range(num_courses)]` | `{"num_courses": 3, "prerequisites": [[0, 1], [1, 2]]}` | - |
| 1 | `Before: indegree = [0] * num_courses` | `{"num_courses": 3, "prerequisites": [[0, 1], [1, 2]], "outgoing": [[], [], []]}` | - |
| 2 | `Before: outgoing[prerequisite].append(course)` | `{"num_courses": 3, "prerequisites": [[0, 1], [1, 2]], "outgoing": [[], [], []], "indegree": [0, 0, 0], "course": 0, "prerequisite": 1}` | - |
| 3 | `Before: indegree[course] += 1` | `{"num_courses": 3, "prerequisites": [[0, 1], [1, 2]], "outgoing": [[], [0], []], "indegree": [0, 0, 0], "course": 0, "prerequisite": 1}` | - |
| 4 | `Before: outgoing[prerequisite].append(course)` | `{"num_courses": 3, "prerequisites": [[0, 1], [1, 2]], "outgoing": [[], [0], []], "indegree": [1, 0, 0], "course": 1, "prerequisite": 2}` | - |
| 5 | `Before: indegree[course] += 1` | `{"num_courses": 3, "prerequisites": [[0, 1], [1, 2]], "outgoing": [[], [0], [1]], "indegree": [1, 0, 0], "course": 1, "prerequisite": 2}` | - |
| 6 | `Before: queue = deque(course for course in range(num_courses) if indegree[course] == 0)` | `{"num_courses": 3, "prerequisites": [[0, 1], [1, 2]], "outgoing": [[], [0], [1]], "indegree": [1, 1, 0], "course": 1, "prerequisite": 2}` | - |
| 7 | `Before: order = []` | `{"num_courses": 3, "prerequisites": [[0, 1], [1, 2]], "outgoing": [[], [0], [1]], "indegree": [1, 1, 0], "course": 1, "prerequisite": 2, "queue": [2]}` | - |
| 8 | `Before: prerequisite = queue.popleft()` | `{"num_courses": 3, "prerequisites": [[0, 1], [1, 2]], "outgoing": [[], [0], [1]], "indegree": [1, 1, 0], "course": 1, "prerequisite": 2, "queue": [2], "order": []}` | - |
| 9 | `Before: order.append(prerequisite)` | `{"num_courses": 3, "prerequisites": [[0, 1], [1, 2]], "outgoing": [[], [0], [1]], "indegree": [1, 1, 0], "course": 1, "prerequisite": 2, "queue": [], "order": []}` | - |
| 10 | `Before: indegree[course] -= 1` | `{"num_courses": 3, "prerequisites": [[0, 1], [1, 2]], "outgoing": [[], [0], [1]], "indegree": [1, 1, 0], "course": 1, "prerequisite": 2, "queue": [], "order": [2]}` | - |
| 11 | `Before: queue.append(course)` | `{"num_courses": 3, "prerequisites": [[0, 1], [1, 2]], "outgoing": [[], [0], [1]], "indegree": [1, 0, 0], "course": 1, "prerequisite": 2, "queue": [], "order": [2]}` | - |
| 12 | `Before: prerequisite = queue.popleft()` | `{"num_courses": 3, "prerequisites": [[0, 1], [1, 2]], "outgoing": [[], [0], [1]], "indegree": [1, 0, 0], "course": 1, "prerequisite": 2, "queue": [1], "order": [2]}` | - |
| 13 | `Before: order.append(prerequisite)` | `{"num_courses": 3, "prerequisites": [[0, 1], [1, 2]], "outgoing": [[], [0], [1]], "indegree": [1, 0, 0], "course": 1, "prerequisite": 1, "queue": [], "order": [2]}` | - |
| 14 | `Before: indegree[course] -= 1` | `{"num_courses": 3, "prerequisites": [[0, 1], [1, 2]], "outgoing": [[], [0], [1]], "indegree": [1, 0, 0], "course": 0, "prerequisite": 1, "queue": [], "order": [2, 1]}` | - |
| 15 | `Before: queue.append(course)` | `{"num_courses": 3, "prerequisites": [[0, 1], [1, 2]], "outgoing": [[], [0], [1]], "indegree": [0, 0, 0], "course": 0, "prerequisite": 1, "queue": [], "order": [2, 1]}` | - |
| 16 | `Before: prerequisite = queue.popleft()` | `{"num_courses": 3, "prerequisites": [[0, 1], [1, 2]], "outgoing": [[], [0], [1]], "indegree": [0, 0, 0], "course": 0, "prerequisite": 1, "queue": [0], "order": [2, 1]}` | - |
| 17 | `Before: order.append(prerequisite)` | `{"num_courses": 3, "prerequisites": [[0, 1], [1, 2]], "outgoing": [[], [0], [1]], "indegree": [0, 0, 0], "course": 0, "prerequisite": 0, "queue": [], "order": [2, 1]}` | - |
| 18 | `Before: return order if len(order) == num_courses else []` | `{"num_courses": 3, "prerequisites": [[0, 1], [1, 2]], "outgoing": [[], [0], [1]], "indegree": [0, 0, 0], "course": 0, "prerequisite": 0, "queue": [], "order": [2, 1, 0]}` | - |
| 19 | `Return [2, 1, 0].` | `{"num_courses": 3, "prerequisites": [[0, 1], [1, 2]], "outgoing": [[], [0], [1]], "indegree": [0, 0, 0], "course": 0, "prerequisite": 0, "queue": [], "order": [2, 1, 0]}` | `[2, 1, 0]` |

Returned `[2, 1, 0]`, matching the notebook example. O(V + E) time and O(V + E) auxiliary space, including graph and queue. Output uses O(V).

### Arguments `[2, [[0, 1], [1, 0]]]`

| Step | Next operation | Runtime state | Output |
|---|---|---|---|
| 0 | `Before: outgoing = [[] for _ in range(num_courses)]` | `{"num_courses": 2, "prerequisites": [[0, 1], [1, 0]]}` | - |
| 1 | `Before: indegree = [0] * num_courses` | `{"num_courses": 2, "prerequisites": [[0, 1], [1, 0]], "outgoing": [[], []]}` | - |
| 2 | `Before: outgoing[prerequisite].append(course)` | `{"num_courses": 2, "prerequisites": [[0, 1], [1, 0]], "outgoing": [[], []], "indegree": [0, 0], "course": 0, "prerequisite": 1}` | - |
| 3 | `Before: indegree[course] += 1` | `{"num_courses": 2, "prerequisites": [[0, 1], [1, 0]], "outgoing": [[], [0]], "indegree": [0, 0], "course": 0, "prerequisite": 1}` | - |
| 4 | `Before: outgoing[prerequisite].append(course)` | `{"num_courses": 2, "prerequisites": [[0, 1], [1, 0]], "outgoing": [[], [0]], "indegree": [1, 0], "course": 1, "prerequisite": 0}` | - |
| 5 | `Before: indegree[course] += 1` | `{"num_courses": 2, "prerequisites": [[0, 1], [1, 0]], "outgoing": [[1], [0]], "indegree": [1, 0], "course": 1, "prerequisite": 0}` | - |
| 6 | `Before: queue = deque(course for course in range(num_courses) if indegree[course] == 0)` | `{"num_courses": 2, "prerequisites": [[0, 1], [1, 0]], "outgoing": [[1], [0]], "indegree": [1, 1], "course": 1, "prerequisite": 0}` | - |
| 7 | `Before: order = []` | `{"num_courses": 2, "prerequisites": [[0, 1], [1, 0]], "outgoing": [[1], [0]], "indegree": [1, 1], "course": 1, "prerequisite": 0, "queue": []}` | - |
| 8 | `Before: return order if len(order) == num_courses else []` | `{"num_courses": 2, "prerequisites": [[0, 1], [1, 0]], "outgoing": [[1], [0]], "indegree": [1, 1], "course": 1, "prerequisite": 0, "queue": [], "order": []}` | - |
| 9 | `Return [].` | `{"num_courses": 2, "prerequisites": [[0, 1], [1, 0]], "outgoing": [[1], [0]], "indegree": [1, 1], "course": 1, "prerequisite": 0, "queue": [], "order": []}` | `[]` |

Returned `[]`, matching the notebook example. O(V + E) time and O(V + E) auxiliary space, including graph and queue. Output uses O(V).

### Mental model

- A topological order places every prerequisite before its dependent. Several correct orders may exist. Validate positions of edges rather than comparing against one arbitrary answer.
- Count each course's unmet prerequisites. Queue every zero-indegree course and decrement outgoing neighbors when it is completed.
- O(V + E) time and O(V + E) auxiliary space, including graph and queue. Output uses O(V).
