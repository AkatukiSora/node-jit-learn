function sum(arr: number[]) {
  let s = 0;
  for (let i = 0; i < arr.length; i++) {
    s += arr[i];
  }
  return s;
}

const nums: number[] = [];
for (let i = 0; i < 1e6; i++) {
  nums.push(i);  // 安定した数値配列
}
console.log(sum(nums)); // 最適化されやすい
