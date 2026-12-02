# State Machine

Track the best value for each named situation at the end of a step, and move between situations with fixed transition rules.

**Type:** Dynamic Programming  
**Problems:** 1  
[Interactive lesson](07_state_machine_lesson.html)

## The tell

- Each step ends in one of a few modes, such as holding, just sold, or free.
- A rule forbids some moves right after others, like a cooldown or a fee.

## The idea

Name the end-of-day states, write which states can follow which, and keep one number per state. For the cooldown problem, hold can come from hold or rest, sold only from hold, and rest from rest or sold. Because each day reads only the previous day, three variables replace the table.

```text
prices: [1,2,3,0,2]
buy 1, sell 2, cooldown on 3, buy 0, sell 2
profit: 1 + 2 = 3 (no cooldown would allow 4)
```

## Template

The traced implementation is the companion notebook's tested roll hold, sold, and rest approach.

```python
def max_profit_states(prices: list[int]) -> int:
    if not prices:
        return 0
    hold, sold, rest = -prices[0], 0, 0
    for i in range(1, len(prices)):
        hold, sold, rest = max(hold, rest - prices[i]), hold + prices[i], max(rest, sold)
    return max(sold, rest)
```

## Problems

Existing shared versions remain linked. Auxiliary space excludes returned output unless stated otherwise.

| # | Problem | Difficulty | Twist on the template | Time / space | Notebook | Interactive |
|---|---|---|---|---|---|---|
| 1 | Best Time to Buy/Sell Stock with Cooldown | Medium | State machine hold/sold/rest | O(n) time, O(1) auxiliary space | [notebook](best_time_to_buy_and_sell_stock_with_cooldown.ipynb) | [walkthrough](best_time_to_buy_and_sell_stock_with_cooldown.html) · [step by step](best_time_to_buy_and_sell_stock_with_cooldown_optimal_explained.html) |

## Traps and look-alikes

- Letting hold read yesterday's sold allows a buy during the cooldown.
- Updating hold before computing sold makes sold read today's hold.
- Returning max(hold, sold, rest) can return a negative or unsold position; the answer must end without a share.

## Say it in the interview

I will name three end-of-day states: holding, sold today, and resting. A buy can only come from rest, which encodes the cooldown. Each state is a max over its incoming edges, and since a day reads only the previous day, I keep three variables and update them together.
