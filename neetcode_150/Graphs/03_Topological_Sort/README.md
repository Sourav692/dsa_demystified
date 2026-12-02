# Topological Sort

Count unmet incoming edges for each course. A zero-indegree course is ready. Completing it removes one incoming edge from each dependent. If some vertices never become ready, a directed cycle blocks them.

**Type:** Graphs  
**Problems:** 3  
[Interactive lesson](03_topological_sort_lesson.html)

## The tell

- A task must occur before another task.
- The requested answer is a feasible dependency order, not a shortest route.
- Completing a prerequisite should reduce the number of blockers for its dependents.

## The idea

For a pair [course, prerequisite], store an outgoing edge from prerequisite to course. Increment the course indegree. Seed a queue with every course whose indegree is zero, including isolated vertices.

```text
prerequisite -> dependent course
indegree 0 -> ready queue -> emit -> decrease dependent indegrees
```

## Template

This tested implementation applies the pattern to Course Schedule II. Shared constants are included so the code can run on its own.

```python
from collections import deque

DIRECTIONS = ((1, 0), (-1, 0), (0, 1), (0, -1))
INF = 2**31 - 1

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

## Problems

| # | Problem | Difficulty | Twist on the template | Time | Space | Notebook | Interactive |
|---|---|---|---|---|---|---|---|
| 1 | [Course Schedule](https://leetcode.com/problems/course-schedule/) | Medium | Shared Blind 75 study version. Topo sort / cycle detect DFS | See the linked study version for its implementation bounds. | Existing shared version | [notebook](../../../blind_75/Graph/Group%202%20-%20Cycle%20Detection%20&%20Topological%20Sort/1.%20course_schedule.ipynb) | Not available |
| 2 | [Course Schedule II](https://leetcode.com/problems/course-schedule-ii/) | Medium | Topo sort return order | O(V + E) time and O(V + E) auxiliary space, including graph and queue. Output uses O(V). | As stated with the implementation | [notebook](course_schedule_ii.ipynb) | [walkthrough](course_schedule_ii.html) · [step by step](course_schedule_ii_optimal_explained.html) |
| 3 | [Alien Dictionary](https://leetcode.com/problems/alien-dictionary/) | Hard | Shared Blind 75 study version. Topo sort on char graph | See the linked study version for its implementation bounds. | Existing shared version | [notebook](../../../blind_75/Graph/Group%202%20-%20Cycle%20Detection%20&%20Topological%20Sort/2.%20alien_dictionary.ipynb) | Not available |

No additional native copies of the existing Blind 75 problems are required by this batch. The shared links retain their original source and canonical website identity.

## Traps and look-alikes

- Reversing the edge produces an invalid order.
- Do not omit isolated courses from the initial queue.
- Several topological orders can be correct. Check prerequisite positions rather than one reference sequence.
- A partially emitted order is not a complete solution when a cycle remains.

## Say it in the interview

I will interpret each pair as a prerequisite-to-course edge. A queue holds courses with zero unmet prerequisites. I will output courses as they become ready and return an empty list if fewer than all courses can be emitted.
