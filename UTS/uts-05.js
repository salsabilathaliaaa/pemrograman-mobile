function tentukanPredikat(ipk) {
    if (ipk >= 3.5) return 'Cumlaude';
  if (ipk >= 3.0) return 'Sangat Memuaskan';
//   if (ipk >= 3.5) return 'Cumlaude';
  return 'Memuaskan';
}

console.log(tentukanPredikat(3.82));
console.log(tentukanPredikat(2.95))