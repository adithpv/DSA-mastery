# Sum of the First N Numbers — Explanation

[Prompt](prompt.md) · [Solution](solution.js) · [Recursion pattern](../explanation.md) · [Visual lesson](../../../lessons/0008-sum-of-first-n-numbers.html)

## Why it works

Each call to `sumFirstNNumbers(n)` returns the sum from 1 through its own value of `n`. At zero the sum is empty. For any positive integer, the smaller call accounts for every term except the last one. Adding that last term once completes the sum.

Recursion is a technique in which a function calls itself
until a base condition is reached.

## Example

```js
function sumFirstNNumbers(n) {
    if (n === 0) return 0;

    return n + sumFirstNNumbers(n - 1);
}

console.log(sumFirstNNumbers(5)); // Output: 15
```

This function calculates the sum of numbers from 1 through n.

## 1. Base Case

```js
if (n === 0) return 0;
```

- Stops the recursion when n becomes 0.
- Returns 0 to the previous function call.
- Prevents infinite recursion.

## 2. Recursive Case

```js
return n + sumFirstNNumbers(n - 1);
```

- The function calls itself with n - 1.
- Each call reduces the value of n by 1.
- The current value of n waits to be added to the
  result of the next function call.

## 3. Recursive Calls (Going Down)

When we call sumFirstNNumbers(5):

```text
sumFirstNNumbers(5) = 5 + sumFirstNNumbers(4)
sumFirstNNumbers(4) = 4 + sumFirstNNumbers(3)
sumFirstNNumbers(3) = 3 + sumFirstNNumbers(2)
sumFirstNNumbers(2) = 2 + sumFirstNNumbers(1)
sumFirstNNumbers(1) = 1 + sumFirstNNumbers(0)
sumFirstNNumbers(0) = 0 // Base case reached
```

Each function call is stored in the call stack and waits
for the next function to return its result.

## 4. Returning Values (Unwinding)

Once the base case is reached, the functions start
returning their results in reverse order.

```text
sumFirstNNumbers(0) = 0
sumFirstNNumbers(1) = 1 + 0  = 1
sumFirstNNumbers(2) = 2 + 1  = 3
sumFirstNNumbers(3) = 3 + 3  = 6
sumFirstNNumbers(4) = 4 + 6  = 10
sumFirstNNumbers(5) = 5 + 10 = 15
```

## 5. Visual Representation

```text
Recursive Calls                       Return Values

sumFirstNNumbers(5)                  5 + 10 = 15
         ↓                                 ↑
sumFirstNNumbers(4)                  4 + 6  = 10
         ↓                                 ↑
sumFirstNNumbers(3)                  3 + 3  = 6
         ↓                                 ↑
sumFirstNNumbers(2)                  2 + 1  = 3
         ↓                                 ↑
sumFirstNNumbers(1)                  1 + 0  = 1
         ↓                                 ↑
sumFirstNNumbers(0) -------------> 0

       Base Case
```

## 6. Output

```js
15
```

## 7. Key Points

- **Base Case:** The condition that stops recursion.
- **Recursive Case:** The function calls itself.
- **Call Stack:** Stores unfinished function calls.
- **Unwinding:** Returning results in reverse order.
- **Stack Overflow:** Occurs when too many function calls
  are stored in the call stack.

## 8. Complexity

- **Time Complexity:** O(n) — n + 1 function calls.
- **Space Complexity:** O(n) — recursive calls are stored
  in the call stack.

## Remember

Recursion = Base Case + Recursive Case

Every recursive call should move towards the base case.

## Recall Questions

1. What does each call remember while it waits?
2. Why are there six calls but only five additions for n = 5?
