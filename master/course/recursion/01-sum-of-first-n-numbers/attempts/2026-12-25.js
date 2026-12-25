function try1(n) {
    if (n == 0) return 0;

    return n + try1(n - 1);
}
