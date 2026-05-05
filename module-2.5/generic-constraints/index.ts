// Generic Constraints

type Length = {
  length: number;
};
function logLength<T extends Length>(input: T): number {
  return input.length;
}

console.log(
  logLength<{ length: number; size: string }>({ length: 12, size: "12" }),
);
