# Two Strings

Index both strings at once and let dp[i][j] answer the question for the prefixes s[:i] and t[:j], built from the three neighbouring cells.

**Type:** Dynamic Programming  
**Problems:** 5  
[Interactive lesson](06_two_strings_lesson.html)

## The tell

- The input is two strings (or a string and a pattern) and the question compares them letter by letter.
- The answer for whole strings depends on answers for shorter prefixes of both.

## The idea

Every problem here walks two indices. A cell reads at most three neighbours: up (drop a letter of the first string), left (drop a letter of the second), and the diagonal (use both letters). LCS takes the max of up and left or adds 1 on the diagonal. Interleaving String ORs up and left when the letter matches s3. Distinct Subsequences adds up and, on a match, the diagonal. Edit Distance takes 1 plus the minimum of the three. Regular Expression Matching also reads two cells back in the pattern to drop a starred atom.

```text
s1 = "aab"    s2 = "axy"    s3 = "aaxaby"
s3:  a  a  x  a  b  y
from s1 s2 s2 s1 s1 s2
The first "a" could come from either source.
```

## Template

The traced implementation is the companion notebook's tested fill the prefix table approach.

```python
def interleave_table(s1: str, s2: str, s3: str) -> bool:
    m, n = len(s1), len(s2)
    if m + n != len(s3):
        return False
    dp = [[False] * (n + 1) for _ in range(m + 1)]
    dp[0][0] = True
    for i in range(m + 1):
        for j in range(n + 1):
            k = i + j - 1
            if i > 0 and s1[i - 1] == s3[k] and dp[i - 1][j]:
                dp[i][j] = True
            if j > 0 and s2[j - 1] == s3[k] and dp[i][j - 1]:
                dp[i][j] = True
    return dp[m][n]
```

## Problems

Existing shared versions remain linked. Auxiliary space excludes returned output unless stated otherwise.

| # | Problem | Difficulty | Twist on the template | Time / space | Notebook | Interactive |
|---|---|---|---|---|---|---|
| 1 | Longest Common Subsequence | Medium | dp[i][j] match or max skip | O(mn) time, O(mn) auxiliary space for the table | [notebook](../../../blind_75/Dynamic%20Programming/longest_common_subsequence.ipynb) | [walkthrough](../../../blind_75/Dynamic%20Programming/longest_common_subsequence.html) |
| 2 | Interleaving String | Medium | dp[i][j] from top or left match | O(mn) time, O(mn) auxiliary space (O(n) with one row) | [notebook](interleaving_string.ipynb) | [walkthrough](interleaving_string.html) · [step by step](interleaving_string_optimal_explained.html) |
| 3 | Distinct Subsequences | Hard | dp[i][j] match skip / no match | O(mn) time, O(mn) auxiliary space (O(n) with one row) | [notebook](distinct_subsequences.ipynb) | [walkthrough](distinct_subsequences.html) · [step by step](distinct_subsequences_optimal_explained.html) |
| 4 | Edit Distance | Medium | dp[i][j] ins/del/replace min | O(mn) time, O(n) auxiliary space with one rolling row | [notebook](edit_distance.ipynb) | [walkthrough](edit_distance.html) · [step by step](edit_distance_optimal_explained.html) |
| 5 | Regular Expression Matching | Hard | dp[i][j] handle . and * | O(mn) time, O(mn) auxiliary space | [notebook](regular_expression_matching.ipynb) | [walkthrough](regular_expression_matching.html) · [step by step](regular_expression_matching_optimal_explained.html) |

## Traps and look-alikes

- Using len(s) x len(t) instead of (len(s) + 1) x (len(t) + 1) loses the empty-prefix row and column.
- Mixing up dp[i][j] with letters s[i] and t[j]. With prefix tables the letters are s[i - 1] and t[j - 1].
- Choosing a source greedily when both letters match in Interleaving String.
- Setting dp[i][0] to 0 in Distinct Subsequences. The empty target always has one way.
- In Regular Expression Matching, letting "*" stand alone instead of attaching it to the atom before it.

## Say it in the interview

I will define dp[i][j] for the prefixes s[:i] and t[:j] and state its meaning out loud. The extra row and column hold the empty-prefix answers. Then I write the transition from the up, left and diagonal cells, and I fill row by row so every neighbour is ready. Time is O(mn). When a cell reads only the previous row, I can keep one row and cut space to O(n).
