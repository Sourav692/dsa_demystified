# Multiply Strings: execution traces

The [notebook](multiply_strings.ipynb) supplies both functions. The [interactive walkthrough](multiply_strings.html) uses snapshots recorded from those exact functions.

Canonical example:

```text
  12
x  3
----
  36
```

Each row records the runtime state immediately before the named Python line executes. The final row records the return value. Repeated loop-condition rows are real interpreter line events. A missing variable has not been assigned yet.

## `multiply_partial_products`

Build one shifted row for each digit of the shorter input. Add all rows column by column. Stored rows keep intermediate products visible.

```python
def multiply_partial_products(num1: str, num2: str) -> str:
    if num1 == "0" or num2 == "0":
        return "0"
    a, b = num1, num2
    if len(a) < len(b):
        a, b = b, a  # Store one row per digit of the shorter input.
    width = len(a) + len(b)
    rows = []
    for shift, char_b in enumerate(reversed(b)):
        row = [0] * width  # Ones place first, including the decimal shift.
        carry = 0
        for i, char_a in enumerate(reversed(a)):
            total = (ord(char_a) - 48) * (ord(char_b) - 48) + carry
            row[i + shift] = total % 10
            carry = total // 10
        row[len(a) + shift] = carry
        rows.append(row)
    result = [0] * width
    carry = 0
    for k in range(width):
        total = carry + sum(row[k] for row in rows)
        result[k] = total % 10
        carry = total // 10
    while len(result) > 1 and result[-1] == 0:
        result.pop()  # Trim zeros at the most significant end.
    return "".join(str(digit) for digit in reversed(result))
```

### Lines and operations

| Line | Code | What it does |
|---|---|---|
| 1 | `def multiply_partial_products(num1: str, num2: str) -> str:` | Accept two decimal strings. |
| 2 | `if num1 == "0" or num2 == "0":` | Recognize a zero product before allocating rows. |
| 3 | `return "0"` | Return the canonical zero string. |
| 4 | `a, b = num1, num2` | Keep references to the two immutable inputs. |
| 5 | `if len(a) < len(b):` | Choose whether the first input is shorter. |
| 6 | `a, b = b, a  # Store one row per digit of the shorter input.` | Put the shorter factor in the outer loop. |
| 7 | `width = len(a) + len(b)` | Reserve enough places for a product. |
| 8 | `rows = []` | Start the collection of partial rows. |
| 9 | `for shift, char_b in enumerate(reversed(b)):` | Select a multiplier digit and its decimal offset. |
| 10 | `row = [0] * width  # Ones place first, including the decimal shift.` | Allocate a shifted row in ones-first order. |
| 11 | `carry = 0` | Start this row without carry. |
| 12 | `for i, char_a in enumerate(reversed(a)):` | Select a multiplicand digit from the ones place. |
| 13 | `total = (ord(char_a) - 48) * (ord(char_b) - 48) + carry` | Multiply two digit values and add the previous carry. |
| 14 | `row[i + shift] = total % 10` | Keep the ones part at the shifted destination. |
| 15 | `carry = total // 10` | Carry the tens part into the next position. |
| 16 | `row[len(a) + shift] = carry` | Store the last carry in its new position. |
| 17 | `rows.append(row)` | Retain the finished row for later addition. |
| 18 | `result = [0] * width` | Allocate the column-sum result. |
| 19 | `carry = 0` | Start column addition without carry. |
| 20 | `for k in range(width):` | Visit each decimal column from right to left in numeric value. |
| 21 | `total = carry + sum(row[k] for row in rows)` | Add the stored rows and incoming carry in this column. |
| 22 | `result[k] = total % 10` | Store the current column digit. |
| 23 | `carry = total // 10` | Pass the column-sum carry to the next place. |
| 24 | `while len(result) > 1 and result[-1] == 0:` | Check for unused zeros at the high end. |
| 25 | `result.pop()  # Trim zeros at the most significant end.` | Remove one unused high zero. |
| 26 | `return "".join(str(digit) for digit in reversed(result))` | Reverse the ones-first digits and join them as a decimal string. |

### Trace: `"12" * "3"`

