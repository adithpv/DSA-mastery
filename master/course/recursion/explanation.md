# **Recursion**

Recursion is a programming technique in which a function calls itself to solve a smaller part of the same problem until it reaches a stopping condition.

## **Example: Counting people behind me**

Consider 10 people standing in a queue.

```plaintext
[A][B][C][D][E][F][G][H][I][J]
```

### **1. Recursive case**

Suppose A wants to find the number of people standing behind them.

Instead of counting everyone directly, A asks B how many people are behind B and adds 1 (B) to the result.

Similarly, B asks C, C asks D, and so on.

```javascript
behind(A) = 1 + behind(B)
behind(B) = 1 + behind(C)
behind(C) = 1 + behind(D)
behind(D) = 1 + behind(E)
behind(E) = 1 + behind(F)
behind(F) = 1 + behind(G)
behind(G) = 1 + behind(H)
behind(H) = 1 + behind(I)
behind(I) = 1 + behind(J)
```

### **2. Base case**

J is the last person in the queue. There is nobody behind J.

```javascript
behind(J) = 0
```

This is called the **base case**, which stops the recursive calls.

### **3. Returning the results (unwinding)**

Once the base case is reached, the results are returned in reverse order.

```javascript
behind(J) = 0
behind(I) = 1 + 0 = 1
behind(H) = 1 + 1 = 2
behind(G) = 1 + 2 = 3
behind(F) = 1 + 3 = 4
behind(E) = 1 + 4 = 5
behind(D) = 1 + 5 = 6
behind(C) = 1 + 6 = 7
behind(B) = 1 + 7 = 8
behind(A) = 1 + 8 = 9
```

Therefore, there are **9 people behind A**.

## **Recursion flow**

## **JavaScript implementation**

```javascript
const people = ['A', 'B', 'C', 'D', 'E',
                'F', 'G', 'H', 'I', 'J'];

function behind(index) {

    // Base case: Last person in the queue
    if (index === people.length - 1) {
        return 0;
    }

    // Recursive case: Count the next person
    return 1 + behind(index + 1);
}

console.log(behind(0)); // Output: 9
```

## **Key concepts**

| Concept        | Explanation                                                            |
| -------------- | ---------------------------------------------------------------------- |
| Recursion      | A function calling itself.                                             |
| Recursive case | Calls the same function with a smaller problem.                        |
| Base case      | The condition that stops recursion.                                    |
| Call stack     | Stores unfinished function calls.                                      |
| Unwinding      | Returning results after reaching the base case.                        |
| Stack overflow | Can occur when recursion continues without a valid stopping condition. |

**Remember:** Every recursive function should have two important parts:

```javascript
Recursion = Base Case + Recursive Case
```

The recursive case breaks down the problem, and the base case stops the recursion.