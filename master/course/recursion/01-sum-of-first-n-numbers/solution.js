// Pattern: Linear recursion with addition on return.

function sumFirstNNumbers(n) {
    if (n === 0) return 0;

    return n + sumFirstNNumbers(n - 1);
}
