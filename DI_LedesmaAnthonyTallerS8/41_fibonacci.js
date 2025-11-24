// Diapositiva 41 - fibonacci.js
function fibonacciHasta(maxValue = 1597) {
  const seq = [0, 1];
  while (true) {
    const next = seq[seq.length - 1] + seq[seq.length - 2];
    if (next > maxValue) break;
    seq.push(next);
  }
  return seq;
}

console.log(fibonacciHasta(1597).join(", "));