| Step | Next operation or returned value | Runtime state before operation |
|---|---|---|
| 0 | `Next: if num1 == "0" or num2 == "0":` | `` |
| 1 | `Next: a, b = num1, num2` | `` |
| 2 | `Next: if len(a) < len(b):` | `a='12', b='3'` |
| 3 | `Next: width = len(a) + len(b)` | `a='12', b='3'` |
| 4 | `Next: rows = []` | `a='12', b='3', width=3` |
| 5 | `Next: for shift, char_b in enumerate(reversed(b)):` | `a='12', b='3', width=3, rows=[]` |
| 6 | `Next: row = [0] * width` | `a='12', b='3', width=3, shift=0, char_b='3', rows=[]` |
| 7 | `Next: carry = 0` | `a='12', b='3', width=3, shift=0, char_b='3', row=[0, 0, 0], rows=[]` |
| 8 | `Next: for i, char_a in enumerate(reversed(a)):` | `a='12', b='3', width=3, shift=0, char_b='3', carry=0, row=[0, 0, 0], rows=[]` |
| 9 | `Next: total = (ord(char_a) - 48) * (ord(char_b) - 48) + carry` | `a='12', b='3', width=3, shift=0, char_b='3', i=0, char_a='2', carry=0, row=[0, 0, 0], rows=[]` |
| 10 | `Next: row[i + shift] = total % 10` | `a='12', b='3', width=3, shift=0, char_b='3', i=0, char_a='2', carry=0, total=6, row=[0, 0, 0], rows=[]` |
| 11 | `Next: carry = total // 10` | `a='12', b='3', width=3, shift=0, char_b='3', i=0, char_a='2', carry=0, total=6, row=[6, 0, 0], rows=[]` |
| 12 | `Next: for i, char_a in enumerate(reversed(a)):` | `a='12', b='3', width=3, shift=0, char_b='3', i=0, char_a='2', carry=0, total=6, row=[6, 0, 0], rows=[]` |
| 13 | `Next: total = (ord(char_a) - 48) * (ord(char_b) - 48) + carry` | `a='12', b='3', width=3, shift=0, char_b='3', i=1, char_a='1', carry=0, total=6, row=[6, 0, 0], rows=[]` |
| 14 | `Next: row[i + shift] = total % 10` | `a='12', b='3', width=3, shift=0, char_b='3', i=1, char_a='1', carry=0, total=3, row=[6, 0, 0], rows=[]` |
| 15 | `Next: carry = total // 10` | `a='12', b='3', width=3, shift=0, char_b='3', i=1, char_a='1', carry=0, total=3, row=[6, 3, 0], rows=[]` |
| 16 | `Next: for i, char_a in enumerate(reversed(a)):` | `a='12', b='3', width=3, shift=0, char_b='3', i=1, char_a='1', carry=0, total=3, row=[6, 3, 0], rows=[]` |
| 17 | `Next: row[len(a) + shift] = carry` | `a='12', b='3', width=3, shift=0, char_b='3', i=1, char_a='1', carry=0, total=3, row=[6, 3, 0], rows=[]` |
| 18 | `Next: rows.append(row)` | `a='12', b='3', width=3, shift=0, char_b='3', i=1, char_a='1', carry=0, total=3, row=[6, 3, 0], rows=[]` |
| 19 | `Next: for shift, char_b in enumerate(reversed(b)):` | `a='12', b='3', width=3, shift=0, char_b='3', i=1, char_a='1', carry=0, total=3, row=[6, 3, 0], rows=[[6, 3, 0]]` |
| 20 | `Next: result = [0] * width` | `a='12', b='3', width=3, shift=0, char_b='3', i=1, char_a='1', carry=0, total=3, row=[6, 3, 0], rows=[[6, 3, 0]]` |
| 21 | `Next: carry = 0` | `a='12', b='3', width=3, shift=0, char_b='3', i=1, char_a='1', carry=0, total=3, row=[6, 3, 0], rows=[[6, 3, 0]], result=[0, 0, 0]` |
| 22 | `Next: for k in range(width):` | `a='12', b='3', width=3, shift=0, char_b='3', i=1, char_a='1', carry=0, total=3, row=[6, 3, 0], rows=[[6, 3, 0]], result=[0, 0, 0]` |
| 23 | `Next: total = carry + sum(row[k] for row in rows)` | `a='12', b='3', width=3, shift=0, char_b='3', i=1, char_a='1', k=0, carry=0, total=3, row=[6, 3, 0], rows=[[6, 3, 0]], result=[0, 0, 0]` |
| 24 | `Next: result[k] = total % 10` | `a='12', b='3', width=3, shift=0, char_b='3', i=1, char_a='1', k=0, carry=0, total=6, row=[6, 3, 0], rows=[[6, 3, 0]], result=[0, 0, 0]` |
| 25 | `Next: carry = total // 10` | `a='12', b='3', width=3, shift=0, char_b='3', i=1, char_a='1', k=0, carry=0, total=6, row=[6, 3, 0], rows=[[6, 3, 0]], result=[6, 0, 0]` |
| 26 | `Next: for k in range(width):` | `a='12', b='3', width=3, shift=0, char_b='3', i=1, char_a='1', k=0, carry=0, total=6, row=[6, 3, 0], rows=[[6, 3, 0]], result=[6, 0, 0]` |
| 27 | `Next: total = carry + sum(row[k] for row in rows)` | `a='12', b='3', width=3, shift=0, char_b='3', i=1, char_a='1', k=1, carry=0, total=6, row=[6, 3, 0], rows=[[6, 3, 0]], result=[6, 0, 0]` |
| 28 | `Next: result[k] = total % 10` | `a='12', b='3', width=3, shift=0, char_b='3', i=1, char_a='1', k=1, carry=0, total=3, row=[6, 3, 0], rows=[[6, 3, 0]], result=[6, 0, 0]` |
| 29 | `Next: carry = total // 10` | `a='12', b='3', width=3, shift=0, char_b='3', i=1, char_a='1', k=1, carry=0, total=3, row=[6, 3, 0], rows=[[6, 3, 0]], result=[6, 3, 0]` |
| 30 | `Next: for k in range(width):` | `a='12', b='3', width=3, shift=0, char_b='3', i=1, char_a='1', k=1, carry=0, total=3, row=[6, 3, 0], rows=[[6, 3, 0]], result=[6, 3, 0]` |
| 31 | `Next: total = carry + sum(row[k] for row in rows)` | `a='12', b='3', width=3, shift=0, char_b='3', i=1, char_a='1', k=2, carry=0, total=3, row=[6, 3, 0], rows=[[6, 3, 0]], result=[6, 3, 0]` |
| 32 | `Next: result[k] = total % 10` | `a='12', b='3', width=3, shift=0, char_b='3', i=1, char_a='1', k=2, carry=0, total=0, row=[6, 3, 0], rows=[[6, 3, 0]], result=[6, 3, 0]` |
| 33 | `Next: carry = total // 10` | `a='12', b='3', width=3, shift=0, char_b='3', i=1, char_a='1', k=2, carry=0, total=0, row=[6, 3, 0], rows=[[6, 3, 0]], result=[6, 3, 0]` |
| 34 | `Next: for k in range(width):` | `a='12', b='3', width=3, shift=0, char_b='3', i=1, char_a='1', k=2, carry=0, total=0, row=[6, 3, 0], rows=[[6, 3, 0]], result=[6, 3, 0]` |
| 35 | `Next: while len(result) > 1 and result[-1] == 0:` | `a='12', b='3', width=3, shift=0, char_b='3', i=1, char_a='1', k=2, carry=0, total=0, row=[6, 3, 0], rows=[[6, 3, 0]], result=[6, 3, 0]` |
| 36 | `Next: result.pop()` | `a='12', b='3', width=3, shift=0, char_b='3', i=1, char_a='1', k=2, carry=0, total=0, row=[6, 3, 0], rows=[[6, 3, 0]], result=[6, 3, 0]` |
| 37 | `Next: while len(result) > 1 and result[-1] == 0:` | `a='12', b='3', width=3, shift=0, char_b='3', i=1, char_a='1', k=2, carry=0, total=0, row=[6, 3, 0], rows=[[6, 3, 0]], result=[6, 3]` |
| 38 | `Next: return "".join(str(digit) for digit in reversed(result))` | `a='12', b='3', width=3, shift=0, char_b='3', i=1, char_a='1', k=2, carry=0, total=0, row=[6, 3, 0], rows=[[6, 3, 0]], result=[6, 3]` |
| 39 | `Return '36'.` | `a='12', b='3', width=3, shift=0, char_b='3', i=1, char_a='1', k=2, carry=0, total=0, row=[6, 3, 0], rows=[[6, 3, 0]], result=[6, 3]` |

