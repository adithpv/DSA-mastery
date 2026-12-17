##### Function calls itself to solve smaller versions of the same problem

## Two parts of recursion

##### 1. Base case - Stop condiditon (when to stop calling itself)

##### 2. Recursive case - part where function calls itself.

&nbsp;

## Real life examples

1. Queue of people - Each people in queue asks each one how many people are after you, and at the end it reached the last perosn will reverse back and tell that how many people are there by 8, 7, 6 etc
2. Comment threads - Take example as reddit comment threads as replies can have replies&#32;
3. Organisational Hierarchies

&nbsp;

### Recusrion and call stack

```javascript
function fun (num) {
    console.log(num);
    num = num - 1;
    fun(num);
}

// Output
5
4
3
2
1
0
-1 .....
```

##### The above case is an endless recursion but we add

```javascript
function fun(num) {
  if (num == 0) return;
  console.log(num);
  num = num - 1;
  fun(num);
}
```

##### Always make sure bases case is writtten in top so the function can stop when it met the base case

##### Infinite recurssion can make the call stack it will be eventually become stack overflow

### Common mistakes

1. Missing base case
2. Not simplifying the input
3. Too deep recursion
4. Keep in mind the time complexity

&nbsp;

#### When to use Recursion

1. Problem can be broken into sub problems
2. Trees and Graphs
3. Back tracking, DP, Divide and Conquer
