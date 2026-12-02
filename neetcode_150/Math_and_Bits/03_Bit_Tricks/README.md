# Bit Tricks

Represent the needed information in individual binary positions. For Single Number, XOR cancels every equal pair and leaves the unpaired value.

**Type:** Math and Bits  
**Problems:** 6  
[Interactive lesson](03_bit_tricks_lesson.html)

## The tell

- Every value occurs exactly twice except one, with constant extra space required.
- The question concerns set bits, binary positions, or arithmetic at a specified width.
- Cancellation removes information you do not need to store.

## The idea

XOR sets a result bit when its two input bits differ. Equal values cancel, and zero leaves a value unchanged. Order does not affect the result.

```text
4 ^ 1 ^ 2 ^ 1 ^ 2 = 4 ^ (1 ^ 1) ^ (2 ^ 2) = 4
```

A repeated value occurring three times does not cancel this way. The occurrence guarantee determines whether this technique applies.

## Template

This is the tested Single Number implementation. The accumulator stores the XOR of the prefix processed so far.

```python
def single_number_xor(nums: list[int]) -> int:
    answer = 0
    for value in nums:
        answer ^= value  # Equal values cancel, even when separated.
    return answer
```

## Problems

The five previously available problems below link to their existing Blind 75 versions. Their website pages preserve their current shared identities. New native copies are outside this batch's scope. Let n be list length or the requested output range, b the number of set bits, and w the fixed bit width. Counting Bits stores its output counts and uses them for later results.

| # | Problem | Difficulty | Twist on the template | Time | Space | Notebook | Interactive |
|---|---|---|---|---|---|---|---|
| 1 | Single Number | Easy | Cancel equal pairs with XOR | O(n) | O(1) | [notebook](single_number.ipynb) | [walkthrough](single_number.html) · [step by step](single_number_optimal_explained.html) |
| 2 | Number of 1 Bits | Easy | Clear the lowest set bit | O(b) | O(1) | [notebook](../../../blind_75/Binary/number_of_1_bits.ipynb) | [walkthrough](../../../blind_75/Binary/number_of_1_bits.html) |
| 3 | Counting Bits | Easy | Reuse the count for the value shifted right | O(n) | O(n) output | [notebook](../../../blind_75/Binary/counting_bits.ipynb) | [walkthrough](../../../blind_75/Binary/counting_bits.html) |
| 4 | Reverse Bits | Easy | Consume and write exactly 32 bit positions | O(32) | O(1) | [notebook](../../../blind_75/Binary/reverse_bits.ipynb) | [walkthrough](../../../blind_75/Binary/reverse_bits.html) |
| 5 | Missing Number | Easy | Cancel indices and present values | O(n) | O(1) | [notebook](../../../blind_75/Binary/missing_number.ipynb) | [walkthrough](../../../blind_75/Binary/missing_number.html) |
| 6 | Sum of Two Integers | Medium | Separate sum bits and carry bits | O(w) | O(1) for fixed width | [notebook](../../../blind_75/Binary/sum_of_two_integers.ipynb) | [walkthrough](../../../blind_75/Binary/sum_of_two_integers.html) |

## Traps and look-alikes

- `^` means XOR in Python. Exponentiation is `**`.
- OR does not cancel an equal pair. Addition can also keep information from both copies.
- Single Number allows negative values and zero. Python XOR still obeys self-cancellation.
- Python negative integers behave as if sign bits continue to the left. Fixed-width bit algorithms, including Sum of Two Integers, require an explicit mask.
- Counting Bits uses earlier answers rather than one XOR accumulator. Reverse Bits must retain leading zero positions by processing all 32 places.
- A toggle set solves Single Number but uses O(n) storage. It is the notebook's memory baseline.

## Say it in the interview

Every unwanted value occurs twice, so I can cancel pairs with XOR. The accumulator equals the XOR of the processed prefix. At the end only the single value remains, using O(n) time and O(1) auxiliary space for the bounded integers.