Returned value is `"36"`, matching the notebook assertion. Time: O(mn). Auxiliary space: O(mn) for stored rows. Output: O(m + n).

### Carry case: `"99" * "9"`

| Step | Next operation or returned value | Runtime state before operation |
|---|---|---|
| 0 | `Next: if num1 == "0" or num2 == "0":` | `` |
| 1 | `Next: a, b = num1, num2` | `` |
| 2 | `Next: if len(a) < len(b):` | `a='99', b='9'` |
| 3 | `Next: width = len(a) + len(b)` | `a='99', b='9'` |
| 4 | `Next: rows = []` | `a='99', b='9', width=3` |
| 5 | `Next: for shift, char_b in enumerate(reversed(b)):` | `a='99', b='9', width=3, rows=[]` |
| 6 | `Next: row = [0] * width` | `a='99', b='9', width=3, shift=0, char_b='9', rows=[]` |
| 7 | `Next: carry = 0` | `a='99', b='9', width=3, shift=0, char_b='9', row=[0, 0, 0], rows=[]` |
| 8 | `Next: for i, char_a in enumerate(reversed(a)):` | `a='99', b='9', width=3, shift=0, char_b='9', carry=0, row=[0, 0, 0], rows=[]` |
| 9 | `Next: total = (ord(char_a) - 48) * (ord(char_b) - 48) + carry` | `a='99', b='9', width=3, shift=0, char_b='9', i=0, char_a='9', carry=0, row=[0, 0, 0], rows=[]` |
| 10 | `Next: row[i + shift] = total % 10` | `a='99', b='9', width=3, shift=0, char_b='9', i=0, char_a='9', carry=0, total=81, row=[0, 0, 0], rows=[]` |
| 11 | `Next: carry = total // 10` | `a='99', b='9', width=3, shift=0, char_b='9', i=0, char_a='9', carry=0, total=81, row=[1, 0, 0], rows=[]` |
| 12 | `Next: for i, char_a in enumerate(reversed(a)):` | `a='99', b='9', width=3, shift=0, char_b='9', i=0, char_a='9', carry=8, total=81, row=[1, 0, 0], rows=[]` |
| 13 | `Next: total = (ord(char_a) - 48) * (ord(char_b) - 48) + carry` | `a='99', b='9', width=3, shift=0, char_b='9', i=1, char_a='9', carry=8, total=81, row=[1, 0, 0], rows=[]` |
| 14 | `Next: row[i + shift] = total % 10` | `a='99', b='9', width=3, shift=0, char_b='9', i=1, char_a='9', carry=8, total=89, row=[1, 0, 0], rows=[]` |
| 15 | `Next: carry = total // 10` | `a='99', b='9', width=3, shift=0, char_b='9', i=1, char_a='9', carry=8, total=89, row=[1, 9, 0], rows=[]` |
| 16 | `Next: for i, char_a in enumerate(reversed(a)):` | `a='99', b='9', width=3, shift=0, char_b='9', i=1, char_a='9', carry=8, total=89, row=[1, 9, 0], rows=[]` |
| 17 | `Next: row[len(a) + shift] = carry` | `a='99', b='9', width=3, shift=0, char_b='9', i=1, char_a='9', carry=8, total=89, row=[1, 9, 0], rows=[]` |
| 18 | `Next: rows.append(row)` | `a='99', b='9', width=3, shift=0, char_b='9', i=1, char_a='9', carry=8, total=89, row=[1, 9, 8], rows=[]` |
| 19 | `Next: for shift, char_b in enumerate(reversed(b)):` | `a='99', b='9', width=3, shift=0, char_b='9', i=1, char_a='9', carry=8, total=89, row=[1, 9, 8], rows=[[1, 9, 8]]` |
| 20 | `Next: result = [0] * width` | `a='99', b='9', width=3, shift=0, char_b='9', i=1, char_a='9', carry=8, total=89, row=[1, 9, 8], rows=[[1, 9, 8]]` |
| 21 | `Next: carry = 0` | `a='99', b='9', width=3, shift=0, char_b='9', i=1, char_a='9', carry=8, total=89, row=[1, 9, 8], rows=[[1, 9, 8]], result=[0, 0, 0]` |
| 22 | `Next: for k in range(width):` | `a='99', b='9', width=3, shift=0, char_b='9', i=1, char_a='9', carry=0, total=89, row=[1, 9, 8], rows=[[1, 9, 8]], result=[0, 0, 0]` |
| 23 | `Next: total = carry + sum(row[k] for row in rows)` | `a='99', b='9', width=3, shift=0, char_b='9', i=1, char_a='9', k=0, carry=0, total=89, row=[1, 9, 8], rows=[[1, 9, 8]], result=[0, 0, 0]` |
| 24 | `Next: result[k] = total % 10` | `a='99', b='9', width=3, shift=0, char_b='9', i=1, char_a='9', k=0, carry=0, total=1, row=[1, 9, 8], rows=[[1, 9, 8]], result=[0, 0, 0]` |
| 25 | `Next: carry = total // 10` | `a='99', b='9', width=3, shift=0, char_b='9', i=1, char_a='9', k=0, carry=0, total=1, row=[1, 9, 8], rows=[[1, 9, 8]], result=[1, 0, 0]` |
| 26 | `Next: for k in range(width):` | `a='99', b='9', width=3, shift=0, char_b='9', i=1, char_a='9', k=0, carry=0, total=1, row=[1, 9, 8], rows=[[1, 9, 8]], result=[1, 0, 0]` |
| 27 | `Next: total = carry + sum(row[k] for row in rows)` | `a='99', b='9', width=3, shift=0, char_b='9', i=1, char_a='9', k=1, carry=0, total=1, row=[1, 9, 8], rows=[[1, 9, 8]], result=[1, 0, 0]` |
| 28 | `Next: result[k] = total % 10` | `a='99', b='9', width=3, shift=0, char_b='9', i=1, char_a='9', k=1, carry=0, total=9, row=[1, 9, 8], rows=[[1, 9, 8]], result=[1, 0, 0]` |
| 29 | `Next: carry = total // 10` | `a='99', b='9', width=3, shift=0, char_b='9', i=1, char_a='9', k=1, carry=0, total=9, row=[1, 9, 8], rows=[[1, 9, 8]], result=[1, 9, 0]` |
| 30 | `Next: for k in range(width):` | `a='99', b='9', width=3, shift=0, char_b='9', i=1, char_a='9', k=1, carry=0, total=9, row=[1, 9, 8], rows=[[1, 9, 8]], result=[1, 9, 0]` |
| 31 | `Next: total = carry + sum(row[k] for row in rows)` | `a='99', b='9', width=3, shift=0, char_b='9', i=1, char_a='9', k=2, carry=0, total=9, row=[1, 9, 8], rows=[[1, 9, 8]], result=[1, 9, 0]` |
| 32 | `Next: result[k] = total % 10` | `a='99', b='9', width=3, shift=0, char_b='9', i=1, char_a='9', k=2, carry=0, total=8, row=[1, 9, 8], rows=[[1, 9, 8]], result=[1, 9, 0]` |
| 33 | `Next: carry = total // 10` | `a='99', b='9', width=3, shift=0, char_b='9', i=1, char_a='9', k=2, carry=0, total=8, row=[1, 9, 8], rows=[[1, 9, 8]], result=[1, 9, 8]` |
| 34 | `Next: for k in range(width):` | `a='99', b='9', width=3, shift=0, char_b='9', i=1, char_a='9', k=2, carry=0, total=8, row=[1, 9, 8], rows=[[1, 9, 8]], result=[1, 9, 8]` |
| 35 | `Next: while len(result) > 1 and result[-1] == 0:` | `a='99', b='9', width=3, shift=0, char_b='9', i=1, char_a='9', k=2, carry=0, total=8, row=[1, 9, 8], rows=[[1, 9, 8]], result=[1, 9, 8]` |
| 36 | `Next: return "".join(str(digit) for digit in reversed(result))` | `a='99', b='9', width=3, shift=0, char_b='9', i=1, char_a='9', k=2, carry=0, total=8, row=[1, 9, 8], rows=[[1, 9, 8]], result=[1, 9, 8]` |
| 37 | `Return '891'.` | `a='99', b='9', width=3, shift=0, char_b='9', i=1, char_a='9', k=2, carry=0, total=8, row=[1, 9, 8], rows=[[1, 9, 8]], result=[1, 9, 8]` |

