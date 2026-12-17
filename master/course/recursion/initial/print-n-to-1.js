// print n .... to 1
function print(num) {
    if (num < 1) return; // or num < 1
    console.log(num);
    // num = num - 1; or
    print(--num);
}

// print(10);

// print 1...to n
let n = 10;

function printToN(x) {
    if (x > n) return;
    console.log(x);
    printToN(x + 1); // or ++x
}

printToN(1);

// time complexity - O(n)
