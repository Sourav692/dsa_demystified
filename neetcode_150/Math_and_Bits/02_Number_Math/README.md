# Number Math

Operate on decimal digits or a changing numeric state. Choose the invariant from the operation: carry, accumulated product, digit position, or repeated state.

**Type:** Math and Bits  
**Problems:** 5  
[Interactive lesson](02_number_math_lesson.html)

## The tell

- A number arrives as decimal digits or as a string too long to convert directly.
- The task asks for arithmetic using the representation: increment, multiply, reverse, or raise to a power.
- Repeated digit transformations can revisit an earlier value.
- A signed-width constraint requires a bound check before an unsafe arithmetic operation.

## The idea

These five problems share attention to numeric representation. They use different algorithms. Select the state that makes each operation local.

```text
Plus One:          [1,9,9] + 1 becomes [2,0,0]
Happy Number:      19 -> 82 -> 68 -> 100 -> 1
Multiply Strings:  positions i and j contribute at i+j+1
Pow(x,n):          square the base while halving the exponent
Reverse Integer:   append one digit after checking its signed bound
```

## Template

For repeated transformations, Floyd's two-speed scan detects a cycle without storing every visited state. This is the Happy Number notebook's optimal approach. The digit helper makes the state transition explicit.

```python
def digit_square_sum(n: int) -> int:
    total = 0
    while n:
        digit = n % 10
        total += digit * digit
        n //= 10
    return total

def happy_number_floyd(n: int) -> bool:
    slow = n
    fast = digit_square_sum(n)
    while fast != 1 and slow != fast:
        slow = digit_square_sum(slow)
        fast = digit_square_sum(digit_square_sum(fast))
    return fast == 1
```

For the other operations, reuse the tested implementation in the corresponding notebook. A digit carry loop is not interchangeable with exponentiation by squaring.

## Problems

Let T count digit-square transformations and D bound the digits in a visited state. For multiplication, m and n are the two string lengths. Let d be the integer's decimal digit count and k the exponent magnitude. Auxiliary space excludes returned output.

| # | Problem | Difficulty | Twist on the template | Time | Space | Notebook | Interactive |
|---|---|---|---|---|---|---|---|
| 1 | Happy Number | Easy | Follow a deterministic digit-square sequence | O(TD) | O(1) bounded machine-word state with Floyd | [notebook](happy_number.ipynb) | [walkthrough](happy_number.html) · [step by step](happy_number_optimal_explained.html) |
| 2 | Plus One | Easy | Stop carrying when one digit absorbs the increment | O(d) worst, O(1) best | O(1) auxiliary, O(d) overflow output | [notebook](plus_one.ipynb) | [walkthrough](plus_one.html) · [step by step](plus_one_optimal_explained.html) |
| 3 | Pow(x, n) | Medium | Square the base and halve the remaining exponent | O(log(k+1)) | O(1) iterative or O(log(k+1)) recursive | [notebook](pow_x_n.ipynb) | [walkthrough](pow_x_n.html) · [step by step](pow_x_n_optimal_explained.html) |
| 4 | Multiply Strings | Medium | Accumulate digit products in shared result positions | O(mn) | O(m+n) result array | [notebook](multiply_strings.ipynb) | [walkthrough](multiply_strings.html) · [step by step](multiply_strings_optimal_explained.html) |
| 5 | Reverse Integer | Medium | Pop and append digits within signed32 bounds | O(d) | O(1) arithmetic state | [notebook](reverse_integer.ipynb) | [walkthrough](reverse_integer.html) · [step by step](reverse_integer_optimal_explained.html) |

For Happy Number's input bound, the first transform is at most 810, then at most 243. The reachable space is finite. Both runtime and stored numeric states are bounded under that fixed contract. The O(TD) form explains the work rather than treating a numeric value as a list length.

## Traps and look-alikes

- Python's unbounded integers do not remove Reverse Integer's signed32 return requirement. The arithmetic solution checks the bound before appending a digit.
- Python floor division of a negative number differs from truncation toward zero. The Reverse Integer notebook corrects that quotient and remainder.
- Pow(x, n) must handle negative exponents by inversion. Do not negate the minimum signed integer in a language where its positive magnitude cannot fit.
- Multiply Strings uses digit values without converting the whole operands. The test oracle can use Python integers independently.
- Happy Number needs a termination argument. A fixed iteration cutoff can silently misclassify inputs.
- Plus One's all-9s branch returns a longer list and changes the original input to zeros. State the allocation and mutation behavior.

## Say it in the interview

I will choose state that matches the number's representation. For a repeated transformation I will prove a finite state bound and detect a cycle. For digit arithmetic I will state the carry or position invariant and check signed bounds before the update.