Returned value is `"891"`, matching the notebook assertion.

### Mental model

- Every stored row is a complete shifted partial product.
- Index zero is the ones place in the stored rows and result.
- Column summation can create a carry even after every row is normalized.
- Keeping fewer rows requires selecting the shorter factor for the outer loop.

## `multiply_array`

Multiply each pair of digits into its destination place. Keep the ones digit there and pass the carry left. Every row shares one result array.

```python
def multiply_array(num1: str, num2: str) -> str:
    if num1 == "0" or num2 == "0":
        return "0"
    m, n = len(num1), len(num2)
    result = [0] * (m + n)  # Most significant place first.
    for i in range(m - 1, -1, -1):
        carry = 0
        for j in range(n - 1, -1, -1):
            k = i + j + 1
            total = (ord(num1[i]) - 48) * (ord(num2[j]) - 48) + result[k] + carry
            result[k] = total % 10
            carry = total // 10
        result[i] += carry  # The next row will handle this more significant place.
    start = 0
    while start < len(result) - 1 and result[start] == 0:
        start += 1
    return "".join(str(digit) for digit in result[start:])
```

### Lines and operations

| Line | Code | What it does |
|---|---|---|
| 1 | `def multiply_array(num1: str, num2: str) -> str:` | Accept the original decimal strings. |
| 2 | `if num1 == "0" or num2 == "0":` | Check for a zero factor. |
| 3 | `return "0"` | Return the canonical zero string. |
| 4 | `m, n = len(num1), len(num2)` | Read both input lengths. |
| 5 | `result = [0] * (m + n)  # Most significant place first.` | Allocate m+n positions in normal decimal order. |
| 6 | `for i in range(m - 1, -1, -1):` | Select the current first-factor digit from right to left. |
| 7 | `carry = 0` | Start a new multiplication row with no carry. |
| 8 | `for j in range(n - 1, -1, -1):` | Select the current second-factor digit from right to left. |
| 9 | `k = i + j + 1` | Compute the ones-position index for this digit pair. |
| 10 | `total = (ord(num1[i]) - 48) * (ord(num2[j]) - 48) + result[k] + carry` | Combine the digit product, previously stored digit, and carry. |
| 11 | `result[k] = total % 10` | Normalize the destination to one decimal digit. |
| 12 | `carry = total // 10` | Compute the carry for the next larger place. |
| 13 | `result[i] += carry  # The next row will handle this more significant place.` | Finish the row by placing its remaining carry. |
| 14 | `start = 0` | Begin the scan for unused leading slots. |
| 15 | `while start < len(result) - 1 and result[start] == 0:` | Keep at least one output position while trimming zeros. |
| 16 | `start += 1` | Skip one unused leading zero. |
| 17 | `return "".join(str(digit) for digit in result[start:])` | Render the surviving normal-order digits as a string. |

### Trace: `"12" * "3"`

| Step | Next operation or returned value | Runtime state before operation |
|---|---|---|
| 0 | `Next: if num1 == "0" or num2 == "0":` | `` |
| 1 | `Next: m, n = len(num1), len(num2)` | `` |
| 2 | `Next: result = [0] * (m + n)` | `m=2, n=1` |
| 3 | `Next: for i in range(m - 1, -1, -1):` | `m=2, n=1, result=[0, 0, 0]` |
| 4 | `Next: carry = 0` | `i=1, m=2, n=1, result=[0, 0, 0]` |
| 5 | `Next: for j in range(n - 1, -1, -1):` | `i=1, m=2, n=1, carry=0, result=[0, 0, 0]` |
| 6 | `Next: k = i + j + 1` | `i=1, j=0, m=2, n=1, carry=0, result=[0, 0, 0]` |
| 7 | `Next: total = (ord(num1[i]) - 48) * (ord(num2[j]) - 48) + result[k] + carry` | `i=1, j=0, k=2, m=2, n=1, carry=0, result=[0, 0, 0]` |
| 8 | `Next: result[k] = total % 10` | `i=1, j=0, k=2, m=2, n=1, carry=0, total=6, result=[0, 0, 0]` |
| 9 | `Next: carry = total // 10` | `i=1, j=0, k=2, m=2, n=1, carry=0, total=6, result=[0, 0, 6]` |
| 10 | `Next: for j in range(n - 1, -1, -1):` | `i=1, j=0, k=2, m=2, n=1, carry=0, total=6, result=[0, 0, 6]` |
| 11 | `Next: result[i] += carry` | `i=1, j=0, k=2, m=2, n=1, carry=0, total=6, result=[0, 0, 6]` |
| 12 | `Next: for i in range(m - 1, -1, -1):` | `i=1, j=0, k=2, m=2, n=1, carry=0, total=6, result=[0, 0, 6]` |
| 13 | `Next: carry = 0` | `i=0, j=0, k=2, m=2, n=1, carry=0, total=6, result=[0, 0, 6]` |
| 14 | `Next: for j in range(n - 1, -1, -1):` | `i=0, j=0, k=2, m=2, n=1, carry=0, total=6, result=[0, 0, 6]` |
| 15 | `Next: k = i + j + 1` | `i=0, j=0, k=2, m=2, n=1, carry=0, total=6, result=[0, 0, 6]` |
| 16 | `Next: total = (ord(num1[i]) - 48) * (ord(num2[j]) - 48) + result[k] + carry` | `i=0, j=0, k=1, m=2, n=1, carry=0, total=6, result=[0, 0, 6]` |
| 17 | `Next: result[k] = total % 10` | `i=0, j=0, k=1, m=2, n=1, carry=0, total=3, result=[0, 0, 6]` |
| 18 | `Next: carry = total // 10` | `i=0, j=0, k=1, m=2, n=1, carry=0, total=3, result=[0, 3, 6]` |
| 19 | `Next: for j in range(n - 1, -1, -1):` | `i=0, j=0, k=1, m=2, n=1, carry=0, total=3, result=[0, 3, 6]` |
| 20 | `Next: result[i] += carry` | `i=0, j=0, k=1, m=2, n=1, carry=0, total=3, result=[0, 3, 6]` |
| 21 | `Next: for i in range(m - 1, -1, -1):` | `i=0, j=0, k=1, m=2, n=1, carry=0, total=3, result=[0, 3, 6]` |
| 22 | `Next: start = 0` | `i=0, j=0, k=1, m=2, n=1, carry=0, total=3, result=[0, 3, 6]` |
| 23 | `Next: while start < len(result) - 1 and result[start] == 0:` | `i=0, j=0, k=1, m=2, n=1, carry=0, total=3, result=[0, 3, 6], start=0` |
| 24 | `Next: start += 1` | `i=0, j=0, k=1, m=2, n=1, carry=0, total=3, result=[0, 3, 6], start=0` |
| 25 | `Next: while start < len(result) - 1 and result[start] == 0:` | `i=0, j=0, k=1, m=2, n=1, carry=0, total=3, result=[0, 3, 6], start=1` |
| 26 | `Next: return "".join(str(digit) for digit in result[start:])` | `i=0, j=0, k=1, m=2, n=1, carry=0, total=3, result=[0, 3, 6], start=1` |
| 27 | `Return '36'.` | `i=0, j=0, k=1, m=2, n=1, carry=0, total=3, result=[0, 3, 6], start=1` |

Returned value is `"36"`, matching the notebook assertion. Time: O(mn). Auxiliary space: O(m + n). Output: O(m + n).

### Carry case: `"99" * "9"`

| Step | Next operation or returned value | Runtime state before operation |
|---|---|---|
| 0 | `Next: if num1 == "0" or num2 == "0":` | `` |
| 1 | `Next: m, n = len(num1), len(num2)` | `` |
| 2 | `Next: result = [0] * (m + n)` | `m=2, n=1` |
| 3 | `Next: for i in range(m - 1, -1, -1):` | `m=2, n=1, result=[0, 0, 0]` |
| 4 | `Next: carry = 0` | `i=1, m=2, n=1, result=[0, 0, 0]` |
| 5 | `Next: for j in range(n - 1, -1, -1):` | `i=1, m=2, n=1, carry=0, result=[0, 0, 0]` |
| 6 | `Next: k = i + j + 1` | `i=1, j=0, m=2, n=1, carry=0, result=[0, 0, 0]` |
| 7 | `Next: total = (ord(num1[i]) - 48) * (ord(num2[j]) - 48) + result[k] + carry` | `i=1, j=0, k=2, m=2, n=1, carry=0, result=[0, 0, 0]` |
| 8 | `Next: result[k] = total % 10` | `i=1, j=0, k=2, m=2, n=1, carry=0, total=81, result=[0, 0, 0]` |
| 9 | `Next: carry = total // 10` | `i=1, j=0, k=2, m=2, n=1, carry=0, total=81, result=[0, 0, 1]` |
| 10 | `Next: for j in range(n - 1, -1, -1):` | `i=1, j=0, k=2, m=2, n=1, carry=8, total=81, result=[0, 0, 1]` |
| 11 | `Next: result[i] += carry` | `i=1, j=0, k=2, m=2, n=1, carry=8, total=81, result=[0, 0, 1]` |
| 12 | `Next: for i in range(m - 1, -1, -1):` | `i=1, j=0, k=2, m=2, n=1, carry=8, total=81, result=[0, 8, 1]` |
| 13 | `Next: carry = 0` | `i=0, j=0, k=2, m=2, n=1, carry=8, total=81, result=[0, 8, 1]` |
| 14 | `Next: for j in range(n - 1, -1, -1):` | `i=0, j=0, k=2, m=2, n=1, carry=0, total=81, result=[0, 8, 1]` |
| 15 | `Next: k = i + j + 1` | `i=0, j=0, k=2, m=2, n=1, carry=0, total=81, result=[0, 8, 1]` |
| 16 | `Next: total = (ord(num1[i]) - 48) * (ord(num2[j]) - 48) + result[k] + carry` | `i=0, j=0, k=1, m=2, n=1, carry=0, total=81, result=[0, 8, 1]` |
| 17 | `Next: result[k] = total % 10` | `i=0, j=0, k=1, m=2, n=1, carry=0, total=89, result=[0, 8, 1]` |
| 18 | `Next: carry = total // 10` | `i=0, j=0, k=1, m=2, n=1, carry=0, total=89, result=[0, 9, 1]` |
| 19 | `Next: for j in range(n - 1, -1, -1):` | `i=0, j=0, k=1, m=2, n=1, carry=8, total=89, result=[0, 9, 1]` |
| 20 | `Next: result[i] += carry` | `i=0, j=0, k=1, m=2, n=1, carry=8, total=89, result=[0, 9, 1]` |
| 21 | `Next: for i in range(m - 1, -1, -1):` | `i=0, j=0, k=1, m=2, n=1, carry=8, total=89, result=[8, 9, 1]` |
| 22 | `Next: start = 0` | `i=0, j=0, k=1, m=2, n=1, carry=8, total=89, result=[8, 9, 1]` |
| 23 | `Next: while start < len(result) - 1 and result[start] == 0:` | `i=0, j=0, k=1, m=2, n=1, carry=8, total=89, result=[8, 9, 1], start=0` |
| 24 | `Next: return "".join(str(digit) for digit in result[start:])` | `i=0, j=0, k=1, m=2, n=1, carry=8, total=89, result=[8, 9, 1], start=0` |
| 25 | `Return '891'.` | `i=0, j=0, k=1, m=2, n=1, carry=8, total=89, result=[8, 9, 1], start=0` |

Returned value is `"891"`, matching the notebook assertion.

### Mental model

- Slot i+j+1 contains the ones part of the current digit product.
- The current row reads the accumulated digit already in that slot.
- The carry belongs to the next slot on the left.
- At most m+n places suffice, including the leading unused zero when present.

## Common confusions

The two arrays use different directions. The baseline stores the ones place first and reverses its result for rendering. The shared result array uses normal decimal order.

An intermediate array slot is not a whole-number conversion. It holds a digit, while a temporary total combines one digit pair, an accumulated digit, and carry. The input strings remain unchanged.

The 200-digit tests use Python integer arithmetic only in the independent oracle. Neither solution converts a complete input string to an integer.
